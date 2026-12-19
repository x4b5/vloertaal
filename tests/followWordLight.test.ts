import { describe, expect, it } from 'vitest';
import type { SayingNow } from '../src/lib/audio';
import { followWordLight, LIGHT_LAG_MS, type WordLightEnv } from '../src/lib/followWordLight';
import { CLIP_TAIL_S } from '../src/lib/clipTime';
import { wordAt, wordTimes, type MeasuredPairs } from '../src/lib/wordLight';
import { setSpeakSpeed } from '../src/lib/speakSpeed';

/*
 * The word light follows one line while it is said (the owner's request, 17 November 2026;
 * src/lib/followWordLight.ts): it reports which word is lit, from the sound's own reports
 * (src/lib/audio.ts onSpeech, onSpeechLength). No screen needed: sound and clock are made up here.
 */

const TEXT = 'Staat de proeftijd in mijn contract?';

type SpeechFn = (text: string, speaking: boolean, slow: boolean, speed?: number, loading?: boolean) => void;
type LengthFn = (text: string, seconds: number, rate: number, measured?: MeasuredPairs, position?: () => number) => void;

/** `speed`: the speed the sound was really given (the speech event carries it). */
function world(speed = 1, already?: SayingNow, lagMs = 0) {
  const speech = new Set<SpeechFn>();
  const length = new Set<LengthFn>();
  let now = 1000;
  let frames: Array<() => void> = [];
  const env: WordLightEnv = {
    onSpeech: (fn) => { speech.add(fn); return () => speech.delete(fn); },
    onSpeechLength: (fn) => { length.add(fn); return () => length.delete(fn); },
    sayingNow: (text) => (text === TEXT ? already : undefined),
    now: () => now,
    frame: (fn) => { frames.push(fn); return frames.length; },
    cancelFrame: () => { frames = []; },
    lagMs,
  };
  const lit: number[] = [];
  return {
    env,
    lit,
    on: (i: number) => { lit.push(i); },
    start: (text = TEXT, slow = false) => speech.forEach((fn) => fn(text, true, slow, speed)),
    /** A recording starts to load: its sound comes later (length). */
    load: (text = TEXT) => speech.forEach((fn) => fn(text, true, false, speed, true)),
    end: (text = TEXT) => speech.forEach((fn) => fn(text, false, false)),
    /** The clip reports it plays, `ms` long once its silent end is taken off (rate 1). */
    length: (ms: number, text = TEXT) => length.forEach((fn) => fn(text, ms / 1000 + CLIP_TAIL_S, 1)),
    /** The same, with the recording's own clock (`position`: where it is, in ms as played). */
    lengthAt: (ms: number, position: () => number, text = TEXT) => length.forEach((fn) => fn(text, ms / 1000 + CLIP_TAIL_S, 1, undefined, position)),
    /** The clip reports it plays, with the times measured in it (src/lib/clipWordTimes.ts), at `rate`. */
    measured: (pairs: MeasuredPairs, text: string, rate = 1) => length.forEach((fn) => fn(text, 2 + CLIP_TAIL_S, rate, pairs)),
    /** Time passes: the clock moves on and every waiting frame runs once. */
    advance: (ms: number) => { now += ms; const run = frames; frames = []; run.forEach((f) => f()); },
    waiting: () => frames.length,
  };
}

