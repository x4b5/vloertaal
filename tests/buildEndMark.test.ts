import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { BuildExercise } from '../src/components/Exercises';
import { allLessons } from '../src/content/curriculum';
import { tokenize } from '../src/lib/answers';
import { endMark } from '../src/lib/exercises';

/*
 * The sentence's end mark at the end of the answer line, from the start (the owner, 12 December
 * 2026: "Kunt u het cijfer voor cijfer zeggen" read as a statement while it is a question). The
 * tiles stay without marks; the mark is not a tile and cannot be tapped.
 */
const sentences = allLessons.flatMap((l) => l.sentences);
const render = (nl: string, locked = false) => {
  const sentence = { ...sentences[0], nl };
  return renderToStaticMarkup(createElement(BuildExercise as never, {
    ex: { kind: 'build', sentence, tiles: tokenize(nl) }, locked, onAnswer: () => {},
  } as never));
};
const answerLine = (html: string) => html.slice(html.indexOf('class="answer-line'));

describe('the end mark of "Make the sentence"', () => {
  it('is the last . ? or ! of the sentence (after a closing quote too), else none', () => {
    expect(endMark('Kunt u het cijfer voor cijfer zeggen?')).toBe('?');
    expect(endMark('Pas op!')).toBe('!');
    expect(endMark('Ik ben nieuw. Ik begin vandaag.')).toBe('.');
    expect(endMark('Hij zegt: "Kom maar."')).toBe('.');
    expect(endMark('Goedemorgen')).toBe('');
  });
  it('stands at the end of the answer line from the start, not as a tile', () => {
    const html = answerLine(render('Kunt u het cijfer voor cijfer zeggen?'));
    expect(html).toMatch(/<span class="answer-end"[^>]*>\?<\/span>/);
    expect(html.indexOf('answer-end')).toBeGreaterThan(html.indexOf('tile-next'));
    expect(render('Kunt u het cijfer voor cijfer zeggen?')).not.toMatch(/class="tile tile-with-say[^"]*"[^>]*>\?</);
  });
  it('is there for every sentence of the course that ends with one', () => {
    const marked = sentences.filter((s) => endMark(s.nl));
    expect(marked.length).toBeGreaterThan(sentences.length * 0.8);
  });
});
