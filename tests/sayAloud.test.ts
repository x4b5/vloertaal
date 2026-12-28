import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { DutchExercise, IntroCard, IntroSayLine, ListenExercise, MeaningExercise, TipCard, WORD_AFTER_MEANING_MS } from '../src/components/Exercises';
import { ModelLine } from '../src/components/RuleSteps';
import { cultureTips } from '../src/content/culture';
import { rulesUnits } from '../src/content/regels';
import { LessonPlayer } from '../src/components/LessonPlayer';
import { findLesson } from '../src/content/curriculum';
import { getHelpLanguage } from '../src/i18n/all';
import { uiEn } from '../src/i18n/types';
import { uiNl } from '../src/i18n/nl';
import { buildLesson, type Exercise } from '../src/lib/exercises';
import { CLIP_TAIL_MS, ECHO_GAP_MS, ECHO_START_MS, echoAfterMs, followSayAloud, VOICE_STILL_MS, voiceStillMs, keyActs, tapActs, TURN_BAR_DELAY_MS, SAY_FALLBACK_MS, SAY_SETTLE_MS, sayMode, type SayMode, turnMs } from '../src/lib/sayAloud';
import { loadPictures } from '../src/pictures';

/*
 * "Zeg het hardop" on a new word's card (the owner's request, 5 November 2026; src/lib/sayAloud.ts):
 *  - the line appears after the word has sounded, and its "your turn" sign plays after the
 *    picture has stopped moving (again after each replay);
 *  - without sound, or when nothing can play the word: "Zeg het zachtjes, of in je hoofd.", at once;
 *  - only on the intro card: never in a choice, a listening question, a review; not in Werkregels;
 *  - no button of its own (max. 3 per screen), and its place is kept while it waits (no jump);
 *  - the lips and their waves move once (about 2 s) and stand still; less motion stops them (styles.css);
 *  - once the bar is full, the word sounds once more ("Klopte het?"), unless the learner acts.
 */

type SpeechFn = (text: string, speaking: boolean, slow: boolean) => void;
type LengthFn = (text: string, clipSeconds: number, rate: number, measured?: readonly (readonly number[])[]) => void;

function fakeEnv(stillIn = 0) {
  const speech = new Set<SpeechFn>();
  const net = new Set<() => void>();
  const acts = new Set<() => void>();
  const echoes: string[] = [];
  const lengths = new Set<LengthFn>();
  return {
    env: {
      stillIn: () => stillIn,
      onSpeech: (fn: SpeechFn) => { speech.add(fn); return () => { speech.delete(fn); }; },
      onSpeechLength: (fn: LengthFn) => { lengths.add(fn); return () => { lengths.delete(fn); }; },
      onSoundNeedsInternet: (fn: () => void) => { net.add(fn); return () => { net.delete(fn); }; },
      speak: (text: string) => { echoes.push(text); },
      onUserAct: (fn: () => void) => { acts.add(fn); return () => { acts.delete(fn); }; },
    },
    say: (text: string, speaking: boolean) => speech.forEach((fn) => fn(text, speaking, false)),
    noNet: () => net.forEach((fn) => fn()),
    length: (text: string, seconds: number, rate: number, measured?: number[][]) => lengths.forEach((fn) => fn(text, seconds, rate, measured)),
    tap: () => acts.forEach((fn) => fn()),
    echoes,
    listeners: () => speech.size + net.size + acts.size + lengths.size,
  };
}

function follow(mode: SayMode, stillIn = 0, wasShown = false) {
  const f = fakeEnv(stillIn);
  const shown: SayMode[] = [];
  let pulses = 0;
  const stop = followSayAloud('het hesje', mode, { shown: (m) => shown.push(m), pulse: () => { pulses++; } }, f.env, wasShown);
  return { ...f, shown, pulses: () => pulses, stop };
}

