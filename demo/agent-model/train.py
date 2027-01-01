"""Trains the demo's model on a CPU. python train.py MINUTES OUT.pt DATA.bin...

With RESUME=file it goes on from a checkpoint, and with QAT=1 it does so with the
weights rounded to 4 bits, as they ship, so the model learns to live with that."""
import math, os, sys, time
import numpy as np, torch, torch.nn as nn, torch.nn.functional as F

D, LAYERS, HEADS, VOCAB, GROUP = 128, 4, 4, 1024, 32
WEIGHT = torch.tensor([0, 0.2, 1, 4])
QAT = bool(os.environ.get('QAT'))


def scale_byte(g):
    """Each group of 32 weights is scaled by a power of two, kept as one byte."""
    return (-16 * (g.abs().amax(1, keepdim=True).clamp_min(1e-9) / 7).log2()).floor().clamp(0, 255)


def rounded(w):
    g = w.reshape(-1, GROUP)
    s = 2 ** (-scale_byte(g.detach()) / 16)
    return w + ((g / s).round().clamp(-7, 7) * s).reshape(w.shape).sub(w).detach()


class Linear(nn.Linear):
    def forward(self, x):
        return F.linear(x, rounded(self.weight) if QAT else self.weight)


def norm(x):
    return F.rms_norm(x, (x.shape[-1],), eps=1e-5)


def rope(x, cos, sin):
    a, b = x.chunk(2, -1)
    return torch.cat((a * cos - b * sin, a * sin + b * cos), -1)


class Block(nn.Module):
    def __init__(self):
        super().__init__()
        self.qkv, self.out = Linear(D, 3 * D, bias=False), Linear(D, D, bias=False)
        self.up, self.down = Linear(D, 4 * D, bias=False), Linear(4 * D, D, bias=False)

    def forward(self, x, cos, sin):
        B, T, _ = x.shape
        q, k, v = self.qkv(norm(x)).view(B, T, 3, HEADS, -1).permute(2, 0, 3, 1, 4)
        q, k = rope(norm(q), cos, sin), rope(norm(k), cos, sin)
        y = F.scaled_dot_product_attention(q * 1.5, k, v, is_causal=True)
        x = x + self.out(y.transpose(1, 2).reshape(B, T, D))
        return x + self.down(F.relu(self.up(norm(x))).square())


class Model(nn.Module):
    def __init__(self):
        super().__init__()
        self.emb = nn.Parameter(torch.randn(VOCAB, D) * 0.05)
        self.blocks = nn.ModuleList(Block() for _ in range(LAYERS))
        for b in self.blocks:
            for m in (b.qkv, b.up): nn.init.normal_(m.weight, std=D ** -0.5)
            nn.init.zeros_(b.out.weight); nn.init.zeros_(b.down.weight)
        h = D // HEADS // 2
        a = torch.outer(torch.arange(1024), 10000 ** (-torch.arange(h) / h))
        self.register_buffer('cos', a.cos(), False); self.register_buffer('sin', a.sin(), False)

    def forward(self, ids):
        emb = rounded(self.emb) if QAT else self.emb
        x, T = F.embedding(ids, emb) * 8, ids.shape[1]
        for b in self.blocks: x = b(x, self.cos[:T], self.sin[:T])
        return F.linear(norm(x), emb) 


class Muon:
    """Keller Jordan's Muon: steps along the nearest orthogonal matrix to the gradient."""
    def __init__(self, params): self.params, self.past = params, [torch.zeros_like(p) for p in params]

    @torch.no_grad()
    def step(self, lr):
        for p, m in zip(self.params, self.past):
            m.mul_(0.95).add_(p.grad)
            g = p.grad + 0.95 * m
            tall = g.shape[0] > g.shape[1]
            x = (g.T if tall else g) / (g.norm() + 1e-7)
            for _ in range(5):
                a = x @ x.T; b = a @ x
                x = 3.4445 * x - 4.7750 * b + 2.0315 * (a @ b)
            p.mul_(1 - lr * 0.01).add_(x.T if tall else x, alpha=-lr * max(1, p.shape[0] / p.shape[1]) ** 0.5)


def load(files):
    rows = []
    for f in files:
        a, i = np.fromfile(f, dtype=np.uint16), 0
        while i < len(a): n = int(a[i]); rows.append(a[i + 1:i + 1 + n]); i += n + 1
    return rows


def batches(rows, size, rng):
    """Rows of about the same length together, so little is wasted on padding."""
    while True:
        order = rng.permutation(len(rows))
        for start in range(0, len(order), 4096):
            part = sorted(order[start:start + 4096], key=lambda i: len(rows[i]))
            out, i = [], 0
            while i < len(part):
                n = max(1, size // len(rows[part[min(len(part) - 1, i + size // (len(rows[part[i]]) + 1))]]))
                out.append(part[i:i + n]); i += n
            for j in rng.permutation(len(out)):
                b = out[j]; T = max(len(rows[k]) for k in b); x = np.zeros((len(b), T), np.int64)
                for r, k in enumerate(b): x[r, :len(rows[k])] = rows[k]
                yield torch.from_numpy(x & 0x3fff), WEIGHT[torch.from_numpy(x >> 14)]


if __name__ == '__main__':
    minutes, out, files = float(sys.argv[1]), sys.argv[2], sys.argv[3:]
    torch.manual_seed(1); torch.set_num_threads(4)
    model = Model()
    if os.environ.get('RESUME'): model.load_state_dict(torch.load(os.environ['RESUME']))
    print(sum(p.numel() for p in model.parameters()), 'parameters', flush=True)
    peak = float(os.environ.get('LR', 3e-3))
    opt = torch.optim.AdamW([model.emb], lr=peak, betas=(0.9, 0.98), weight_decay=0.01)
    muon = Muon([p for b in model.blocks for p in b.parameters()])
    rows = load(files); held, rows = rows[:200], rows[200:]
    start, step, seen = time.time(), 0, 0
    for ids, own in batches(rows, 12000, np.random.default_rng(int(time.time()))):
        t = (time.time() - start) / 60 / minutes
        if t >= 1: break
        now = min(1, (step + 1) / 100) * (0.02 + 0.98 * 0.5 * (1 + math.cos(math.pi * t)))
        for g in opt.param_groups: g['lr'] = peak * now
        with torch.autocast('cpu', torch.bfloat16): logits = model(ids[:, :-1])
        mask = own[:, 1:]
        loss = (F.cross_entropy(logits.float().transpose(1, 2), ids[:, 1:], reduction='none') * mask).sum() / mask.sum()
        model.zero_grad(); loss.backward(); opt.step(); muon.step(peak * 5 * now)
        step += 1; seen += ids.numel()
        if step % 50 == 0: print(f'{step} {time.time() - start:.0f}s loss {loss.item():.4f} {seen / (time.time() - start):.0f} tok/s', flush=True)
        if step % 500 == 0: torch.save(model.state_dict(), out)
    torch.save(model.state_dict(), out)
