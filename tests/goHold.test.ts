import type { HelpLanguage } from '../src/i18n/types';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { IntroCard, TipCard } from '../src/components/Exercises';
import { ModelLine } from '../src/components/RuleSteps';
import { cultureTips } from '../src/content/culture';
import { findLesson } from '../src/content/curriculum';
import { rulesUnits } from '../src/content/regels';
import { getHelpLanguage } from '../src/i18n/all';
import { uiNl } from '../src/i18n/nl';
import { forgetGoHolds, GO_DELAY_MS, GO_HOLD_MAX_MS, goClass, goHeld, goHoldId, goOpenedKey, shouldHoldGo, startGoHold } from '../src/lib/goHold';
import { SAY_FALLBACK_MS, turnMs } from '../src/lib/sayAloud';
import { loadPictures } from '../src/pictures';

/*
 * Continue comes a little later on a card that asks to say something out loud (the owner,
 * 17 November 2026; src/lib/goHold.ts): the learner first sees "Zeg het hardop", is then more
 * inclined to say it, and only after that is Continue there. A soft nudge, never a lock:
 *  - Continue waits until "Zeg het hardop" is done (its bar is full), then GO_DELAY_MS (half a
 *    second, the owner, 14 December 2026), and never longer than GO_HOLD_MAX_MS in all;
 *  - only the first time a card comes by (a repeat, or going back, has Continue at once);
 *  - only on a card that really shows the line (the Dutch course has none on its word cards).
 */

beforeEach(() => { vi.useFakeTimers(); forgetGoHolds(); });
afterEach(() => { vi.useRealTimers(); });

describe('the wait', () => {
  it('is quick once "Zeg het hardop" is done, and the longest wait covers the slowest one (a late line, the longest bar)', () => {
    expect(GO_DELAY_MS).toBe(500);
    expect(GO_HOLD_MAX_MS).toBeGreaterThanOrEqual(SAY_FALLBACK_MS + turnMs('een heel lange zin met veel lettergrepen erin') + GO_DELAY_MS);
    expect(GO_HOLD_MAX_MS).toBeLessThanOrEqual(15_000);
  });

  it('opens GO_DELAY_MS after "Zeg het hardop" is done', () => {
    let open = 0;
    const hold = startGoHold('tip:c.gear', () => { open += 1; });
    vi.advanceTimersByTime(1000);
    hold.done();
    vi.advanceTimersByTime(GO_DELAY_MS - 1);
    expect(open).toBe(0);
    vi.advanceTimersByTime(1);
    expect(open).toBe(1);
  });

  it('opens at once on a new word, when the word was said the second time (Xavier, 29 December 2026)', () => {
    let open = 0;
    const hold = startGoHold('intro:w.hesje', () => { open += 1; });
    vi.advanceTimersByTime(1000);
    expect(open).toBe(0);
    hold.done();
    vi.advanceTimersByTime(0);
    expect(open).toBe(1);
  });

  it('opens anyway at the longest wait, when "Zeg het hardop" never ends (nobody gets stuck)', () => {
    let open = 0;
    startGoHold('tip:c.gear', () => { open += 1; });
    vi.advanceTimersByTime(GO_HOLD_MAX_MS - 1);
    expect(open).toBe(0);
    vi.advanceTimersByTime(1);
    expect(open).toBe(1);
  });

  it('never waits past the longest wait, also when "Zeg het hardop" is done late', () => {
    let open = 0;
    const hold = startGoHold('tip:c.gear', () => { open += 1; });
    vi.advanceTimersByTime(GO_HOLD_MAX_MS - 500);
    vi.advanceTimersByTime(300);
    hold.done(); // a normal wait would run to GO_HOLD_MAX_MS - 200 + GO_DELAY_MS, past the longest wait
    vi.advanceTimersByTime(199);
    expect(open).toBe(0);
    vi.advanceTimersByTime(1);
    expect(open).toBe(1);
  });

  it('counts from the first time it is done, not from every time', () => {
    let open = 0;
    const hold = startGoHold('tip:c.gear', () => { open += 1; });
    hold.done();
    vi.advanceTimersByTime(1000);
    hold.done();
    vi.advanceTimersByTime(500);
    expect(open).toBe(1);
  });

  it('opens once, whatever comes after', () => {
    let open = 0;
    const hold = startGoHold('tip:c.gear', () => { open += 1; });
    hold.done();
    vi.advanceTimersByTime(GO_HOLD_MAX_MS * 2);
    expect(open).toBe(1);
  });

  it('a card that is left before it opens does not open (and stays to be held next time)', () => {
    let open = 0;
    const hold = startGoHold('tip:c.gear', () => { open += 1; });
    hold.done();
    hold.stop();
    vi.advanceTimersByTime(GO_HOLD_MAX_MS * 2);
    expect(open).toBe(0);
    expect(shouldHoldGo('tip:c.gear')).toBe(true);
  });
});

