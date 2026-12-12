import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DutchExercise, MeaningExercise, OPTIONS_HOLD_MS } from '../src/components/Exercises';
import { findLesson } from '../src/content/curriculum';
import { getHelpLanguage } from '../src/i18n/all';
import type { Exercise } from '../src/lib/exercises';

/*
 * "Which one is …?" (the owner, 12 December 2026): the options come a moment after the question,
 * so it is read first. Their place is kept meanwhile (invisible, no tap); then they fade in.
 */
const [helm, handschoenen, hesje] = findLesson('l.gear')!.lesson.words;
const pl = getHelpLanguage('pl');
const noop = () => {};
const which = (locked: boolean) => {
  const ex: Extract<Exercise, { kind: 'dutch' }> = { kind: 'dutch', word: helm, options: [helm, handschoenen, hesje], textOnly: true };
  return renderToStaticMarkup(createElement(DutchExercise, { ex, lang: pl, locked, onAnswer: noop }));
};
const choices = (html: string) => /<div class="choices [^"]*"[^>]*>/.exec(html)?.[0] ?? '';

describe('the options of "Which one is …?" wait for the question', () => {
  it('are held back at first: invisible to eye and screen reader, their place kept', () => {
    const tag = choices(which(false));
    expect(tag).toContain('choices-held');
    expect(tag).toContain('aria-hidden="true"');
  });

  it('wait about a second: long enough to read the question, not so long the learner waits', () => {
    expect(OPTIONS_HOLD_MS).toBeGreaterThanOrEqual(800);
    expect(OPTIONS_HOLD_MS).toBeLessThanOrEqual(2000);
  });

  it('are there at once when the answer is there already', () => {
    expect(choices(which(true))).not.toContain('choices-held');
  });

  it('only there: other questions show their options as before', () => {
    const ex: Extract<Exercise, { kind: 'meaning' }> = { kind: 'meaning', word: helm, options: [helm, handschoenen, hesje] };
    expect(choices(renderToStaticMarkup(createElement(MeaningExercise, { ex, lang: pl, locked: false, onAnswer: noop })))).not.toContain('choices-held');
  });

  it('keep their place while they wait (opacity, never display: none), then come in softly', () => {
    const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
    const held = /\.choices\.choices-held\s*\{([^}]*)\}/.exec(css)?.[1] ?? '';
    expect(held).toMatch(/opacity:\s*0/);
    expect(held).toMatch(/pointer-events:\s*none/);
    expect(held).not.toMatch(/display|visibility/);
    expect(css).toMatch(/\.choices\.choices-came\s*\{[^}]*animation:/);
  });
});