describe('the line comes when the voice is still (the owner, 15 December 2026: it came too late)', () => {
  it('at the end of the last measured word, at the pace it plays at, not after the silence at the end', () => {
    // "de naam" (noa): the word ends at 700 ms, the file at 1071 ms; played at 0.75.
    expect(voiceStillMs(1.071, 0.75, [[0, 220], [220, 700]])).toBe(Math.round(700 / 0.75) + VOICE_STILL_MS);
    expect(voiceStillMs(1.071, 1, [[0, 220], [220, 700]])).toBe(700 + VOICE_STILL_MS);
  });

  it('not measured: the length minus the usual silence; a short clip keeps most of itself', () => {
    expect(voiceStillMs(1.5, 1)).toBe(1500 - CLIP_TAIL_MS + VOICE_STILL_MS);
    expect(voiceStillMs(0.5, 1)).toBe(300 + VOICE_STILL_MS);
    // A measurement that cannot be right (past the end) is not used.
    expect(voiceStillMs(1, 1, [[0, 5000]])).toBe(1000 - CLIP_TAIL_MS + VOICE_STILL_MS);
  });

  it('the line and the sign come when the voice is still, once; the real end later brings no second one', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.say('het hesje', true);
    t.length('het hesje', 1.2, 1, [[0, 300], [300, 800]]);
    vi.advanceTimersByTime(800 + VOICE_STILL_MS - 1);
    expect(t.shown).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(t.shown).toEqual(['aloud']);
    expect(t.pulses()).toBe(1);
    t.say('het hesje', false);
    vi.advanceTimersByTime(SAY_SETTLE_MS + 10);
    expect(t.pulses()).toBe(1);
    t.stop();
    vi.useRealTimers();
  });

  it('a replay before the voice is still: the first play brings no turn, the replay does', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.say('het hesje', true);
    t.length('het hesje', 1, 1, [[0, 700]]);
    vi.advanceTimersByTime(300);
    t.say('het hesje', false);
    t.say('het hesje', true);
    t.length('het hesje', 1, 1, [[0, 700]]);
    vi.advanceTimersByTime(500);
    expect(t.shown).toEqual([]);
    vi.advanceTimersByTime(300);
    expect(t.shown).toEqual(['aloud']);
    expect(t.pulses()).toBe(1);
    t.stop();
    vi.useRealTimers();
  });

  it('another line\'s length, or the echo\'s, changes nothing', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.length('iets anders', 0.5, 1);
    vi.advanceTimersByTime(2000);
    expect(t.shown).toEqual([]);
    t.stop();
    vi.useRealTimers();
  });
});

describe('when the line appears', () => {
  it('the line comes once the word has sounded, with the sign (12 December 2026: not while it sounds)', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    expect(t.shown).toEqual([]);
    t.say('het hesje', true);
    vi.advanceTimersByTime(1000);
    expect(t.shown).toEqual([]);
    t.say('het hesje', false);
    vi.advanceTimersByTime(SAY_SETTLE_MS - 1);
    expect(t.shown).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(t.shown).toEqual(['aloud']);
    expect(t.pulses()).toBe(1);
    t.stop();
    vi.useRealTimers();
  });

  it('a play cut off by the next one (a tap on the speaker): the line once, the sign after the last end', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.say('het hesje', true);
    t.say('het hesje', false);
    t.say('het hesje', true);
    vi.advanceTimersByTime(1000);
    expect(t.shown).toEqual([]);
    expect(t.pulses()).toBe(0);
    t.say('het hesje', false);
    vi.advanceTimersByTime(SAY_SETTLE_MS + 1);
    expect(t.shown).toEqual(['aloud']);
    expect(t.pulses()).toBe(1);
    t.stop();
    vi.useRealTimers();
  });

  it('another line, or an end without a start (a stop of the line before), does not count', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.say('de helm', true);
    t.say('de helm', false);
    t.say('het hesje', false);
    vi.advanceTimersByTime(SAY_SETTLE_MS);
    expect(t.shown).toEqual([]);
    t.stop();
    vi.useRealTimers();
  });

  it('a replay of the word plays the "your turn" sign again; the line shows once', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    for (let i = 0; i < 3; i++) { t.say('het hesje', true); t.say('het hesje', false); vi.advanceTimersByTime(SAY_SETTLE_MS + 1000); }
    expect(t.shown).toEqual(['aloud']);
    expect(t.pulses()).toBe(3);
    t.stop();
    vi.useRealTimers();
  });

  it('the sign (and its bar) does not wait for a moving picture (12 December 2026)', () => {
    vi.useFakeTimers();
    const t = follow('aloud', 900);
    t.say('het hesje', true);
    t.say('het hesje', false);
    vi.advanceTimersByTime(SAY_SETTLE_MS);
    expect(t.shown).toEqual(['aloud']);
    expect(t.pulses()).toBe(1);
    t.stop();
    vi.useRealTimers();
  });

  it('shows anyway when the word never reports its end', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    vi.advanceTimersByTime(SAY_FALLBACK_MS - 1);
    expect(t.shown).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(t.shown).toEqual(['aloud']);
    t.stop();
    vi.useRealTimers();
  });

  it('a stop ends the timers and the listeners (the card leaves)', () => {
    vi.useFakeTimers();
    const t = follow('aloud', 500);
    t.say('het hesje', true);
    t.say('het hesje', false);
    t.stop();
    vi.advanceTimersByTime(SAY_FALLBACK_MS);
    expect(t.pulses()).toBe(0);
    expect(t.listeners()).toBe(0);
    vi.useRealTimers();
  });
});

