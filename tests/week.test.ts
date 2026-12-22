import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { WeekPage } from '../src/components/Week';
import { WeekLine } from '../src/components/WeekLine';
import { WeekMaker } from '../src/components/WeekMaker';
import { findLesson, taalCourseUnits, units } from '../src/content/curriculum';
import { WEEK_TOLD, weekMessage } from '../src/content/pro';
import { getHelpLanguage, helpLanguageSources } from '../src/i18n/all';
import { registerPack } from '../src/i18n';
import nlPack from '../src/i18n/packs/nl';
import { allForms } from '../src/i18n/types';
import { isUnlocked } from '../src/lib/exercises';
import { KEYS } from '../src/lib/storageKeys';
import { loadTips } from '../src/lib/tips';
import { setRulesTrack } from '../src/lib/track';
import { takeLinkedUnit } from '../src/lib/unitLink';
import { WEEK_DAYS, takeWeekLink, weekChoices, weekFromSearch, weekHere, weekLink, weekSaid, weekSaidToo, weekShown, weekTask } from '../src/lib/week';
import { geluktDue, hasName, workTryLine } from '../src/lib/workTry';

/** "Weekopdracht" (src/lib/week.ts, docs/weekopdracht.md): the link, the week, the learner's page, the coach's maker. */
let store: Map<string, string>;
let loc: { search: string; pathname: string; hash: string; origin: string };
function fakePhone(search = '') {
  store = new Map();
  loc = { search, pathname: '/', hash: '', origin: 'https://vloertaal.nl' };
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => { store.set(k, String(v)); },
    removeItem: (k: string) => { store.delete(k); },
  });
  vi.stubGlobal('location', loc);
  vi.stubGlobal('history', { state: null, replaceState: (_s: unknown, _t: string, url: string) => { const q = url.indexOf('?'); loc.search = q < 0 ? '' : url.slice(q).replace(/#.*$/, ''); } });
}
const MON = '2027-01-04';
beforeAll(() => loadTips());
beforeEach(() => fakePhone());
afterEach(() => { vi.unstubAllGlobals(); });

describe('the link', () => {
  it('names a lesson, and comes back as that lesson, for every lesson a coach can pick', () => {
    let n = 0;
    for (const u of units) for (const { lesson, line } of weekChoices(u)) {
      expect(weekFromSearch(new URL(weekLink(lesson.id)).search), lesson.id).toBe(lesson.id);
      expect(hasName(line.nl), line.nl).toBe(false);
      n++;
    }
    expect(n).toBeGreaterThan(300);
  });

  it('is read once: out of the address, the rest stays; the lesson is open, the learner’s own topic is left alone', () => {
    fakePhone('?week=payslip&via=week');
    expect(takeWeekLink(MON)).toBe(true);
    expect(loc.search).toBe('?via=week');
    expect(isUnlocked('l.payslip', {})).toBe(true);
    expect(takeLinkedUnit()).toBeNull();
    expect(weekHere(MON)?.line).toEqual(workTryLine('l.payslip'));
  });

  it('opens its page once, also after a reload in the first run', () => {
    fakePhone('?week=payslip');
    takeWeekLink(MON);
    expect(takeWeekLink(MON)).toBe(true);
    weekShown();
    expect(takeWeekLink(MON)).toBe(false);
    expect(weekTask(MON)).toEqual({ lesson: 'l.payslip', day: MON });
  });

  it('an unknown lesson, or a broken save: nothing', () => {
    fakePhone('?week=nolesson');
    expect(takeWeekLink(MON)).toBe(false);
    expect(loc.search).toBe('');
    for (const bad of ['x', '{}', '{"lesson":1,"day":"2027-01-04"}']) { store.set(KEYS.weekTask, bad); expect(weekHere(MON)).toBeNull(); }
    store.set(KEYS.weekTask, JSON.stringify({ lesson: 'l.gone', day: MON }));
    expect(weekHere(MON)).toBeNull();
  });
});

describe('the week', () => {
  const open = (slug: string, day: string) => { loc.search = `?week=${slug}`; takeWeekLink(day); weekShown(); };

  it(`stands for ${WEEK_DAYS} days`, () => {
    open('payslip', MON);
    expect(weekHere('2027-01-10')).not.toBeNull();
    expect(weekHere('2027-01-11')).toBeNull();
  });

  it('the same link again keeps what was done; a new one, or a new week, starts afresh', () => {
    open('payslip', MON);
    weekSaid(workTryLine('l.payslip')!);
    open('payslip', '2027-01-06');
    expect(weekTask('2027-01-06')).toEqual({ lesson: 'l.payslip', day: MON, said: true });
    open('extra', '2027-01-06');
    expect(weekTask('2027-01-06')).toEqual({ lesson: 'l.extra', day: '2027-01-06' });
    open('extra', '2027-01-20');
    expect(weekTask('2027-01-20')).toEqual({ lesson: 'l.extra', day: '2027-01-20' });
  });

  it('one answer for the same sentence: "Gelukt?" and the task do not both ask', () => {
    open('payslip', MON);
    store.set(KEYS.workTryAsk, JSON.stringify({ lesson: 'l.payslip', day: MON }));
    expect(geluktDue('2027-01-05')).toBeDefined();
    weekSaid(workTryLine('l.payslip')!);
    expect(geluktDue('2027-01-05')).toBeUndefined();
    // The other way round, and another sentence leaves the task alone.
    open('extra', MON);
    weekSaidToo(workTryLine('l.payslip')!, MON);
    expect(weekHere(MON)?.said).toBe(false);
    weekSaidToo(workTryLine('l.extra')!, MON);
    expect(weekHere(MON)?.said).toBe(true);
    // A question about another sentence stays.
    store.set(KEYS.workTryAsk, JSON.stringify({ lesson: 'l.payslip', day: MON }));
    weekSaid(workTryLine('l.extra')!);
    expect(geluktDue('2027-01-05')).toBeDefined();
  });
});

describe('the learner’s page', () => {
  const page = (code: 'pl' | 'nl' | 'ar', lessonDone: boolean, said = false) => {
    const found = findLesson('l.payslip', 'taal')!;
    return renderToStaticMarkup(createElement(WeekPage, { task: { ...found, line: workTryLine('l.payslip')!, said }, lessonDone, lang: getHelpLanguage(code), onBack: () => {}, onLesson: () => {}, onSaid: () => {} })).replace(/\u00ad/g, '');
  };

  it('one thing at a time: the lesson, the question, tell the group', () => {
    expect(page('pl', false)).toContain('week-do');
    expect(page('pl', false)).not.toContain('week-yes');
    expect(page('pl', true)).toContain('week-yes');
    expect(page('pl', true)).not.toContain('week-do');
    expect(page('pl', true, true)).toContain('week-tell');
    // Said without the lesson: that is fine too.
    expect(page('pl', false, true)).toContain('week-tell');
    for (const h of [page('pl', false), page('ar', true), page('pl', true, true)]) expect((h.match(/class="[^"]*week-step-now/g) ?? []).length).toBe(1);
  });

  it('Werkregels: no lesson of the language course and nothing in English', () => {
    registerPack(nlPack);
    setRulesTrack(true);
    const h = page('nl', false);
    expect(h).not.toContain('week-do');
    expect(h).toContain('week-yes');
    expect(h).not.toContain(workTryLine('l.payslip')!.en);
    expect(h).not.toMatch(/lang="en"/);
    setRulesTrack(null);
  });

  it('the line on the home says the sentence; on the Hulp tab only the name', () => {
    const line = workTryLine('l.payslip')!;
    expect(renderToStaticMarkup(createElement(WeekLine, { line, lang: getHelpLanguage('pl'), onOpen: () => {} }))).toContain(line.nl);
    expect(renderToStaticMarkup(createElement(WeekLine, { row: true, line, lang: getHelpLanguage('pl'), onOpen: () => {} }))).not.toContain(line.nl);
  });

  it('has its texts in every help language', () => {
    for (const l of helpLanguageSources) for (const k of ['weekTask', 'weekLesson', 'weekSay', 'weekTell'] as const) {
      expect(l.ui[k], `${l.code} ${k}`).toBeDefined();
      for (const t of allForms(l.ui[k] as string)) expect(t.trim(), `${l.code} ${k}`).toBeTruthy();
    }
  });
});

describe('the coach’s maker', () => {
  it('offers every topic with a sentence for at work, one sentence picked, the message as it is sent', () => {
    const h = renderToStaticMarkup(createElement(WeekMaker));
    const topics = taalCourseUnits().filter((u) => weekChoices(u).length > 0);
    expect((h.match(/<option/g) ?? []).length).toBe(topics.length);
    expect(topics.length).toBeGreaterThan(80);
    expect((h.match(/checked=""/g) ?? []).length).toBe(1);
    expect(h).toContain('via=week');
  });

  it('the texts ask nothing about who does not join', () => {
    expect(weekMessage('Loon', 'Klopt mijn loon?')).toBe('Weekopdracht: Loon\n\n1. Open de link en doe de les.\n2. Zeg deze zin op je werk: “Klopt mijn loon?”\n3. Gelukt? Vertel het hier in de groep.');
    expect(WEEK_TOLD).toContain('{zin}');
  });
});
