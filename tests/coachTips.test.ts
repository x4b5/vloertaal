import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { SituationExercise, TipCard, shortTip } from '../src/components/Exercises';
import { WhyLine } from '../src/components/LessonPlayer';
import { ABUSE_LINE, ADVICE_LINE, HOUSE_LINE } from '../src/content/adviceLine';
import { zlTaalTips } from '../src/content/regio/zuid-limburg';
import { beTaalTips } from '../src/content/taalBe';
import { workTips as workTipList } from '../src/content/workTips';
import workEn from '../src/i18n/work/en.json';
import { workNl } from '../src/i18n/coach/sectorTips';
import { talkNl } from '../src/i18n/coach/talk';
import { chatWhy, chatWhyIds } from '../src/content/chatWhy';
import { lessonSayings, sayingQuestion } from '../src/content/sayings';
import sayingsPl from '../src/i18n/sayings/pl';
import sayingsTr from '../src/i18n/sayings/tr';
import learnPl from '../src/i18n/learn/pl';
import learnTr from '../src/i18n/learn/tr';
import bePl from '../src/i18n/be/pl';
import beTr from '../src/i18n/be/tr';
import regioPl from '../src/i18n/regio/pl';
import regioTr from '../src/i18n/regio/tr';
import workPl from '../src/i18n/work/pl';
import workTr from '../src/i18n/work/tr';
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
import { BE_ABUSE_LINE, BE_ADVICE_LINE, splitClosing, tipBody } from '../src/lib/tipText';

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

/**
 * The tips of the work topics and the sectors (src/i18n/work), of the Belgian course
 * (src/content/taalBe) and of the regions (src/content/regio): the same rules as the first topics.
 */
describe('the tips of the work topics, the sectors, Belgium and the regions in Dutch, for the coach', () => {
  const work = workEn.gloss as Record<string, string>;
  const workTipIds = Object.keys(work).filter((k) => /^c\.[a-z0-9]+\.s$/.test(k)).map((k) => k.slice(0, -2));
  const own: Record<string, string> = {};
  for (const t of [...beTaalTips, ...zlTaalTips]) {
    own[t.id] = t.title;
    own[`${t.id}.b`] = t.body;
    own[t.situation.id] = t.situation.en;
    for (const o of t.options) own[o.id] = o.en;
    own[t.why.id] = t.why.en;
  }
  const source2: Record<string, string> = { ...work, ...own };
  const nlOf: Record<string, string> = { ...workNl };
  const PARTS = ['', '.b', '.s', '.o1', '.o2', '.o3', '.w'];
  const glossPl: Record<string, unknown> = { ...workPl.gloss, ...bePl.gloss, ...regioPl.gloss };
  const glossTr: Record<string, unknown> = { ...workTr.gloss, ...beTr.gloss, ...regioTr.gloss };
  /** The help language's text for `key` has `inner` word for word: Dutch speech, said the same in every language. */
  const keptIn = (gloss: Record<string, unknown>, key: string, inner: string) =>
    gloss[key] !== undefined && JSON.stringify(gloss[key]).includes(JSON.stringify(inner).slice(1, -1));
  /** An answer that is all one quoted Dutch sentence, kept as it is in every language. */
  const dutchAlready = (key: string) => {
    const m = /\.o[123]$/.test(key) && /^"([^"]*)"$/.exec(source2[key] ?? '');
    return Boolean(m && keptIn(glossPl, key, m[1]) && keptIn(glossTr, key, m[1]));
  };

  it('every tip has its title, text, situation, answers and why', () => {
    expect(workTipIds.length).toBeGreaterThan(280);
    for (const id of workTipIds) {
      for (const part of PARTS) {
        const key = id + part;
        // An answer that is a Dutch sentence in every language has no line: it would say it twice.
        if (dutchAlready(key)) expect(nlOf[key], key).toBeUndefined();
        else expect(nlOf[key]?.trim(), key).toBeTruthy();
      }
    }
    for (const t of [...beTaalTips, ...zlTaalTips]) {
      for (const key of [t.id, `${t.id}.b`, t.situation.id, ...t.options.map((o) => o.id), t.why.id]) {
        if (dutchAlready(key)) expect(nlOf[key], key).toBeUndefined();
        else expect(nlOf[key]?.trim(), key).toBeTruthy();
      }
    }
  });

  it('has no text the English does not have, never a word, a sentence or a phrase, and no id twice', () => {
    for (const key of Object.keys(nlOf)) {
      expect(source2[key], key).toBeDefined();
      expect(key, key).not.toMatch(/^(w|s|d)\.|\.(p|q|a)$/);
      expect(cultureNl[key], key).toBeUndefined();
    }
  });

  it('follows the English sentence for sentence, keeps every number and quoted Dutch phrase, ends with the same closing line', () => {
    const ends: [string, string][] = [
      [ADVICE_LINE, closingsNl['be.closing.advice.nl']],
      [ABUSE_LINE, closingsNl['be.closing.abuse.nl']],
      [HOUSE_LINE, 'Regels verschillen per bedrijf: vraag je leidinggevende welke regels er op jouw werk gelden.'],
      [BE_ADVICE_LINE, closingsNl['be.closing.advice']],
      [BE_ABUSE_LINE, closingsNl['be.closing.abuse']],
    ];
    for (const [key, nl] of Object.entries(nlOf)) {
      const text = source2[key];
      if (/\.(b|s|w)$/.test(key)) expect(sentences(nl).length, `${key}: ${nl}`).toBe(sentences(text).length);
      // A decimal point in English is a decimal comma in Dutch (5.5 → 5,5), a thousands comma a point (1,000 → 1.000).
      for (const n of text.match(/\d+(?:[:.,]\d+)*/g) ?? []) expect(nl.includes(n) || nl.includes(n.replace(/(\d)\.(\d)/g, '$1,$2')) || nl.includes(n.replace(/(\d),(\d{3})/g, '$1.$2')), `${key}: ${n}`).toBe(true);
      // A quote that stays Dutch in the help languages too (Polish and Turkish keep it as it is) is
      // Dutch speech: it stays the same. English speech in a situation is translated, as any text.
      for (const quote of text.match(/"[A-Z][^"]*[.?!]"/g) ?? []) {
        const inner = quote.slice(1, -1);
        if (keptIn(glossPl, key, inner) && keptIn(glossTr, key, inner)) expect(nl, `${key}: ${quote}`).toContain(quote);
      }
      for (const [en, d] of ends) expect(nl.endsWith(d), key).toBe(text.endsWith(en));
    }
  });

  it('the toolbox meeting: the situation and its answers in Dutch under the Turkish', () => {
    registerCoachDutch(dutch, RULES_ONLY, coachTips);
    const tr = getHelpLanguage('tr');
    const tip = workTipList.find((t) => t.id === 'c.tools')!;
    const html = renderToStaticMarkup(createElement(SituationExercise, { ex: { kind: 'situation', tip, options: [...tip.options] }, lang: tr, locked: true, onAnswer: noop }));
    expect(html).toContain('class="bi-nl" lang="nl" dir="ltr">Wat doe je?<');
    for (const id of [tip.situation.id, ...tip.options.map((o) => o.id)]) {
      const nl = coachTips[id].replace(/\s*Wat doe je\?$/, '');
      expect(html, id).toContain(nl);
    }
  });
});

