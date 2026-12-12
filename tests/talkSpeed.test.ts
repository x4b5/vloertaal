import { describe, expect, it } from 'vitest';
import { talkMs } from '../src/components/Characters';

/*
 * The mouth follows the speed of the slider (the owner, 12 December 2026: at 0.55× the mouth
 * stopped long before the voice). talkMs is the guess until the clip's real length is known.
 */
describe('how long the mouth moves', () => {
  const line = 'Kunt u het cijfer voor cijfer zeggen?';
  it('is longer at a slower speed, in proportion', () => {
    expect(talkMs(line, false, 0.5)).toBeCloseTo(talkMs(line, false, 1) * 2, 0);
    expect(talkMs(line, false, 0.55)).toBeGreaterThan(talkMs(line, false, 1));
  });
  it('is not cut off at 8 s when slowed down (the cap grows with it)', () => {
    const long = 'Hier is geen leuning. Blijf weg van de rand en houd je vast aan de ladder.';
    expect(talkMs(long, false, 0.5)).toBeGreaterThan(8000);
    expect(talkMs(long, false, 1)).toBeLessThanOrEqual(8000);
  });
  it('without a speed: as before', () => {
    expect(talkMs(line, false)).toBe(Math.min(500 + line.length * 70, 8000));
    expect(talkMs(line, true)).toBe(Math.min((500 + line.length * 70) * 1.6, 8000));
  });
});
