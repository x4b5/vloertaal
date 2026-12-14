import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { units } from '../src/content/curriculum';
import { getHelpLanguage, registerPack } from '../src/i18n/all';
import nlPack from '../src/i18n/packs/nl';
import { Gate } from '../src/components/Gate';
import { CountryScreen } from '../src/components/Country';
import { ONE_PHONE_OK_DELAY_MS, OnePhoneScreen } from '../src/components/OnePhone';
import { shownColour } from '../src/components/Colour';
import {
  ONB_ORDER,
  onboardingStep,
  previousStep,
  shouldAskCountry,
  stepIndex,
  trialLessonAllowed,
  TRY_LESSON_ID,
} from '../src/lib/onboarding';
import { forgetLinkedUnit, rememberedLinkedUnit, rememberLinkedUnit } from '../src/lib/unitLink';
import { OPEN_TO_ALL } from '../src/lib/access';

const fresh = { onboarded: false, helpLang: null, gender: undefined, genderAsked: false, sector: undefined } as const;

describe('first-run order: language, gender (gendered only), password, sector', () => {
  it('asks "Woman or man?" before the password for a help language with gender', () => {
    expect(onboardingStep(fresh, null)).toBe('language');
    const pl = { ...fresh, onboarded: true, helpLang: 'pl' as const };
    expect(onboardingStep(pl, null)).toBe('gender');
    // Then "Lees je makkelijk in je eigen taal?" (a help language), then the password.
    expect(onboardingStep({ ...pl, gender: 'f', genderAsked: true }, null)).toBe('read');
    expect(onboardingStep({ ...pl, gender: 'f', genderAsked: true, readAsked: true }, null)).toBe('gate');
    expect(onboardingStep({ ...pl, gender: 'f', genderAsked: true, readAsked: true }, 'preview')).toBe('sector');
    // Then "In welk land werk je?", the page "use this one phone" and then the home (no colour page).
    expect(onboardingStep({ ...pl, gender: 'f', genderAsked: true, readAsked: true, sector: 'none' }, 'preview')).toBe('country');
    expect(onboardingStep({ ...pl, gender: 'f', genderAsked: true, readAsked: true, sector: 'none', country: 'be' }, 'preview')).toBe('phone');
    expect(onboardingStep({ ...pl, gender: 'f', genderAsked: true, readAsked: true, sector: 'none', country: 'be', phoneNotice: true }, 'preview')).toBe('done');
  });

  it('goes straight to the password for a help language without gender, and for English only', () => {
    expect(onboardingStep({ ...fresh, onboarded: true, helpLang: 'tr', readAsked: true }, null)).toBe('gate');
    expect(onboardingStep({ ...fresh, onboarded: true, helpLang: 'fa', readAsked: true }, null)).toBe('gate');
    expect(onboardingStep({ ...fresh, onboarded: true, helpLang: null }, null)).toBe('gate');
  });

  it('back from the sector shows the password page again, with the code kept (not while open to all)', () => {
    const p = { ...fresh, onboarded: true, helpLang: 'ar' as const, gender: 'm' as const, genderAsked: true, readAsked: true as const };
    expect(onboardingStep(p, 'full', true)).toBe(OPEN_TO_ALL ? 'sector' : 'gate');
    expect(previousStep('sector', p)).toBe(OPEN_TO_ALL ? 'read' : 'gate');
  });

  it('every back arrow goes to the page before it', () => {
    const pl = { ...fresh, onboarded: true, helpLang: 'pl' as const };
    const tr = { ...fresh, onboarded: true, helpLang: 'tr' as const };
    expect(previousStep('gender', pl)).toBe('language');
    expect(previousStep('read', pl)).toBe('gender');
    expect(previousStep('read', tr)).toBe('language');
    expect(previousStep('gate', pl)).toBe('read');
    expect(previousStep('gate', tr)).toBe('read');
    expect(previousStep('gate', { ...fresh, onboarded: true })).toBe('language');
    expect(previousStep('language', pl)).toBeNull();
    expect(stepIndex('language')).toBeLessThan(stepIndex('gender'));
    expect(stepIndex('gender')).toBeLessThan(stepIndex('read'));
    expect(stepIndex('read')).toBeLessThan(stepIndex('gate'));
    expect(stepIndex('gate')).toBeLessThan(stepIndex('sector'));
  });

  it('a learner from before the gender question with a sector keeps the one-time page (not a first-run step)', () => {
    const old = { ...fresh, onboarded: true, helpLang: 'pl' as const, sector: 'none' as const, country: 'nl' as const, phoneNotice: true };
    expect(onboardingStep(old, 'full')).toBe('done');
  });
});

