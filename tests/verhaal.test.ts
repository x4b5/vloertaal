import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { StoryList, StoryScreen } from '../src/components/Verhaal';
import { cultureTips } from '../src/content/culture';
import { units } from '../src/content/curriculum';
import { tekstenVan, VERHAAL, VERHAAL_UI, verhaalIds } from '../src/content/verhaal';
import { getHelpLanguage, helpLanguageSources } from '../src/i18n/all';
import { allForms } from '../src/i18n/types';
import { tokenize } from '../src/lib/answers';
import { sentences } from '../src/lib/dutch';
import { completeLesson, emptyProgress, progressFrom } from '../src/lib/progress';
import { STORY_PARTS, storyDue, storyLater, storyRead } from '../src/lib/verhaal';

/** "Het verhaal" (src/content/verhaal.ts, docs/verhaal.md): the story, when a part comes, its screens. */
const words = (t: string) => t.split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;

describe('the story', () => {
  it('has the number of parts the app counts with, in order, with unique ids', () => {
    expect(VERHAAL.map((a) => a.n)).toEqual(Array.from({ length: STORY_PARTS }, (_, i) => i + 1));
    expect(new Set(verhaalIds()).size).toBe(verhaalIds().length);
  });

  it('has 3 or 4 lines a part, sentences of at most 9 words, and 3 different options', () => {
    for (const a of VERHAAL) {
      expect([3, 4], `${a.n}`).toContain(a.regels.length);
      expect(new Set(a.opties.map((o) => o.nl)).size, `${a.n}`).toBe(3);
      for (const t of tekstenVan(a)) for (const z of sentences(t.nl)) expect(words(z), `${t.id}: ${z}`).toBeLessThanOrEqual(9);
    }
  });

  it('does not always put the right option in the same place', () => {
    for (const at of [0, 1, 2]) expect(VERHAAL.filter((a) => a.goed === at).length, `${at}`).toBeGreaterThanOrEqual(2);
  });

  it('the learner answers Henk or Jada, who also replies: never someone with the learner’s own voice', () => {
    for (const a of VERHAAL) for (const r of [a.regels[a.regels.length - 1], a.slot]) expect(['henk', 'jada'], r.id).toContain(r.wie);
  });

  it('every part but the last ends open; the clues are there before Henk tells it', () => {
    const said = VERHAAL.slice(0, 8).flatMap(tekstenVan).map((t) => t.nl).join(' ');
    expect(said).toMatch(/blauwe pen/);
    expect(said).toMatch(/iemand met een bril/);
    expect(said).toMatch(/lijst met alle maten/);
    // The note the learner writes at the end is the note of the first day.
    expect(VERHAAL[9].opties[VERHAAL[9].goed].nl).toBe(VERHAAL[0].regels.find((r) => r.wie === 'briefje')!.nl);
  });

  it('uses only words of the course, or everyday words on this list', () => {
    const GEWOON = new Set([
      'bram', 'henk', 'jada', 'amina', 'sara', 'team', 'hé', 'maar', 'jouw', 'briefje', 'briefjes', 'verhaal', 'spannend', 'kopje', 'tafel', 'fijne', 'blauwe', 'pen',
      'zwart', 'ligt', 'geleend', 'bril', 'veiligheidsbril', 'grote', 'niemand', 'iemand', 'jullie', 'regent', 'honger', 'mooi', 'maat', 'maten', 'weet', 'vertel',
      'dertig', 'geleden', 'praatte', 'jammer', 'duur', 'begint', 'schrijf', 'schrijft', 'geschreven', 'twaalf', 'passen', 'precies', 'warm', 'vragen', 'wacht',
      'hij', 'ze', 'toen', 'kreeg', 'komt', 'wie', 'nooit', 'denk', 'keer', 'vorige', 'verder', 'gedaan', 'uit', 'buiten', 'gaat', 'deel', 'van', 'n', 'm',
    ]);
    const known = new Set<string>();
    const add = (t: string) => tokenize(t).forEach((w) => known.add(w.toLowerCase()));
    for (const u of units) for (const l of u.lessons) {
      l.words.forEach((w) => add(w.nl));
      l.sentences.forEach((x) => add(x.nl));
      (l.dialogues ?? []).forEach((d) => { add(d.prompt.nl); add(d.reply.nl); });
    }
    for (const t of cultureTips) add(t.phrase.nl);
    const unknown = [...VERHAAL.flatMap(tekstenVan), ...Object.values(VERHAAL_UI)].flatMap((t) => tokenize(t.nl).map((w) => w.toLowerCase()).filter((w) => !known.has(w) && !GEWOON.has(w)).map((w) => `${w} (${t.id})`));
    expect(unknown).toEqual([]);
  });
});

