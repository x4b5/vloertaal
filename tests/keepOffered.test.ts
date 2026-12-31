import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { KEEP_AGAIN_DAYS, keepDueNow, keepNeverAgain, keepOffered, keepRefused, markKeepOffered } from '../src/lib/keepOffered';
import { rememberReminder } from '../src/lib/reminder';

/** The reminder offer (src/lib/keepOffered.ts): three times at most, and "Nee, dank je" is the last word from the second on. */
describe('the reminder offer', () => {
  const g = globalThis as { localStorage?: unknown };
  const before = g.localStorage;
  let store: Map<string, string>;
  beforeEach(() => {
    store = new Map();
    g.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) };
  });
  afterEach(() => { g.localStorage = before; });
  const day = (days: number, cert = false) => keepDueNow({ days, cert });

  it('first: after the first lesson, whatever the day', () => {
    expect(keepOffered()).toBe(false);
    expect(day(1)).toBe(true);
  });

  it('"Nee, dank je" on the first day is "not now": asked again on the third day of practising', () => {
    markKeepOffered();
    keepRefused();
    expect(keepOffered()).toBe(true);
    expect(day(1)).toBe(false);
    expect(day(1, true)).toBe(false);
    expect(day(2)).toBe(false);
    expect(day(KEEP_AGAIN_DAYS)).toBe(true);
  });

  it('or on the second day, with a certificate', () => {
    markKeepOffered();
    expect(day(2, true)).toBe(true);
  });

  it('"Nee, dank je" the second time: never again', () => {
    markKeepOffered();
    markKeepOffered();
    keepRefused();
    expect(day(9)).toBe(false);
    expect(day(9, true)).toBe(false);
  });

  it('left the second time without an answer: once more, at a certificate, and that is the last', () => {
    markKeepOffered();
    markKeepOffered();
    expect(day(9)).toBe(false);
    expect(day(9, true)).toBe(true);
    markKeepOffered();
    expect(day(20, true)).toBe(false);
  });

  it('not with a reminder in the calendar, and never after one was stopped', () => {
    markKeepOffered();
    rememberReminder('07:30');
    expect(day(5, true)).toBe(false);
    store.delete('vloertaal:reminder-time');
    expect(day(5)).toBe(true);
    keepNeverAgain();
    expect(day(5, true)).toBe(false);
  });

  it('a phone that saw the offer before this rule (\'1\') gets it once more', () => {
    store.set('vloertaal.keepOffered', '1');
    expect(day(12)).toBe(true);
  });

  it('blocked storage: offered, no crash', () => {
    g.localStorage = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } };
    expect(keepOffered()).toBe(false);
    expect(() => { markKeepOffered(); keepRefused(); }).not.toThrow();
  });
});
