import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BuildExercise } from '../src/components/Exercises';
import { teachingLessons } from '../src/content/curriculum';
import { tokenize } from '../src/lib/answers';
import { createRng } from '../src/lib/random';
import { frontExercise, frontSource } from '../src/lib/exercises';

/*
 * "Zet het vooraan": the marked word(s) stand at the front of the line from the start (the owner,
 * 12 December 2026: "Eerst" first makes it clearer that the sentence starts with it). What is left
 * to build is the rest, the verb second.
 */
const answerLine = (html: string) => html.slice(html.indexOf('class="answer-line'), html.indexOf('tile-bank'));

describe('"Zet het vooraan": the front words already placed', () => {
  it('shows the marked words as placed tiles in the answer line, for every such exercise', () => {
    let some = 0;
    for (const l of teachingLessons) {
      const src = frontSource(l);
      if (!src) continue;
      const ex = frontExercise(src, l, createRng(1));
      if (ex.kind !== 'build' || !ex.front) continue;
      some++;
      const html = renderToStaticMarkup(createElement(BuildExercise as never, { ex, locked: false, onAnswer: () => {} } as never));
      const line = answerLine(html);
      const placed = [...line.matchAll(/class="tile tile-placed tile-hear tile-given"[^>]*>([^<]+)</g)].map((m) => m[1].replace(/­/g, ''));
      expect(placed, `${l.id}: ${ex.sentence.nl}`).toEqual(tokenize(ex.sentence.nl).slice(0, tokenize(ex.front.phrase).length));
    }
    expect(some).toBeGreaterThan(10);
  });
});

describe('a placed word says itself on a tap (the owner, 20 December 2026)', () => {
  it('each placed word is a button with that word, a speaker for the tap counter (tile-hear), not an answer', () => {
    let some = 0;
    for (const l of teachingLessons) {
      const src = frontSource(l);
      if (!src) continue;
      const ex = frontExercise(src, l, createRng(1));
      if (ex.kind !== 'build' || !ex.front) continue;
      some++;
      const line = answerLine(renderToStaticMarkup(createElement(BuildExercise as never, { ex, locked: false, onAnswer: () => {} } as never)));
      const buttons = [...line.matchAll(/<button type="button" lang="nl" class="tile tile-placed tile-hear[^"]*"[^>]*>([^<]+)</g)].map((m) => m[1].replace(/­/g, ''));
      expect(buttons, `${l.id}`).toEqual(tokenize(ex.sentence.nl).slice(0, tokenize(ex.front.phrase).length));
    }
    expect(some).toBeGreaterThan(10);
    const counter = readFileSync(new URL('../scripts/max3/count.cjs', import.meta.url), 'utf8');
    expect(counter).toMatch(/SPEAKER_CLS = [^\n]*\|tile-hear\|/);
  });
});
