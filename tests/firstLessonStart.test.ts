import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BuildExercise, TipCard } from '../src/components/Exercises';
import { cultureTips } from '../src/content/culture';
import { units } from '../src/content/curriculum';
import { gloss } from '../src/i18n';
import { helpLanguages } from '../src/i18n/all';
import { sentences } from '../src/lib/dutch';
import { buildLesson, FIRST_LESSON_ID, type Exercise } from '../src/lib/exercises';

/** What a test with a beginner showed (23 December 2026): lesson 1 asked and told too much at once. */
type Build = Extract<Exercise, { kind: 'build' }>;
const builds = (id: string, review = false) => {
  const lesson = units.flatMap((u) => u.lessons).find((l) => l.id === id)!;
  return buildLesson(lesson, { seed: 7, review }).filter((e): e is Build => e.kind === 'build');
};
const props = { lang: undefined, locked: false, onAnswer: () => {} };

describe('the first sentence of the course', () => {
  it('is the first lesson, and only its first sentence is shown before it is built', () => {
    expect(units[0].lessons[0].id).toBe(FIRST_LESSON_ID);
    expect(builds(FIRST_LESSON_ID).map((b) => Boolean(b.preview))).toEqual([true, false, false]);
    expect(builds(units[0].lessons[1].id).some((b) => b.preview)).toBe(false);
  });

  it('not when the lesson is repeated', () => {
    expect(builds(FIRST_LESSON_ID, true).some((b) => b.preview)).toBe(false);
  });

  it('shows the whole sentence with its meaning, and no words to tap yet', () => {
    const [ex] = builds(FIRST_LESSON_ID);
    const seen = renderToStaticMarkup(createElement(BuildExercise, { ex, ...props }));
    expect(seen).toContain('Hello, I am new.');
    expect(seen).toContain('build-preview');
    expect(seen).not.toContain('tile-bank');
    expect(renderToStaticMarkup(createElement(BuildExercise, { ex: { ...ex, preview: undefined }, ...props }))).toContain('tile-bank');
  });
});

describe('the first tip, "Jij" or "u"', () => {
  const tip = cultureTips.find((t) => t.id === 'c.je')!;
  it('shows one sentence, the others under "More explanation"', () => {
    const html = renderToStaticMarkup(createElement(TipCard, { ex: { kind: 'tip', tip, part: 'read' }, ...props }));
    const [open, more] = html.split('<details');
    const [one, ...rest] = sentences(tip.body).map((s) => s.replace(/["']/g, '').slice(-20));
    const plain = (s: string) => s.replace(/<[^>]*>/g, '').replace(/&quot;|["']/g, '');
    expect(plain(open)).toContain(one);
    for (const s of rest) { expect(plain(open)).not.toContain(s); expect(plain(more)).toContain(s); }
  });

  it('has the same sentences in every help language, so the cut is right everywhere', () => {
    const n = sentences(tip.body).length;
    for (const lang of helpLanguages) expect(sentences(gloss('c.je.b', tip.body, lang).help ?? '').length, lang.code).toBe(n);
  });
});
