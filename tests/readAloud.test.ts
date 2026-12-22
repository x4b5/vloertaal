import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { findLesson, teachingLessons, units } from '../src/content/curriculum';
import { isMixLesson } from '../src/content/review';
import { gloss, ui } from '../src/i18n';
import { getHelpLanguage } from '../src/i18n/all';
import { languageMeta } from '../src/i18n/meta';
import { IntroCard, MeaningExercise, ReadAloudMode } from '../src/components/Exercises';
import { ReadEasyScreen } from '../src/components/ReadEasy';
import { buildLesson, PROGRESSION, unitIndexOf, type Exercise } from '../src/lib/exercises';
import { setHelpIndex } from '../src/lib/helpAudio';
import { onboardingStep, previousStep } from '../src/lib/onboarding';
import { emptyProgress, progressFrom } from '../src/lib/progress';
import { asksReading, READ_ALOUD_TYPE_FROM, readAloudOn } from '../src/lib/readAloud';
import { settingsRows } from '../src/lib/settingsMenu';
import { helpClipsFor, meaningClipId, meaningWords, READ_ALOUD_CLIP_KEYS } from '../scripts/help-clips-list';

/**
 * "Voorlezen" (src/lib/readAloud.ts; the didactics review of 5 December 2026, improvement 1): for a
 * learner who does not read easily in their own language. Asked once in the first run, changeable
 * in Settings; in a lesson the help-language texts can be heard and less has to be read.
 */

const fresh = { onboarded: false, helpLang: null, gender: undefined, genderAsked: false, sector: undefined } as const;
const noop = () => {};

afterEach(() => setHelpIndex(null));

describe('the setting', () => {
  it('is off by default and for a save from before it', () => {
    expect(readAloudOn(emptyProgress)).toBe(false);
    const old = progressFrom({ onboarded: true, helpLang: 'ar', xp: 40, completed: {}, sector: 'none' });
    expect(readAloudOn(old)).toBe(false);
    expect(old.readAsked).toBeUndefined();
  });

  it('is kept when saved, and anything but true reads as off', () => {
    expect(readAloudOn(progressFrom({ ...emptyProgress, readAloud: true, readAsked: true }))).toBe(true);
    expect(progressFrom({ ...emptyProgress, readAloud: true, readAsked: true }).readAsked).toBe(true);
    for (const junk of ['yes', 1, false, null, {}]) {
      const p = progressFrom({ ...emptyProgress, readAloud: junk, readAsked: junk });
      expect(readAloudOn(p), String(junk)).toBe(false);
      expect(p.readAsked, String(junk)).toBeUndefined();
    }
  });

  it('has a row in Settings › Lessen under Geluid, only with a help language', () => {
    const ctx = { helpLang: true, gender: false, preview: false, install: false, offline: false };
    expect(settingsRows('lessons', ctx).slice(0, 2)).toEqual(['sound', 'reading']);
    // English only, and the work-rules track (all Dutch): no row.
    expect(settingsRows('lessons', { ...ctx, helpLang: false })).not.toContain('reading');
    expect(settingsRows('lessons', { ...ctx, rules: true })).not.toContain('reading');
  });
});

