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
// Take 17 (27 December 2026): words the voice acted out or misread, now cut from a line ("hoesten").
const TILE_TAKE: Record<string, number> = { wc: 8, de: 16, we: 10, hoesten: 17, lachen: 17, juf: 17, echo: 17, vuil: 17 };
/**
 * A tile cut from a short line (the owner, 12 December 2026): on its own the voice says "de" as the
 * letter "dee", as a drawn-out "duh", or cut off; "we" as the English "wee". So the voice says a
 * plain line that starts with the word ("De man.", "We gaan."), and the recording keeps the sound
 * up to where the next word starts (ElevenLabs gives each letter's time), with a short fade out.
 * The phone's own voice still gets ALONE.
 */
// "de" since take 16 (the owner, 23 December 2026: cut from "De tas." and stretched it was still not
// right: a long hum, then a vowel the "t" cut off): the voice says a few lines about the word and ends
// with "De." on its own, said whole, with the dull vowel and a falling tone. Only that last word is
// kept (`last`), as it was said: nothing is stretched.
const RECORD_CUT: Record<string, { line: string; last?: boolean }> = {
  de: { line: 'Is het de, of is het het? Het is de koe. De... koe. De.', last: true },
  we: { line: 'We gaan.' },
  // On their own (checked with a phoneme model, 27 December 2026): "hoesten." was a cough, "lachen." a
  // laugh, "juf." became "juffrouw", "echo." and "vuil." could not be made out.
  hoesten: { line: 'Het woord is: hoesten.', last: true },
  lachen: { line: 'Het woord is: lachen.', last: true },
  juf: { line: 'Het woord is: juf.', last: true },
  echo: { line: 'Het woord is: echo.', last: true },
  vuil: { line: 'Het woord is: vuil.', last: true },
};

/**
 * How a clip is recorded: the text the voice says, and for a cut tile either the letter where the kept
 * sound ends at the latest (`cutAt`: the first letter of the next word) or the letter where it starts
 * (`cutFrom`: the last word), each as its index in `say`.
 */
export function recordAs(text: string): { say: string; cutAt?: number; cutFrom?: number } {
  const cut = RECORD_CUT[text.trim().toLowerCase()];
  if (!cut) return { say: sayAs(text) };
  return cut.last ? { say: cut.line, cutFrom: cut.line.lastIndexOf(' ') + 1 } : { say: cut.line, cutAt: cut.line.indexOf(' ') + 1 };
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

/** "NL-Alert" was said as "NL streepje alert", and "bso" as one word (27 December 2026). Also in lower
 *  case: the tiles are "nl-alert" and "bso". Not "bee-es-oo": the voices made that "beezo". */
const SPELLED: [RegExp, string][] = [
  [/\bnl-alert\b/gi, 'en-el alert'],
  [/\bbso\b/gi, 'BSO'],
];
const HAS_SPELLED = /\b(nl-alert|bso)\b/i;

/** "app" → "epp", "appen" → "eppen", "groepsapp" → "groepsepp": always the double p, so the
 *  e stays short and "ep." is never read as the short form of "episode" (the owner heard the word and
 *  the sentences said wrong, 10 November 2026). Times,
 *  amounts and the signs of a sum are said as words too (src/lib/sayNumbers.ts). */
export function sayAs(text: string): string {
  const alone = ALONE[text.trim().toLowerCase()];
  if (alone) return alone;
  // "ID" (identity card) is said letter by letter: "ie-dee"; so is "cao" ("cee-aa-oo", the owner,
  // 5 November 2026: the voices said it as one word).
  return SPELLED.reduce((t, [from, to]) => t.replace(from, to), sayNumbers(text)).replace(/\bID\b/g, 'ie-dee').replace(LETTERS_ALL, (m) => LETTERS[m]).replace(/\bcao('s)?\b/gi, (_m, s: string | undefined) => `cee-aa-oo${s ? "'s" : ''}`).replace(APP, (_m, pre: string | undefined, end: string | undefined) => {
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
/** Every line with NL-Alert (take 17) or bso (take 18: take 17 said "beezo"). See SPELLED. */
export const SPELLED_TAKE = 17;
export const BSO_TAKE = 18;
const HAS_APP = /\b(groeps|vertaal)?app(en|e|je|jes|t|te|s)?\b/i;
export function minTake(text: string): number {
  const tile = text.trim().toLowerCase();
  if (ALONE[tile] || REDO.has(tile)) return TILE_TAKE[tile] ?? ALONE_TAKE;
  if (TILE_TAKE[tile]) return TILE_TAKE[tile];
  if (HAS_LETTERS.test(text)) return LETTERS_TAKE;
  if (HAS_SPELLED.test(text)) return /\bbso\b/i.test(text) ? BSO_TAKE : SPELLED_TAKE;
  if (HAS_APP.test(text)) return APP_TAKE;
  return /\bcao('s)?\b/i.test(text) ? CAO_TAKE : 0;
}