describe('the quiet line', () => {
  it('without sound, or when nothing can say the word', () => {
    expect(sayMode(false, false)).toBe('aloud');
    expect(sayMode(true, false)).toBe('quiet');
    expect(sayMode(false, true)).toBe('quiet');
  });

  it('shows at once, without waiting for a sound', () => {
    vi.useFakeTimers();
    const t = follow('quiet');
    expect(t.shown).toEqual(['quiet']);
    vi.advanceTimersByTime(1);
    expect(t.pulses()).toBe(1);
    t.stop();
    vi.useRealTimers();
  });

  it('when the word could not be heard for want of internet', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.noNet();
    expect(t.shown).toEqual(['quiet']);
    t.stop();
    vi.useRealTimers();
  });

  it('the sound switched while the line is up: the text follows, no extra sign', () => {
    vi.useFakeTimers();
    const t = follow('quiet', 0, true);
    vi.advanceTimersByTime(SAY_FALLBACK_MS);
    expect(t.shown).toEqual(['quiet']);
    expect(t.pulses()).toBe(0);
    t.stop();
    vi.useRealTimers();
  });
});

describe('on the word card', () => {
  const pl = getHelpLanguage('pl');
  const ar = getHelpLanguage('ar', 'f');
  const gear = findLesson('l.gear')!.lesson;
  const [helm, handschoenen, schoenen, hesje] = gear.words;
  const card = (props: Record<string, unknown>) => renderToStaticMarkup(createElement(IntroCard as never, { ex: { kind: 'intro', word: hesje }, onAnswer: () => {}, ...props } as never));
  const line = (html: string) => /<p class="say-aloud[^"]*"[\s\S]*?<\/p>/.exec(html)?.[0] ?? '';
  // The line as it is once the Dutch word is there (IntroCard shows it WORD_AFTER_MEANING_MS after the meaning).
  const sayLine = (props: Record<string, unknown>) => renderToStaticMarkup(createElement(IntroSayLine as never, { text: hesje.nl, soundOff: false, card: { current: null }, ...props } as never));
  beforeAll(async () => { await loadPictures(); });

  it('keeps its place hidden until the word has sounded (Dutch + the help language)', () => {
    const out = line(card({ lang: pl }));
    expect(out).toContain('class="say-aloud is-waiting"');
    expect(out).toContain('aria-hidden="true"');
    expect(out).toContain(uiNl.sayItAloud as string);
    expect(out).toContain(pl!.ui.sayItAloud!);
  });

  it('without sound: the quiet line, shown at once (with the Dutch word)', () => {
    const out = line(sayLine({ lang: pl, soundOff: true }));
    expect(out).toMatch(/class="say-aloud "/);
    expect(out).not.toContain('is-waiting');
    expect(out).toContain('Zeg het zachtjes, of in je hoofd.');
    expect(out).toContain(pl!.ui.sayItQuietly!);
  });

  it('English only: Dutch and English', () => {
    const out = line(sayLine({ soundOff: true }));
    expect(out).toContain('Zeg het zachtjes, of in je hoofd.');
    expect(out).toContain(uiEn.sayItQuietly);
  });

  it('right to left: the help line in its own direction, the Dutch isolated (its full stop at its end)', () => {
    const out = line(sayLine({ lang: ar, soundOff: true }));
    expect(out).toContain('dir="rtl"');
    expect(out).toContain('<span class="say-aloud-nl" lang="nl" dir="ltr">Zeg het zachtjes, of in je hoofd.</span>');
    expect(out).toContain(ar!.ui.sayItQuietly!);
  });

  it('adds no button: the card keeps its one speaker (and the turtle of "Tijd per woord", 20 December 2026; "Nog een keer" beside the picture, 28 December 2026)', () => {
    for (const soundOff of [false, true]) {
      const html = card({ lang: pl, soundOff });
      expect(line(html)).not.toMatch(/<button|tabindex|role="button"|<a /);
      expect(html.match(/<button/g)?.length, String(soundOff)).toBe(3);
      expect(html.match(/<button[^>]*class="speak /g)?.length, String(soundOff)).toBe(1);
      expect(html).toContain('intro-time-btn');
      expect(html).toContain('intro-again');
    }
  });

  it('a lesson without sound passes it on to the word card, and the card to its line', () => {
    const player = readFileSync('src/components/LessonPlayer.tsx', 'utf8');
    expect(player).toMatch(/<IntroCard [^>]*soundOff=\{soundOff\}/);
    const cards = readFileSync('src/components/Exercises.tsx', 'utf8');
    expect(cards).toMatch(/<IntroSayLine text=\{word\.nl\} soundOff=\{soundOff\}/);
    // (The line itself, quiet: the tests above.)
    expect(LessonPlayer).toBeTypeOf('function');
    expect(gear.id).toBe('l.gear');
  });

  it('shows the meaning first and the Dutch word after it, its place kept until then (the owner, 14 December 2026)', () => {
    const html = card({ lang: pl });
    const meaning = html.indexOf('intro-meaning');
    const dutch = html.indexOf('class="intro-nl');
    expect(meaning).toBeGreaterThan(-1);
    expect(dutch).toBeGreaterThan(meaning);
    expect(html).toMatch(/class="intro-nl [^"]*is-waiting"[^>]*aria-hidden="true"/);
    expect(WORD_AFTER_MEANING_MS).toBe(1000);
  });

  it('not in Werkregels (Dutch screens): no line', () => {
    const nl = { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', dir: 'ltr', reviewed: true, ui: uiNl, gloss: {} };
    expect(card({ lang: nl })).not.toContain('say-aloud');
  });

  it('not in a choice or a listening question', () => {
    const others: Exercise[] = [
      { kind: 'meaning', word: hesje, options: [handschoenen, helm, hesje] },
      { kind: 'dutch', word: helm, options: [hesje, handschoenen, helm] },
      { kind: 'listen', word: schoenen, options: [helm, schoenen, hesje] },
    ];
    const parts = { meaning: MeaningExercise, dutch: DutchExercise, listen: ListenExercise } as const;
    for (const ex of others) {
      const out = renderToStaticMarkup(createElement(parts[ex.kind as keyof typeof parts] as never, { ex, lang: pl, locked: false, onAnswer: () => {} } as never));
      expect(out, ex.kind).not.toContain('say-aloud');
    }
  });

  it('a review (a lesson played again, a mixed review) has no word cards, so no line', () => {
    for (const seed of [1, 2, 3]) expect(buildLesson(gear, { review: true, seed }).some((e) => e.kind === 'intro')).toBe(false);
    // A new lesson (or "Opnieuw beginnen") introduces every word with its card.
    expect(buildLesson(gear, { review: false, seed: 1 }).filter((e) => e.kind === 'intro').length).toBe(gear.words.length);
  });
});

describe('"Jouw beurt": the label and its bar after the sound (styles.css, sayAloud.ts turnMs)', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }));
  it('plays once, only after a sound (is-turn), never forever', () => {
    const turn = rules.filter((r) => /say-aloud(\.is-turn|-bar)/.test(r.sel) && /animation\s*:/.test(r.body));
    expect(turn.length).toBeGreaterThan(0);
    for (const r of turn) expect(r.body).not.toMatch(/infinite|!important/);
    // Kalm keeps it (the owner, 20 December 2026: Kalm takes away the play, not the help); the
    // phone's "less motion" still hides the bar.
    expect(rules.some((r) => r.sel.includes('[data-calm] .say-aloud-bar'))).toBe(false);
    expect(css).toMatch(/:root\[data-calm\] :not\(\.say-aloud, \.say-aloud \*\)/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{ \.say-aloud-bar \{ display: none; \} \}/);
  });
  it('the bar starts at once with the sign, no delay of its own', () => {
    expect(TURN_BAR_DELAY_MS).toBe(0);
    const bar = rules.find((r) => r.sel === '.say-aloud-bar');
    expect(bar?.body).toMatch(/say-bar var\(--turn-ms, 2000ms\) linear 0s /);
  });
  it('lasts about as long as saying it again: longer for a sentence, 1.6 to 6 s', () => {
    expect(turnMs('helm')).toBe(1600);
    expect(turnMs('Sta niet op de bovenste treden.')).toBeGreaterThan(turnMs('de helm'));
    expect(turnMs('Hier is geen leuning. Blijf weg van de rand.')).toBeLessThanOrEqual(6000);
  });
  it('never holds Continue up: the line has no say over the footer', () => {
    const src = readFileSync(new URL('../src/components/Exercises.tsx', import.meta.url), 'utf8');
    const line = src.slice(src.indexOf('export function SayAloudLine'), src.indexOf('function SayingLines'));
    expect(line).not.toMatch(/onAnswer|disabled|footer|setReady/);
  });
});