describe('"In welk land werk je?": right after the sector, in both tracks', () => {
  const done = { best: 1, times: 1 };
  it('comes after the sector in the first run, and back goes to the sector', () => {
    for (const helpLang of ['tr', 'nl', null] as const) {
      const p = { ...fresh, onboarded: true, helpLang, sector: 'construction' as const, completed: {}, xp: 0 };
      expect(onboardingStep(p, 'full'), String(helpLang)).toBe('country');
      expect(shouldAskCountry(p)).toBe(false);
      expect(onboardingStep({ ...p, country: 'nl' }, 'full')).toBe('phone');
      expect(onboardingStep({ ...p, country: 'nl', phoneNotice: true }, 'full')).toBe('done');
    }
    expect(previousStep('country', { ...fresh, onboarded: true, helpLang: 'tr' })).toBe('sector');
    expect(stepIndex('sector')).toBeLessThan(stepIndex('country'));
    expect(stepIndex('country')).toBeLessThan(stepIndex('done'));
  });

  it('a learner who began before the question: once on opening the home, not as a first-run step', () => {
    const old = { ...fresh, onboarded: true, helpLang: 'tr' as const, sector: 'none' as const, completed: { 'l.hello': done }, xp: 10 };
    expect(onboardingStep(old, 'full')).toBe('done');
    expect(shouldAskCountry(old)).toBe(true);
    // Chosen (either country): never again.
    expect(shouldAskCountry({ ...old, country: 'nl' })).toBe(false);
    expect(shouldAskCountry({ ...old, country: 'be' })).toBe(false);
  });

  it('has two cards and nothing else to tap (the back arrow only in the first run)', () => {
    const tr = getHelpLanguage('tr', 'f');
    const first = renderToStaticMarkup(createElement(CountryScreen, { lang: tr, onDone: () => {}, onBack: () => {} }));
    expect(tappables(first)).toHaveLength(2);
    expect(first).toContain('chrome-back');
    expect(first).toContain('België (Vlaanderen)');
    expect(first).toContain(tr!.ui.countryBe!);
    const old = renderToStaticMarkup(createElement(CountryScreen, { lang: tr, onDone: () => {} }));
    expect(tappables(old)).toHaveLength(2);
    expect(old).not.toContain('chrome-back');
  });
});

/** The things to tap on a rendered page (the back arrow is chrome; speakers do not count). */
function tappables(html: string): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(/<(button|input)\b[^>]*>/g)) {
    const tag = m[0];
    if (/class="[^"]*\b(chrome-back|speak|help-say)\b/.test(tag)) continue;
    out.push(tag);
  }
  return out;
}

describe('"No code? Start with the first lessons": the sneak preview without a code', () => {
  const ar = getHelpLanguage('ar', 'f');

  it('without the button: the field and "Unlock", two things to tap', () => {
    const html = renderToStaticMarkup(createElement(Gate, { lang: ar, onAccess: () => {}, onBack: () => {} }));
    expect(html).not.toContain('gate-try');
    expect(tappables(html)).toHaveLength(2); // the field and "Unlock"
    expect(html).toContain('chrome-back');
  });

  it('with it: one more button, in the help language and gender, still at most three things to tap', () => {
    const html = renderToStaticMarkup(createElement(Gate, { lang: ar, onAccess: () => {}, onBack: () => {}, onFree: () => {} }));
    expect(html).toContain('gate-try');
    expect(html).toContain(ar!.ui.startFree!);
    expect(tappables(html)).toHaveLength(3);
  });

  it('lesson 1.1 is the old trial lesson', () => {
    expect(TRY_LESSON_ID).toBe(units[0].lessons[0].id);
    expect(trialLessonAllowed(TRY_LESSON_ID)).toBe(true);
    expect(trialLessonAllowed(units[0].lessons[1].id)).toBe(false);
    expect(trialLessonAllowed(units[1].lessons[0].id)).toBe(false);
  });
});

