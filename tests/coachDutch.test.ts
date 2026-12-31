import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { Bi } from '../src/components/Bi';
import { NlPair } from '../src/components/NlPair';
import { COACH_WHICH_WORD, DutchExercise, MeaningExercise, setChoicePickForTest } from '../src/components/Exercises';
import { findLesson } from '../src/content/curriculum';
import { fillCount, fillN, joinUi, mapText, registerCoachDutch, registerPack, ui, uiCount, withoutN } from '../src/i18n';
import { getHelpLanguage } from '../src/i18n/all';
import dutch, { uiNl } from '../src/i18n/nl';
import { allForms } from '../src/i18n/types';
import { withoutCount } from '../src/components/Milestone';
import { firstDayText } from '../src/lib/firstVoice';
import { micSteps } from '../src/lib/micHelp';
import nlPack from '../src/i18n/packs/nl';
import type { Exercise } from '../src/lib/exercises';
import { coachDutchShown, RULES_ONLY, setWantsCoachDutch, wantsCoachDutch } from '../src/lib/coachDutch';

afterEach(() => {
  registerCoachDutch(undefined);
  setWantsCoachDutch(false);
  setChoicePickForTest(null);
});

const words = findLesson('l.hello')!.lesson.words;
const [ja, nee, dank] = ['w.ja', 'w.nee', 'w.dankjewel'].map((id) => words.find((w) => w.id === id)!);
const noop = () => {};
/** The text of each option card (button.choice), in order. */
const cards = (html: string) => [...html.matchAll(/<button[^>]*class="choice [^"]*"[^>]*>([\s\S]*?)<\/button>/g)].map((m) => m[1]);

describe('the "NL" button in a lesson: Dutch under the help line, for the coach', () => {
  it('is off until someone switches it on, and is remembered', () => {
    expect(wantsCoachDutch()).toBe(false);
    setWantsCoachDutch(true);
    expect(wantsCoachDutch()).toBe(true);
    setWantsCoachDutch(false);
    expect(wantsCoachDutch()).toBe(false);
  });

  it('shows for a help language and for English only, never in the work-rules track (Dutch already)', () => {
    expect(coachDutchShown('ar', true)).toBe(true);
    expect(coachDutchShown(null, true)).toBe(true);
    expect(coachDutchShown('nl', true)).toBe(false);
    expect(coachDutchShown('ar', false)).toBe(false);
  });

  it('a screen text has no Dutch line until the Dutch texts are loaded', () => {
    expect(ui('whatDoesThisMean').nl).toBeUndefined();
    registerCoachDutch(dutch, RULES_ONLY);
    expect(ui('whatDoesThisMean').nl).toBe('Wat betekent dit?');
  });

  it('leaves out the texts that say something else in the work-rules track ("regels", not words)', () => {
    registerCoachDutch(dutch, RULES_ONLY);
    expect(ui('wordsLearnedN').nl).toBeUndefined();
    expect(uiCount('wordsLearnedN', 1).nl).toBeUndefined();
    expect(ui('cultureTips').nl).toBeUndefined();
  });

  it('knows every key the Dutch file marks "// regels"', () => {
    const src = readFileSync('src/i18n/nl.ts', 'utf8');
    const marked = [...src.matchAll(/^\s{2}(\w+): .*\/\/ regels/gm)].map((m) => m[1]).sort();
    expect([...RULES_ONLY].sort()).toEqual(marked);
  });

  it('fills, joins and counts the Dutch line like the other two', () => {
    registerCoachDutch(dutch, RULES_ONLY);
    const lang = getHelpLanguage('pl');
    expect(fillN({ en: '{n} left', nl: 'nog {n}' }, 3).nl).toBe('nog 3');
    expect(withoutN({ en: '{n} in a row', nl: '{n} op rij' }).nl).toBe('op rij');
    expect(joinUi({ en: 'a', nl: 'een' }, { en: 'b', nl: 'twee' }).nl).toBe('een twee');
    expect(joinUi({ en: 'a', nl: 'een' }, { en: 'b' }).nl).toBeUndefined();
    expect(uiCount('dayStreak', 1, lang).nl).toBe('dag op rij');
    expect(uiCount('dayStreak', 4, lang).nl).toBe('dagen op rij');
    expect(fillCount('streakGrew', 2, lang).nl).toBe('2 dagen op rij! Ga zo door.');
  });

  it('Bi puts the Dutch in a line of its own (lang nl, left to right), after the help line', () => {
    registerCoachDutch(dutch, RULES_ONLY);
    const html = renderToStaticMarkup(createElement(Bi, { text: ui('whatDoesThisMean', getHelpLanguage('ar')) }));
    expect(html).toContain('<span class="bi-nl" lang="nl" dir="ltr">Wat betekent dit?</span>');
    expect(html.indexOf('bi-nl')).toBeGreaterThan(html.indexOf('bi-help'));
    // English only: the Dutch line comes under the English.
    expect(renderToStaticMarkup(createElement(Bi, { text: ui('whatDoesThisMean') }))).toContain('class="bi-nl"');
  });

  it('Bi has no Dutch line in the work-rules track, nor before the texts are loaded', () => {
    expect(renderToStaticMarkup(createElement(Bi, { text: ui('whatDoesThisMean', getHelpLanguage('ar')) }))).not.toContain('bi-nl');
    registerCoachDutch(dutch, RULES_ONLY);
    registerPack(nlPack);
    const track = getHelpLanguage('nl');
    expect(track?.code).toBe('nl');
    expect(renderToStaticMarkup(createElement(Bi, { text: ui('whatDoesThisMean', track) }))).not.toContain('bi-nl');
  });

  it('"Wat betekent dit?": after the answer the cards not picked carry their Dutch word, for the coach', () => {
    const ex: Extract<Exercise, { kind: 'meaning' }> = { kind: 'meaning', word: ja, options: [ja, nee, dank] };
    const render = (locked: boolean) => renderToStaticMarkup(createElement(MeaningExercise, { ex, lang: getHelpLanguage('pl'), locked, onAnswer: noop }));
    // Before the answer: no Dutch on any card (it would give the answer away).
    expect(render(false)).not.toContain('coach-word');
    setChoicePickForTest(ja.id);
    const [right, second, third] = cards(render(true));
    expect(second).toMatch(/coach-word">nee</);
    expect(third).toMatch(/coach-word">dank je wel</);
    // The right card's Dutch is the word in the bubble: not again.
    expect(right).not.toContain('coach-word');
  });

  it('"Welke is …?": before the answer the coach reads what is asked, not the word; after it the whole question', () => {
    registerCoachDutch(dutch, RULES_ONLY);
    const ex: Extract<Exercise, { kind: 'dutch' }> = { kind: 'dutch', word: ja, options: [ja, nee, dank], textOnly: true };
    const render = (locked: boolean) => renderToStaticMarkup(createElement(DutchExercise, { ex, lang: getHelpLanguage('pl'), locked, onAnswer: noop }));
    const before = render(false);
    expect(before).toContain(`class="bi-nl" lang="nl" dir="ltr">${COACH_WHICH_WORD}<`);
    expect(before).not.toMatch(/bi-nl[^<]*“ja”/);
    expect(render(true)).toMatch(/class="bi-nl" lang="nl" dir="ltr">Welke is “ja”\?</);
  });

  it('a wrong pick keeps its own Dutch line (for everyone), without a second one for the coach', () => {
    const ex: Extract<Exercise, { kind: 'meaning' }> = { kind: 'meaning', word: ja, options: [ja, nee, dank] };
    setChoicePickForTest(nee.id);
    const [, wrong, other] = cards(renderToStaticMarkup(createElement(MeaningExercise, { ex, lang: getHelpLanguage('pl'), locked: true, onAnswer: noop })));
    expect(wrong).toContain('choice-gloss-nl');
    expect(wrong).not.toContain('coach-word');
    expect(other).toContain('coach-word');
  });

  it('a text filled by hand fills its Dutch line too: no "{date}" or "{app}" left for the coach to read', () => {
    registerCoachDutch(dutch, RULES_ONLY);
    expect(mapText({ en: 'a {m}', help: 'b {m}', nl: 'c {m}' }, (t) => t.replace('{m}', '10'))).toMatchObject({ en: 'a 10', help: 'b 10', nl: 'c 10' });
    expect(mapText({ en: 'a {m}' }, (t) => t.replace('{m}', '10')).nl).toBeUndefined();
    expect(firstDayText(ui('thenNowFirst'), Date.UTC(2026, 9, 12), new Date(Date.UTC(2026, 11, 6))).nl).toMatch(/12 oktober/);
    expect(micSteps(ui('micStepsIosOther'), 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/120.0 Mobile/15E148 Safari/604.1').nl).not.toMatch(/\{\w+\}/);
    // The streak's line without its count, in Dutch too ("Ga zo door.").
    expect(withoutCount(fillCount('streakGrew', 7)).nl).toBe('Ga zo door.');
  });

  it('knows every Dutch text with a placeholder other than {n}: each is filled by hand, with its Dutch line', () => {
    // A new key here needs its `nl` filled where its English and help line are (mapText, or the
    // date in Dutch): then add it to this list.
    const byHand = ['heardAlmost', 'keptNofM', 'lastUpdated', 'lawStale', 'lawStaleBe', 'micStepsIosOther', 'remindEveryDay', 'shareInvite', 'sourceChecked', 'sourceUpdated', 'thenNowFirst', 'whichOneIs'];
    const found = Object.entries(uiNl)
      .filter(([, t]) => allForms(t).some((form) => /\{(?!n\})\w+\}/.test(form)))
      .map(([k]) => k)
      .sort();
    expect(found).toEqual(byHand);
  });

  it('a text that has its Dutch label already (NlPair) gets no second Dutch line', () => {
    registerCoachDutch(dutch, RULES_ONLY);
    const html = renderToStaticMarkup(createElement(NlPair, { nl: 'Zo werkt het hier', text: ui('cultureBadge', getHelpLanguage('ar')) }));
    expect(html).toContain('Zo werkt het hier');
    expect(html).not.toContain('bi-nl');
  });
});
