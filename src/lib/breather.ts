import type { Exercise } from './exercises';
import { stepsMinutes } from './lessonTime';

/**
 * The rest halfway "Herhaal vandaag" (22 December 2026): first all of today's words and its two
 * sentences to build (these before the rest since 25 December 2026: after it, who stopped here
 * hardly ever saw a sentence again), then a choice: go on with the chats, or done for today. A small start is
 * easy to begin on a day with little time, and the words are what spaced repetition is about. Who
 * stops here has done today's review: the day counts, the streak goes on, a word answered wrong is
 * due again tomorrow, and a card that was not asked simply stays due.
 *
 * Only in the language course: the review of the work rules is six questions at most.
 */

/** Fewer words than this is no round of its own. */
export const BREATHER_WORDS_MIN = 4;
/** With fewer steps after the words, stopping would save nothing worth a question. */
export const BREATHER_REST_MIN = 3;
/** About how long the words and the sentences take (12 to 20 seconds a word, 30 a sentence; src/lib/lessonTime.ts). */
export const BREATHER_MINUTES = 3;

// (The ear training, a choice of two pictures, comes after the rest: it is not one of today's words.)
const isWordStep = (ex: Exercise) => ex.kind === 'meaning' || (ex.kind === 'dutch' && ex.ear === undefined) || ex.kind === 'listen' || ex.kind === 'type';
const isFirstPart = (ex: Exercise) => isWordStep(ex) || ex.kind === 'build';

export interface Breather {
  /** The step the rest comes before: the first one after the last word or sentence. */
  at: number;
  /** About how many minutes the steps from there take. */
  minutes: number;
}

/** Where the review rests, or null when it is too short for it. */
export function breatherIn(steps: readonly Exercise[]): Breather | null {
  const at = steps.reduce((last, ex, i) => (isFirstPart(ex) ? i + 1 : last), 0);
  if (steps.filter(isWordStep).length < BREATHER_WORDS_MIN || steps.length - at < BREATHER_REST_MIN) return null;
  return { at, minutes: stepsMinutes(steps.slice(at)) };
}

/** Does a review of `due` cards start with a round of words and sentences that ends in the rest (the home card says how short it is)? */
export const breatherLikely = (due: number): boolean => due >= BREATHER_WORDS_MIN;
