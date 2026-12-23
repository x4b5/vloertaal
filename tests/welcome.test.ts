import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { welcomeDue } from '../src/lib/welcome';

describe('the welcome sound: once a day', () => {
  const store = new Map<string, string>();
  beforeEach(() => {
    store.clear();
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); } });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('is due at the first tap of a day, and again the next day', () => {
    expect(welcomeDue(new Date(2026, 11, 23, 8, 0))).toBe(true);
    expect(welcomeDue(new Date(2026, 11, 23, 20, 0))).toBe(false);
    expect(welcomeDue(new Date(2026, 11, 24, 7, 0))).toBe(true);
  });

  it('stays away where nothing can be kept (never on every open)', () => {
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('full'); } });
    expect(welcomeDue()).toBe(false);
  });
});