describe('followWordLight', () => {
  // The reply of "Zeg het in het Nederlands" appears in the same tap that plays it: its light starts
  // to listen just after the sound started (the owner, 16 December 2026).
  it('joins a recording that already loads: it lights when the sound starts', () => {
    const w = world(1, { slow: false, speed: 1, loading: true, at: 990 });
    followWordLight(TEXT, w.on, w.env);
    expect(w.lit.filter((i) => i >= 0)).toEqual([]);
    w.length(2000);
    expect(w.lit[w.lit.length - 1]).toBe(0);
    w.advance(1990);
    expect(w.lit[w.lit.length - 1]).toBeGreaterThan(0);
  });

  it('joins a recording that already plays, at the word it is at now', () => {
    // The clip started 1000 ms before the light listens (now is 1000), 2000 ms long.
    const w = world(1, { slow: false, speed: 1, loading: false, at: -100, clip: { at: 0, seconds: 2 + CLIP_TAIL_S, rate: 1 } });
    followWordLight(TEXT, w.on, w.env);
    const mid = wordAt(wordTimes(TEXT, 2000), 1000);
    expect(mid).toBeGreaterThan(0);
    expect(w.lit[w.lit.length - 1]).toBe(mid);
    w.advance(1100);
    expect(w.lit[w.lit.length - 1]).toBe(-1);
  });

  it("joins the phone's voice that already speaks, at a guess", () => {
    const w = world(1, { slow: false, speed: 1, loading: false, at: 1000 });
    followWordLight(TEXT, w.on, w.env);
    expect(w.lit[w.lit.length - 1]).toBe(0);
    w.end();
    expect(w.lit[w.lit.length - 1]).toBe(-1);
  });

  it('lights nothing while a recording still loads, and starts with its sound (the owner, 14 December 2026)', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.load();
    w.advance(1500); // a slow line: nothing heard yet, so nothing lit
    expect(w.lit.filter((i) => i >= 0)).toEqual([]);
    w.length(2000);
    expect(w.lit[w.lit.length - 1]).toBe(0);
    w.advance(1990);
    expect(w.lit[w.lit.length - 1]).toBeGreaterThan(0);
  });

  it('a recording that never starts (it ends first): nothing lit at all', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.load();
    w.end();
    w.advance(3000);
    expect(w.lit.filter((i) => i >= 0)).toEqual([]);
  });

  it('lights nothing before the line is said', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.advance(500);
    expect(w.lit).toEqual([]);
  });

  it('lights the first word as soon as the line starts to sound', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    expect(w.lit).toEqual([0]);
  });

  // The owner, 19 December 2026: "het oplichten van de woorden gaat iets sneller dan de uitspraak".
  it('waits a moment behind the sound: a phone reports it plays before the speaker sounds', () => {
    expect(LIGHT_LAG_MS).toBeGreaterThan(0);
    const w = world(1, undefined, 120);
    followWordLight(TEXT, w.on, w.env);
    w.load();
    w.length(3000);
    expect(w.lit.filter((i) => i >= 0)).toEqual([]);
    w.advance(100);
    expect(w.lit.filter((i) => i >= 0)).toEqual([]);
    w.advance(30);
    expect(w.lit[w.lit.length - 1]).toBe(0);
    const times = wordTimes(TEXT, 3000);
    w.advance(times[1].start - 30 + 1);
    expect(w.lit[w.lit.length - 1]).toBe(0);
    w.advance(30);
    expect(w.lit[w.lit.length - 1]).toBe(1);
  });

  it("follows the recording's own clock: a sound that starts late takes the light along", () => {
    const w = world();
    let pos = 0;
    followWordLight(TEXT, w.on, w.env);
    w.load();
    w.lengthAt(3000, () => pos);
    // Reported as playing, but the recording has not moved yet: nothing lit, however long.
    w.advance(300);
    w.advance(300);
    expect(w.lit.filter((i) => i >= 0)).toEqual([]);
    // It moves: the light follows where it is, not the 600 ms the page counted.
    pos = 10;
    w.advance(16);
    expect(w.lit[w.lit.length - 1]).toBe(0);
    const times = wordTimes(TEXT, 3000);
    // Between its steps the page's clock carries on.
    w.advance(times[1].start);
    expect(w.lit[w.lit.length - 1]).toBe(1);
    // It stuttered: the recording says it is only at the first word again, and the light goes back with it.
    pos = 20;
    w.advance(16);
    expect(w.lit[w.lit.length - 1]).toBe(0);
  });

  it('ignores another line that is said', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start('Hallo');
    w.advance(100);
    expect(w.lit).toEqual([]);
  });

  it('moves on word by word at the length the recording reports', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.length(3000);
    const times = wordTimes(TEXT, 3000);
    w.advance(times[1].start + 1);
    w.advance(times[2].start - times[1].start);
    w.advance(times[3].start - times[2].start);
    expect(w.lit).toEqual([0, 1, 2, 3]);
  });

  it('starts counting from the moment the length arrives (the sound really starts then)', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.advance(400); // the clip takes a moment to start
    w.length(3000);
    const times = wordTimes(TEXT, 3000);
    // Counted from the old start this would already be the next word.
    w.advance(times[3].start + 1);
    expect(w.lit[w.lit.length - 1]).toBe(3);
  });

  it('reports a word once, not at every frame', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.length(3000);
    for (let i = 0; i < 5; i++) w.advance(10);
    expect(w.lit).toEqual([0]);
  });

  it('without a length (the phone voice) it goes on at a guess, and turns out the light at the end', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.advance(1500);
    expect(w.lit[w.lit.length - 1]).toBeGreaterThan(0);
    w.end();
    expect(w.lit[w.lit.length - 1]).toBe(-1);
    expect(w.waiting()).toBe(0);
  });

  it('says a second play starts at the first word again', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.length(3000);
    w.advance(2900);
    w.end();
    w.start();
    expect(w.lit[w.lit.length - 1]).toBe(0);
  });

  it('turns the light out when the time is over, even if the end never comes', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.length(1000);
    w.advance(1200);
    expect(w.lit[w.lit.length - 1]).toBe(-1);
  });

  it('still follows a recording whose length arrives after the guess has run out (a clip that starts late)', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.advance(20000); // the guess is long over: the light is out, but the clip has not started yet
    expect(w.lit[w.lit.length - 1]).toBe(-1);
    w.length(3000); // now the clip really starts
    expect(w.lit[w.lit.length - 1]).toBe(0);
    const times = wordTimes(TEXT, 3000);
    w.advance(times[2].start + 1);
    expect(w.lit[w.lit.length - 1]).toBe(2);
  });

  it('ignores a length that arrives after the line has ended', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.end();
    w.length(3000);
    w.advance(100);
    expect(w.lit[w.lit.length - 1]).toBe(-1);
  });

  it('does not light a line of one word: a light that moves from word to word has nothing to move over', () => {
    const w = world();
    const stop = followWordLight('Werk', w.on, w.env);
    w.start('Werk');
    w.length(800, 'Werk');
    w.advance(100);
    expect(w.lit).toEqual([]);
    expect(w.waiting()).toBe(0);
    stop();
  });

  it('ignores a length when nothing is being said', () => {
    const w = world();
    followWordLight(TEXT, w.on, w.env);
    w.length(3000);
    w.advance(100);
    expect(w.lit).toEqual([]);
  });

  it('stops listening and waiting when the card leaves', () => {
    const w = world();
    const stop = followWordLight(TEXT, w.on, w.env);
    w.start();
    stop();
    expect(w.waiting()).toBe(0);
    w.start();
    w.advance(100);
    expect(w.lit).toEqual([0]);
  });

  it('without a length, a slower chosen speed slows the guess too (the phone voice, which reports nothing)', () => {
    const lastLit = (speed: number) => {
      const w = world(speed);
      followWordLight(TEXT, w.on, w.env);
      w.start();
      w.advance(1500);
      return w.lit[w.lit.length - 1];
    };
    expect(lastLit(1)).toBeGreaterThan(lastLit(0.5));
    // At half the speed the line takes twice as long: 1500 ms is where 750 ms was.
    const half = world(0.5);
    followWordLight(TEXT, half.on, half.env);
    half.start();
    half.advance(750);
    const full = world(1);
    followWordLight(TEXT, full.on, full.env);
    full.start();
    full.advance(375);
    expect(half.lit[half.lit.length - 1]).toBe(full.lit[full.lit.length - 1]);
  });

  it('follows the speed the sound was given, not the slider: a card without a slider plays at normal speed even when the slider was left at a quarter', () => {
    const lastLit = () => {
      const w = world(1);
      followWordLight(TEXT, w.on, w.env);
      w.start();
      w.advance(375);
      return w.lit[w.lit.length - 1];
    };
    const withSliderAtOne = lastLit();
    // The card says its line at 1; the slider (from another card) still stands at 0.25.
    setSpeakSpeed(0.25);
    try {
      expect(lastLit()).toBe(withSliderAtOne);
    } finally {
      setSpeakSpeed(1);
    }
  });

  it('a length that is reported already counts the speed (the recording plays at that rate): it is not slowed twice', () => {
    const w = world(0.5);
    followWordLight(TEXT, w.on, w.env);
    w.start();
    w.length(3000);
    const times = wordTimes(TEXT, 3000);
    w.advance(times[2].start + 1);
    expect(w.lit[w.lit.length - 1]).toBe(2);
  });

  describe('with times measured in the recording (30 November 2026)', () => {
    // Thijmen: a long breath after "Hallo,"; the guess lit "ik" a quarter of a second early.
    const HELLO = 'Hallo, ik ben nieuw.';
    const PAIRS = [[0, 280], [860, 940], [940, 1080], [1080, 1500]];
    const litAt = (ms: number, rate = 1) => {
      const w = world();
      followWordLight(HELLO, w.on, w.env);
      w.start(HELLO);
      w.measured(PAIRS, HELLO, rate);
      w.advance(ms);
      return w.lit[w.lit.length - 1];
    };

    it('keeps "Hallo," lit through the breath, where the guess had moved on to "ik"', () => {
      const guess = wordTimes(HELLO, 2000);
      // At 850 ms the guess (over the 2 s the made-up clip reports) is on "ik"; the voice still breathes.
      // (The guess counts a breath after a comma since 1 December 2026 and is close: ik at ~847 ms.)
      expect(wordAt(guess, 850)).toBe(1);
      expect(litAt(850)).toBe(0);
    });

    it('lights "ik" when the voice says it', () => {
      expect(litAt(870)).toBe(1);
    });

    it('lights the last word, and turns out when the voice ends it', () => {
      expect(litAt(1200)).toBe(3);
      expect(litAt(1510)).toBe(-1);
    });

    it('follows the rate the recording plays at', () => {
      expect(litAt(870, 0.5)).toBe(0);
      expect(litAt(1730, 0.5)).toBe(1);
    });

    it('falls back to the guess when the times do not fit the line', () => {
      const w = world();
      followWordLight(HELLO, w.on, w.env);
      w.start(HELLO);
      w.measured(PAIRS.slice(0, 2), HELLO);
      const guess = wordTimes(HELLO, 2000);
      w.advance(guess[1].start + 1);
      expect(w.lit[w.lit.length - 1]).toBe(1);
    });
  });
});
