import { afterEach, describe, expect, it, vi } from 'vitest';
import { recordMime } from '../src/lib/speaking';

/** A recorder that supports these types (Safari 18.4 and later: WebM and MP4; Chrome: both; Firefox: WebM, Ogg). */
const recorder = (types: string[]) => vi.stubGlobal('MediaRecorder', Object.assign(function MediaRecorder() {}, { isTypeSupported: (t: string) => types.includes(t) }));
const vendor = (v: string) => vi.stubGlobal('navigator', { vendor: v });

describe('the recording format: one this phone can also play back ("Hear yourself")', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('an iPhone (Apple\'s engine) records MP4, also now that it can record WebM', () => {
    recorder(['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4']);
    vendor('Apple Computer, Inc.');
    expect(recordMime()).toBe('audio/mp4');
  });

  it('an older iPhone (MP4 only) records MP4', () => {
    recorder(['audio/mp4']);
    vendor('Apple Computer, Inc.');
    expect(recordMime()).toBe('audio/mp4');
  });

  it('Chrome and Firefox keep WebM with Opus', () => {
    recorder(['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4']);
    vendor('Google Inc.');
    expect(recordMime()).toBe('audio/webm;codecs=opus');
    recorder(['audio/webm;codecs=opus', 'audio/ogg;codecs=opus']);
    vendor('');
    expect(recordMime()).toBe('audio/webm;codecs=opus');
  });

  it('no recorder: no format (the exercise is skipped)', () => {
    vi.stubGlobal('MediaRecorder', undefined);
    expect(recordMime()).toBeUndefined();
  });
});
