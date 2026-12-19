import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { echoAfterMs, ECHO_GAP_MS, TURN_BAR_DELAY_MS, turnMs } from '../src/lib/sayAloud';
import { KEYS } from '../src/lib/storageKeys';
import { FLOW_DEFAULT, FLOW_WAITS, flowMs, flowStep, flowWait, setFlowStep, WORD_AFTER_MEANING_MS } from '../src/lib/wordFlow';

/*
 * "Tijd bij nieuwe woorden" (the owner, 19 December 2026; src/lib/wordFlow.ts): one slider for the
 * waits of a new word's card: how long the meaning is seen before the Dutch word is said, the time
 * to say it yourself, and the pause before it is said once more. The voice's own pace stays "Tempo".
 */

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => { store.set(k, String(v)); },
    removeItem: (k: string) => { store.delete(k); },
  });
});
afterEach(() => { vi.unstubAllGlobals(); });

describe('the step', () => {
  it('is the middle one, as before the slider, until one is chosen', () => {
    expect(flowStep()).toBe(2);
    expect(flowWait()).toBe(1);
    expect(flowMs(WORD_AFTER_MEANING_MS)).toBe(1000);
  });

  it('has five steps, from much more time to much less', () => {
    expect(FLOW_WAITS).toEqual([2, 1.5, 1, 0.75, 0.5]);
    for (let i = 1; i < FLOW_WAITS.length; i++) expect(FLOW_WAITS[i]).toBeLessThan(FLOW_WAITS[i - 1]);
  });

  it('is kept on this phone, and the middle one leaves nothing behind', () => {
    setFlowStep(0);
    expect(localStorage.getItem(KEYS.wordFlow)).toBe('0');
    expect(flowStep()).toBe(0);
    setFlowStep(FLOW_DEFAULT);
    expect(localStorage.getItem(KEYS.wordFlow)).toBeNull();
  });

  it('ignores what is not a step, and a broken stored value reads as the middle', () => {
    setFlowStep(1);
    for (const bad of [-1, 5, 1.5, Number.NaN]) setFlowStep(bad);
    expect(flowStep()).toBe(1);
    localStorage.setItem(KEYS.wordFlow, 'snel');
    expect(flowStep()).toBe(FLOW_DEFAULT);
    localStorage.setItem(KEYS.wordFlow, '9');
    expect(flowStep()).toBe(FLOW_DEFAULT);
  });
});

describe('the card follows it', () => {
  it('the time to say it yourself and the pause before the second time grow and shrink with it', () => {
    const middle = turnMs('het hesje');
    setFlowStep(0);
    expect(turnMs('het hesje')).toBe(middle * 2);
    expect(echoAfterMs('het hesje')).toBe(TURN_BAR_DELAY_MS + middle * 2 + ECHO_GAP_MS * 2);
    setFlowStep(4);
    expect(turnMs('het hesje')).toBe(middle / 2);
    expect(echoAfterMs('het hesje')).toBe(TURN_BAR_DELAY_MS + middle / 2 + ECHO_GAP_MS / 2);
  });

  it('the Dutch word comes later or sooner after the meaning', () => {
    setFlowStep(0);
    expect(flowMs(WORD_AFTER_MEANING_MS)).toBe(2000);
    setFlowStep(4);
    expect(flowMs(WORD_AFTER_MEANING_MS)).toBe(500);
    const cards = readFileSync('src/components/Exercises.tsx', 'utf8');
    expect(cards).toContain('flowMs(WORD_AFTER_MEANING_MS)');
  });

  it('Continue still waits for the longer bar (src/lib/goHold.ts)', () => {
    expect(readFileSync('src/lib/goHold.ts', 'utf8')).toMatch(/GO_HOLD_MAX_MS \* Math\.max\(1, flowWait\(\)\)/);
  });
});
