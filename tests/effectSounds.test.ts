import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

/** The effect sounds (src/lib/audio.ts): never sharp, a mistake softer than a right answer, and silent when asked. */
interface Tone { freq: number; from: number; to: number; peak: number }
let tones: Tone[] = [];

class FakeContext {
  currentTime = 0;
  destination = {};
  createOscillator() {
    const tone: Tone = { freq: 0, from: 0, to: 0, peak: 0 };
    tones.push(tone);
    return {
      frequency: { set value(f: number) { tone.freq = f; } },
      connect: (gain: { tone?: Tone }) => { gain.tone = tone; },
      start: (at: number) => { tone.from = at; },
      stop: (at: number) => { tone.to = at; },
    };
  }
  createGain() {
    // The volume is set before the note is connected: kept until then.
    let peak = 0;
    return {
      set tone(t: Tone) { t.peak = peak; },
      gain: { setValueAtTime() {}, exponentialRampToValueAtTime: (v: number) => { peak = Math.max(peak, v); } },
      connect() {},
    };
  }
}

let audio: typeof import('../src/lib/audio');
beforeAll(async () => {
  vi.stubGlobal('window', { AudioContext: FakeContext });
  audio = await import('../src/lib/audio');
});
afterAll(() => vi.unstubAllGlobals());
beforeEach(() => { tones = []; });

const played = (fn: () => void): Tone[] => { tones = []; fn(); return tones; };
const all = () => ({
  tap: audio.sounds.tap, correct: audio.sounds.correct, wrong: audio.sounds.wrong, done: audio.sounds.done,
  run1: () => audio.playSounds.correct(1), run50: () => audio.playSounds.correct(50),
  combo: audio.playSounds.combo, levelUp: audio.playSounds.levelUp, playDone: audio.playSounds.done,
});

describe('effect sounds', () => {
  it('have no sharp notes: at most C6, with its octave', () => {
    for (const [name, fn] of Object.entries(all())) {
      const t = played(fn);
      expect(t.length, name).toBeGreaterThan(0);
      expect(Math.max(...t.map((x) => x.freq)), name).toBeLessThanOrEqual(2093);
    }
  });

  it('a mistake is softer and lower than a right answer, and over before the answer is said (450 ms)', () => {
    const right = played(audio.sounds.correct);
    const wrong = played(audio.sounds.wrong);
    expect(Math.max(...wrong.map((t) => t.peak))).toBeLessThan(Math.max(...right.map((t) => t.peak)));
    expect(Math.max(...wrong.map((t) => t.freq))).toBeLessThan(Math.max(...right.map((t) => t.freq)));
    expect(Math.max(...wrong.map((t) => t.to))).toBeLessThanOrEqual(0.45);
  });

  it('are silent in "Without sound"', () => {
    audio.setQuietAudio(true);
    for (const [name, fn] of Object.entries(all())) expect(played(fn), name).toHaveLength(0);
    audio.setQuietAudio(false);
  });
});
