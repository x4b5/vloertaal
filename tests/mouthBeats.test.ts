import { describe, expect, it } from 'vitest';
import type { SayingNow } from '../src/lib/audio';
import { mouthNow, mouthShapeAt, syllableShapes } from '../src/lib/mouthBeats';

/* Xavier, 23 December 2026: at "ja" Bram's mouth went on and on. One opening per syllable now. */
const openings = (text: string, now: SayingNow, untilMs: number) => {
  let n = 0;
  let last = 0;
  for (let ms = 0; ms < untilMs; ms += 10) {
    const s = mouthNow(text, { ...now, clip: now.clip && { ...now.clip, position: () => ms } });
    if (s && !last) n++;
    last = s;
  }
  return n;
};
const clip = (seconds: number, rate = 0.75, measured?: number[][]): SayingNow =>
  ({ slow: false, speed: 1, loading: false, at: 0, clip: { at: 0, seconds, rate, measured } });

describe('the mouth follows the syllables', () => {
  it('counts one shape per syllable, by its vowel', () => {
    expect(syllableShapes('ja')).toEqual([2]);
    expect(syllableShapes('nee')).toEqual([1]);
    expect(syllableShapes('hallo')).toEqual([2, 3]);
    expect(syllableShapes('goedemorgen')).toHaveLength(4);
    expect(syllableShapes('nieuw')).toHaveLength(1);
    expect(syllableShapes('blij')).toHaveLength(1);
    expect(syllableShapes('ideeën')).toHaveLength(3);
    expect(syllableShapes('3')).toHaveLength(1);
  });
  it('opens once for "ja" and four times for "goedemorgen", also slowed down', () => {
    expect(openings('ja', clip(0.68), 1200)).toBe(1);
    expect(openings('ja', clip(0.68, 0.4), 2000)).toBe(1);
    expect(openings('goedemorgen', clip(1.07), 1600)).toBe(4);
  });
  it('is closed before the sound, in the silent end and between measured words', () => {
    expect(mouthNow('ja', { slow: false, speed: 1, loading: true, at: 0 })).toBe(0);
    expect(mouthShapeAt(['ja'], [[0, 400]], 500)).toBe(0);
    expect(mouthShapeAt(['ja', 'nee'], [[0, 300], [700, 1000]], 500)).toBe(0);
    expect(openings('Ja, nee.', clip(1.4, 1, [[0, 300], [700, 1000]]), 1400)).toBe(2);
  });
});