describe('"Lees je makkelijk in je eigen taal?" in the first run', () => {
  it('is asked for a help language only: not for English only or the work-rules track', () => {
    expect(asksReading('ar')).toBe(true);
    expect(asksReading('tr')).toBe(true);
    expect(asksReading(null)).toBe(false);
    expect(asksReading('nl')).toBe(false);
    expect(onboardingStep({ ...fresh, onboarded: true, helpLang: 'nl' }, 'full')).toBe('sector');
    expect(onboardingStep({ ...fresh, onboarded: true }, 'full')).toBe('sector');
  });

  it('only where the phone can read the help language aloud: no promise it cannot keep (C8b, 19 December 2026)', () => {
    const heard = (code: string) => code === 'ar';
    expect(asksReading('ar', heard)).toBe(true);
    expect(asksReading('ti', heard)).toBe(false);
    expect(asksReading('so', () => false)).toBe(false);
  });

  it('comes after the language (and "Vrouw of man?"), before the sector, and once', () => {
    const tr = { ...fresh, onboarded: true, helpLang: 'tr' as const };
    expect(onboardingStep(tr, 'full')).toBe('read');
    expect(onboardingStep({ ...tr, readAsked: true }, 'full')).toBe('sector');
    const ar = { ...fresh, onboarded: true, helpLang: 'ar' as const };
    expect(onboardingStep(ar, 'full')).toBe('gender');
    expect(onboardingStep({ ...ar, gender: 'f', genderAsked: true }, 'full')).toBe('read');
    expect(previousStep('read', ar)).toBe('gender');
    expect(previousStep('read', tr)).toBe('language');
  });

  it('is never asked of a learner who began before it (existing learners are unaffected)', () => {
    const old = { ...fresh, onboarded: true, helpLang: 'ar' as const, gender: 'm' as const, genderAsked: true, sector: 'none' as const, country: 'nl' as const, phoneNotice: true, completed: { 'l.hello': { best: 1, times: 1 } }, xp: 10 };
    expect(onboardingStep(old, 'full')).toBe('done');
  });

  it('shows the question in Dutch and the help language, said aloud, with two answers that can be heard', () => {
    const ar = getHelpLanguage('ar', 'f')!;
    setHelpIndex({ langs: { ar: { readEasyYes: ar.ui.readEasyYes!, readEasyNo: ar.ui.readEasyNo!, readEasyTitle: ar.ui.readEasyTitle! } } });
    const html = renderToStaticMarkup(createElement(ReadEasyScreen, { lang: ar, onDone: noop, onBack: noop }));
    expect(html).toContain('Lees je makkelijk in je eigen taal?');
    expect(html).toContain(ar.ui.readEasyTitle);
    expect(html).toContain('Nee, lees het me voor');
    // Two answers to tap; each with its own listen button in the help language (not an answer).
    expect(html.match(/class="max3-card /g)).toHaveLength(2);
    expect(html.match(/class="help-say"/g)?.length).toBeGreaterThanOrEqual(3);
  });
});

describe('in a lesson: the help-language texts can be heard', () => {
  const ar = getHelpLanguage('ar', 'm')!;
  const words = findLesson('l.hello')!.lesson.words;
  const [ja, nee, dank] = ['w.ja', 'w.nee', 'w.dankjewel'].map((id) => words.find((w) => w.id === id)!);
  const meaning: Extract<Exercise, { kind: 'meaning' }> = { kind: 'meaning', word: ja, options: [ja, nee, dank] };
  // The phone has no Arabic voice here: recordings of these texts make the buttons show.
  const recorded = () => setHelpIndex({ langs: { ar: {
    q: ar.ui.whatDoesThisMean!, a: ar.gloss['w.ja'], b: ar.gloss['w.nee'], c: ar.gloss['w.dankjewel'],
  } } });
  const inMode = (el: ReturnType<typeof createElement>) => createElement(ReadAloudMode.Provider, { value: { on: true, heard: new Set() } } as never, el);

  it('"Wat betekent dit?": the question and every meaning get a listen button, only in the mode', () => {
    recorded();
    const off = renderToStaticMarkup(createElement(MeaningExercise, { ex: meaning, lang: ar, locked: false, onAnswer: noop }));
    expect(off).not.toContain('help-say');
    const on = renderToStaticMarkup(inMode(createElement(MeaningExercise, { ex: meaning, lang: ar, locked: false, onAnswer: noop })));
    expect(on.match(/class="help-say"/g)).toHaveLength(4);
    expect(on).toContain('prompt-say');
    // Beside the cards, never inside one (hearing never picks an answer).
    for (const card of on.matchAll(/<button[^>]*class="choice [^"]*"[^>]*>([\s\S]*?)<\/button>/g)) expect(card[1]).not.toContain('help-say');
  });

  it('the word card: its meaning gets a listen button in the mode', () => {
    recorded();
    const card = createElement(IntroCard, { ex: { kind: 'intro', word: ja }, lang: ar, locked: false, onAnswer: noop });
    expect(renderToStaticMarkup(card)).not.toContain('help-say');
    expect(renderToStaticMarkup(inMode(card))).toContain(`aria-label="${ui('readAloud', ar).help}"`);
    expect(gloss(ja.id, ja.en, ar).help).toBe(ar.gloss['w.ja']);
  });
});

describe('in a lesson: less to read (buildLesson `readAloud`)', () => {
  const teaching = units.flatMap((u, at) => u.lessons.filter((l) => !isMixLesson(l)).map((l) => ({ l, at })));
  const mixes = units.flatMap((u) => u.lessons.filter(isMixLesson));

  it('changes nothing when off', () => {
    for (const { l } of teaching.slice(0, 40)) {
      expect(buildLesson(l, { review: false, seed: 3, readAloud: false })).toEqual(buildLesson(l, { review: false, seed: 3 }));
    }
  });

  it('keeps every lesson as long, with the same words asked', () => {
    for (const { l } of teaching) {
      const a = buildLesson(l, { review: false, seed: 11, speak: true });
      const b = buildLesson(l, { review: false, seed: 11, speak: true, readAloud: true });
      expect(b.length, l.id).toBe(a.length);
    }
  });

  it('the last quiz of the new words stays "what does it mean" (meanings that can be heard), not the meaning as text', () => {
    const later = teaching.filter(({ at }) => at >= PROGRESSION.pickDutch);
    expect(later.length).toBeGreaterThan(0);
    for (const { l } of later) {
      const ex = buildLesson(l, { review: false, seed: 5, readAloud: true });
      // The quizzes between the word cards (before the tip or the match board).
      const quiz = ex.slice(0, ex.findIndex((e) => e.kind === 'tip' || e.kind === 'match')).filter((e) => e.kind !== 'intro' && e.kind !== 'klank');
      expect(quiz.every((e) => e.kind === 'meaning'), l.id).toBe(true);
    }
  });

  it('a review asks "which one is …?" with picture cards where it can, as for a reader of another script', () => {
    const dutch = (xs: Exercise[]) => xs.filter((e) => e.kind === 'dutch');
    let pictures = 0;
    for (const l of mixes) {
      for (const seed of [1, 2]) {
        const mode = dutch(buildLesson(l, { review: true, seed, readAloud: true }));
        expect(mode, l.id).toEqual(dutch(buildLesson(l, { review: true, seed, nonLatin: true })));
        pictures += mode.filter((e) => e.kind === 'dutch' && !e.textOnly).length;
      }
    }
    expect(pictures).toBeGreaterThan(0);
  });

  it('types what you hear later: picked from cards until READ_ALOUD_TYPE_FROM, written after it', () => {
    expect(READ_ALOUD_TYPE_FROM).toBeGreaterThan(PROGRESSION.type);
    const between = teachingLessons.filter((l) => { const u = unitIndexOf(l); return u >= PROGRESSION.type && u < READ_ALOUD_TYPE_FROM; });
    const after = teachingLessons.filter((l) => unitIndexOf(l) >= READ_ALOUD_TYPE_FROM);
    const typed = (xs: Exercise[]) => xs.filter((e): e is Extract<Exercise, { kind: 'type' }> => e.kind === 'type' && (e.options?.length ?? 0) > 1);
    const normal = between.flatMap((l) => typed(buildLesson(l, { review: false, seed: 42 })));
    expect(normal.length).toBeGreaterThan(0);
    expect(normal.every((e) => !e.pick)).toBe(true);
    const mode = between.flatMap((l) => typed(buildLesson(l, { review: false, seed: 42, readAloud: true })));
    expect(mode.length).toBe(normal.length);
    expect(mode.every((e) => e.pick)).toBe(true);
    const late = after.flatMap((l) => typed(buildLesson(l, { review: false, seed: 42, readAloud: true })));
    expect(late.length).toBeGreaterThan(0);
    expect(late.every((e) => !e.pick)).toBe(true);
  });
});

describe('the lines to record for it (scripts/help-clips-list.ts)', () => {
  it('has the question of the first run, the questions of the exercises and the meanings of the first topics, in every language', () => {
    const first = meaningWords();
    expect(first.length).toBeGreaterThan(30);
    expect(first[0].id).toBe(units[0].lessons[0].words[0].id);
    for (const l of languageMeta) {
      const lang = getHelpLanguage(l.code)!;
      const clips = helpClipsFor(l.code);
      const texts = new Set(clips.map((c) => c.text));
      for (const { key } of READ_ALOUD_CLIP_KEYS) expect(texts.has(ui(key, lang).help!), `${l.code} ${key}`).toBe(true);
      for (const w of first) expect(texts.has(lang.gloss[w.id]), `${l.code} ${w.id}`).toBe(true);
      // The file name of a meaning: the word's id without dots.
      expect(clips.find((c) => c.text === lang.gloss['w.hallo'])?.id.split('.')[0]).toBe(meaningClipId('w.hallo'));
    }
  });
});
