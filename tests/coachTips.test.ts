import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { SituationExercise, TipCard, shortTip } from '../src/components/Exercises';
import { WhyLine } from '../src/components/LessonPlayer';
import { ADVICE_LINE, HOUSE_LINE } from '../src/content/adviceLine';
import { cultureTips } from '../src/content/culture';
import { setRulesCountry } from '../src/content/rulesCourse';
import { setBeTaal } from '../src/content/taalBe/live';
import { gloss, registerCoachDutch } from '../src/i18n';
import { getHelpLanguage } from '../src/i18n/all';
import coachTips from '../src/i18n/coach';
import { closingsNl } from '../src/i18n/coach/closings';
import { basisNl as cultureNl } from '../src/i18n/coach/basis';
import en from '../src/i18n/culture/en.json';
import dutch from '../src/i18n/nl';
import { RULES_ONLY } from '../src/lib/coachDutch';
import { sentences } from '../src/lib/dutch';
import { splitClosing, tipBody } from '../src/lib/tipText';

/**
 * The tips in Dutch for the coach who reads along (the "NL" button in a lesson; src/i18n/coach).
 * Written by hand from the English: these tests keep the two in step.
 */

const source = en.gloss as Record<string, string>;
const tipIds = Object.keys(source).filter((id) => /^c\.[a-z]+$/.test(id));
/** Answers that are a Dutch sentence in every language: no Dutch line (it would say it twice). */
const DUTCH_ALREADY = ['c.explain.o1', 'c.explain.o3'];
const noop = () => {};

afterEach(() => {
  registerCoachDutch(undefined);
  setRulesCountry('nl');
  setBeTaal(null);
});

