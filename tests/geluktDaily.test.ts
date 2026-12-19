import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * "Gelukt?" as the first card of "Herhaal vandaag" (the UX round, 19 December 2026): on day 2 the
 * review, the next lesson and "Ander onderwerp" fill the home's three places, so the line for
 * "Gelukt?" had no room. A tap on "Herhaal vandaag" now asks it first; after the answer (either
 * one, and after "Ja, gelukt" its short moment) the review starts. Back leaves it open, as before.
 */
const app = readFileSync('src/App.tsx', 'utf8');

describe('"Gelukt?" before the day\'s review', () => {
  it('"Herhaal vandaag" opens "Gelukt?" first while it is due, else the review', () => {
    expect(app).toMatch(/onDaily=\{\(\) => go\(gelukt \? \{ name: 'gelukt', daily: true \} : dailyView\(\)\)\}/);
  });
  it('"Nog niet" then starts the review (in the same history place)', () => {
    expect(app).toContain("if (!worked) { if (view.daily) replace(dailyView()); else back(); return; }");
  });
  it('"Ja, gelukt" keeps the way to the review through its short moment', () => {
    expect(app).toMatch(/name: 'gelukt-done', n: [^}]*daily: view\.daily \}/);
    expect(app).toContain('onDone={view.daily ? () => replace(dailyView()) : back}');
  });
  it('the review is one helper (the home card and after "Gelukt?" start the same words)', () => {
    expect(app.match(/lessonId: DAILY_ID, review: true/g)).toHaveLength(1);
  });
});
