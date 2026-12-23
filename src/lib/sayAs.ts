/**
 * How a Dutch line is pronounced where its spelling would mislead a voice: "app" is said like
 * the English word ("epp": a short e), not as the Dutch letters a-p-p. The app always shows the written
 * text; only what a voice is given changes. Used for the recorded clips (scripts/list-clips.ts:
 * the clip's `say`) and for the phone's own voice (src/lib/audio.ts).
 */
import { sayNumbers } from './sayNumbers';

// A tile (one word on its own) that a voice says wrong as it is written (the owner, 8 November
// 2026): "tot." was read as the abbreviation "total"; "wc" and "digid" are spelled out.
// "de" on its own was said as the letter, "dee" (the owner, 9 December 2026): it is "duh", with
// the short, dull vowel of "de man".
const ALONE: Record<string, string> = { tot: 'tot!', wc: 'wee cee', digid: 'die-gie-dee', de: 'duh' };
// A tile fixed again later gets a higher take: "wee-cee" still came out English (take 7); "duh"
// came out as a long, disapproving "Duhhh" (the owner, 12 December 2026): take 10 cuts "de" and
// "we" from a short line (RECORD_CUT).
const TILE_TAKE: Record<string, number> = { wc: 8, de: 15, we: 10 };
/**
 * A tile cut from a short line (the owner, 12 December 2026): on its own the voice says "de" as the
 * letter "dee", as a drawn-out "duh", or cut off; "we" as the English "wee". So the voice says a
 * plain line that starts with the word ("De man.", "We gaan."), and the recording keeps the sound
 * up to where the next word starts (ElevenLabs gives each letter's time), with a short fade out.
 * The phone's own voice still gets ALONE.
 */
// "De tas." since take 11: cut before "man" the "m" was still heard ("de ma", the owner, 12 December
// 2026); a "t" starts with a moment of silence, and the cut is made at the first silence after the
// word. "de" is then stretched to 0.43 s of sound (the owner chose that length of three; take 13:
// a fixed factor gave each recording another length).
// Take 15 (the owner, 23 December 2026: "de" is still not right): that stretch made the hum before the
// d as long as the vowel, and the "t" cut the vowel off. "de" now comes from a line the voice already
// has ("de boor"), with only its vowel made longer: scripts/voices/tile-de.py. What is recorded here
// is a first version for a new voice: run that script after it.
const RECORD_CUT: Record<string, { line: string; length?: number }> = {
  de: { line: 'De tas.', length: 0.43 },
  we: { line: 'We gaan.' },
};

/**
 * How a clip is recorded: the text the voice says; for a cut tile the letter where the kept sound
 * ends at the latest (the first letter of the next word, its index in `say`) and, when set, the
 * length in seconds its sound is stretched to (never shortened; pitch kept).
 */
export function recordAs(text: string): { say: string; cutAt?: number; length?: number } {
  const cut = RECORD_CUT[text.trim().toLowerCase()];
  if (!cut) return { say: sayAs(text) };
  return { say: cut.line, cutAt: cut.line.indexOf(' ') + 1, ...(cut.length ? { length: cut.length } : {}) };
}
// Tiles whose recording came out wrong by chance ("ben", or English "trap"): recorded again as
// they are written (the owner listened, 8 November 2026).
const REDO = new Set(['ben', 'heb', 'per', 'trap', 'band']);

const APP = /\b(groeps|vertaal)?app(en|e|je|jes|t|te|s)?\b/gi;

/**
 * Abbreviations said letter by letter, with the Dutch names of the letters (the owner, 21 December
 * 2026: "Ik wil WW aanvragen" was said "double u double u", the English name of the W). Only the
 * capitals: "or" and "ww" in lower case are other words.
 */
const LETTERS: Record<string, string> = { WW: 'wee-wee', UWV: 'uu-wee-vee', OR: 'oo-er' };
const HAS_LETTERS = /\b(WW|UWV|OR)\b/;
const LETTERS_ALL = /\b(WW|UWV|OR)\b/g;

/** "app" → "epp", "appen" → "eppen", "groepsapp" → "groepsepp": always the double p, so the
 *  e stays short and "ep." is never read as the short form of "episode" (the owner heard the word and
 *  the sentences said wrong, 10 November 2026). Times,
 *  amounts and the signs of a sum are said as words too (src/lib/sayNumbers.ts). */
export function sayAs(text: string): string {
  const alone = ALONE[text.trim().toLowerCase()];
  if (alone) return alone;
  // "ID" (identity card) is said letter by letter: "ie-dee"; so is "cao" ("cee-aa-oo", the owner,
  // 5 November 2026: the voices said it as one word).
  return sayNumbers(text).replace(/\bID\b/g, 'ie-dee').replace(LETTERS_ALL, (m) => LETTERS[m]).replace(/\bcao('s)?\b/gi, (_m, s: string | undefined) => `cee-aa-oo${s ? "'s" : ''}`).replace(APP, (_m, pre: string | undefined, end: string | undefined) => {
    return `${pre ?? ''}epp${end ?? ''}`;
  });
}

/**
 * The take a recording of this text needs at least, where an older take is known to be said
 * wrong: "cao" was said as one word before 5 November 2026 (take 5 says "cee-aa-oo"). An older
 * clip of such a text is not played (src/lib/audio.ts): the phone says it right until the new
 * recording is there. scripts/list-clips.ts gives these clips the same take, so the next recording
 * round makes them again. 0: any take will do.
 */
export const CAO_TAKE = 5;
/** Take 7: the tiles in ALONE and REDO, said wrong before 8 November 2026 ("tot." → "total"), now
 *  recorded with the language set to Dutch and without the context line (scripts/voices/elevenlabs.mjs). */
export const ALONE_TAKE = 7;
/** Take 9: every line with "app". Take 4 said "ep." (read as "episode"), and was made before the
 *  voices were told to speak Dutch (take 7, 8 November 2026): the owner heard it said wrong in the
 *  word and in the sentences (10 November 2026). Older clips stop playing; the phone says "epp". */
export const APP_TAKE = 9;
/** Take 14: every line with WW, UWV or OR (LETTERS): said with the English letter names before
 *  21 December 2026 ("double u"). Older clips stop playing; the phone says "wee-wee". */
export const LETTERS_TAKE = 14;
const HAS_APP = /\b(groeps|vertaal)?app(en|e|je|jes|t|te|s)?\b/i;
export function minTake(text: string): number {
  const tile = text.trim().toLowerCase();
  if (ALONE[tile] || REDO.has(tile)) return TILE_TAKE[tile] ?? ALONE_TAKE;
  if (TILE_TAKE[tile]) return TILE_TAKE[tile];
  if (HAS_LETTERS.test(text)) return LETTERS_TAKE;
  if (HAS_APP.test(text)) return APP_TAKE;
  return /\bcao('s)?\b/i.test(text) ? CAO_TAKE : 0;
}