describe('the help languages', () => {
  it('have every text, and keep {n} and {m}', () => {
    expect(helpLanguageSources.length).toBeGreaterThanOrEqual(14);
    for (const l of helpLanguageSources) {
      if (l.code === 'nl') continue;
      for (const id of verhaalIds()) for (const t of allForms(l.gloss[id])) expect(t.trim(), `${l.code} ${id}`).toBeTruthy();
      expect(allForms(l.gloss['v.u.deel']).every((t) => t.includes('{n}') && t.includes('{m}')), l.code).toBe(true);
      // The note is the same note.
      expect(l.gloss['v.10.c'], l.code).toEqual(l.gloss['v.1.3']);
    }
  });

  it('are not in the files the app starts with', () => {
    expect(readFileSync('src/i18n/packs/pl.ts', 'utf8')).not.toMatch(/verhaal/i);
    expect(readFileSync('src/App.tsx', 'utf8')).not.toMatch(/content\/verhaal/);
    expect(readFileSync('src/lib/verhaal.ts', 'utf8')).not.toMatch(/from '\.\.\/content/);
  });
});

describe('when a part comes', () => {
  it('one a day, the next one the next day of practising, also after days off', () => {
    // Not on the first day of practising (the owner, 23 December 2026), however many lessons.
    expect(storyDue(emptyProgress, '2026-12-21')).toBeUndefined();
    let p = { ...emptyProgress, lastDay: '2026-12-21' };
    expect(storyDue(p, '2026-12-21')).toBeUndefined();
    expect(storyDue(p, '2026-12-22')).toBe(1);
    p = storyRead(p, 1, '2026-12-22');
    expect(storyDue(p, '2026-12-22')).toBeUndefined();
    expect(storyDue(p, '2026-12-23')).toBe(2);
    expect(storyDue(p, '2027-02-01')).toBe(2);
  });

  it('"Later": the same part on the next day', () => {
    const p = storyLater(storyRead(emptyProgress, 1, '2026-12-22'), '2026-12-23');
    expect(storyDue(p, '2026-12-23')).toBeUndefined();
    expect(storyDue(p, '2026-12-24')).toBe(2);
  });

  it('stops after the last part, and reading one again changes nothing', () => {
    const done = { ...emptyProgress, story: { n: STORY_PARTS, day: '2026-12-01' } };
    expect(storyDue(done, '2026-12-22')).toBeUndefined();
    expect(storyRead(done, 3, '2026-12-22')).toBe(done);
  });

  it('is kept in the progress; a broken value is left out; a lesson leaves it alone', () => {
    const story = { n: 4, day: '2026-12-20' };
    expect(progressFrom({ ...emptyProgress, story }).story).toEqual(story);
    expect(progressFrom({ ...emptyProgress, story: { n: 99, day: '2026-12-20' } }).story).toEqual({ n: STORY_PARTS, day: '2026-12-20' });
    for (const bad of [null, 'x', { n: 'a', day: '2026-12-20' }, { n: 2 }]) expect(progressFrom({ ...emptyProgress, story: bad }).story).toBeUndefined();
    expect(completeLesson({ ...emptyProgress, story }, units[0].lessons[0].id, 1, false, new Date(2026, 11, 22)).story).toEqual(story);
  });
});

describe('the screens', () => {
  const pl = getHelpLanguage('pl', 'f');
  const html = (props: Partial<Parameters<typeof StoryScreen>[0]>) =>
    renderToStaticMarkup(createElement(StoryScreen, { n: 2, lang: pl, onDone: () => {}, onLater: () => {}, ...props })).replace(/\u00ad/g, '');
  const buttons = (h: string) => (h.match(/<button/g) ?? []).length;

  it('the cover: what happened last time, Continue and Later', () => {
    const h = html({});
    expect(h).toContain(VERHAAL[0].slot.nl);
    expect(h).toContain('Deel 2 van 10');
    expect(buttons(h)).toBe(2);
    expect(html({ n: 1 })).not.toContain('story-before');
  });

  it('read again: a way back instead of Later, and no "tomorrow"', () => {
    const h = html({ again: true, onLater: undefined, onBack: () => {} });
    expect(h).not.toContain('story-later');
    expect(h).toContain('chrome-back');
    expect(html({ startAt: 'end' })).toContain('Jutro ciąg dalszy historii.');
    expect(html({ startAt: 'end', again: true })).not.toContain('Jutro ciąg dalszy historii.');
  });

  it('the question: Continue only after an answer', () => {
    expect(html({ startAt: 2 })).not.toContain('story-go');
    expect(html({ startAt: 2, pickForShot: 0 })).toContain('story-go');
  });

  it('the list has only the parts read', () => {
    const h = renderToStaticMarkup(createElement(StoryList, { read: 3, lang: pl, onBack: () => {}, onOpen: () => {} }));
    expect((h.match(/hub-card/g) ?? []).length).toBe(3);
    expect(h).not.toContain(VERHAAL[3].titel.nl);
  });
});