describe('the password page explained', () => {
  it('says who gives the code and that nothing leaves the phone, in the help language and gender', () => {
    const tiF = getHelpLanguage('ti', 'f')!;
    const tiM = getHelpLanguage('ti', 'm')!;
    const html = renderToStaticMarkup(createElement(Gate, { lang: tiF, onAccess: () => {}, onBack: () => {} }));
    expect(html).toContain(tiF.ui.gateWho!);
    expect(html).toContain(tiF.ui.gateTrust!);
    expect(tiF.ui.gateWho).not.toBe(tiM.ui.gateWho);
    // What the app is, in the help language; the Dutch question with its one speaker.
    expect(html).toContain(tiF.ui.appTagline!);
    expect(html).toContain('Wat is de code?');
    expect(html.match(/class="speak /g)).toHaveLength(1);
  });

  it('back from the sector: the accepted code shows as accepted and the button is on', () => {
    const pl = getHelpLanguage('pl', 'f')!;
    const html = renderToStaticMarkup(createElement(Gate, { lang: pl, onAccess: () => {}, onBack: () => {}, accepted: 'preview', code: 'testcode' }));
    expect(html).toContain('pw-ok');
    expect(html).toContain('value="testcode"');
    expect(html).not.toMatch(/<button type="submit"[^>]*disabled/);
  });
});

describe('a coach link is kept until the home has shown it', () => {
  let store: Map<string, string>;
  const real = (globalThis as { localStorage?: Storage }).localStorage;
  beforeEach(() => {
    store = new Map();
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    };
  });
  afterEach(() => { (globalThis as { localStorage?: unknown }).localStorage = real; });

  it('survives a reload, is forgotten once shown, and ignores unknown units', () => {
    expect(rememberedLinkedUnit()).toBeNull();
    rememberLinkedUnit('u.safety');
    expect(rememberedLinkedUnit()).toBe('u.safety');
    forgetLinkedUnit();
    expect(rememberedLinkedUnit()).toBeNull();
    store.set('vloertaal.linkedUnit', 'u.greenhouse');
    expect(rememberedLinkedUnit()).toBeNull();
  });

  it('blocked storage is no error', () => {
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('blocked'); },
      removeItem: () => { throw new Error('blocked'); },
    };
    expect(() => rememberLinkedUnit('u.safety')).not.toThrow();
    expect(rememberedLinkedUnit()).toBeNull();
    expect(() => forgetLinkedUnit()).not.toThrow();
  });
});

describe('the first Dutch word on the first tap', () => {
  it('is the default recorded voice\'s own "hallo" file (no new audio)', async () => {
    const { readFileSync, existsSync } = await import('node:fs');
    const voices = JSON.parse(readFileSync('public/audio-el/voices.json', 'utf8')) as { voices: { key: string; said: Record<string, string> }[] };
    expect(voices.voices[0].key).toBe('thijmen');
    expect(voices.voices[0].said['w.hallo']).toBe('hallo');
    expect(existsSync('public/audio-el/thijmen/w.hallo.mp3')).toBe(true);
  });
});

