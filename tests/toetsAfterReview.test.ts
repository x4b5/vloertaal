import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { completeLesson, emptyProgress } from '../src/lib/progress';
import { toetsLater, toetsOffer } from '../src/lib/toets';

/**
 * "Wat ken je al?" after "Herhaal vandaag" (the UX round, 19 December 2026): on day 2 the home is
 * full (the review, the next lesson, "Ander onderwerp"), so the test's line under the lesson had no
 * room and the start test never came. Now it follows the review's result, as one question.
 */
const app = readFileSync('src/App.tsx', 'utf8');
const day = (d: number) => new Date(2026, 11, d, 12);

describe('the test after today\'s review', () => {
  it('on day 2, after lesson 1, the start test is due; "Later" puts it off', () => {
    const p = completeLesson(emptyProgress, 'l.greet', 1, false, day(1));
    expect(toetsOffer(p, day(2))).toBe('instap');
    expect(toetsOffer(toetsLater(p, 'instap', day(2)), day(2))).toBeNull();
  });

  it('a finished review remembers the due test; the end of the screens after it offers it', () => {
    expect(app).toMatch(/toetsAfterReview\.current = daily \? toetsOffer\(played\?\.next \?\? next, now\) : null;/);
    // Only while it is still due (not answered meanwhile), no other question was answered today and no "Welkom terug" waits.
    expect(app).toMatch(/if \(toets && stopped === null && !askedToday\(dayKey\(new Date\(\)\)\) && toetsOffer\(progress, new Date\(\)\) === toets\) \{ replace\(\{ name: 'toets-offer', moment: toets \}\); return; \}/);
    // Left another way (the phone's Back to the home): forgotten.
    expect(app).toMatch(/toRoute\.current = false; toetsAfterReview\.current = null;/);
  });
});
