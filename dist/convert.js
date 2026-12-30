/**
 * Singlish (Sinhala typed with English letters) to Sinhala Unicode.
 *
 * convert() is a pure function. It never remembers anything between calls, so
 * to support typing, backspacing or editing mid-word, just call it again with
 * the whole text.
 *
 * To change what a key types, change the tables. The code below them only
 * knows how a syllable is put together.
 */
/** Hal kirīma: silences the "a" that every Sinhala consonant carries. */
const HAL = "\u0DCA";
/** Zero width joiner: asks the font to join two letters, as in ක්‍ෂ. */
const ZWJ = "\u200D";
/** Text between these stays English. The spaces are part of the markers. */
export const ENGLISH_START = "<-- ";
export const ENGLISH_END = " -->";
const CONSONANTS = {
    k: "ක", K: "ඛ", g: "ග", G: "ඝ", "\\g": "ඟ",
    c: "ස", ch: "ච", Ch: "ඡ", j: "ජ", z: "ඣ", x: "ඤ", X: "ඥ",
    t: "ට", T: "ඨ", d: "ඩ", D: "ඪ", "\\d": "ඬ", N: "ණ",
    th: "ත", Th: "ථ", dh: "ද", Dh: "ධ", "\\dh": "ඳ", n: "න",
    p: "ප", P: "ඵ", b: "බ", bh: "භ", B: "ඹ", m: "ම",
    y: "ය", r: "ර", l: "ල", L: "ළ", v: "ව", w: "ව",
    s: "ස", sh: "ශ", Sh: "ෂ", h: "හ", f: "ෆ",
};
/** Singlish: [vowel on its own, sign added to a consonant] */
const VOWELS = {
    a: ["අ", ""], aa: ["ආ", "ා"], ae: ["ඇ", "ැ"], aee: ["ඈ", "ෑ"],
    i: ["ඉ", "ි"], ii: ["ඊ", "ී"], u: ["උ", "ු"], uu: ["ඌ", "ූ"],
    e: ["එ", "ෙ"], ee: ["ඒ", "ේ"], ai: ["ඓ", "ෛ"],
    o: ["ඔ", "ො"], oo: ["ඕ", "ෝ"], au: ["ඖ", "ෞ"],
};
/** Everything that types the same thing wherever it appears. */
const SYMBOLS = {
    "\\n": "ං", "\\\\n": "ඃ", "\\r": "ඍ", "\\\\r": "ඎ", "]": "ඏ", "]]": "ඐ",
    "@": "ර" + HAL + ZWJ, // repaya, the small r above the next letter
    "*": ZWJ,
    // A backslash types nothing. It splits keys that would combine: t\ha is ට්හ.
    "\\": "", "\\\\": "",
    // Letter names, handy for initials.
    A: "ඒ", C: "සී", E: "ඊ", F: "එෆ්", H: "එච්", I: "අයි", J: "ජේ", M: "එම්",
    O: "ඕ", q: "කිවු", Q: "කිවු", R: "ආර්", S: "එස්", U: "යූ", V: "වී", W: "ඩබ්",
    Z: "ං",
    "'": "‘", "`": "’", '"': "“", "~": "”",
};
/** The longest key of `table` found in `text` at `at`, or "" if there is none. */
function match(table, text, at) {
    for (let length = 3; length > 0; length--) {
        const key = text.slice(at, at + length);
        if (key.length === length && Object.hasOwn(table, key))
            return key;
    }
    return "";
}
/** Converts Singlish to Sinhala. Text inside <-- these --> is kept as it is. */
export function convert(text) {
    let out = "";
    let at = 0;
    const vowelSign = () => {
        const key = match(VOWELS, text, at);
        at += key.length;
        return VOWELS[key]?.[1];
    };
    /** Types whatever belongs to the consonant that was just added to `out`. */
    const finishConsonant = () => {
        if (text.startsWith("+ruu", at)) {
            out += "ෲ";
            at += 4;
        }
        else if (text.startsWith("+ru", at)) {
            out += "ෘ";
            at += 3;
        }
        else if (text.startsWith("+r", at)) {
            out += HAL + ZWJ + "ර"; // rakaransaya, the r stroke below the letter
            at += 2;
            finishConsonant();
        }
        else if (text[at] === "+") {
            at += 1; // k+ is ක with no vowel and no hal
        }
        else if (text[at] !== "Y") {
            out += vowelSign() ?? HAL;
        }
    };
    while (at < text.length) {
        if (text.startsWith(ENGLISH_START, at)) {
            // An unfinished English part runs to the end, so it stays English while typing.
            const end = text.indexOf(ENGLISH_END, at + ENGLISH_START.length - 1);
            out += text.slice(at + ENGLISH_START.length, end < 0 ? undefined : end);
            at = end < 0 ? text.length : end + ENGLISH_END.length;
            continue;
        }
        if (text[at] === "Y") {
            out += HAL + ZWJ + "ය"; // yansaya, the y stroke after a letter
            at += 1;
            // Y is already "ya", so Ya and Yaa are both the long යා.
            if (match(VOWELS, text, at) === "a") {
                out += "ා";
                at += 1;
            }
            else {
                out += vowelSign() ?? "";
            }
            continue;
        }
        const consonant = match(CONSONANTS, text, at);
        const symbol = match(SYMBOLS, text, at);
        if (consonant.length > symbol.length) {
            out += CONSONANTS[consonant];
            at += consonant.length;
            finishConsonant();
            continue;
        }
        if (symbol) {
            out += SYMBOLS[symbol];
            at += symbol.length;
            continue;
        }
        const vowel = match(VOWELS, text, at);
        out += VOWELS[vowel]?.[0] ?? text[at];
        at += vowel.length || 1;
    }
    return out;
}
