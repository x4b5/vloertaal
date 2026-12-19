import { describe, expect, it } from 'vitest';
import { addPoints, comboOf, DAY_GOAL_STEPS, dayGoalDone, SFEER, sfeerOf, withSfeer, dayPoints, finishPlayLesson, levelOf, levelShare, PERFECT_BONUS, playOn, pointsFor } from '../src/lib/play';

/** "Spelmodus" (src/lib/play.ts): the owner's choice of 22 November 2026. */
describe('the game mode', () => {
  it('is on unless Kalm is chosen (Spel is the standard since 23 November 2026)', () => {
    expect(playOn({})).toBe(true);
    expect(playOn({ calm: 'off' })).toBe(true);
    expect(playOn({ calm: 'on' })).toBe(false);
  });

  it('points: 10 a right answer, ×2 from 3 in a row, ×3 from 5; "almost" half; a mistake takes nothing', () => {
    expect([1, 2, 3, 4, 5, 9].map(comboOf)).toEqual([1, 1, 2, 2, 3, 3]);
    expect(pointsFor(1, true)).toBe(10);
    expect(pointsFor(3, true)).toBe(20);
    expect(pointsFor(6, true)).toBe(30);
    expect(pointsFor(3, true, true)).toBe(10);
    expect(pointsFor(0, false)).toBe(0);
    expect(addPoints({ playPoints: 40 }, 25)).toEqual({ playPoints: 65 });
    expect(addPoints({}, 0)).toEqual({});
  });

});

/** More game (the owner, 23 November 2026): levels, today's goal, a perfect lesson (the toolbox went on 12 December 2026). */
describe('the game mode: more game', () => {
  it('levels by all points: Starter 0, Leerling 150 ... Expert 2200, then an Expert star every 1000', () => {
    expect(levelOf(0)).toMatchObject({ n: 1, stars: 0, from: 0, to: 150 });
    expect(levelOf(149).n).toBe(1);
    expect(levelOf(150)).toMatchObject({ n: 2, from: 150, to: 400 });
    expect(levelOf(2200)).toMatchObject({ n: 6, stars: 1, from: 2200, to: 3200 });
    expect(levelOf(3300)).toMatchObject({ n: 7, stars: 2, from: 3200, to: 4200 });
    expect(levelShare(275)).toBeCloseTo(0.5);
  });

  it('a finished lesson: a bonus without mistakes, today\'s points, the next tool, a new level', () => {
    const { next, outcome } = finishPlayLesson({ playPoints: 100, playDay: { day: '2026-11-23', points: 60 } }, 70, true, '2026-11-23');
    // (A lesson was finished earlier that day: the day's goal was reached then, not now.)
    expect(outcome).toMatchObject({ points: 120, perfect: true, all: 220, dayGoal: false });
    expect('tool' in outcome).toBe(false);
    expect(outcome.levelUp?.n).toBe(2);
    expect(next).toEqual({ playPoints: 220, playDay: { day: '2026-11-23', points: 180 }, playLessons: 1 });
    // Another day: today's points start again; the goal is reached once a day.
    const later = finishPlayLesson(next, 30, false, '2026-11-24');
    // The day's goal is one lesson or the review (19 December 2026), not points: the first of a new day reaches it.
    expect(later.outcome).toMatchObject({ points: 30, perfect: false, dayGoal: true });
    expect(later.outcome.levelUp).toBeUndefined();
    expect(dayPoints(later.next, '2026-11-24')).toBe(30);
    expect(finishPlayLesson({ playDay: { day: '2026-11-24', points: 120 } }, 40, false, '2026-11-24').outcome.dayGoal).toBe(false);
  });

  it('the day\'s goal: one lesson or the review, the same in both tracks, whatever its points', () => {
    expect(DAY_GOAL_STEPS).toBe(1);
    // A 5-minute rules lesson (40 points) and a language lesson (300) both reach it.
    expect(finishPlayLesson({}, 40, false, '2026-12-19').outcome.dayGoal).toBe(true);
    expect(finishPlayLesson({}, 300, false, '2026-12-19').outcome.dayGoal).toBe(true);
    // A lesson with only mistakes counts the same (a mistake stays safe).
    const none = finishPlayLesson({}, 0, false, '2026-12-19');
    expect(none.outcome.dayGoal).toBe(true);
    expect(dayGoalDone(none.next, '2026-12-19')).toBe(true);
    expect(dayGoalDone(none.next, '2026-12-20')).toBe(false);
    // Reached once a day: the second lesson does not say it again.
    expect(finishPlayLesson(none.next, 50, false, '2026-12-19').outcome.dayGoal).toBe(false);
  });

  it('puts no tool in a box any more (the owner, 12 December 2026: the toolbox is gone)', () => {
    const { outcome, next } = finishPlayLesson({ playLessons: 3 }, 10, false, '2026-11-23');
    expect('tool' in outcome).toBe(false);
    expect(next.playLessons).toBe(4);
  });
});

/** "Sfeer" (the owner, 23 November 2026): Kalm, Standaard, Spel as one setting over calm and play. */
describe('Sfeer: Kalm or Spel', () => {
  it('reads the mood from the calm screen, so old progress keeps its choice', () => {
    expect(sfeerOf({})).toBe('game');
    expect(sfeerOf({ calm: 'off' })).toBe('game');
    expect(sfeerOf({ calm: 'on' })).toBe('calm');
  });

  it('two choices, Spel first; each choice reads back as itself', () => {
    expect(SFEER).toEqual(['game', 'calm']);
    for (const s of SFEER) expect(sfeerOf(withSfeer({ calm: 'on' }, s))).toBe(s);
    expect(withSfeer({ calm: 'on' }, 'game')).toEqual({ calm: 'off' });
    expect(withSfeer({}, 'calm')).toEqual({ calm: 'on' });
  });
});

describe('no toolbox (the owner, 12 December 2026: "ik zie niet wat de toegevoegde waarde is")', () => {
  it('has no page in the settings', async () => {
    const menu = await import('../src/lib/settingsMenu');
    expect(JSON.stringify(menu)).not.toContain('toolbox');
  });
});