describe('"Use this one phone": a page of its own, the last of the first run (20 November 2026)', () => {
  // Without a back end what a learner does lives on one device. The password page said so in a
  // small line, but that page is skipped while the app is open to all, and a line under a
  // question is read over: a page with one button, so nobody starts without having seen it.
  const p = { ...fresh, onboarded: true, helpLang: 'tr' as const, sector: 'none' as const, country: 'nl' as const, completed: {}, xp: 0 };
  const done = { best: 1, times: 1 };

  it('comes after the country, once, and back goes to the country', () => {
    expect(onboardingStep(p, 'full')).toBe('phone');
    expect(onboardingStep({ ...p, phoneNotice: true }, 'full')).toBe('done');
    expect(previousStep('phone', p)).toBe('country');
    expect(stepIndex('country')).toBeLessThan(stepIndex('phone'));
    expect(stepIndex('phone')).toBeLessThan(stepIndex('done'));
  });

  it('is not shown to a learner who already began: they are on their phone already', () => {
    expect(onboardingStep({ ...p, completed: { [TRY_LESSON_ID]: done } }, 'full')).toBe('done');
    expect(onboardingStep({ ...p, xp: 10 }, 'full')).toBe('done');
  });

  it('says it in the help language, with one button to go on and the back arrow', () => {
    const tr = getHelpLanguage('tr', 'f');
    const page = renderToStaticMarkup(createElement(OnePhoneScreen, { lang: tr, onDone: () => {}, onBack: () => {} }));
    expect(page).toContain('one-phone-ok');
    expect(page).toContain(tr!.ui.noticeOk!);
    expect(page).toContain('chrome-back');
    expect((page.match(/<button/g) ?? []).filter((b) => b).length).toBeLessThanOrEqual(3); // back, read aloud, go on
    // English until the help language has the two lines.
    expect(page).toContain(tr!.ui.onePhoneTitle ?? 'What you learn is only on this phone.');
    expect(page).toContain(tr!.ui.onePhoneText ?? 'Always use this phone.');
  });

  it('in Dutch: the two sentences as agreed', () => {
    registerPack(nlPack);
    const nl = getHelpLanguage('nl');
    const page = renderToStaticMarkup(createElement(OnePhoneScreen, { lang: nl, onDone: () => {}, onBack: () => {} }));
    expect(page).toContain('Wat je leert, staat alleen op deze telefoon.');
    expect(page).toContain('Gebruik steeds deze telefoon.');
    expect(page.indexOf('Wat je leert')).toBeLessThan(page.indexOf('Gebruik steeds'));
    expect(page.indexOf('Gebruik steeds')).toBeLessThan(page.indexOf('one-phone-ok'));
  });

  it('holds the OK button back at first (grey, filling up), so the two sentences are read before it can be tapped', () => {
    const tr = getHelpLanguage('tr', 'f');
    const page = renderToStaticMarkup(createElement(OnePhoneScreen, { lang: tr, onDone: () => {}, onBack: () => {} }));
    expect(page).toMatch(/class="[^"]*one-phone-ok[^"]*btn-filling[^"]*"[^>]*disabled/);
    // Grey, filling up until it can be tapped (src/components/GoFill.tsx).
    expect(page).toContain('class="go-fill"');
    expect(ONE_PHONE_OK_DELAY_MS).toBeGreaterThanOrEqual(1500);
    expect(ONE_PHONE_OK_DELAY_MS).toBeLessThanOrEqual(3000);
  });
});

describe('no colour in the first run (5 November 2026)', () => {
  const p = { ...fresh, onboarded: true, helpLang: 'tr' as const, sector: 'none' as const, country: 'nl' as const, phoneNotice: true, completed: {}, xp: 0 };

  it('the country is the last question: after it "use this one phone" and the home, without a colour page', () => {
    expect(onboardingStep(p, 'full')).toBe('done');
    expect(onboardingStep({ ...p, country: undefined }, 'full')).toBe('country');
    expect(ONB_ORDER).not.toContain('colour');
    expect(ONB_ORDER.slice(-3)).toEqual(['country', 'phone', 'done']);
  });

  it('an older "auto" shows as the colour it gives on this device', () => {
    expect(shownColour('auto')).toMatch(/^(light|dark)$/);
    expect(shownColour('haven')).toBe('haven');
  });
});