describe('the "your turn" dots (styles.css)', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }));

  it('waiting keeps the place (visibility, never display: none)', () => {
    const waiting = rules.filter((r) => r.sel.includes('.say-aloud.is-waiting'));
    expect(waiting.length).toBeGreaterThan(0);
    for (const r of waiting) {
      expect(r.body).toMatch(/visibility:\s*hidden/);
      expect(r.body).not.toMatch(/display\s*:/);
    }
  });

  it('the lips and their waves move once, only while pulsing, about 2 s in all, and end standing still', () => {
    // No dots any more (12 December 2026): on a phone they read as "busy" or "more".
    expect(rules.some((r) => r.sel.includes('say-aloud-dots'))).toBe(false);
    const moving = rules.filter((r) => r.sel.includes('say-icon') && /\banimation(-delay)?\b/.test(r.body));
    expect(moving.length).toBeGreaterThan(0);
    for (const r of moving) expect(r.sel).toContain('.is-pulsing');
    let end = 0;
    for (const r of moving) {
      const decl = /animation\s*:\s*([^;]+)/.exec(r.body)?.[1];
      if (decl) expect(decl).not.toMatch(/infinite|!important/);
      const times = [...(decl ?? '').matchAll(/(\d*\.?\d+)s\b/g)].map((m) => Number(m[1]));
      const delays = [...r.body.matchAll(/animation-delay\s*:\s*(\d*\.?\d+)s/g)].map((m) => Number(m[1]));
      if (times.length) end = Math.max(end, times[0] + Math.max(times[1] ?? 0, ...delays));
    }
    // The second wave: the first's length after its own delay.
    const wave = moving.find((r) => /animation\s*:/.test(r.body) && r.sel.includes('wave'))!;
    const waveLen = Number(/(\d*\.?\d+)s/.exec(/animation\s*:\s*([^;]+)/.exec(wave.body)![1])![1]);
    const later = moving.flatMap((r) => [...r.body.matchAll(/animation-delay\s*:\s*(\d*\.?\d+)s/g)].map((m) => Number(m[1])));
    end = Math.max(end, waveLen + Math.max(0, ...later));
    expect(end).toBeGreaterThanOrEqual(1.5);
    expect(end).toBeLessThanOrEqual(2.5);
  });

  it('the icon is the lips with sound waves, darker than before, mirrored in a right-to-left language', () => {
    const hesje = findLesson('l.gear')!.lesson.words[3];
    const out = renderToStaticMarkup(createElement(IntroCard as never, { ex: { kind: 'intro', word: hesje }, lang: getHelpLanguage('tr', 'f'), onAnswer: () => {}, soundOff: true } as never));
    const line = /<p class="say-aloud[^"]*"[\s\S]*?<\/p>/.exec(out)?.[0] ?? '';
    expect(line).toContain('say-icon');
    expect((line.match(/say-icon-wave/g) ?? []).length).toBe(2);
    expect(line).toMatch(/height="28"/);
    expect(rules.find((r) => r.sel === '.say-aloud > .icon')?.body).toMatch(/var\(--ink\)/);
    expect(rules.some((r) => r.sel.includes("[dir='rtl'] .say-icon") && /scaleX\(-1\)/.test(r.body))).toBe(true);
  });
});

