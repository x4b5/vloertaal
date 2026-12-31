import type { SayingNow } from './audio';
import { spokenMs } from './clipTime';
import { guessMs, wordsOf, wordTimes } from './wordLight';

/**
 * The talking mouth of the cast follows the syllables (Xavier, 23 December 2026: at "ja" Bram's mouth
 * went on and on): one opening per syllable, in the shape of its vowel, within the time that word sounds.
 * 0 closed, 1 a little open (e, i), 2 wide open (a), 3 round (o, u): TalkFrame in src/components/Faces.tsx.
 */
export type MouthShape = 0 | 1 | 2 | 3;

/** The mouth is open for this part of a syllable; then it closes, so two syllables are two movements. */
const OPEN_PART = 0.65;

/** One shape per syllable: every run of vowels ("ij" and "ieuw" are one; "ë" and "ï" start a new one). */
export function syllableShapes(word: string): MouthShape[] {
  const runs = word.toLowerCase().match(/[ëï]?[aeiouyáéíóúèàêöü]+|[ëï]/g) ?? ['e'];
  return runs.map((v) => (/^[aáà]+$/.test(v) ? 2 : /[ouóúöü]/.test(v) ? 3 : 1));
}

/** The mouth `ms` into a line whose words sound at `times` (start and end in ms). */
export function mouthShapeAt(words: readonly string[], times: readonly (readonly number[])[], ms: number): MouthShape {
  const i = times.findIndex(([start, end]) => ms >= start && ms < end);
  if (i < 0) return 0;
  const shapes = syllableShapes(words[i]);
  const at = ((ms - times[i][0]) / (times[i][1] - times[i][0])) * shapes.length;
  return at % 1 < OPEN_PART ? shapes[Math.floor(at)] : 0;
}

/** The mouth for the line that sounds now: by its recording's clock and measured words, else by a guess. */
export function mouthNow(text: string, now: SayingNow): MouthShape {
  if (now.loading) return 0;
  const { clip } = now;
  const words = wordsOf(text);
  const ms = clip?.position?.() ?? performance.now() - (clip?.at ?? now.at);
  const times = clip?.measured?.length === words.length
    ? clip.measured.map((p) => p.map((t) => t / clip.rate))
    : wordTimes(text, clip ? spokenMs(clip.seconds, clip.rate) : guessMs(text, now.slow) / now.speed).map((w) => [w.start, w.end]);
  return mouthShapeAt(words, times, ms);
}
