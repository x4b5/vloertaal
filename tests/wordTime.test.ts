import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { IntroCard, wordAfterMeaningMs, WORD_AFTER_MEANING_MS } from '../src/components/Exercises';
import { WORD_TIME_KEYS, WordTimeSetting, wordTimeParts } from '../src/components/WordTimeSetting';
import { getHelpLanguage } from '../src/i18n/all';
import { uiNl } from '../src/i18n/nl';
import { GO_DELAY_MS, GO_HOLD_MAX_MS, goHoldMaxMs, startGoHold, forgetGoHolds } from '../src/lib/goHold';
import { ECHO_GAP_MS, echoAfterMs, followSayAloud, SAY_FALLBACK_MS, SAY_SETTLE_MS, turnMs } from '../src/lib/sayAloud';
import { settingsRows } from '../src/lib/settingsMenu';
import { KEYS } from '../src/lib/storageKeys';
import { forgetWordTime, setWordTimeStep, WORD_TIME_DEFAULT, WORD_TIME_FACTORS, WORD_TIME_NL, WORD_TIME_STEPS, wordTimeFactor, wordTimeStep } from '../src/lib/wordTime';
import { loadPictures } from '../src/pictures';

/*
 * "Tijd per woord" (the owner, 19 December 2026; src/lib/wordTime.ts): a slider in Settings that
 * sets how much time a new word's card gives: the wait before the Dutch word, the learner's turn
 * ("Zeg het hardop"), and the pause before the word sounds once more. The voice itself keeps its
 * own speed ("Tempo"). Five steps, the middle one as it was.
 */

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
    clear: () => store.clear(),
  });
  forgetWordTime();
  forgetGoHolds();
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); forgetWordTime(); });

describe('the step', () => {
  it('five steps from most time to least, the middle one as before', () => {
    expect(WORD_TIME_STEPS).toBe(5);
    expect(WORD_TIME_FACTORS).toHaveLength(5);
    expect(WORD_TIME_NL).toHaveLength(5);
    expect(WORD_TIME_KEYS).toHaveLength(5);
    expect(WORD_TIME_FACTORS[WORD_TIME_DEFAULT]).toBe(1);
    for (let i = 1; i < WORD_TIME_STEPS; i++) expect(WORD_TIME_FACTORS[i]).toBeLessThan(WORD_TIME_FACTORS[i - 1]);
    expect(WORD_TIME_NL[WORD_TIME_DEFAULT]).toBe('Normaal');
  });

  it('missing or unknown = the middle step; a choice is kept on this phone, the middle one as nothing', () => {
    expect(wordTimeStep()).toBe(WORD_TIME_DEFAULT);
    expect(wordTimeFactor()).toBe(1);
    setWordTimeStep(0);
    expect(localStorage.getItem(KEYS.wordTime)).toBe('0');
    forgetWordTime();
    expect(wordTimeStep()).toBe(0);
    expect(wordTimeFactor()).toBe(2);
    setWordTimeStep(WORD_TIME_DEFAULT);
    expect(localStorage.getItem(KEYS.wordTime)).toBeNull();
    for (const bad of ['9', '-1', '1.5', 'x', '']) {
      localStorage.setItem(KEYS.wordTime, bad);
      forgetWordTime();
      expect(wordTimeStep(), bad).toBe(WORD_TIME_DEFAULT);
    }
  });
});

describe('the waits of a word card', () => {
  it('at the middle step everything is as it was', () => {
    expect(wordAfterMeaningMs(1)).toBe(WORD_AFTER_MEANING_MS);
    expect(turnMs('het hesje', 1)).toBe(turnMs('het hesje'));
    expect(echoAfterMs('het hesje', 1)).toBe(echoAfterMs('het hesje'));
  });

  it('more time stretches the wait for the word, the turn and the pause before the echo; less time shortens them', () => {
    expect(wordAfterMeaningMs(2)).toBe(2 * WORD_AFTER_MEANING_MS);
    expect(wordAfterMeaningMs(0.5)).toBe(WORD_AFTER_MEANING_MS / 2);
    expect(turnMs('het hesje', 2)).toBe(2 * turnMs('het hesje'));
    expect(turnMs('het hesje', 0.5)).toBe(Math.round(turnMs('het hesje') / 2));
    expect(echoAfterMs('het hesje', 2)).toBe(turnMs('het hesje', 2) + 2 * ECHO_GAP_MS);
  });

  it('the echo comes after the stretched turn (followSayAloud)', () => {
    vi.useFakeTimers();
    const speech = new Set<(t: string, s: boolean, slow: boolean) => void>();
    const echoes: string[] = [];
    const stop = followSayAloud('het hesje', 'aloud', { shown: () => {}, pulse: () => {} }, {
      onSpeech: (fn) => { speech.add(fn); return () => { speech.delete(fn); }; },
      onSpeechLength: () => () => {},
      onSoundNeedsInternet: () => () => {},
      onUserAct: () => () => {},
      speak: (t) => { echoes.push(t); },
      factor: 2,
    });
    speech.forEach((fn) => fn('het hesje', true, false));
    speech.forEach((fn) => fn('het hesje', false, false));
    vi.advanceTimersByTime(SAY_SETTLE_MS);
    vi.advanceTimersByTime(echoAfterMs('het hesje') + 1);
    expect(echoes).toEqual([]);
    vi.advanceTimersByTime(echoAfterMs('het hesje', 2) - echoAfterMs('het hesje') - 1);
    expect(echoes).toEqual(['het hesje']);
    stop();
  });

  it('the word card reads the step, and only the word card (a tip keeps its own time)', () => {
    const cards = readFileSync('src/components/Exercises.tsx', 'utf8');
    expect(cards).toMatch(/setTimeout\(\(\) => setNlShown\(true\), wordAfterMeaningMs\(\)\)/);
    expect(cards).toMatch(/useState\(wordTimeFactor\)/);
    expect(cards.match(/wordTimeFactor/g)).toHaveLength(3);
  });
});

