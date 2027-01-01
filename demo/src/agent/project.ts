/** The project every chat starts from: a tea timer, small enough for a small model. */
export type Files = Record<string, string>;

export const starter: Files = {
  'index.html': `<link rel="stylesheet" href="style.css">
<main>
  <h1>Steep</h1>
  <div id="cup"><b></b></div>
  <time id="time"></time>
  <button id="start">Start</button>
</main>
<script src="timer.js"></script>
`,
  'style.css': `:root {
  --tea: peru;
  --paper: linen;
  --ink: #3b2f2a;
  --cup: 180px;
  --round: 12px;
  --font: Georgia, serif;
}
body {
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font);
}
main {
  display: grid;
  justify-items: center;
  gap: 1.5rem;
  padding: 2rem 1rem;
}
h1 {
  margin: 0 0 2.5rem;
  font-size: 2.5rem;
  font-weight: 400;
  text-align: center;
}
#cup {
  position: relative;
  width: var(--cup);
  height: calc(var(--cup) * 0.7);
  box-sizing: border-box;
  border: 6px solid white;
  border-top: 0;
  border-radius: 0 0 45% 45%;
  background: #fffc;
  box-shadow: 0 1.5rem 2rem -1rem #0004;
}
#cup::after {
  content: "";
  position: absolute;
  left: 100%;
  top: 12%;
  width: 22%;
  height: 45%;
  border: 6px solid white;
  border-left: 0;
  border-radius: 0 50% 50% 0;
}
#cup b {
  position: absolute;
  inset: 14% 0 0;
  border-radius: 0 0 42% 42%;
  background: color-mix(in oklab, var(--tea) calc(25% + 75% * var(--steeped, 0)), white);
}
#cup i {
  position: absolute;
  font-style: normal;
}
time {
  font-size: 3.5rem;
  font-variant-numeric: tabular-nums;
}
button {
  padding: 0.75rem 2rem;
  border: 0;
  border-radius: var(--round);
  background: var(--ink);
  color: var(--paper);
  font: inherit;
  font-size: 1.125rem;
}
`,
  'timer.js': `let minutes = 3;
let left = minutes * 60;
let timer;

function clock(s) {
  return Math.floor(s / 60) + ":" + (s % 60);
}

function draw() {
  time.textContent = clock(left);
  cup.style.setProperty("--steeped", 1 - left / minutes / 60);
}

function tick() {
  left--;
  draw();
  if (left > 0) return;
  clearInterval(timer);
  document.dispatchEvent(new Event("ready"));
}

start.onclick = () => {
  clearInterval(timer);
  left = minutes * 60;
  timer = setInterval(tick, 1000);
  draw();
};

// Puts something in or around the cup.
function add(css, text = "") {
  const el = document.createElement("i");
  el.style.cssText = css;
  el.textContent = text;
  cup.append(el);
  return el;
}

draw();
`,
  'timer.test.js': `test("whole minutes", () => equal(clock(180), "3:00"));
test("a minute and a bit", () => equal(clock(65), "1:05"));
test("starts full", () => equal(left, minutes * 60));
`,
};

/** The tools that only need the files. Each gives back what the model reads next. */
export const fileTools: Record<
  string,
  (
    files: Files,
    ...args: string[]
  ) => {out: string; files?: Files; failed?: boolean}
> = {
  files: (files) => ({out: Object.keys(files).join('\n')}),
  find(files, what) {
    const hits: string[] = [];
    for (const name in files) {
      for (const line of files[name].split('\n'))
        if (line.includes(what)) hits.push(`${name}: ${line.trim()}`);
    }
    return {
      out: what && hits.length ? hits.slice(0, 2).join('\n') : 'nothing found',
    };
  },
  edit(files, name, from, to = '') {
    const text = files[name];
    if (text === undefined || !from || !text.includes(from))
      return {out: 'text not found', failed: true};
    return {
      out: 'saved',
      files: {...files, [name]: text.replace(from, () => to)},
    };
  },
  write(files, name, text = '') {
    if (!/^[\w.-]+$/.test(name || ''))
      return {out: 'bad file name', failed: true};
    return {out: 'saved', files: {...files, [name]: text}};
  },
  remove(files, name) {
    if (!(name in files)) return {out: 'no such file', failed: true};
    const {[name]: _, ...rest} = files;
    return {out: 'removed', files: rest};
  },
};

/** One document for the preview frame, with the project's own files put inline. */
export function page(files: Files, head = '', tail = '') {
  const text = (name: string) => files[name] ?? '';
  return `<!doctype html><meta name="viewport" content="width=device-width">${head}${text(
    'index.html',
  )
    .replace(
      /<link rel="stylesheet" href="([^"]+)">/g,
      (_, name) => `<style data-file="${name}">${text(name)}</style>`,
    )
    .replace(
      /<script src="([^"]+)"><\/script>/g,
      (_, name) =>
        `<script>${text(name).replace(/<\/script/gi, '<\\/script')}\n//# sourceURL=${name}\n</script>`,
    )}${tail}`;
}
