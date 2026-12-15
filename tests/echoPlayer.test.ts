import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

/*
 * The echo of "Zeg het hardop" on an iPhone (the owner, 15 December 2026: the word was not said a
 * second time). An iPhone lets a page start sound by itself only shortly after a tap, per player:
 * a player that played after a tap may play again later, a new one may not. So a clip the app says
 * AGAIN by itself (autoSpeakAgain) plays on the player that just said it, in the same voice.
 */
const made: FakeAudio[] = [];
class FakeAudio {
  url: string;
  plays = 0;
  currentTime = 5;
  playbackRate = 1;
  defaultPlaybackRate = 1;
  preservesPitch = true;
  duration = 1;
  error: unknown = null;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(url: string) { this.url = url; made.push(this); }
  play() { this.plays++; return Promise.resolve(); }
  pause() {}
}
const synth = { getVoices: () => [], speak() {}, cancel() {}, addEventListener() {}, removeEventListener() {} };

let audio: typeof import('../src/lib/audio');
beforeAll(async () => {
  vi.stubGlobal('window', { speechSynthesis: synth });
  vi.stubGlobal('Audio', FakeAudio);
  audio = await import('../src/lib/audio');
  audio.setRecordedIndex({ voices: [
    { key: 'thijmen', label: 'Thijmen', gender: 'male', said: { 'w.collega': 'de collega', 'w.baas': 'de baas' } },
    { key: 'noa', label: 'Noa', gender: 'female', said: { 'w.collega': 'de collega' } },
  ] }, null);
});
afterAll(() => vi.unstubAllGlobals());
beforeEach(() => { audio.stopSpeech(); audio.setQuietAudio(false); made.length = 0; });

describe('a clip the app says again by itself', () => {
  it('plays on the player that just said it, from the start', () => {
    audio.autoSpeak('de collega');
    expect(made).toHaveLength(1);
    audio.autoSpeakAgain('de collega');
    expect(made).toHaveLength(1);
    expect(made[0].plays).toBe(2);
    expect(made[0].currentTime).toBe(0);
  });

  it('says it in the voice that just said it', () => {
    audio.speak('de collega', false, 'nl', 'piper:noa');
    const first = made[0].url;
    expect(first).toContain('noa');
    audio.autoSpeakAgain('de collega');
    expect(made).toHaveLength(1);
    expect(made[0].plays).toBe(2);
  });

  it('a tap on the speaker (speak) still gets a new player, as before', () => {
    audio.speak('de collega');
    audio.speak('de collega');
    expect(made).toHaveLength(2);
  });

  it('another clip, or a player that broke: a new player', () => {
    audio.autoSpeak('de collega');
    audio.autoSpeakAgain('de baas');
    expect(made).toHaveLength(2);
    made[1].error = { code: 4 };
    audio.autoSpeakAgain('de baas');
    expect(made).toHaveLength(3);
  });

  it('is silent in "Zonder geluid"', () => {
    audio.autoSpeak('de collega');
    audio.setQuietAudio(true);
    audio.autoSpeakAgain('de collega');
    expect(made[0].plays).toBe(1);
  });

  it('is what the echo of "Zeg het hardop" uses', async () => {
    const { readFileSync } = await import('node:fs');
    expect(readFileSync('src/lib/sayAloud.ts', 'utf8')).toContain('speak: (text) => autoSpeakAgain(text),');
  });
});
