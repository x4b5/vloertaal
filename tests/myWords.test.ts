import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MyWords } from '../src/components/MyWords';
import { learnedWords, taalCourseUnits } from '../src/content/curriculum';
import { getHelpLanguage } from '../src/i18n/all';
import { myWords, strengthCounts, strengthOf } from '../src/lib/myWords';

/**
 * "Mijn woorden" (the UX round, 19 December 2026, R7): "52 woorden" on the home could not be
 * opened, and the app had no list of the words learned. Now it opens one, per topic.
 */
const lessons = taalCourseUnits().flatMap((u) => u.lessons);
const done = (n: number) => Object.fromEntries(lessons.slice(0, n).map((l) => [l.id, { accuracy: 1, day: '2026-12-01' }]));

describe('Mijn woorden', () => {
  it('shows exactly the words the home counts, each once, per topic', () => {
    for (const n of [0, 1, 5, 20, lessons.length]) {
      const completed = done(n);
      const topics = myWords(completed);
      const ids = topics.flatMap((t) => t.words.map((w) => w.word.id));
      expect(new Set(ids).size, `${n} lessons`).toBe(ids.length);
      expect(new Set(ids), `${n} lessons`).toEqual(learnedWords(completed));
    }
  });

  it('how sure: the box of "Herhaal vandaag" (1–2 new, 3–4 almost, 5–6 sure)', () => {
    expect([undefined, 1, 2, 3, 4, 5, 6].map(strengthOf)).toEqual(['new', 'new', 'new', 'almost', 'almost', 'sure', 'sure']);
    const completed = done(1);
    const [first] = myWords(completed);
    const id = first.words[0].word.id;
    const topics = myWords(completed, { [id]: { box: 5, due: '2026-12-30' } });
    expect(topics[0].words[0].strength).toBe('sure');
    expect(strengthCounts(topics).sure).toBe(1);
  });

  it('renders each word with its Dutch, its meaning and a speaker; empty before the first lesson', () => {
    const tr = getHelpLanguage('tr');
    const html = renderToStaticMarkup(createElement(MyWords, { completed: done(2), lang: tr, onBack: () => {} }));
    const words = myWords(done(2)).flatMap((t) => t.words);
    expect(html.match(/class="mw-row ?"/g)).toHaveLength(words.length);
    expect(html).toContain('Mijn woorden');
    expect(html).toContain(words[0].word.nl);
    const empty = renderToStaticMarkup(createElement(MyWords, { completed: {}, lang: tr, onBack: () => {} }));
    expect(empty).not.toContain('mw-row');
  });

  it('the word count on the home opens it, in the language course', () => {
    const app = readFileSync('src/App.tsx', 'utf8');
    expect(app).toMatch(/onWords=\{track === 'taal' \? \(\) => go\(\{ name: 'mywords' \}\) : undefined\}/);
  });
});