describe('"Klopte het?": the word once more after the bar (sayAloud.ts, 12 December 2026)', () => {
  /** The word sounds and ends: the sign follows SAY_SETTLE_MS later. */
  const sound = (t: ReturnType<typeof follow>) => { t.say('het hesje', true); t.say('het hesje', false); vi.advanceTimersByTime(SAY_SETTLE_MS); };

  it('comes once the bar is full, once per card, and is not a new turn', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    sound(t);
    expect(t.pulses()).toBe(1);
    vi.advanceTimersByTime(echoAfterMs('het hesje') - 1);
    expect(t.echoes).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(t.echoes).toEqual(['het hesje']);
    // The echo sounds: no sign, no bar, no second echo.
    sound(t);
    vi.advanceTimersByTime(10_000);
    expect(t.pulses()).toBe(1);
    // The learner plays it again: a turn as before, but the echo was had.
    sound(t);
    vi.advanceTimersByTime(10_000);
    expect(t.pulses()).toBe(2);
    expect(t.echoes).toEqual(['het hesje']);
    t.stop();
    vi.useRealTimers();
  });

  it('comes later for a longer sentence: after the bar, which lasts as long as saying it', () => {
    expect(echoAfterMs('het hesje')).toBe(TURN_BAR_DELAY_MS + turnMs('het hesje') + ECHO_GAP_MS);
    expect(echoAfterMs('Sta niet op de bovenste treden.')).toBeGreaterThan(echoAfterMs('de helm'));
  });

  it('a tap or a key (the speaker, "Neem jezelf op", Continue) takes over: no echo on this card', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    sound(t);
    t.tap();
    vi.advanceTimersByTime(10_000);
    expect(t.echoes).toEqual([]);
    sound(t);
    vi.advanceTimersByTime(10_000);
    expect(t.echoes).toEqual([]);
    t.stop();
    vi.useRealTimers();
  });

  it('only a tap on a control counts, not a thumb on the screen; a key counts, Shift alone not', () => {
    const at = (control: boolean) => ({ closest: (sel: string) => (control && sel.includes('button') ? {} : null) });
    expect(tapActs(at(true) as never)).toBe(true);
    expect(tapActs(at(false) as never)).toBe(false);
    expect(tapActs(null)).toBe(false);
    expect(keyActs('Enter')).toBe(true);
    expect(keyActs(' ')).toBe(true);
    expect(keyActs('Shift')).toBe(false);
  });

  it('a voice that never reports its end: the turn, and the echo, still come', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.say('het hesje', true);
    vi.advanceTimersByTime(SAY_FALLBACK_MS - 1);
    expect(t.pulses()).toBe(0);
    vi.advanceTimersByTime(2);
    expect(t.pulses()).toBe(1);
    vi.advanceTimersByTime(echoAfterMs('het hesje'));
    expect(t.echoes).toEqual(['het hesje']);
    t.stop();
    vi.useRealTimers();
  });

  it('a word that does end: no second turn from that guard', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.say('het hesje', true);
    t.say('het hesje', false);
    vi.advanceTimersByTime(SAY_FALLBACK_MS + 10_000);
    expect(t.pulses()).toBe(1);
    t.stop();
    vi.useRealTimers();
  });

  it('a tap before the turn changes nothing: the echo still comes after it', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    t.tap();
    sound(t);
    vi.advanceTimersByTime(10_000);
    expect(t.echoes).toEqual(['het hesje']);
    t.stop();
    vi.useRealTimers();
  });

  it('another sound starting (the meaning read out) takes over too', () => {
    vi.useFakeTimers();
    const t = follow('aloud');
    sound(t);
    t.say('vest', true);
    vi.advanceTimersByTime(10_000);
    expect(t.echoes).toEqual([]);
    t.stop();
    vi.useRealTimers();
  });

  it('never without sound, and never after the card is left', () => {
    vi.useFakeTimers();
    const quiet = follow('quiet');
    vi.advanceTimersByTime(20_000);
    expect(quiet.pulses()).toBe(1);
    expect(quiet.echoes).toEqual([]);
    quiet.stop();
    const left = follow('aloud');
    sound(left);
    left.stop();
    vi.advanceTimersByTime(20_000);
    expect(left.echoes).toEqual([]);
    expect(left.listeners()).toBe(0);
    vi.useRealTimers();
  });
});