describe('only the first time a card comes by', () => {
  it('holds a new card, and not the same card again once Continue was there', () => {
    expect(shouldHoldGo('tip:c.gear')).toBe(true);
    const hold = startGoHold('tip:c.gear', () => {});
    hold.done();
    vi.advanceTimersByTime(GO_DELAY_MS);
    expect(shouldHoldGo('tip:c.gear')).toBe(false);
    expect(shouldHoldGo('tip:c.other')).toBe(true);
  });
});

describe('goHoldId: which card holds Continue (the cards that show "Zeg het hardop")', () => {
  beforeAll(async () => { await loadPictures(); });
  const pl = getHelpLanguage('pl');
  const nl = { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', dir: 'ltr', reviewed: true, ui: uiNl, gloss: {} } as unknown as HelpLanguage;
  const hesje = findLesson('l.gear')!.lesson.words[3];
  const tip = cultureTips.find((t) => t.id === 'c.gear')!;
  const step = rulesUnits.flatMap((u) => u.lessons).flatMap((l) => l.steps).find((s) => s.kind === 'model')!;
  const says = (html: string) => html.includes('class="say-aloud');
  const render = (card: unknown, props: Record<string, unknown>) => renderToStaticMarkup(createElement(card as never, { onAnswer: () => {}, ...props } as never));

  it('a new word, in a course with a help language: yes, and its card shows the line', () => {
    const ex = { kind: 'intro', word: hesje } as const;
    expect(goHoldId(ex, pl)).toBe(`intro:${hesje.id}`);
    expect(says(render(IntroCard, { ex, lang: pl }))).toBe(true);
  });

  it('a new word on the Dutch screen (Werkregels): no, it shows no line', () => {
    const ex = { kind: 'intro', word: hesje } as const;
    expect(goHoldId(ex, nl)).toBeUndefined();
    expect(says(render(IntroCard, { ex, lang: nl }))).toBe(false);
  });

  it('the "Zeg het zo" page of a tip: yes; its explanation page: no', () => {
    const say = { kind: 'tip', tip, part: 'say' } as const;
    const read = { kind: 'tip', tip, part: 'read' } as const;
    expect(goHoldId(say, pl)).toBe(`tip:${tip.id}`);
    expect(says(render(TipCard, { ex: say, lang: pl }))).toBe(true);
    expect(goHoldId(read, pl)).toBeUndefined();
    expect(says(render(TipCard, { ex: read, lang: pl }))).toBe(false);
  });

  it('"Zo zeg je het" in Werkregels: yes, and its card shows the line', () => {
    const ex = { kind: 'model', step } as const;
    expect(goHoldId(ex, undefined)).toBe(`model:${step.id}`);
    expect(says(render(ModelLine, { ex }))).toBe(true);
  });

  it('any other card: no', () => {
    expect(goHoldId({ kind: 'type', word: hesje } as never, pl)).toBeUndefined();
    expect(goHoldId({ kind: 'listen', word: hesje, options: [hesje] } as never, pl)).toBeUndefined();
  });
});

describe('the Continue button in the lesson (goHeld, goClass)', () => {
  it('is held on a card that holds, until it has opened', () => {
    expect(goHeld('intro:w.hesje', '3', '')).toBe(true);
    expect(goClass('tip:c.gear', '3', '')).toBe('btn-filling');
    // A new word: out of sight, no bar that fills (Xavier, 29 December 2026).
    expect(goClass('intro:w.hesje', '3', '')).toBe('btn-filling btn-waiting');
  });

  it('is its normal self once it has opened, for that card only', () => {
    const opened = goOpenedKey('3', 'intro:w.hesje');
    expect(goHeld('intro:w.hesje', '3', opened)).toBe(false);
    // Its normal self, without the fade-in of a new Continue starting again.
    expect(goClass('intro:w.hesje', '3', opened)).toBe('btn-filled');
    // The next card holds again (another place, or another card).
    expect(goHeld('intro:w.helm', '4', opened)).toBe(true);
  });

  it('is never held on a card that asks nothing', () => {
    expect(goHeld(undefined, '3', '')).toBe(false);
    expect(goClass(undefined, '3', '')).toBe('');
  });

  it('is not held on a card that was held before (a repeat, or going back): no class at all', () => {
    const hold = startGoHold('intro:w.hesje', () => {});
    hold.done();
    vi.advanceTimersByTime(GO_DELAY_MS);
    expect(goHeld('intro:w.hesje', '7', '')).toBe(false);
    expect(goClass('intro:w.hesje', '7', '')).toBe('');
  });

  it('shows a held Continue grey, filling up from the start side (the owner, 14 December 2026)', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    const rule = css.match(/\.btn\.btn-filling\s*\{([^}]*)\}/)?.[1] ?? '';
    // A tap reaches it (the UX round, 19 December 2026): it plays what Continue waits for, never goes on.
    expect(rule).not.toContain('pointer-events: none');
    // Whole from the first frame (no fade-in), and its own yellow under the grey cover all along.
    expect(rule).toContain('animation: none');
    expect(rule).toContain('transition: none');
    expect(rule).toContain('background: var(--yellow)');
    expect(rule).not.toContain('opacity: 0');
    expect(rule).not.toContain('visibility');
    expect(css).toMatch(/\.go-fill \{[^}]*background: var\(--disabled-bg\)[^}]*transform-origin: right center/);
    expect(css).toContain("[dir='rtl'] .go-fill { transform-origin: left center; }");
    expect(css).toContain('.btn.btn-filled { animation: none; }');
  });

  it('is what the lesson player uses for its footer button (held: grey, and a tap only listens first)', () => {
    const src = readFileSync('src/components/LessonPlayer.tsx', 'utf8');
    expect(src).toContain('goHeld(holdId, key, goOpened)');
    expect(src).toContain("const goLook = reading ? 'btn-filling btn-waiting' : goClass(holdId, key, goOpened);");
    expect(src).toContain('disabled={!answer}');
    expect(src).toContain('aria-disabled={held || reading || undefined}');
    // A tap while held never goes on: it returns before next() and check().
    expect(src).toMatch(/if \(held\) \{[^}]*tip-speak-hand[^}]*return;\s*\}/);
    // While held: all grey until this card's "Zeg het hardop" is done, then filling in GO_DELAY_MS.
    expect(src).toContain('{goLook === \'btn-filling\' && <GoFill ms={goHoldMaxMs(holdId)} waitFor={sayKey === key} runMs={GO_DELAY_MS} />}');
    const css = readFileSync('src/styles.css', 'utf8');
    expect(css).toMatch(/\.btn-waiting \{ opacity: 0; \}/);
    // Each card that shows "Zeg het hardop" tells the player when it is done (its bar is full).
    expect(src).toMatch(/<IntroCard [^>]*onSayDone=\{onSayDone\}/);
    expect(src).toMatch(/<TipCard [^>]*onSayDone=\{onSayDone\}/);
    expect(src).toMatch(/<ModelLine [^>]*onSayDone=\{onSayDone\}/);
  });
});