describe('the tips in Dutch, for the coach', () => {
  it('every tip of the first topics has its title, text, situation, answers and why', () => {
    expect(tipIds.length).toBeGreaterThan(30);
    for (const id of tipIds) {
      for (const part of ['', '.b', '.s', '.o1', '.o2', '.o3', '.w']) {
        const key = id + part;
        if (DUTCH_ALREADY.includes(key)) expect(cultureNl[key], key).toBeUndefined();
        else expect(cultureNl[key]?.trim(), key).toBeTruthy();
      }
    }
  });

  it('has no text the English does not have, and never the meaning of a word, a sentence or a phrase', () => {
    for (const key of Object.keys(cultureNl)) {
      expect(source[key], key).toBeDefined();
      // Its Dutch is the word itself: under an answer it would give the answer away.
      expect(key, key).not.toMatch(/^(w|s|d)\.|\.p$/);
    }
  });

  it('follows the English sentence for sentence (a lesson shows a tip by the place of its sentences)', () => {
    for (const [key, nl] of Object.entries(cultureNl)) {
      if (!/\.(b|s|w)$/.test(key)) continue;
      expect(sentences(nl).length, `${key}: ${nl}`).toBe(sentences(source[key]).length);
    }
  });

  it('ends with the Dutch closing line where the English ends with one', () => {
    for (const id of tipIds) {
      const body = source[`${id}.b`];
      const nl = cultureNl[`${id}.b`];
      expect(nl.endsWith(closingsNl['be.closing.advice.nl']), id).toBe(body.endsWith(ADVICE_LINE));
      expect(nl.endsWith('Regels verschillen per bedrijf: vraag je leidinggevende welke regels er op jouw werk gelden.'), id).toBe(body.endsWith(HOUSE_LINE));
    }
  });

  it('keeps what the English keeps: every number and every quoted Dutch phrase', () => {
    for (const [key, nl] of Object.entries(cultureNl)) {
      const text = source[key];
      for (const n of text.match(/\d+(?:[:.,]\d+)*/g) ?? []) expect(nl, `${key}: ${n}`).toContain(n);
      // A quote that is a Dutch sentence (it ends as one) is said the same in every language.
      for (const quote of text.match(/"[A-Z][^"]*[.?!]"/g) ?? []) expect(nl, `${key}: ${quote}`).toContain(quote);
    }
  });

  it('gives a tip its Dutch line once loaded: title, lead without the closing line, situation, answers, why', () => {
    const ar = getHelpLanguage('ar');
    const tip = cultureTips.find((t) => t.id === 'c.sick')!;
    expect(gloss(tip.id, tip.title, ar).nl).toBeUndefined();
    registerCoachDutch(dutch, RULES_ONLY, coachTips);
    expect(gloss(tip.id, tip.title, ar).nl).toBe('Zo meld je je ziek');
    // The closing line is cut off the Dutch as it is off the English, and stands on its own.
    const { body, closing } = splitClosing(tipBody(tip, ar), ar);
    expect(body.nl).toMatch(/welke ziekte je hebt\.$/);
    expect(closing?.nl).toBe(closingsNl['be.closing.advice.nl']);
    // The lead: the same sentences as the English shows.
    const lead = shortTip(body, 3, tip.lead, tip.phrase.nl);
    expect(sentences(lead.nl!.replace(/\s*…$/u, '')).length).toBe(sentences(lead.en.replace(/\s*…$/u, '')).length);

    const card = renderToStaticMarkup(createElement(TipCard, { ex: { kind: 'tip', tip, part: 'read' }, lang: ar, locked: false, onAnswer: noop }));
    expect(card).toContain('class="bi-nl" lang="nl" dir="ltr">Zo meld je je ziek<');
    expect(card).toMatch(/class="bi-nl" lang="nl" dir="ltr">Bel zelf je leidinggevende/);

    const situation = renderToStaticMarkup(createElement(SituationExercise, { ex: { kind: 'situation', tip, options: [...tip.options] }, lang: ar, locked: true, onAnswer: noop }));
    // The heading asks "Wat doe je?": the Dutch line does not ask it again.
    expect(situation).toContain('>Je wordt wakker met koorts. Je dienst begint om 7:00.<');
    expect(situation).toContain('>Je leidinggevende bellen vóór 7:00.<');

    const why = renderToStaticMarkup(createElement(WhyLine, { why: gloss(tip.why.id, tip.why.en, ar), lang: ar, rtl: true }));
    expect(why).toMatch(/class="bi-nl" lang="nl" dir="ltr">Zelf en op tijd ziekmelden/);
  });

  it('shows no Dutch line in the work-rules track', () => {
    registerCoachDutch(dutch, RULES_ONLY, coachTips);
    const tip = cultureTips.find((t) => t.id === 'c.sick')!;
    const why = renderToStaticMarkup(createElement(WhyLine, { why: { en: tip.why.en, nl: 'x', lang: { code: 'nl' } as never }, rtl: false }));
    expect(why).not.toContain('bi-nl');
  });

  it('a situation with a spoken Dutch line: the coach reads the rest, not the quote a second time', () => {
    registerCoachDutch(dutch, RULES_ONLY, coachTips);
    const ar = getHelpLanguage('ar');
    const tip = cultureTips.find((t) => t.id === 'c.je')!;
    const html = renderToStaticMarkup(createElement(SituationExercise, { ex: { kind: 'situation', tip, options: [...tip.options] }, lang: ar, locked: false, onAnswer: noop }));
    expect(html).toContain('class="bi-nl" lang="nl" dir="ltr">Je nieuwe leidinggevende zegt: … Wat bedoelt ze?<');
  });

  it('in the Belgian course the Dutch line ends with the Belgian closing line too', () => {
    registerCoachDutch(dutch, RULES_ONLY, coachTips);
    setRulesCountry('be');
    setBeTaal(true);
    const tip = cultureTips.find((t) => t.id === 'c.sick')!;
    for (const lang of [getHelpLanguage('ar'), undefined]) {
      const text = tipBody(tip, lang);
      expect(text.nl).toMatch(/justitiehuis \(gratis juridisch advies\)\.$/);
      expect(text.nl).not.toContain('Juridisch Loket');
      const { body, closing } = splitClosing(text, lang);
      expect(body.nl).toMatch(/welke ziekte je hebt\.$/);
      expect(closing?.nl).toBe(closingsNl['be.closing.advice']);
    }
  });

  it('without the Dutch texts loaded nothing changes: no Dutch line anywhere in a tip', () => {
    const ar = getHelpLanguage('ar');
    const tip = cultureTips.find((t) => t.id === 'c.sick')!;
    expect(tipBody(tip, ar).nl).toBeUndefined();
    expect(splitClosing(tipBody(tip, ar), ar).closing?.nl).toBeUndefined();
    expect(renderToStaticMarkup(createElement(TipCard, { ex: { kind: 'tip', tip, part: 'read' }, lang: ar, locked: false, onAnswer: noop }))).not.toContain('bi-nl');
    expect(renderToStaticMarkup(createElement(SituationExercise, { ex: { kind: 'situation', tip, options: [...tip.options] }, lang: ar, locked: true, onAnswer: noop }))).not.toContain('bi-nl');
  });
});
