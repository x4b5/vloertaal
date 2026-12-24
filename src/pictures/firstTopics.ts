import { unitOfLesson } from '../content/courses';

/**
 * The topics whose word pictures are in the small first file (./wordsFirst.ts): the ones every route
 * begins with (src/content/curriculum.ts).
 */
export const FIRST_PICTURE_TOPICS: readonly string[] = ['u.firstday', 'u.basis', 'u.help'];

const inFirst = (lessonId: string): boolean => {
  const unit = unitOfLesson(lessonId);
  // Not a lesson of a topic (today's review): it asks words of the finished lessons.
  return !unit || FIRST_PICTURE_TOPICS.includes(unit.id);
};

/**
 * The first file is enough for this learner now: every lesson they finished, and the one they open,
 * is of the first topics. Anyone further on waits for all the pictures, as their screens show them.
 */
export function firstPicturesEnough(completed: Record<string, unknown>, openLesson?: string): boolean {
  return (!openLesson || inFirst(openLesson)) && Object.keys(completed).every(inFirst);
}
