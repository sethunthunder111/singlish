import { expect, test } from "bun:test";
import { convert } from "../src/convert.ts";

// What easysinhalaunicode.com gave for the same input on 30 December 2026:
// one line of Singlish, the line it became, then a blank line.
const recorded = (await Bun.file(new URL("original.txt", import.meta.url)).text())
  .trimEnd()
  .split("\n\n")
  .map((pair) => pair.split("\n") as [string, string]);

test.each(recorded)("matches the original: %s", (singlish, sinhala) => {
  expect(convert(singlish)).toBe(sinhala);
});

// Here the original gives broken text, so this converter differs on purpose.
test.each([
  // singlish, the original, this converter
  ["k+r", "ක+ර", "ක්‍ර්"],
  ["k+rai", "ක්‍රඉ", "ක්‍රෛ"],
  ["k+rau", "ක්‍රඋ", "ක්‍රෞ"],
  ["kYi", "ක්‍යඉ", "ක්‍යි"],
  ["kYii", "ක්‍යඊ", "ක්‍යී"],
  ["kYae", "ක්‍යාඑ", "ක්‍යැ"],
  ["kYaee", "ක්‍යාඒ", "ක්‍යෑ"],
  ["kYai", "ක්‍යාඉ", "ක්‍යෛ"],
  ["kYau", "ක්‍යාඋ", "ක්‍යෞ"],
  ["vidYaava", "විඩ්‍යාඅව", "විඩ්‍යාව"],
])("fixes %s", (singlish, original, fixed) => {
  expect(convert(singlish)).toBe(fixed);
  expect(fixed).not.toBe(original);
});

test("keeps marked text in English", () => {
  expect(convert("mama <-- Bun use --> karanavaa")).toBe("මම Bun use කරනවා");
  expect(convert("mama <-- still typing")).toBe("මම still typing");
  expect(convert("ka <-- --> ka")).toBe("ක  ක");
  expect(convert("ka <--ka--> ka")).toBe("ක <--ක--> ක");
});

test("leaves everything else alone", () => {
  expect(convert("")).toBe("");
  expect(convert("අම්මා\n\t123 😀 中")).toBe("අම්මා\n\t123 😀 中");
  expect(convert("constructor")).not.toContain("function");
});
