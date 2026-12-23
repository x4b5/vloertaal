import type { Progress } from './progress';

/**
 * "Het verhaal" (src/content/verhaal.ts): which part, and when. One new part a day, after the first
 * lesson or "Herhaal vandaag" of that day, in the language course; the next one the next day the
 * learner practises. The first part comes on the second day of practising. A day off costs nothing: the story waits where it was.
 *
 * Kept in the progress (`story`): how many parts were read, and the day it last came by. "Later"
 * only notes the day, so the same part is offered again on the next day of practising.
 */
export interface StoryPlace {
  /** Parts read, 0 to STORY_PARTS. */
  n: number;
  /** The day a part was read or put off (YYYY-MM-DD). */
  day: string;
}

/** The parts there are (VERHAAL.length; a number here, so the start file does not carry the story). */
export const STORY_PARTS = 10;

/** The part to offer today, or undefined: the story is finished, or it came by today already. */
export function storyDue(p: Pick<Progress, 'story' | 'lastDay'>, today: string): number | undefined {
  const { n, day } = p.story ?? { n: 0, day: '' };
  // Not on the first day of practising (the owner, 23 December 2026): after the very first lesson it
  // took ten taps to reach lesson 2. `p` is the progress before the lesson that was just finished.
  if (!n && (!p.lastDay || p.lastDay === today)) return undefined;
  return n < STORY_PARTS && day !== today ? n + 1 : undefined;
}

/** Part `n` was read to its end today. (One read again later changes nothing.) */
export function storyRead<P extends Pick<Progress, 'story'>>(p: P, n: number, today: string): P {
  return n === (p.story?.n ?? 0) + 1 ? { ...p, story: { n, day: today } } : p;
}

/** "Later": not again today. */
export function storyLater<P extends Pick<Progress, 'story'>>(p: P, today: string): P {
  return { ...p, story: { n: p.story?.n ?? 0, day: today } };
}
