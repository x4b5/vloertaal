import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { askMic, keepMic, MIC_KEEP_MS, openMic, releaseMic } from '../src/lib/micStream';

/** A fake microphone: its track can be stopped, or end by itself (the phone took it). */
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
const listeners: Record<string, () => void> = {};
let visibility = 'visible';

beforeEach(() => {
  vi.useFakeTimers();
  made = [];
  getUserMedia.mockClear();
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia } });
  vi.stubGlobal('document', {
    get visibilityState() { return visibility; },
    addEventListener: (name: string, fn: () => void) => { listeners[name] = fn; },
  });
  visibility = 'visible';
});
afterEach(() => {
  releaseMic();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('the microphone kept open during a lesson (src/lib/micStream.ts)', () => {
  it('asks the phone once; the next taps use the open microphone at once', async () => {
    expect(openMic()).toBeNull();
    const first = await askMic();
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    expect(openMic()).toBe(first);
    expect(await askMic()).toBe(first);
    expect(getUserMedia).toHaveBeenCalledTimes(1);
  });

  it('asks again when the phone took the microphone away (its track ended)', async () => {
    await askMic();
    made[0].track.readyState = 'ended';
    expect(openMic()).toBeNull();
    await askMic();
    expect(getUserMedia).toHaveBeenCalledTimes(2);
  });

  it('lets go at the end of the lesson, in the background, and after a while without a recording', async () => {
    await askMic();
    releaseMic();
    expect(made[0].track.stop).toHaveBeenCalled();
    expect(openMic()).toBeNull();

    await askMic();
    visibility = 'hidden';
    listeners.visibilitychange?.();
    expect(made[1].track.stop).toHaveBeenCalled();

    visibility = 'visible';
    await askMic();
    vi.advanceTimersByTime(MIC_KEEP_MS - 1000);
    keepMic(); // a recording: the wait starts again
    vi.advanceTimersByTime(MIC_KEEP_MS - 1000);
    expect(made[2].track.stop).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(made[2].track.stop).toHaveBeenCalled();
    expect(MIC_KEEP_MS).toBe(90_000);
  });

  it('is used by both recorders, and the lesson lets go of it; a tap records, letting go does not stop it', () => {
    for (const f of ['src/components/Speaking.tsx', 'src/components/RecordYourself.tsx']) {
      const code = readFileSync(f, 'utf8');
      expect(code, f).toContain('openMic()');
      expect(code, f).toContain('askMic()');
      expect(code, f).not.toContain('getUserMedia(');
    }
    const speaking = readFileSync('src/components/Speaking.tsx', 'utf8');
    expect(speaking).not.toContain('onPointerUp');
    expect(speaking).not.toContain('HOLD_MS');
    expect(readFileSync('src/components/LessonPlayer.tsx', 'utf8')).toContain('return releaseMic;');
  });
});
