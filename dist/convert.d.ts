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
/** Text between these stays English. The spaces are part of the markers. */
export declare const ENGLISH_START = "<-- ";
export declare const ENGLISH_END = " -->";
/** Converts Singlish to Sinhala. Text inside <-- these --> is kept as it is. */
export declare function convert(text: string): string;
