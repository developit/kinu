// The model's arithmetic: a 4 layer transformer, in WASM SIMD. After a change, build it with
//   clang --target=wasm32 -O2 -msimd128 -ffreestanding -nostdlib \
//     -Wl,--no-entry,--export-dynamic,-z,stack-size=4096,--strip-all -o model.wasm model.c
#include <wasm_simd128.h>

#define D 128
#define LAYERS 4
#define HEADS 4
#define H (D / HEADS)
#define VOCAB 1024
#define LIMIT 1024
#define KEEP __attribute__((used, visibility("default")))

typedef struct {
  float qkv[3 * D * D], out[D * D], up[4 * D * D], down[4 * D * D];
} Layer;
// JS unpacks the file into this, so it has the file's order.
KEEP struct {
  float words[VOCAB * D];
  Layer layers[LAYERS];
} weights;
// Cosines, then sines, for each place in the text.
KEEP float turns[LIMIT][2][H / 2];
KEEP float looked[LIMIT];
KEEP float logits[VOCAB];

// What one text leaves behind: a key and a value for each of its tokens. 4 MiB.
typedef struct {
  float k[LIMIT][D], v[LIMIT][D];
} Cache;

static float x[D], y[D], qkv[3 * D], mixed[D], wide[4 * D], odds[LIMIT];

// The sums of a, b, c and d, as one vector.
static inline v128_t sums(v128_t a, v128_t b, v128_t c, v128_t d) {
  v128_t ab = wasm_f32x4_add(wasm_i32x4_shuffle(a, b, 0, 4, 1, 5), wasm_i32x4_shuffle(a, b, 2, 6, 3, 7));
  v128_t cd = wasm_f32x4_add(wasm_i32x4_shuffle(c, d, 0, 4, 1, 5), wasm_i32x4_shuffle(c, d, 2, 6, 3, 7));
  return wasm_f32x4_add(wasm_i64x2_shuffle(ab, cd, 0, 2), wasm_i64x2_shuffle(ab, cd, 1, 3));
}
static inline v128_t more(v128_t sum, v128_t a, const float *b) {
  return wasm_f32x4_add(sum, wasm_f32x4_mul(a, wasm_v128_load(b)));
}

// to = w from, 8 rows at a time, so that additions don't wait for each other.
static void multiply(const float *w, const float *from, int n, float *to, int rows) {
  for (int r = 0; r < rows; r += 8, w += 8 * n) {
    v128_t s[8] = {0};
    for (int j = 0; j < n; j += 4) {
      v128_t f = wasm_v128_load(from + j);
#pragma clang loop unroll(full)
      for (int i = 0; i < 8; i++) s[i] = more(s[i], f, w + i * n + j);
    }
    wasm_v128_store(to + r, sums(s[0], s[1], s[2], s[3]));
    wasm_v128_store(to + r + 4, sums(s[4], s[5], s[6], s[7]));
  }
}

// Scales to a mean square of 1.
static void norm(const float *from, float *to, int n) {
  v128_t s = {0};
  for (int i = 0; i < n; i += 4) s = more(s, wasm_v128_load(from + i), from + i);
  float sum = wasm_f32x4_extract_lane(sums(s, s, s, s), 0);
  v128_t by = wasm_f32x4_splat(1 / __builtin_sqrtf(sum / n + 1e-5f));
  for (int i = 0; i < n; i += 4) wasm_v128_store(to + i, wasm_f32x4_mul(wasm_v128_load(from + i), by));
}

// e^a, for a at or below 0: 2^whole goes straight into the exponent bits, and a polynomial does the rest.
static inline v128_t power(v128_t a) {
  a = wasm_f32x4_mul(wasm_f32x4_max(a, wasm_f32x4_splat(-80)), wasm_f32x4_splat(1.44269504f));
  v128_t whole = wasm_f32x4_nearest(a);
  v128_t f = wasm_f32x4_sub(a, whole);
  v128_t p = wasm_f32x4_splat(1.33335581e-3f);
  const float c[] = {9.61812911e-3f, 5.55041087e-2f, 2.40226507e-1f, 6.93147181e-1f, 1};
#pragma clang loop unroll(full)
  for (int i = 0; i < 5; i++) p = wasm_f32x4_add(wasm_f32x4_mul(p, f), wasm_f32x4_splat(c[i]));
  return wasm_i32x4_add(p, wasm_i32x4_shl(wasm_i32x4_trunc_sat_f32x4(whole), 23));
}

