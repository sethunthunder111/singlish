import { convert } from "./convert.ts";

const typed = document.getElementById("typed") as HTMLInputElement;
const word = document.getElementById("word")!;
const steps = document.getElementById("steps")!;

function sinhala(tag: string, text: string) {
  const element = document.createElement(tag);
  element.lang = "si";
  element.textContent = text;
  return element;
}

/** Makes the word as large as fits on one line. */
function fit() {
  word.style.fontSize = "";
  const largest = parseFloat(getComputedStyle(word).fontSize);
  const scale = Math.min(1, word.clientWidth / word.scrollWidth);
  word.style.fontSize = `${Math.max(28, Math.floor(largest * scale))}px`;
}

function update() {
  word.textContent = convert(typed.value) || "\u00A0";
  fit();

  // The last word again, one key at a time.
  const last = typed.value.trimEnd().split(" ").at(-1)!;
  steps.replaceChildren(
    ...Array.from(last.slice(0, 14), (key, index) => {
      const item = document.createElement("li");
      const pressed = document.createElement("kbd");
      pressed.textContent = key;
      item.append(pressed, sinhala("span", convert(last.slice(0, index + 1))));
      return item;
    }),
  );
}

const rules: [keys: string, says: string][] = [
  ["k ka kaa ki", "A consonant is silent until a vowel follows."],
  ["tha Tha na Na", "Capitals are usually the stronger sound."],
  ["\\ga \\dha \\da Ba", "The nasal letters."],
  ["k+ra k+ru kY k*Sha", "Joined letters."],
];

for (const [keys, says] of rules) {
  const term = document.createElement("dt");
  for (const key of keys.split(" ")) {
    const pair = document.createElement("span");
    const latin = document.createElement("kbd");
    latin.textContent = key;
    pair.append(sinhala("b", convert(key)), latin);
    term.append(pair);
  }
  const description = document.createElement("dd");
  description.textContent = says;
  document.getElementById("rules")!.append(term, description);
}

typed.addEventListener("input", update);
addEventListener("resize", fit);
document.fonts.addEventListener("loadingdone", fit);
update();
