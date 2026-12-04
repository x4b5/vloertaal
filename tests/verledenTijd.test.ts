import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LessonPlayer } from '../src/components/LessonPlayer';
import { allCountriesTaalUnits } from '../src/content/curriculum';
import { PAST_LINES, pastId, pastIds, pastLine } from '../src/content/patterns';
import { isMixLesson } from '../src/content/review';
import { mainLessons } from '../src/content/sectors';
import type { Lesson, Sentence } from '../src/content/types';
import { getHelpLanguage, helpLanguageSources } from '../src/i18n/all';
import { checkTiles, sentenceOrders, tokenize } from '../src/lib/answers';
import { buildLesson, pastExercise, pastSource, pastSteps, PROGRESSION, unitIndexOf, type Exercise } from '../src/lib/exercises';
import { createRng } from '../src/lib/random';

/* "Zeg dat het klaar is" (docs/verleden-tijd.md): a course line said as done, "heb" or "ben" in
 * place 2 and the verb at the end, in the second half of the path. */

const lessonsOf = () => allCountriesTaalUnits().flatMap((u) => u.lessons);
const linesOf = (l: Lesson): Sentence[] => [...l.sentences, ...(l.dialogues ?? []).flatMap((d) => [d.prompt, d.reply])];
const builds = (xs: Exercise[]) => xs.filter((e): e is Extract<Exercise, { kind: 'build' }> => e.kind === 'build');
const teaching = mainLessons(undefined, 'taal').filter((l) => !isMixLesson(l));
const low = (xs: string[]) => xs.map((w) => w.toLowerCase());

describe('"Zeg dat het klaar is": the lines (src/content/patterns.ts)', () => {
  const lines = new Map(lessonsOf().flatMap(linesOf).map((s) => [s.id, s]));

  it('only lines the course has: its words without the verb, "heb" or "ben" second, the done form last', () => {
    expect(PAST_LINES.length).toBeGreaterThanOrEqual(12);
    expect(new Set(PAST_LINES.map((p) => p.id)).size).toBe(PAST_LINES.length);
    for (const p of PAST_LINES) {
      const src = lines.get(p.id);
      expect(src, p.id).toBeDefined();
      const from = low(tokenize(src!.nl));
      const to = low(tokenize(p.nl));
      // The verb's words stand in the course line; the line is a plain statement with "Ik".
      for (const v of p.verb) expect(from, `${p.id} ${v}`).toContain(v);
      expect(from[0], p.id).toBe('ik');
      expect(from[1], p.id).toBe(p.verb[0]);
      // "heb" or "ben" in place 2, the done form at the end: one word that was not in the line.
      expect(['heb', 'ben'], p.id).toContain(to[1]);
      const done = to.at(-1)!;
      expect(from, p.id).not.toContain(done);
      // Every other word as in the course line, nothing new.
      const rest = from.filter((w) => !p.verb.includes(w));
      expect([...to.slice(0, 1), ...to.slice(2, -1)].sort(), p.id).toEqual([...rest].sort());
      // Another right order: the same words.
      for (const alt of p.alt ?? []) expect(low(tokenize(alt)).sort(), p.id).toEqual([...to].sort());
      expect(p.nl.endsWith('.'), p.id).toBe(true);
      expect(p.en.trim(), p.id).not.toBe('');
    }
  });

  it('has both kinds: "heb" for most, "ben" for a few', () => {
    const aux = PAST_LINES.map((p) => low(tokenize(p.nl))[1]);
    expect(aux.filter((a) => a === 'heb').length).toBeGreaterThan(aux.filter((a) => a === 'ben').length);
    expect(aux.filter((a) => a === 'ben').length).toBeGreaterThanOrEqual(2);
  });

  it('a line is found by its id, and has an id of its own', () => {
    expect(pastLine('s.handover.1')?.nl).toBe('Ik heb mijn plek opgeruimd.');
    expect(pastLine('s.nothing')).toBeUndefined();
    expect(pastId('s.handover.1')).toBe('s.handover.1.past');
    expect(pastIds).toHaveLength(PAST_LINES.length);
  });

  it('every help language translates every line said as done', () => {
    for (const lang of helpLanguageSources) {
      if (lang.code === 'nl') continue;
      for (const id of pastIds) expect(lang.gloss[id], `${lang.code} ${id}`).toBeTruthy();
    }
  });
});

