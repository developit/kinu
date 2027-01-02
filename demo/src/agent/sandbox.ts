/** Runs the project in frames that can't reach this page, and reports what happened there. */
import {page, type Files} from './project';

export type Report = {
  passed: number;
  failures: string[];
  width: number;
  ratio: number;
  dark: boolean;
};

const probe = `<script>
  const results = [];
  addEventListener("error", (e) => results.push("error: " + e.message));
  const equal = (got, want) => { if (got !== want) throw "got " + got + ", want " + want; };
  const test = (name, run) => { try { run(); results.push(0); } catch (e) { results.push(name + ": " + (e.message || e)); } };
</script>`;
const report = `<script>{
  const pen = Object.assign(document.createElement("canvas"), {width: 1, height: 1}).getContext("2d", {willReadFrequently: true});
  const light = (color) => {
    pen.fillStyle = color;
    pen.fillRect(0, 0, 1, 1);
    const [r, g, b] = Array.from(pen.getImageData(0, 0, 1, 1).data, (c) => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const {color, backgroundColor} = getComputedStyle(document.body);
  const ink = light(color), paper = light(backgroundColor);
  parent.postMessage({
    passed: results.filter((r) => !r).length,
    failures: results.filter((r) => r),
    width: document.documentElement.scrollWidth,
    ratio: (Math.max(ink, paper) + 0.05) / (Math.min(ink, paper) + 0.05),
    dark: paper < 0.2,
  }, "*");
}</script>`;

/** Loads the project in a phone-sized frame, runs its tests and measures it. */
export function inspect(files: Files): Promise<Report> {
  const frame = document.createElement('iframe');
  frame.sandbox.add('allow-scripts');
  frame.style.cssText =
    'position:fixed;left:-999px;width:360px;height:640px;visibility:hidden';
  frame.ariaHidden = 'true';
  frame.tabIndex = -1;
  const tests = Object.keys(files)
    .filter((f) => f.endsWith('.test.js'))
    .map((f) => `<script>${files[f]}</script>`)
    .join('');
  frame.srcdoc = page(files, probe, tests + report);
  return new Promise<Report>((done) => {
    const finish = (r: Report) => {
      removeEventListener('message', hear);
      clearTimeout(late);
      frame.remove();
      done(r);
    };
    const hear = (e: MessageEvent) => {
      if (e.source === frame.contentWindow) finish(e.data);
    };
    const late = setTimeout(finish, 4000, {
      passed: 0,
      failures: ['error: the page never finished loading'],
      width: 0,
      ratio: 0,
      dark: false,
    });
    addEventListener('message', hear);
    document.body.append(frame);
  });
}

/** For the preview, which takes new styles without starting over. */
export const live = `<script>
  addEventListener("error", (e) => parent.postMessage({error: e.message}, "*"));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) Element.prototype.animate = () => {};
  addEventListener("message", ({data}) => {
    if (data.css) document.querySelector("style[data-file]").textContent = data.css;
    if (data.skip && left > 3) { if (left == minutes * 60) start.click(); left = 3; draw(); }
  });
</script><style>body, #cup, #cup b, button { transition: background-color .5s, color .5s, width .5s, height .5s, border-radius .5s }</style>`;

/** The color that stands out most in a picture, as the eye would name it. */
export async function mainColor(url: string) {
  const picture = await createImageBitmap(await (await fetch(url)).blob());
  const size = 48;
  const pen = Object.assign(document.createElement('canvas'), {
    width: size,
    height: size,
  }).getContext('2d', {willReadFrequently: true})!;
  pen.drawImage(picture, 0, 0, size, size);
  const {data} = pen.getImageData(0, 0, size, size);
  const bins = new Map<number, number[]>();
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = data.subarray(i, i + 3);
    const most = Math.max(r, g, b);
    const spread = most - Math.min(r, g, b);
    // Strong colors count for more, and so does the middle of the picture.
    const x = (i / 4) % size;
    const y = i / 4 / size;
    const middle = 1 - Math.hypot(x - size / 2, y - size / 2) / size;
    const weight = (0.05 + (spread / (most || 1)) * (most / 255)) * middle;
    const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
    const bin = bins.get(key) || [0, 0, 0, 0];
    bins.set(key, [
      bin[0] + weight,
      bin[1] + r * weight,
      bin[2] + g * weight,
      bin[3] + b * weight,
    ]);
  }
  const [n, ...rgb] = [...bins.values()].sort((a, b) => b[0] - a[0])[0];
  return (
    '#' +
    rgb
      .map((c) =>
        Math.round(c / n)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}