describe('the texts', () => {
  const langs = ['pl', 'ro', 'bg', 'uk', 'ar', 'ti', 'fa', 'prs', 'tr', 'es', 'pt', 'fr', 'de'];
  it('every help language has both, marked to be checked; ar and ti by gender', () => {
    for (const code of langs) {
      const src = readFileSync(new URL(`../src/i18n/${code}.ts`, import.meta.url), 'utf8');
      for (const key of ['sayItAloud', 'sayItQuietly']) {
        const row = src.split('\n').find((l) => l.trim().startsWith(`${key}:`));
        expect(row, `${code} ${key}`).toBeDefined();
        expect(row, `${code} ${key}`).toContain('// nieuw, nalezen');
        if (code === 'ar' || code === 'ti') expect(row, `${code} ${key}`).toMatch(/\{ m: .*, f: .*, x: .* \}/);
      }
    }
    expect(uiNl.sayItAloud).toBe('Zeg het hardop.');
    expect(uiNl.sayItQuietly).toBe('Zeg het zachtjes, of in je hoofd.');
  });
});

describe('"Zeg het hardop" under "Zeg het zo" and "Zo zeg je het" too (the owner, 5 November 2026)', () => {
  beforeAll(async () => { await loadPictures(); });
  const tip = cultureTips.find((t) => t.id === 'c.gear')!;
  const pl = getHelpLanguage('pl');
  const tipCard = (part: 'read' | 'say', extra: Record<string, unknown> = {}) =>
    renderToStaticMarkup(createElement(TipCard as never, { ex: { kind: 'tip', tip, part }, lang: pl, onAnswer: () => {}, ...extra } as never));

  it('on the tip\'s "Zeg het zo" page: in place but unseen until the phrase is heard (12 December 2026), in Dutch and the help language', () => {
    const out = tipCard('say');
    expect(out).toContain('say-aloud is-waiting');
    expect(out).toContain(uiNl.sayItAloud as string);
    expect(out).toContain(pl!.ui.sayItAloud as string);
  });

  it('softly without sound; not on the tip\'s first page (its explanation)', () => {
    expect(tipCard('say', { soundOff: true })).toContain(uiNl.sayItQuietly as string);
    expect(tipCard('read')).not.toContain('say-aloud');
  });

  it('under "Zo zeg je het" in Werkregels: in Dutch only, after the sentence has sounded', () => {
    const step = rulesUnits.flatMap((u) => u.lessons).flatMap((l) => l.steps).find((s) => s.kind === 'model')!;
    const out = renderToStaticMarkup(createElement(ModelLine as never, { ex: { kind: 'model', step }, onAnswer: () => {} } as never));
    expect(out).toContain('say-aloud is-waiting');
    expect(out).toContain(uiNl.sayItAloud as string);
    expect(out).not.toContain('bi-help');
  });
});

