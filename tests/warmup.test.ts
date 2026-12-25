import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LessonPlayer } from '../src/components/LessonPlayer';
import { teachingLessons } from '../src/content/curriculum';
import { mainLessons } from '../src/content/sectors';
import { isMixLesson, mixLessonFor } from '../src/content/review';
import { units } from '../src/content/curriculum';
import { getHelpLanguage, registerPack } from '../src/i18n';
import plPack from '../src/i18n/packs/pl';
import { buildLesson, warmUpLength } from '../src/lib/exercises';
import { REVIEW_FIRST_ABOVE } from '../src/lib/pace';
import { createRng } from '../src/lib/random';
import { kindsOf, makeSave, parseSave } from '../src/lib/resume';
import { addDays, addLessonSentences, addLessonWords, applyReview, dailyIds, dueIds, isBuildCard, isSentenceCard, type Cards } from '../src/lib/spaced';
import { WARM_WORDS, warmUpFor, warmUpLesson } from '../src/lib/warmup';

/** The warm-up at the start of a new lesson (src/lib/warmup.ts; Xavier, 25 December 2026). */
registerPack(plPack);
const TODAY = '2026-12-25';
const old = teachingLessons.slice(0, 6);
const next = teachingLessons[8];
const box = (n: number): Cards => ({
  ...Object.fromEntries(old.flatMap((l) => l.words).slice(0, n).map((w, i) => [w.id, { box: 1 + (i % 5), due: addDays(TODAY, -i) }])),
  ...Object.fromEntries(old.flatMap((l) => l.sentences).slice(0, 3).map((s) => [s.id, { box: 1, due: TODAY }])),
});
const many = box(REVIEW_FIRST_ABOVE + 1);

describe('the warm-up at the start of a new lesson', () => {
  it('only with many words waiting, and only in a lesson of new words', () => {
    expect(warmUpFor(next, box(REVIEW_FIRST_ABOVE), TODAY)).toBeUndefined();
    expect(warmUpFor(next, {}, TODAY)).toBeUndefined();
    expect(warmUpFor(next, many, TODAY)).toBeDefined();
    expect(warmUpFor(mixLessonFor(units[0], units, {}), many, TODAY)).toBeUndefined();
  });

  it('is four words and one sentence that are due, none of the lesson itself', () => {
    const ids = Object.keys(warmUpFor(next, many, TODAY)!);
    expect(ids.filter((id) => !isSentenceCard(id))).toHaveLength(WARM_WORDS);
    expect(ids.filter(isBuildCard)).toHaveLength(1);
    for (const id of ids) expect(many[id].due <= TODAY).toBe(true);
    const own = new Set(old[0].words.map((w) => w.id));
    expect(Object.keys(warmUpFor(old[0], many, TODAY) ?? {}).some((id) => own.has(id))).toBe(false);
  });

  it('comes before the lesson, which stays exactly the same', () => {
    const warm = warmUpLesson(warmUpFor(next, many, TODAY)!);
    for (const opts of [{}, { quiet: true }, { nonLatin: true }, { speak: true, recorded: () => true }]) {
      const o = { review: false, seed: 5, ...opts };
      const list = buildLesson(next, { ...o, warm });
      expect(warmUpLength(warm)).toBe(WARM_WORDS + 1);
      expect(list.slice(warmUpLength(warm))).toEqual(buildLesson(next, o));
      expect(list[WARM_WORDS].kind).toBe('build');
      if ('quiet' in opts) expect(list.slice(0, WARM_WORDS).some((e) => e.kind === 'listen' || e.kind === 'type')).toBe(false);
    }
  });

  it('says on screen that it is from an earlier lesson, not on the lesson itself', () => {
    const html = (startAt: number) => renderToStaticMarkup(createElement(LessonPlayer, { lesson: next, review: false, startAt, warm: warmUpFor(next, many, TODAY), lang: getHelpLanguage('pl'), onQuit: () => {}, onFinish: () => {} }));
    expect(html(0)).toContain('Uit een eerdere les');
    expect(html(WARM_WORDS)).toContain('Uit een eerdere les');
    expect(html(WARM_WORDS + 1)).not.toContain('Uit een eerdere les');
  });

  it('a stopped lesson goes on with the same warm-up, also when the cards moved', () => {
    const warm = warmUpFor(next, many, TODAY)!;
    const initial = buildLesson(next, { review: false, seed: 5, warm: warmUpLesson(warm) });
    const save = makeSave({ lessonId: next.id, review: false, quiet: false, seed: 5, initial, queue: initial, index: 3, right: 0, total: 0, words: {}, run: 0, misses: 0, now: 1, warm })!;
    const back = parseSave(JSON.parse(JSON.stringify(save)))!;
    expect(kindsOf(buildLesson(next, { review: false, seed: back.seed, warm: warmUpLesson(back.warm!) }))).toBe(save.kinds);
    expect(parseSave({ ...save, warm: 'x' })!.warm).toBeUndefined();
  });

  it('a learner who always takes the next lesson has more old words and sentences back', () => {
    /** 8 weeks, 3 sessions a week: today's review, then always a new lesson (every answer 85% right). */
    const run = (warmUp: boolean) => {
      const rng = createRng(7);
      const order = mainLessons('logistics', 'taal').filter((l) => !isMixLesson(l));
      let cards: Cards = {};
      let n = 0;
      const back = new Map<string, number>();
      const review = (ids: string[], today: string) => {
        const results = Object.fromEntries(ids.map((id) => [id, rng() < 0.85]));
        for (const id of ids) back.set(id, (back.get(id) ?? 0) + 1);
        cards = applyReview(cards, results, today, ids);
      };
      for (let d = 0; d < 56; d++) {
        if (![0, 2, 4].includes(d % 7)) continue;
        const today = addDays('2026-01-05', d);
        review(dailyIds(cards, today), today);
        const lesson = order[n++];
        const warm = warmUp ? warmUpFor(lesson, cards, today) : undefined;
        if (warm) review(Object.keys(warm), today);
        const results = Object.fromEntries([...lesson.words, ...lesson.sentences].map((x) => [x.id, true]));
        cards = addLessonSentences(addLessonWords(cards, lesson.words, results, today), lesson.sentences, results, today);
      }
      const count = (keep: (id: string) => boolean) => [...back].filter(([id]) => keep(id)).reduce((a, [, k]) => a + k, 0);
      return { words: count((id) => !isSentenceCard(id)), sentences: count(isBuildCard), due: dueIds(cards, addDays('2026-01-05', 56)).length };
    };
    const without = run(false);
    const withIt = run(true);
    expect(withIt.words).toBeGreaterThan(1.25 * without.words);
    expect(withIt.sentences).toBeGreaterThan(1.25 * without.sentences);
    expect(withIt.due).toBeLessThan(without.due);
  });
});
