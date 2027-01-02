/** What the model learns to write from memory: [file, ways to ask for it, what it does, code]. */
export type Recipe = {
  id: string;
  names: string[];
  done: string[];
  code: string;
};
const r = (id: string, names: string, done: string, code: string): Recipe => ({
  id,
  names: names.split('|'),
  done: done.split('|'),
  code: code.trim() + '\n',
});

export const recipes: Recipe[] = [
  r(
    'steam',
    'steam|some steam|steam coming off the cup|rising steam|vapor|vapour|steam over the tea|hot steam|wisps of steam',
    'Steam curls up from the cup.|Three wisps of steam rise from the tea.',
    `
for (const x of [25, 45, 65]) {
  add(\`left: \${x}%; bottom: 95%; width: 8px; height: 50px; background: var(--ink); filter: blur(7px)\`)
    .animate({ opacity: [0, 0.5, 0], translate: ["0 20px", "8px -40px"] }, { duration: 3000, delay: x * 40, fill: "both", iterations: Infinity });
}`,
  ),
  r(
    'ding',
    'a ding|a sound|a bell|a chime|sound when it is done|a ding when it is ready|an alarm|a noise when the tea is ready|a beep|a bell sound at the end|audio|some sound',
    'A bell rings when the tea is ready.|You will hear three notes when the time is up.',
    `
document.addEventListener("ready", () => {
  const audio = new AudioContext();
  [659, 784, 1047].forEach((note, i) => {
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.frequency.value = note;
    gain.gain.setValueAtTime(0.3, i / 5);
    gain.gain.exponentialRampToValueAtTime(0.001, i / 5 + 1.5);
    tone.connect(gain).connect(audio.destination);
    tone.start(i / 5);
    tone.stop(i / 5 + 1.5);
  });
});`,
  ),
  r(
    'cat',
    'a cat|a kitty|a kitten|a black cat|a little cat|my cat|a cat behind the cup|a cute cat|a pet',
    'A cat peeks over the rim now and then.|There is a cat behind the cup. It comes and goes.',
    `
add("left: 28%; bottom: 99%; width: 70px; height: 46px; overflow: hidden")
  .append(add("inset: 0; background: #2b2523; color: gold; clip-path: polygon(8% 0, 30% 28%, 70% 28%, 92% 0, 100% 100%, 0 100%); text-align: center; font: bold 24px/56px serif", "• •"));
cup.lastChild.firstChild.animate({ translate: ["0 100%", "0 0", "0 0", "0 100%", "0 100%"] }, { duration: 7000, iterations: Infinity });`,
  ),
  r(
    'confetti',
    'confetti|a celebration|a party at the end|confetti when it is ready|confetti when the tea is done|fireworks|a little celebration at the end',
    'Confetti bursts out of the cup when the tea is ready.|The cup throws confetti when the time is up.',
    `
document.addEventListener("ready", () => {
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * 400 - 200;
    const y = Math.random() * -300;
    add(\`left: 50%; top: 0; width: 8px; height: 8px; background: hsl(\${i * 20} 80% 60%)\`)
      .animate({ translate: ["0 0", \`\${x}px \${y}px\`, \`\${x * 1.3}px 300px\`], opacity: [1, 1, 0] }, { duration: 2500, fill: "both", easing: "ease-out" });
  }
});`,
  ),
  r(
    'rain',
    'rain|some rain|rain in the background|a rainy day|falling rain|a rain effect|drizzle|rainy weather',
    'It is raining behind the cup.|Rain falls across the page.',
    `
for (let i = 0; i < 40; i++) {
  const drop = add(\`position: fixed; left: \${Math.random() * 100}%; top: -40px; width: 1px; height: 30px; background: var(--ink); opacity: 0.35\`);
  drop.animate({ translate: ["0 0", "-20px 110vh"] }, { duration: 700 + i * 15, delay: i * -90, iterations: Infinity });
}`,
  ),
  r(
    'snow',
    'snow|some snow|falling snow|snowflakes|a winter scene|snow in the background|a snowy day|a blizzard',
    'Snow drifts down the page.|It is snowing.',
    `
for (let i = 0; i < 40; i++) {
  const flake = add(\`position: fixed; left: \${Math.random() * 100}%; top: -10px; width: 7px; height: 7px; border-radius: 50%; background: white; box-shadow: 0 0 2px #0006\`);
  flake.animate({ translate: ["0 0", "30px 50vh", "0 110vh"] }, { duration: 6000 + i * 90, delay: i * -400, iterations: Infinity });
}`,
  ),
  r(
    'petals',
    'petals|cherry blossom|cherry blossoms|sakura|falling petals|falling flowers|some flowers|blossom|flower petals|pink petals',
    'Petals drift past the cup.|Cherry blossom falls across the page.',
    `
for (let i = 0; i < 18; i++) {
  const petal = add(\`position: fixed; left: \${Math.random() * 110}%; top: -20px; width: 14px; height: 11px; border-radius: 80% 0; background: pink\`);
  petal.animate({ translate: ["0 0", "-60px 55vh", "-20px 110vh"], rotate: ["0deg", "400deg"] }, { duration: 7000 + i * 200, delay: i * -700, iterations: Infinity });
}`,
  ),
  r(
    'boba',
    'boba|bubble tea|tapioca|tapioca pearls|pearls|some boba|bubbles in the tea|a straw|boba pearls|it a bubble tea',
    'The cup has tapioca pearls and a fat straw.|It is bubble tea now, straw included.',
    `
add("left: 60%; bottom: 30%; width: 14px; height: 130%; background: hotpink; rotate: 12deg; border-radius: 4px");
for (let i = 0; i < 11; i++) {
  add(\`left: \${24 + (i % 6) * 8.5}%; bottom: \${i < 6 ? 5 : 15}%; width: 15px; height: 15px; border-radius: 50%; background: #3a2018\`);
}`,
  ),
  r(
    'ice',
    'ice|ice cubes|some ice|iced tea|it iced|cold tea|it cold|ice in the cup|a few ice cubes',
    'Three ice cubes bob in the tea.|It is iced tea now.',
    `
for (const x of [15, 40, 62]) {
  add(\`left: \${x}%; top: 6%; width: 32px; height: 32px; border-radius: 8px; background: #dff4ffcc; border: 1px solid white; rotate: \${x}deg\`)
    .animate({ translate: ["0 0", "0 5px", "0 0"] }, { duration: 2000 + x * 20, iterations: Infinity });
}`,
  ),
  r(
    'lemon',
    'lemon|a lemon|a slice of lemon|a lemon slice|a citrus slice|some lemon|a wedge of lemon|citrus',
    'A slice of lemon sits on the rim.|There is a lemon slice on the cup.',
    `
add("left: -12%; top: -22%; width: 60px; height: 60px; border-radius: 50%; border: 5px solid gold; box-sizing: border-box; background: repeating-conic-gradient(#fff3a0 0 40deg, white 0 45deg)");`,
  ),
  r(
    'biscuit',
    'a biscuit|a cookie|biscuits|cookies|something to dunk|a snack|a chocolate chip cookie|a cookie on the side|something to eat',
    'There is a biscuit next to the cup.|A chocolate chip biscuit sits beside the cup.',
    `
const spots = [[30, 30], [65, 25], [50, 55], [25, 65], [72, 68]].map(([x, y]) => \`radial-gradient(circle at \${x}% \${y}%, #4a2c1a 4px, #0000 5px)\`);
add(\`right: 108%; bottom: -8%; width: 64px; height: 64px; border-radius: 50%; background: \${spots}, #d9a566; box-shadow: 0 4px 6px #0003\`);`,
  ),
  r(
    'stars',
    'stars|a starry sky|some stars|twinkling stars|a night sky|stars in the background|a sky full of stars',
    'Stars twinkle in the background.|There are stars behind the cup.',
    `
for (let i = 0; i < 50; i++) {
  add(\`position: fixed; left: \${Math.random() * 100}%; top: \${Math.random() * 100}%; width: 4px; height: 4px; border-radius: 50%; background: goldenrod\`)
    .animate({ opacity: [0.1, 1, 0.1] }, { duration: 1500 + i * 60, delay: i * -200, iterations: Infinity });
}`,
  ),
  r(
    'pause',
    'a pause button|pause|a way to pause|a stop button|a way to stop the timer|pausing|a button to pause it',
    'There is a pause button under Start.|You can pause the timer now.',
    `
const pause = document.createElement("button");
pause.textContent = "Pause";
pause.onclick = () => {
  clearInterval(timer);
  pause.textContent = pause.textContent == "Pause" ? "Resume" : "Pause";
  if (pause.textContent == "Pause") timer = setInterval(tick, 1000);
};
start.after(pause);`,
  ),
  r(
    'haiku',
    'a haiku|a poem|haikus|something to read while waiting|a poem under the button|some poetry|a short poem|a verse',
    'There is a haiku under the button.|A short poem keeps you company while it steeps.',
    `
const haiku = document.createElement("p");
haiku.style.cssText = "text-align: center; font-style: italic; line-height: 1.6; white-space: pre-line";
haiku.textContent = "Leaves let go slowly.\\nThe water learns their color.\\nNothing else to do.";
start.after(haiku);`,
  ),
  r(
    'keys',
    'keyboard shortcuts|a keyboard shortcut|a shortcut|the space bar to start|start with the space bar|a hotkey|keyboard support|space to start',
    'The space bar starts the timer.|Press space to start the timer.',
    `
document.addEventListener("keydown", (e) => {
  if (e.key == " " && e.target == document.body) start.click();
});`,
  ),
];