describe('"Zeg dat het klaar is" in the lessons (PROGRESSION.past)', () => {
  it('starts with "Zet het vooraan", in the second half of the path; a lesson gets one of the two', () => {
    expect(PROGRESSION.past).toBe(PROGRESSION.front);
    let pasts = 0;
    let fronts = 0;
    for (const l of teaching) {
      const at = unitIndexOf(l);
      const ex = buildLesson(l, { review: false, seed: 5, speak: true });
      const p = builds(ex).filter((b) => b.past);
      const f = builds(ex).filter((b) => b.front);
      if (at < PROGRESSION.past) { expect(p, l.id).toHaveLength(0); continue; }
      expect(p.length + f.length, l.id).toBe(1);
      pasts += p.length;
      fronts += f.length;
    }
    // Both come often enough to learn from.
    expect(pasts).toBeGreaterThan(5);
    expect(fronts).toBeGreaterThan(5);
  });

  it('a lesson with a line of its own said as done gets that one', () => {
    const own = teaching.find((l) => l.id === 'l.observing')!;
    expect(unitIndexOf(own)).toBeGreaterThanOrEqual(PROGRESSION.past);
    const ex = buildLesson(own, { review: false, seed: 1, speak: true });
    expect(builds(ex).find((b) => b.past)?.sentence.id).toBe('s.observing.3.past');
  });

  it('uses a line met before on the path, the same each time; its own id and meaning', () => {
    const order = mainLessons(undefined, 'taal');
    for (const l of teaching.filter((x) => unitIndexOf(x) >= PROGRESSION.past)) {
      const src = pastSource(l);
      if (!src) continue;
      const here = order.findIndex((x) => x.id === l.id);
      const where = order.findIndex((x) => linesOf(x).some((s) => s.id === src.line.id));
      expect(where, l.id).toBeGreaterThanOrEqual(0);
      expect(where, l.id).toBeLessThanOrEqual(here);
      expect(pastSource(l)!.line.id).toBe(src.line.id);
      const ex = pastExercise(src, l, createRng(1));
      if (ex.kind !== 'build') throw new Error('not a build');
      expect(ex.sentence.id).toBe(pastId(src.line.id));
      expect(ex.sentence.nl).toBe(src.past.nl);
      expect(ex.sentence.en).toBe(src.past.en);
      expect(ex.past).toEqual({ nl: src.line.nl, verb: src.past.verb });
    }
  });

  it('three words for each place, "heb" beside "ben" and the old verb beside its done form', () => {
    const l = lessonsOf().find((x) => x.id === 'l.handover')!;
    const src = { line: l.sentences.find((s) => s.id === 's.handover.1')!, past: pastLine('s.handover.1')! };
    const ex = pastExercise(src, l, createRng(4));
    if (ex.kind !== 'build') throw new Error('not a build');
    for (const salt of [0, 1, 2]) {
      const steps = pastSteps(ex.sentence.nl, ex.tiles, ex.past!, salt);
      const words = tokenize(ex.sentence.nl);
      steps.forEach((s, i) => {
        expect(s.length).toBeLessThanOrEqual(3);
        expect(new Set(low(s)).size).toBe(s.length);
        expect(low(s)).toContain(words[i].toLowerCase());
      });
      expect(low(steps[1])).toEqual(expect.arrayContaining(['heb', 'ben']));
      expect(low(steps.at(-1)!)).toEqual(expect.arrayContaining(['opgeruimd', 'ruim']));
    }
    // The done line is right, the line as it was is not.
    expect(checkTiles(tokenize('Ik heb mijn plek opgeruimd.'), ex.sentence)).toBe(true);
    expect(checkTiles(tokenize('Ik ruim mijn plek op.'), ex.sentence)).toBe(false);
  });

  it('another right order is right too', () => {
    const p = pastLine('s.privacy.2')!;
    const sentence = { nl: p.nl, alt: p.alt };
    expect(sentenceOrders(sentence)).toHaveLength(2);
    expect(checkTiles(tokenize('Ik heb het doorgegeven aan de verpleegkundige.'), sentence)).toBe(true);
  });

  it('draws: the line with its verb marked, the prompt, three tiles with a speaker each', () => {
    const l = lessonsOf().find((x) => x.id === 'l.handover')!;
    const src = { line: l.sentences.find((s) => s.id === 's.handover.1')!, past: pastLine('s.handover.1')! };
    const ex = pastExercise(src, l, createRng(4));
    const html = renderToStaticMarkup(createElement(LessonPlayer, { lesson: l, review: false, lang: getHelpLanguage('pl'), exercises: [ex], startAt: 0, onQuit: () => {}, onFinish: () => {} }));
    expect(html).toContain('<mark class="build-front-mark">ruim</mark>');
    expect(html).toContain('<mark class="build-front-mark">op</mark>');
    expect(html).toContain('Gotowe! Powiedz, że to już zrobione');
    // The meaning of the done line, in the help language.
    expect(html).toMatch(/Posprzątałem swoje miejsce\.|Posprzątałam swoje miejsce\.|Moje miejsce jest posprzątane\./);
    expect(html.match(/class="tile tile-with-say/g)).toHaveLength(3);
    expect(html.match(/class="tile-say"/g)).toHaveLength(3);
  });
});
