import { describe, expect, it } from 'vitest';
import { clipSrc, setRecordedIndex, type ElevenIndex } from '../src/lib/audio';
import { currentClipUrl } from '../src/lib/offline';

/**
 * A unit saved for offline keeps its clips at the address the app plays from, with the recording's
 * version (?v=<take>.<text>): a line recorded again gets a new address, and the saved copy of the old
 * recording follows it (the owner, 13 December 2026: "Hoi, ik ben Ali" became "Hoi, ik ben Henk" and
 * was recorded again, but the phone kept playing "Ali"; the service worker: tests/swStall.test.ts).
 */
const BASE = 'https://vloertaal.test/app/';
const index = (text: string, take: number): ElevenIndex => ({
  voices: [{ key: 'daniel', label: 'Daniel', gender: 'male', said: { 'c.names.p': text }, takes: { 'c.names.p': take } }],
});

describe('the address of a saved clip', () => {
  it('follows the recording there is now: a new text or take, a new address', () => {
    setRecordedIndex(index('Hoi, ik ben Ali. Ik ben nieuw hier.', 1), null);
    const old = new URL(clipSrc('./audio-el/daniel/c.names.p.mp3'), BASE).href;
    expect(old).toMatch(/^https:\/\/vloertaal\.test\/app\/audio-el\/daniel\/c\.names\.p\.mp3\?v=1\./);
    // Saved before 13 December 2026, without a version: it gets the version of the recording now.
    expect(currentClipUrl(`${BASE}audio-el/daniel/c.names.p.mp3`, BASE)).toBe(old);
    expect(currentClipUrl(old, BASE)).toBe(old);
    setRecordedIndex(index('Hoi, ik ben Henk. Ik ben nieuw hier.', 3), null);
    const now = currentClipUrl(old, BASE);
    expect(now).not.toBe(old);
    expect(now).toMatch(/c\.names\.p\.mp3\?v=3\./);
    // An address that is not a clip stays as it is.
    expect(currentClipUrl(`${BASE}assets/index-AAAA.js`, BASE)).toBe(`${BASE}assets/index-AAAA.js`);
  });
});
