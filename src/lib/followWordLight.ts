import { onSpeech, onSpeechLength, sayingNow } from './audio';
import { spokenMs } from './clipTime';
import { SPEED_MIN } from './speakSpeed';
import { guessMs, measuredWordTimes, wordAt, wordsOf, wordTimes, type WordTime } from './wordLight';

/**
 * Follows one Dutch line while it is said and reports which word is lit (the owner's request,
 * 17 November 2026): the word being said gets a coloured background, so a learner can say it along.
 *
 * It knows only the text, never the card it is on, so every place that shows a Dutch line can use it.
 * It listens to the sound itself (src/lib/audio.ts):
 *  - onSpeech: the line starts to sound (the light starts at the first word) or stops (the light goes out);
 *    a recording that still loads says so (`loading`): its light waits until the sound really starts;
 *  - onSpeechLength: a recording reports how long it sounds, once it really starts: from then on the
 *    words follow that length (src/lib/wordLight.ts wordTimes). The phone's voice reports nothing:
 *    its light goes on at a guess (guessMs, slowed by the speed the sound was given: the speech event
 *    carries it, so a card without a slider is never slowed by a slider left elsewhere) until the sound ends.
 *    A recording whose words were measured (src/lib/clipWordTimes.ts, 30 November 2026) brings those
 *    times along: the light then follows the real voice, breaths and all, instead of sharing the length out.
 * The light also goes out by itself when the time is over, in case the end never comes.
 *
 * `on(index)` is told only when the lit word changes; -1 is "no word". Returns a stop (the card
 * leaves): it stops listening and waiting, and says nothing more.
 */
export interface WordLightEnv {
  onSpeech: typeof onSpeech;
  onSpeechLength: typeof onSpeechLength;
  /** The line as it sounds now, when it started before this light listened (the reply that appears with its sound). */
  sayingNow: typeof sayingNow;
  now: () => number;
  /** Run `fn` at the next screen frame. */
  frame: (fn: () => void) => unknown;
  cancelFrame: (id: unknown) => void;
  /** How long the light waits behind the sound (LIGHT_LAG_MS); the tests set 0. */
  lagMs: number;
}

/**
 * The light waits this long behind the sound (the owner, 19 December 2026: "het oplichten van de
 * woorden gaat iets sneller dan de uitspraak"). A phone reports that a sound plays a moment before
 * it leaves the speaker (about 0.05 s on an iPhone, 0.1–0.2 s on many Android phones, more over
 * Bluetooth), and the measured times (Whisper) start a word some 0.03 s early. A light a little
 * late is hardly seen; one ahead of the voice is (people forgive a picture behind the sound much
 * more than ahead of it).
 */
export const LIGHT_LAG_MS = 120;

const defaults: WordLightEnv = {
  onSpeech,
  onSpeechLength,
  sayingNow,
  now: () => performance.now(),
  frame: (fn) => requestAnimationFrame(fn),
  cancelFrame: (id) => cancelAnimationFrame(id as number),
  lagMs: LIGHT_LAG_MS,
};

export function followWordLight(text: string, on: (index: number) => void, env: Partial<WordLightEnv> = {}): () => void {
  // One word ("het werk"): the light would only go on and off, with nothing to move over. Never listens.
  if (wordsOf(text).length < 2) return () => undefined;
  const e: WordLightEnv = { ...defaults, ...env };
  let times: readonly WordTime[] = [];
  let total = 0;
  let startedAt = 0;
  let running = false;
  /** The line has started to sound and not ended: a length that arrives later still counts, even after the guess ran out. */
  let sounding = false;
  let shown = -1;
  let waiting: unknown;
  /** Where the recording is, by its own clock (undefined: the phone's voice, which reports none). */
  let position: (() => number) | undefined;
  let lastPosition = Number.NaN;

  const show = (index: number) => {
    if (index !== shown) { shown = index; on(index); }
  };
  const cancel = () => {
    if (waiting !== undefined) e.cancelFrame(waiting);
    waiting = undefined;
  };
  /**
   * How far the line is now, in ms, as heard. A recording's own clock sets the count each time it
   * moves on (a sound that starts late or stutters takes the light along); between its steps (some
   * phones move it only a few times a second) the page's clock carries on. Still at 0, the sound has
   * not really started: the light waits for it.
   */
  const heardMs = () => {
    const p = position?.();
    if (p !== undefined && Number.isFinite(p) && (p !== lastPosition || p === 0)) {
      lastPosition = p;
      startedAt = e.now() - p;
      if (p === 0) return -1;
    }
    return e.now() - startedAt - e.lagMs;
  };
  const tick = () => {
    waiting = undefined;
    if (!running) return;
    const ms = heardMs();
    if (ms >= total) { running = false; show(-1); return; }
    show(wordAt(times, ms));
    waiting = e.frame(tick);
  };
  /** The words at `words` (or shared out over `totalMs`), counted from now (or from `from`, a start already past). */
  const begin = (totalMs: number, words?: readonly WordTime[], from = e.now(), clock?: () => number) => {
    cancel();
    running = true;
    times = words ?? wordTimes(text, totalMs);
    total = words?.length ? words[words.length - 1].end : totalMs;
    startedAt = from;
    position = clock;
    lastPosition = Number.NaN;
    tick();
  };
  const stopLight = () => {
    running = false;
    sounding = false;
    cancel();
    show(-1);
  };

  const offSpeech = e.onSpeech((said, speaking, slow, speed = 1, loading = false) => {
    if (said !== text) return;
    if (speaking) {
      sounding = true;
      // A recording that still loads (the owner, 14 December 2026: "woorden lichten op maar er wordt
      // nog niets uitgesproken"): no light yet; it starts with the sound itself (onSpeechLength).
      if (loading) {
        running = false;
        cancel();
        show(-1);
        return;
      }
      // The phone's voice reports no length: the guess is stretched by the speed this sound was given.
      begin(guessMs(text, slow) / Math.max(SPEED_MIN, speed));
    } else stopLight();
  });
  const offLength = e.onSpeechLength((said, seconds, rate, measured, clock) => {
    // Not `running`: a clip that starts later than the guess lasts (one short word) has put the light out already.
    if (said !== text || !sounding) return;
    // The sound really starts now: count from here, at the measured times, else over the length of the recording.
    begin(spokenMs(seconds, rate), measured && measuredWordTimes(text, measured, rate || 1), e.now(), clock);
  });
  // Already sounding when this light starts to listen (the reply of "Zeg het in het Nederlands" shows
  // in the same tap that plays it): join it where it is now, so its words light too.
  const now = e.sayingNow(text);
  if (now) {
    sounding = true;
    if (now.clip) begin(spokenMs(now.clip.seconds, now.clip.rate), now.clip.measured && measuredWordTimes(text, now.clip.measured, now.clip.rate || 1), now.clip.at, now.clip.position);
    else if (!now.loading) begin(guessMs(text, now.slow) / Math.max(SPEED_MIN, now.speed), undefined, now.at);
  }
  return () => {
    offSpeech();
    offLength();
    running = false;
    sounding = false;
    cancel();
  };
}
