/**
 * Word by word light (the owner's request, 17 November 2026): while a Dutch line is said, the word
 * being said lights up, so a learner can say it along.
 *
 * This file is the arithmetic only. It knows no card, no screen and no sound: give it a text and how
 * long that text sounds, and it says when each word starts and ends. Every place that shows a Dutch
 * line can use it. A recording has no time per word, so the time is shared out by how many beats
 * each word has: a short word ("de") gets less than a long one ("proeftijd"), and a word before a
 * comma or full stop stays lit a little longer, because the voice pauses there.
 */

import { tokenize } from './answers';

/** One word of a line, with the moment (in ms from the start of the sound) it is said. */
export interface WordTime {
  /** The word as written, punctuation kept ("contract?"). */
  readonly text: string;
  readonly start: number;
  readonly end: number;
}

/** A run of vowels is one beat: ij and oe and aa count once ("mijn" 1, "proeftijd" 2). */
const VOWEL_RUN = /[aeiouyáàâäéèêëíìîïóòôöúùûü]+/giu;

/** A word before one of these is followed by a pause of the voice. */
const PAUSE_AFTER = /[,.;:!?…]$/u;

/** How long that pause is, in beats (a word is at least one beat), for guessing a line's length. */
const PAUSE_BEATS = 0.5;

/**
 * The pauses as the recordings really make them (1 December 2026, fitted on 1800 lines of Daniel
 * and Thijmen measured by scripts/voices/word-times.py, checked on Hans): a breath after a comma is
 * about two beats, after a full stop or question mark inside a line about one and a half. With the
 * old half beat for both, a word started on average 131 ms off; with these 78 ms (Hans: 152 → 87).
 */
const COMMA_BEATS = 2;
const STOP_BEATS = 1.5;
const COMMA_AFTER = /[,;:]$/u;

/** A recording ends with a little silence after its last word: this long, at most 15% of the line. */
const TAIL_MS = 200;

/** The beats of one word: its vowel runs (at least 1, so "3" and "st" count) plus the pause after it. */
function beatsOf(word: string, comma = PAUSE_BEATS, stop = PAUSE_BEATS): number {
  const runs = word.match(VOWEL_RUN)?.length ?? 0;
  return Math.max(1, runs) + (!PAUSE_AFTER.test(word) ? 0 : COMMA_AFTER.test(word) ? comma : stop);
}

/** The words of a line, as they are lit: split on spaces, punctuation kept on the word. */
export function wordsOf(text: string): readonly string[] {
  return text.split(/\s+/u).filter(Boolean);
}

/** One beat in ms, when nothing reports how long a line sounds (the phone's voice at its calm rate). */
const BEAT_MS = 300;

/** The turtle is this much slower than that. */
const SLOW_FACTOR = 1.7;

/**
 * About how long a line sounds, in ms, when nothing says (the phone's own voice reports no length,
 * a recording does: src/lib/clipTime.ts). A guess, so the light still moves along.
 */
export function guessMs(text: string, slow: boolean): number {
  const beats = wordsOf(text).reduce((sum, word) => sum + beatsOf(word), 0);
  return beats * BEAT_MS * (slow ? SLOW_FACTOR : 1);
}

/**
 * When each word of `text` is said, if the whole line sounds `totalMs`. Words follow each other
 * without a gap, the first starts at 0 and the last ends at `totalMs`. An empty line has no words.
 */
export function wordTimes(text: string, totalMs: number): readonly WordTime[] {
  const words = wordsOf(text);
  if (!words.length) return [];
  const beats = words.map((word) => beatsOf(word, COMMA_BEATS, STOP_BEATS));
  const all = beats.reduce((sum, b) => sum + b, 0);
  // The words are shared out over the line without its closing silence; the last word stays lit through it.
  const perBeat = (totalMs - Math.min(TAIL_MS, totalMs * 0.15)) / all;
  let before = 0;
  return words.map((word, i) => {
    const start = before * perBeat;
    before += beats[i];
    // The last word ends exactly at the total (no rounding drift).
    const end = i === words.length - 1 ? totalMs : before * perBeat;
    return { text: word, start, end };
  });
}

/** Per word [startMs, endMs] in a recording as made (rate 1): public/audio-el/<voice>/word-times.json. */
export type MeasuredPairs = readonly (readonly number[])[];

/**
 * When each word of `text` is said, from the times measured in the recording itself
 * (scripts/voices/word-times.py, 30 November 2026: the guess above lit "ik" of "Hallo, ik ben nieuw."
 * a quarter of a second early, because the voice breathes after the comma). A word stays lit through
 * the breath after it, until the next word starts, so the light never flickers off mid-line.
 * `rate`: the speed the recording plays at (0.5 is half as fast, so every moment twice as late).
 * Undefined when the pairs do not fit the line (another number of words, or broken numbers):
 * then the light guesses, as before.
 */
export function measuredWordTimes(text: string, pairs: MeasuredPairs, rate: number): readonly WordTime[] | undefined {
  const words = wordsOf(text);
  if (!words.length || pairs.length !== words.length || !(rate > 0)) return undefined;
  const starts = pairs.map((p) => p[0]);
  const last = pairs[pairs.length - 1][1];
  const sound = [...starts, last];
  const numbers = pairs.every((p) => p.length === 2 && p.every((ms) => Number.isFinite(ms) && ms >= 0));
  const fine = numbers && sound.every((ms, i) => i === 0 || ms >= sound[i - 1]);
  if (!fine) return undefined;
  return words.map((word, i) => ({ text: word, start: starts[i] / rate, end: sound[i + 1] / rate }));
}

/**
 * Do the tiles of a built sentence (written without punctuation: src/lib/answers.ts tokenize) follow
 * the words of the line that is said, one for one? Then the lit word of the line is the tile at the
 * same place. Another order of the same words (an `alt`), another number of words, or a lone sign in
 * the line (it counts as a word here but is no tile) do not match: then nothing lights, rather than
 * the wrong tile.
 */
export function tilesMatchLine(tiles: readonly string[], line: string): boolean {
  const own = tokenize(line);
  return tiles.length > 0
    && wordsOf(line).length === tiles.length
    && own.length === tiles.length
    && own.every((word, i) => word === tiles[i]);
}

/** The index of the word that is said at `ms`, or -1 before the first word and after the last. */
export function wordAt(times: readonly WordTime[], ms: number): number {
  return times.findIndex((w) => ms >= w.start && ms < w.end);
}
