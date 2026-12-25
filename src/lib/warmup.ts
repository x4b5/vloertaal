import type { Lesson } from '../content/types';
import { isMixLesson } from '../content/review';
import { REVIEW_FIRST_ABOVE } from './pace';
import { type Cards, dailyLesson, dailySentenceIds, dailyWordIds, dueIds } from './spaced';

/**
 * The warm-up at the start of a new lesson (Xavier, 25 December 2026): a few words and one sentence
 * of earlier lessons, about a minute and a half, before the first new word. Only when many words
 * wait (more than REVIEW_FIRST_ABOVE, as "Extra ronde" first on the home): the learner who takes a
 * new lesson anyway then still meets the old words. In the simulation (tests/warmup.test.ts) such a
 * learner had only 4 in 10 words right on three later days.
 *
 * The cards move as in today's review (lib/spaced.ts applyReview). The answers do not count in the
 * lesson's result, nor for its pace: they say nothing about how hard this lesson was.
 */
export const WARM_WORDS = 4;

/** The cards of a warm-up, with their boxes (these decide the kind of question, so a stopped lesson keeps them: lib/resume.ts). */
export type WarmBoxes = Record<string, number>;

/** The warm-up of this lesson today, or undefined: not many words waiting, or no lesson of new words. */
export function warmUpFor(lesson: Lesson, cards: Cards, today: string): WarmBoxes | undefined {
  if (lesson.steps?.length || lesson.repeat || isMixLesson(lesson)) return undefined;
  if (dueIds(cards, today).length <= REVIEW_FIRST_ABOVE) return undefined;
  const own = new Set([...lesson.words, ...lesson.sentences].map((x) => x.id));
  const ids = [...dailyWordIds(cards, today, WARM_WORDS), ...dailySentenceIds(cards, today).slice(0, 1)].filter((id) => !own.has(id));
  return ids.length ? Object.fromEntries(ids.map((id) => [id, cards[id].box])) : undefined;
}

/** Its words and sentence, as a small review (lib/exercises.ts warmUpExercises). */
export function warmUpLesson(boxes: WarmBoxes): Lesson {
  return dailyLesson(Object.keys(boxes), Object.fromEntries(Object.entries(boxes).map(([id, box]) => [id, { box, due: '' }])));
}
