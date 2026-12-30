import { convert, ENGLISH_END, ENGLISH_START } from "./convert.ts";

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const input = find<HTMLTextAreaElement>("input");
const output = find<HTMLTextAreaElement>("output");
const language = find("language");
const copy = find<HTMLButtonElement>("copy");
const DRAFT = "singlish-draft";

function update() {
  const atEnd = output.scrollTop + output.clientHeight >= output.scrollHeight - 4;
  output.value = convert(input.value);
  if (atEnd) output.scrollTop = output.scrollHeight;
  copy.disabled = !output.value;
  try {
    localStorage.setItem(DRAFT, input.value);
  } catch {
    // Storage is off or full. Typing still works, the draft just isn't kept.
  }
}

/** Is the cursor inside an English part? */
function inEnglish(): boolean {
  const before = input.value.slice(0, input.selectionStart);
  return before.lastIndexOf(ENGLISH_START) > before.lastIndexOf(ENGLISH_END);
}

function showLanguage() {
  language.firstElementChild!.textContent = inEnglish() ? "Typing English" : "Typing Sinhala";
}

/** Types at the cursor. execCommand is old, but it is what keeps Ctrl+Z working. */
function type(text: string) {
  input.focus();
  document.execCommand("insertText", false, text);
}

function switchLanguage() {
  const { selectionStart: start, selectionEnd: end, value } = input;
  if (!inEnglish()) {
    const selected = value.slice(start, end);
    type(ENGLISH_START + selected + (selected && ENGLISH_END));
    return;
  }
  const rest = value.slice(end);
  const close = rest.indexOf(ENGLISH_END);
  const open = rest.indexOf(ENGLISH_START);
  if (close >= 0 && (open < 0 || close < open)) {
    // Already closed further on, so step over the end of it.
    input.focus();
    input.selectionStart = input.selectionEnd = end + close + ENGLISH_END.length;
    showLanguage();
  } else {
    type(ENGLISH_END + " ");
  }
}

/** Fills a row of keys. `example` is the text shown in Sinhala on each one. */
function addKeys(id: string, keys: string, example = (key: string) => key) {
  for (const key of keys.split(" ")) {
    const button = document.createElement("button");
    const letter = document.createElement("span");
    letter.lang = "si";
    letter.textContent = convert(example(key));
    const singlish = document.createElement("kbd");
    singlish.textContent = key;
    button.type = "button";
    button.append(letter, singlish);
    button.addEventListener("click", () => type(key));
    find(id).append(button);
  }
}

addKeys("vowels", "a aa ae aee i ii u uu e ee ai o oo au");
addKeys(
  "letters",
  "ka Ka ga Ga \\ga cha Cha ja za xa Xa ta Ta da Da \\da Na tha Tha dha Dha \\dha na pa Pa ba bha Ba ma ya ra la va sha Sha sa ha La fa",
);
addKeys("special", "\\n \\\\n \\r \\\\r ] ]]");
addKeys("special", "+ra +ru +ruu Y *Sha", (key) => "k" + key);
addKeys("special", "@", (key) => key + "ma");

input.addEventListener("input", update);
document.addEventListener("selectionchange", showLanguage);
input.addEventListener("input", showLanguage);
language.addEventListener("click", switchLanguage);

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "e") {
    event.preventDefault();
    switchLanguage();
  }
});

find("clear").addEventListener("click", () => {
  input.focus();
  input.select();
  document.execCommand("delete"); // Ctrl+Z brings it back
});

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    copy.textContent = "Copied";
  } catch {
    output.select();
    copy.textContent = "Press Ctrl+C";
  }
  setTimeout(() => (copy.textContent = "Copy"), 1500);
});

try {
  input.value = localStorage.getItem(DRAFT) ?? "";
} catch {
  // No storage, no draft.
}
update();
showLanguage();