/** The sayings' questions and meanings (src/content/sayings.ts) and the reasons after a chat answer (src/content/chatWhy.ts). */
describe('the sayings and the chat reasons in Dutch, for the coach', () => {
  const source: Record<string, string> = {};
  for (const s of lessonSayings) {
    source[`${s.id}.m`] = s.meaning;
    source[`${s.id}.s`] = s.situation;
    s.options.forEach((o, i) => { source[`${s.id}.o${i + 1}`] = o; });
    source[`${s.id}.w`] = s.why;
  }
  for (const id of chatWhyIds) {
    const r = chatWhy(id.replace(/\.why$/, ''));
    if (r) source[r.id] = r.en;
  }
  const pl: Record<string, unknown> = { ...sayingsPl.gloss, ...learnPl.gloss };
  const tr: Record<string, unknown> = { ...sayingsTr.gloss, ...learnTr.gloss };
  const kept = (g: Record<string, unknown>, key: string, inner: string) =>
    g[key] !== undefined && JSON.stringify(g[key]).includes(JSON.stringify(inner).slice(1, -1));
  const dutchQuote = (key: string, inner: string) => kept(pl, key, inner) && kept(tr, key, inner);

  it('every saying and every chat reason has its Dutch (an answer that is one Dutch sentence: none)', () => {
    expect(chatWhyIds.length).toBeGreaterThan(300);
    for (const [key, en] of Object.entries(source)) {
      const all = /^"([^"]*)"$/.exec(en);
      // In talk.ts, or in the file of a newer round (work6.ts): any file of src/i18n/coach.
      if (/\.o[123]$/.test(key) && all && dutchQuote(key, all[1])) expect(coachTips[key], key).toBeUndefined();
      else expect(coachTips[key]?.trim(), key).toBeTruthy();
    }
    for (const key of Object.keys(talkNl)) expect(source[key], key).toBeDefined();
  });

  it('follows the English sentence for sentence, keeps the numbers and the Dutch speech', () => {
    for (const [key, nl] of Object.entries(talkNl)) {
      const text = source[key];
      if (/\.(s|w|why)$/.test(key)) expect(sentences(nl).length, `${key}: ${nl}`).toBe(sentences(text).length);
      for (const n of text.match(/\d+(?:[:.,]\d+)*/g) ?? []) expect(nl.includes(n) || nl.includes(n.replace(/(\d)\.(\d)/g, '$1,$2')) || nl.includes(n.replace(/(\d),(\d{3})/g, '$1.$2')), `${key}: ${n}`).toBe(true);
      for (const quote of text.match(/"[A-Z][^"]*[.?!]"/g) ?? []) if (dutchQuote(key, quote.slice(1, -1))) expect(nl, `${key}: ${quote}`).toContain(quote);
    }
  });

  it('a saying question: the situation without the quote a second time, and the answers, in Dutch', () => {
    registerCoachDutch(dutch, RULES_ONLY, coachTips);
    const tr = getHelpLanguage('tr');
    const saying = lessonSayings.find((s) => s.id === 'zg.koning') ?? lessonSayings[0];
    const tip = sayingQuestion(saying);
    const html = renderToStaticMarkup(createElement(SituationExercise, { ex: { kind: 'situation', tip, options: [...tip.options] }, lang: tr, locked: true, onAnswer: noop }));
    expect(html).toContain('class="bi-nl" lang="nl" dir="ltr">Wat klopt?<');
    for (const o of tip.options) if (talkNl[o.id]) expect(html, o.id).toContain(`class="bi-nl" lang="nl" dir="ltr">${talkNl[o.id]}<`);
    expect(html).toMatch(/class="bi-nl" lang="nl" dir="ltr">[^<]*…/);
  });
});
