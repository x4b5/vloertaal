import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { KEYS } from '../src/lib/storageKeys';
import { emptyProgress, markProgressSeen, progressFromOtherPage, saveProgress } from '../src/lib/progress';

/** The app open twice on one phone: what the other page saved is taken over, not overwritten (22 December 2026). */
const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) });
  markProgressSeen();
});
afterEach(() => vi.unstubAllGlobals());

const other = (xp: number) => store.set(KEYS.progress, JSON.stringify({ ...emptyProgress, xp }));

describe('progress saved by another page of the app', () => {
  it('is nothing new after this page read or wrote it itself', () => {
    expect(progressFromOtherPage()).toBeNull();
    saveProgress({ ...emptyProgress, xp: 5 });
    expect(progressFromOtherPage()).toBeNull();
  });

  it('is taken over once', () => {
    other(99);
    expect(progressFromOtherPage()?.xp).toBe(99);
    expect(progressFromOtherPage()).toBeNull();
  });

  it('is not written back as it is, so it never undoes what the other page saved since', () => {
    other(99);
    const taken = progressFromOtherPage()!;
    other(120);
    saveProgress(taken);
    expect(JSON.parse(store.get(KEYS.progress)!).xp).toBe(120);
    saveProgress({ ...taken, textSize: 'large' });
    expect(JSON.parse(store.get(KEYS.progress)!)).toMatchObject({ xp: 99, textSize: 'large' });
  });

  it('leaves this page as it is when the save is gone or broken', () => {
    saveProgress({ ...emptyProgress, xp: 5 });
    store.set(KEYS.progress, '{');
    expect(progressFromOtherPage()).toBeNull();
    store.set(KEYS.progress, 'null');
    expect(progressFromOtherPage()).toBeNull();
    store.delete(KEYS.progress);
    expect(progressFromOtherPage()).toBeNull();
  });
});
