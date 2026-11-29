import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import type { ElevenIndex } from '../src/lib/audio';
import { packVoices, type PackedVoices } from '../src/lib/voicesIndex';

// unpackVoices watched: is the index unpacked, and when?
const unpacked = vi.hoisted(() => ({ n: 0 }));
vi.mock('../src/lib/voicesIndex', async (original) => {
  const mod = await original<typeof import('../src/lib/voicesIndex')>();
  return { ...mod, unpackVoices: (data: Parameters<typeof mod.unpackVoices>[0]) => (unpacked.n++, mod.unpackVoices(data)) };
});
const audio = await import('../src/lib/audio');

/*
 * The recorded-voice index is unpacked when first needed, not when it comes (src/lib/audio.ts
 * packedIndex, 29 November 2026): unpacking ~19 000 clips held up the first screen ~130 ms on a
 * cheap phone. The screens that only ask which voices there are (Settings, every speaker button:
 * useVoices) get them without unpacking; any clip looked up unpacks it first: the same answers.
 */
const long = JSON.parse(readFileSync('public/audio-el/voices.json', 'utf8')) as ElevenIndex;
const packed = JSON.parse(JSON.stringify(packVoices(long))) as PackedVoices;
const lines = long.voices.flatMap((v) => Object.values(v.said).slice(0, 40).map((t) => [v.key, t] as const));
const answers = () => lines.map(([k, t]) => { const u = audio.clipUrl(t, `piper:${k}`); return `${k}|${t}|${u}|${u ? audio.clipSrc(u) : ''}`; });

describe('the recorded-voice index, unpacked when needed', () => {
  it('gives the same voices and the same clips as an index unpacked at once', () => {
    audio.setRecordedIndex(long, null);
    const voicesBefore = audio.recordedVoices();
    const before = answers();

    audio.indexCame(packed);
    const n = unpacked.n;
    // Which voices there are: from the index as it came, not unpacked.
    expect(audio.recordedVoices()).toEqual(voicesBefore);
    expect(audio.hasRecordedVoice('thijmen')).toBe(true);
    expect(audio.hasRecordedVoice('philip')).toBe(true);
    expect(audio.hasRecordedVoice('nobody')).toBe(false);
    expect(unpacked.n).toBe(n);
    // A clip: unpacked first, once.
    expect(answers()).toEqual(before);
    expect(unpacked.n).toBe(n + 1);
    answers();
    expect(unpacked.n).toBe(n + 1);
  });

  it('unpacks it when the phone is idle after the first screen (unpackIndexSoon)', async () => {
    audio.indexCame(packed);
    const n = unpacked.n;
    audio.unpackIndexSoon();
    await audio.recordedIndexReady();
    await Promise.resolve();
    expect(unpacked.n).toBe(n + 1);
    // Nothing left to unpack.
    audio.clipUrl('hallo');
    expect(unpacked.n).toBe(n + 1);
  });

  it('keeps the order: an index that came later wins over one not unpacked yet', () => {
    audio.indexCame(packed);
    const later: ElevenIndex = { voices: [{ key: 'thijmen', label: 'Thijmen', gender: 'male', said: { 'w.hallo': 'hallo' }, takes: { 'w.hallo': 7 } }] };
    audio.indexCame(later);
    expect(audio.recordedVoices().map((v) => v.key)).toEqual(['thijmen']);
    expect(audio.clipSrc(audio.clipUrl('hallo', 'piper:thijmen')!)).toMatch(/^\.\/audio-el\/thijmen\/w\.hallo\.mp3\?v=7\./);
  });
});