describe('Continue waits until the voice has said the word again (Xavier, 23 December 2026)', () => {
  function followEcho(mode: SayMode, wasShown = false) {
    const f = fakeEnv();
    let over = 0;
    const stop = followSayAloud('het hesje', mode, { shown: () => {}, pulse: () => {}, echoOver: () => { over++; } }, f.env, wasShown);
    /** The word sounds and is still, and the bar runs full: the echo is asked for. */
    const toEcho = () => {
      f.say('het hesje', true);
      f.say('het hesje', false);
      vi.advanceTimersByTime(SAY_SETTLE_MS + echoAfterMs('het hesje'));
    };
    return { ...f, over: () => over, stop, toEcho };
  }

  it('told once, when the echo\'s voice is still', () => {
    vi.useFakeTimers();
    const t = followEcho('aloud');
    t.toEcho();
    expect(t.echoes).toEqual(['het hesje']);
    expect(t.over()).toBe(0);
    t.say('het hesje', true);
    t.length('het hesje', 1.2, 1, [[0, 800]]);
    vi.advanceTimersByTime(800 + VOICE_STILL_MS - 1);
    expect(t.over()).toBe(0);
    vi.advanceTimersByTime(1);
    expect(t.over()).toBe(1);
    t.say('het hesje', false);
    vi.advanceTimersByTime(SAY_FALLBACK_MS);
    expect(t.over()).toBe(1);
    t.stop();
    vi.useRealTimers();
  });

  it('nobody is stuck: an echo that never starts, or never ends', () => {
    vi.useFakeTimers();
    const silent = followEcho('aloud');
    silent.toEcho();
    vi.advanceTimersByTime(ECHO_START_MS);
    expect(silent.over()).toBe(1);
    silent.stop();
    const endless = followEcho('aloud');
    endless.toEcho();
    endless.say('het hesje', true);
    vi.advanceTimersByTime(ECHO_START_MS);
    expect(endless.over()).toBe(0);
    vi.advanceTimersByTime(SAY_FALLBACK_MS);
    expect(endless.over()).toBe(1);
    endless.stop();
    vi.useRealTimers();
  });

  it('no echo to wait for: the learner taps, there is no sound, or no internet', () => {
    vi.useFakeTimers();
    const tapped = followEcho('aloud');
    tapped.say('het hesje', true);
    tapped.say('het hesje', false);
    vi.advanceTimersByTime(SAY_SETTLE_MS);
    tapped.tap();
    expect(tapped.over()).toBe(1);
    tapped.stop();
    const off = followEcho('quiet', true);
    expect(off.over()).toBe(1);
    off.stop();
    const quiet = followEcho('quiet');
    vi.advanceTimersByTime(SAY_FALLBACK_MS);
    expect(quiet.over()).toBe(1);
    quiet.stop();
    const net = followEcho('aloud');
    net.noNet();
    expect(net.over()).toBe(1);
    net.stop();
    vi.useRealTimers();
  });
});