describe('Continue is never held too long', () => {
  it('on a word card the longest wait grows with more time, and still covers the slowest card', () => {
    const long = 'een heel lange zin met veel lettergrepen erin';
    for (const f of WORD_TIME_FACTORS) {
      expect(goHoldMaxMs('intro:w.hesje', f)).toBeGreaterThanOrEqual(GO_HOLD_MAX_MS);
      expect(goHoldMaxMs('intro:w.hesje', f)).toBeGreaterThanOrEqual(SAY_FALLBACK_MS + turnMs(long, f) + GO_DELAY_MS);
    }
    expect(goHoldMaxMs('intro:w.hesje', 2)).toBe(2 * GO_HOLD_MAX_MS);
    expect(goHoldMaxMs('tip:t.x', 2)).toBe(GO_HOLD_MAX_MS);
    expect(goHoldMaxMs(undefined, 2)).toBe(GO_HOLD_MAX_MS);
  });

  it('the hold of a word card opens at its own longest wait', () => {
    vi.useFakeTimers();
    setWordTimeStep(0);
    let open = 0;
    startGoHold('intro:w.hesje', () => { open += 1; });
    vi.advanceTimersByTime(GO_HOLD_MAX_MS);
    expect(open).toBe(0);
    vi.advanceTimersByTime(GO_HOLD_MAX_MS);
    expect(open).toBe(1);
  });
});

describe('in Settings (Lessen, under Tempo)', () => {
  const pl = getHelpLanguage('pl');
  beforeAll(async () => { await loadPictures(); });

  it('a row right after Tempo in the Taal track, not in Werkregels', () => {
    const ctx = { helpLang: true, gender: false, preview: false, install: false, offline: false };
    const rows = settingsRows('lessons', ctx);
    expect(rows.indexOf('wordtime')).toBe(rows.indexOf('tempo') + 1);
    expect(settingsRows('lessons', { ...ctx, rules: true })).not.toContain('wordtime');
  });

  it('a slider of five steps (left to right in every language), the step named, and the four parts with their time', () => {
    setWordTimeStep(1);
    const html = renderToStaticMarkup(createElement(WordTimeSetting, { lang: pl, soundOff: false }));
    expect(html).toMatch(/<label class="wt-slider" dir="ltr">/);
    expect(html).toMatch(/type="range" min="0" max="4" step="1"[^>]*value="1"/);
    expect(html).toContain('Meer tijd');
    expect(html).toContain(pl!.ui.wordTimeMore!);
    expect(html.match(/class="wt-seg /g)).toHaveLength(4);
    for (const key of ['wordTimeSee', 'wordTimeHear', 'wordTimeSay', 'wordTimeHearAgain'] as const) expect(html).toContain(uiNl[key] as string);
    // "Probeer het": one button; the example card only after a tap.
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).not.toContain('intro-card');
  });

  it('the parts grow with more time; the voice itself does not change', () => {
    const slow = wordTimeParts(2);
    const normal = wordTimeParts(1);
    expect(slow.map((p) => p.part)).toEqual(['see', 'hear', 'say', 'again']);
    expect(slow[0].ms).toBeGreaterThan(normal[0].ms);
    expect(slow[1].ms).toBe(normal[1].ms);
    expect(slow[2].ms).toBeGreaterThan(normal[2].ms);
    expect(slow[3].ms).toBeGreaterThan(normal[3].ms);
  });

  it('the example card does not use up the first times of "tap to hear"', () => {
    const html = renderToStaticMarkup(createElement(IntroCard, { ex: { kind: 'intro', word: { id: 'w.helm', nl: 'de helm', en: 'the helmet', emoji: '⛑️' } }, lang: pl, locked: false, onAnswer: () => {}, demo: true }));
    expect(html).toContain('intro-card');
    expect(localStorage.getItem(KEYS.firstTimes)).toBeNull();
  });
});

describe('on the word card itself (the owner, 20 December 2026)', () => {
  const pl = getHelpLanguage('pl');
  // The work-rules track: its screens are Dutch (dutchUi, src/lib/track.ts).
  const nl = { ...pl, code: 'nl' } as typeof pl;
  beforeAll(async () => { await loadPictures(); });
  const card = (props: { lang?: ReturnType<typeof getHelpLanguage>; demo?: boolean }) =>
    renderToStaticMarkup(createElement(IntroCard, { ex: { kind: 'intro', word: { id: 'w.helm', nl: 'de helm', en: 'the helmet', emoji: '⛑️' } }, locked: false, onAnswer: () => {}, ...props }));

  it('a turtle in the card that opens the slider; closed at first, so the card stays calm', () => {
    const html = card({ lang: pl });
    expect(html).toMatch(/<button type="button" class="icon-btn intro-time-btn" aria-expanded="false" aria-controls="intro-time" aria-label="Tijd per woord \(Czas na słowo\)"/);
    expect(html).not.toContain('type="range"');
  });

  it('not on the example card in Settings (the slider is there already), nor in the Dutch-only track', () => {
    expect(card({ lang: pl, demo: true })).not.toContain('intro-time-btn');
    expect(card({ lang: nl })).not.toContain('intro-time-btn');
  });
});