// Turns a query or key by its place in the text.
static void place(float *a, int t) {
  for (int i = 0; i < H / 2; i += 4) {
    v128_t p = wasm_v128_load(a + i), q = wasm_v128_load(a + H / 2 + i);
    v128_t c = wasm_v128_load(turns[t][0] + i), s = wasm_v128_load(turns[t][1] + i);
    wasm_v128_store(a + i, wasm_f32x4_sub(wasm_f32x4_mul(p, c), wasm_f32x4_mul(q, s)));
    wasm_v128_store(a + H / 2 + i, wasm_f32x4_add(wasm_f32x4_mul(p, s), wasm_f32x4_mul(q, c)));
  }
}

// Mixes what earlier tokens left behind, by how well their keys match the query.
static void attend(const float *q, const float *k, const float *v, int count, float *to, int note) {
  v128_t most = wasm_f32x4_splat(-1e9f), sum = {0};
  const v128_t by = wasm_f32x4_splat(1.5f / __builtin_sqrtf(H));
  // Rounded up to 4. The ones past the end are taken out again below.
  for (int s = 0; s < count; s += 4, k += 4 * D) {
    v128_t d[4] = {0};
    for (int i = 0; i < H; i += 4) {
      v128_t f = wasm_v128_load(q + i);
#pragma clang loop unroll(full)
      for (int j = 0; j < 4; j++) d[j] = more(d[j], f, k + j * D + i);
    }
    wasm_v128_store(odds + s, wasm_f32x4_mul(sums(d[0], d[1], d[2], d[3]), by));
    if (s + 4 > count)
      for (int i = count; i < s + 4; i++) odds[i] = -1e9f;
    most = wasm_f32x4_max(most, wasm_v128_load(odds + s));
  }
  most = wasm_f32x4_max(most, wasm_i32x4_shuffle(most, most, 2, 3, 0, 1));
  most = wasm_f32x4_max(most, wasm_i32x4_shuffle(most, most, 1, 0, 3, 2));
  for (int s = 0; s < count; s += 4) {
    v128_t e = power(wasm_f32x4_sub(wasm_v128_load(odds + s), most));
    sum = wasm_f32x4_add(sum, e);
    wasm_v128_store(odds + s, e);
  }
  float total = wasm_f32x4_extract_lane(sums(sum, sum, sum, sum), 0);
  v128_t m[H / 4] = {0};
  for (int s = 0; s < count; s++, v += D) {
    float w = odds[s] / total;
    if (note) looked[s] += w;
    if (w < 1e-4f) continue;
#pragma clang loop unroll(full)
    for (int i = 0; i < H / 4; i++) m[i] = more(m[i], wasm_f32x4_splat(w), v + 4 * i);
  }
  for (int i = 0; i < H / 4; i++) wasm_v128_store(to + 4 * i, m[i]);
}

static void gain(void) {
  for (int i = 0; i < D; i++) x[i] += y[i];
}

// Reads the token at place t, and leaves in x what the model makes of the text so far.
KEEP void read(Cache *cache, int t, int id) {
  for (int i = 0; i < D; i++) x[i] = weights.words[id * D + i] * 8;
  for (int s = 0; s <= t; s++) looked[s] = 0;
  for (int l = 0; l < LAYERS; l++) {
    const Layer *w = &weights.layers[l];
    Cache *c = &cache[l];
    norm(x, y, D);
    multiply(w->qkv, y, D, qkv, 3 * D);
    for (int i = 0; i < 2 * D; i += H) {
      norm(qkv + i, qkv + i, H);
      place(qkv + i, t);
    }
    for (int i = 0; i < D; i++) {
      c->k[t][i] = qkv[D + i];
      c->v[t][i] = qkv[2 * D + i];
    }
    for (int h = 0; h < D; h += H) attend(qkv + h, c->k[0] + h, c->v[0] + h, t + 1, mixed + h, l > 1);
    multiply(w->out, mixed, D, y, D);
    gain();
    norm(x, y, D);
    multiply(w->up, y, D, wide, 4 * D);
    for (int i = 0; i < 4 * D; i++) wide[i] = wide[i] > 0 ? wide[i] * wide[i] : 0;
    multiply(w->down, wide, 4 * D, y, D);
    gain();
  }
}

// How likely each token is to come next, before they're made to add up to 1.
KEEP void score(void) {
  norm(x, y, D);
  multiply(weights.words, y, D, logits, VOCAB);
}