describe('Bram on the word card (Xavier, 23 December 2026)', () => {
  const src = readFileSync('src/components/Exercises.tsx', 'utf8');
  it('stands beside "Zeg het hardop" from the start, arms at rest, in place of the lips', () => {
    const word = findLesson('l.gear')!.lesson.words[0];
    const out = renderToStaticMarkup(createElement(IntroCard, { ex: { kind: 'intro', word }, lang: getHelpLanguage('pl'), onAnswer: () => {} } as never));
    expect(out).toMatch(/<div class="intro-say"><svg class="ch ch-bram ch-tells/);
    expect(readFileSync('src/styles.css', 'utf8')).toMatch(/\.intro-say > \.say-aloud > \.icon \{ display: none; \}/);
  });
  it('opens his hands exactly as long as the bar runs, and never talks meanwhile', () => {
    expect(src).toMatch(/onTurn\?\.\(true\);\s+const id = setTimeout\(\(\) => onTurn\?\.\(false\), say\.turn\);/);
    expect(src).toContain('talking={bramTalks && !myTurn}');
  });
  it('the colleague of "Zeg het zo" and of "Wat zeg je?" makes the same sign, each in a pose of their own', () => {
    expect(src).toContain("mood={myTurn ? 'yourTurn' : 'idle'} talking={talking && !myTurn}");
    const speaking = readFileSync('src/components/Speaking.tsx', 'utf8');
    expect(speaking).toContain("asked && !revealed ? 'yourTurn' : 'idle'");
    const poses = readFileSync('src/components/Characters.tsx', 'utf8').split('const POSES:')[1].split('function poseFor')[0];
    expect(poses.match(/yourTurn: \{/g)).toHaveLength(4);
  });
  it('steps back on the learner\'s turn, and the line comes forward (Xavier: "een stap terug")', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    expect(src).toContain("intro-say${myTurn ? ' is-mine' : ''}");
    expect(css).toMatch(/\.intro-say\.is-mine > \.intro-bram \{ transform: [^}]*scale\(0\.7\)/);
    expect(css).toMatch(/\n\.ch-yourTurn \{ filter: brightness\(0\.7\)/);
    // The word card is his speech balloon: its point goes on the learner's turn (Xavier).
    expect(css).toContain(".intro-say::before { content: ''");
    expect(css).toContain('.intro-say.is-mine::before { scale: 0; }');
    // The line itself is full yellow then (Xavier: "wat meer kleur"), with the ink that belongs on it.
    expect(css).toMatch(/\.intro-say\.is-mine > \.say-aloud \{[^}]*background: var\(--yellow\)/);
    expect(css).toContain('8%, 80% { background: var(--yellow); }');
    expect(css).toContain('.intro-say.is-mine .say-aloud-text { color: var(--on-yellow); }');
    expect(css).toMatch(/\.intro-say:not\(\.is-mine\) > \.say-aloud \{ scale: 0\.92/);
  });
});
