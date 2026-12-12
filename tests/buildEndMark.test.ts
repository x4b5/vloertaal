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

describe('the marks inside the sentence (the owner, 12 December 2026: "De band staat stil" lacked its full stop)', () => {
  it('gives each word the mark right after it, the last one left to the end mark', async () => {
    const { wordMarks } = await import('../src/lib/answers');
    expect(wordMarks('De band staat stil. Bij lijn twee. Kun je komen?')).toEqual(['', '', '', '.', '', '', '.', '', '', '']);
    expect(wordMarks('Ja, dat klopt: hier.')).toEqual([',', '', ':', '']);
    expect(wordMarks('Hij zegt: "Kom maar."')).toEqual(['', ':', '', '']);
    expect(wordMarks('Goedemorgen')).toEqual(['']);
  });
  it('lines up with the tiles, for every sentence of the course', async () => {
    const { wordMarks } = await import('../src/lib/answers');
    for (const s of sentences) expect(wordMarks(s.nl), s.nl).toHaveLength(tokenize(s.nl).length);
  });
});
