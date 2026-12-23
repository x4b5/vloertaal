import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as audio from '../src/lib/audio';
import { welcomeAtStart, welcomeDue } from '../src/lib/welcome';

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

  it('sounds at the start where the browser allows it, once, and waits for the tap where it does not', async () => {
    vi.stubGlobal('document', { hidden: false });
    const own = {} as AudioContext;
    const allowed = vi.spyOn(audio, 'soundBeforeTap').mockResolvedValue(undefined);
    const play = vi.spyOn(audio, 'playWelcome').mockImplementation(() => {});
    await welcomeAtStart(false);
    expect(play).not.toHaveBeenCalled();
    expect(store.size).toBe(0); // Still due at the first tap.
    allowed.mockResolvedValue(own);
    await welcomeAtStart(true);
    expect(play).not.toHaveBeenCalled(); // "Without sound".
    await welcomeAtStart(false);
    await welcomeAtStart(false);
    expect(play).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenCalledWith(own);
    vi.restoreAllMocks();
  });
});
