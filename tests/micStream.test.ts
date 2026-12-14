import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { askMic, releaseMic } from '../src/lib/micStream';

/** A fake microphone: its track can be stopped. */
function fakeStream() {
  const track = { readyState: 'live' as 'live' | 'ended', stop: vi.fn(() => { track.readyState = 'ended'; }) };
  return { track, stream: { getAudioTracks: () => [track], getTracks: () => [track] } as unknown as MediaStream };
}

let made: ReturnType<typeof fakeStream>[] = [];
const getUserMedia = vi.fn(async () => {
  const f = fakeStream();
  made.push(f);
  return f.stream;
});

beforeEach(() => {
  made = [];
  getUserMedia.mockClear();
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia } });
});
afterEach(() => {
  releaseMic();
  vi.unstubAllGlobals();
});

describe('the microphone for one recording (src/lib/micStream.ts)', () => {
  it('is asked for per recording and let go of after it', async () => {
    const first = await askMic();
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    // Asked again while still open (a double tap): the same microphone.
    expect(await askMic()).toBe(first);
    releaseMic();
    expect(made[0].track.stop).toHaveBeenCalled();
    await askMic();
    expect(getUserMedia).toHaveBeenCalledTimes(2);
  });

  it('closes before anything plays: an open microphone sends an iPhone\'s sound to the quiet earpiece (14 December 2026)', () => {
    for (const f of ['src/components/Speaking.tsx', 'src/components/RecordYourself.tsx']) {
      const code = readFileSync(f, 'utf8');
      expect(code, f).toContain('askMic()');
      expect(code, f).not.toContain('getUserMedia(');
      expect(code, f).not.toContain('keepMic');
      // The recording's end lets go of the microphone.
      expect(code, f).toMatch(/if \((streamRef|stream)\.current\) releaseMic\(\);/);
    }
    expect(readFileSync('src/lib/micStream.ts', 'utf8')).not.toMatch(/MIC_KEEP_MS|setTimeout\(releaseMic/);
    expect(readFileSync('src/components/LessonPlayer.tsx', 'utf8')).toContain('return releaseMic;');
  });

  it('keeps one tap to start, and letting go does not stop the recording', () => {
    const speaking = readFileSync('src/components/Speaking.tsx', 'utf8');
    expect(speaking).not.toContain('onPointerUp');
    expect(speaking).not.toContain('HOLD_MS');
  });
});
