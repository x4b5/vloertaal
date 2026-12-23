import { autoSpeakAgain, onSoundNeedsInternet, onSpeech, onSpeechLength } from './audio';
import type { MeasuredPairs } from './wordLight';

/**
 * "Zeg het hardop" on a new word's card (the owner's request, 5 November 2026): saying a word
 * yourself makes it stick better than only hearing it (the production effect; saying it softly or
 * in your head helps too, a little less), and it is a first, private step for a learner who does
 * not dare to speak yet. No button, no recording, no score: one calm line under the card
 * (src/components/Exercises.tsx IntroCard), and Continue goes on as before.
 *
 *  - 'aloud' ("Zeg het hardop."): the line appears once the word has sounded (the card plays it
 *    by itself). A tap on the speaker that says it again lights the "your turn" sign again.
 *  - 'quiet' ("Zeg het zachtjes, of in je hoofd."): "Zonder geluid" (the pause sheet; its twin
 *    "Ik kan nu niet luisteren" sets the same), or nothing on this phone can say the word: the
 *    line is there at once, without waiting for a sound that will not come.
 *
 * The "your turn" sign (the lips move and their two sound waves light up, about 2 s, then stand still;
 * three dots until 12 December 2026, which read as "busy" or "more")
 * waits until the word's picture has stopped moving (docs/tekenstijl.md "Beweging": a moving
 * picture plays 0.4 s after it is drawn, up to 2.4 s): one movement at a time, first the picture,
 * then the learner. The text itself does not move; with less motion or "Rustig scherm" the lips
 * and waves stand still (styles.css), the line stays.
 */
export type SayMode = 'aloud' | 'quiet';

/** Which line a word card shows: quiet without sound, or when nothing can say the word. */
export function sayMode(soundOff: boolean, silent: boolean): SayMode {
  return soundOff || silent ? 'quiet' : 'aloud';
}

/**
 * The word never reported its end (a phone voice that never says "done", a clip that never
 * starts): the line shows after this long anyway. A clip that hangs is given up on after 6 s
 * (src/lib/audio.ts CLIP_START_MS), and the phone says it then: this is the last resort.
 */
export const SAY_FALLBACK_MS = 8000;

/** An end counts when the word has not started again this soon after it. */
export const SAY_SETTLE_MS = 150;

/**
 * "Zeg het hardop" came too late (the owner, 15 December 2026): a recording ends in silence (about
 * 0.4 s after the last word, measured over the voices; more at the slower pace it plays at), and
 * the end was only counted after that silence and SAY_SETTLE_MS. Now the line comes when the voice
 * is still: at the end of the last word measured in the recording (src/lib/clipWordTimes.ts), or,
 * not measured, the clip's length minus CLIP_TAIL_MS. VOICE_STILL_MS after that: a breath, and room for a phone whose sound starts a little after it says so.
 */
export const CLIP_TAIL_MS = 300;
export const VOICE_STILL_MS = 100;

/** When the voice falls still, in ms after the recording starts, at the rate it plays at. */
export function voiceStillMs(clipSeconds: number, rate: number, measured?: MeasuredPairs): number {
  const r = rate > 0 ? rate : 1;
  const clipMs = clipSeconds * 1000;
  const lastWord = measured?.length ? measured[measured.length - 1][1] : undefined;
  const spoken = lastWord !== undefined && lastWord > 0 && lastWord <= clipMs ? lastWord : Math.max(clipMs * 0.6, clipMs - CLIP_TAIL_MS);
  return Math.round(spoken / r) + VOICE_STILL_MS;
}

/**
 * "Jouw beurt" (the owner, 5 December 2026: help people say it after the voice, aloud or in
 * their head, without holding them up): after the word or sentence has sounded, the say-it line
 * lights up and a thin bar under it fills in about the time it takes to say it again, a little
 * slower than the voice. Continue stays where it is all the time: the bar only invites.
 * Counted in syllables (groups of vowels), about 0.3 s each, plus a moment to start; 1.6 to 6 s.
 */
export function turnMs(text: string, factor = 1): number {
  const syllables = (text.toLowerCase().match(/[aeiouyáéíóúëïöü]+/g) ?? []).length;
  // `factor`: "Tijd per woord" on a word card (src/lib/wordTime.ts); 1 elsewhere.
  return Math.round(Math.min(6000, Math.max(1600, 800 + syllables * 300)) * factor);
}

/**
 * "Klopte het?" (the owner, 12 December 2026): once the "your turn" bar is full, the voice says
 * the word once more, so the learner hears at once whether theirs sounded the same (shadowing:
 * listen, say it, listen again). No recording, no score: like a ball off a wall. Only:
 *  - once per card, after the first "your turn", and only with sound ('aloud');
 *  - when the learner does nothing meanwhile: a tap on a button or link (the speaker, "Neem
 *    jezelf op", Continue), a key, or another sound starting takes over, and then no echo comes on
 *    this card. A touch elsewhere (a thumb on the screen, a scroll) does not count (the owner,
 *    12 December 2026: on a phone the echo often did not come);
 *  - the echo itself is not a new turn: it plays no sign and no bar.
 * It comes ECHO_GAP_MS after the bar is full (the bar starts TURN_BAR_DELAY_MS after the sign).
 */
// 400 -> 200 (12 December 2026): sooner, before the learner moves on.
export const ECHO_GAP_MS = 200;
/** The echo has this long to start sounding before Continue stops waiting for it. */
export const ECHO_START_MS = 1500;
/** The bar's own delay in styles.css (.say-aloud-bar: say-bar ... 0s; 0.15 s until 12 December 2026). */
export const TURN_BAR_DELAY_MS = 0;

/** When the echo comes, counted from the "your turn" sign. */
export function echoAfterMs(text: string, factor = 1): number {
  return TURN_BAR_DELAY_MS + turnMs(text, factor) + Math.round(ECHO_GAP_MS * factor);
}

/** What a learner taps to act: a button, a link, a field. A touch anywhere else is not an act. */
const CONTROL = 'button, a[href], input, select, textarea, label, [role="button"], [role="link"]';

/** Is this tap on a control (not a thumb on the screen, not a scroll)? */
export function tapActs(target: EventTarget | null): boolean {
  const el = target as Element | null;
  return typeof el?.closest === 'function' && el.closest(CONTROL) !== null;
}

/** A key that does something (not Shift and the like alone). */
export function keyActs(key: string): boolean {
  return !['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(key);
}

/** A tap on a control, or a key: the learner acts (no echo then). Returns a stop. */
function onUserAct(fn: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const tap = (e: PointerEvent) => { if (tapActs(e.target)) fn(); };
  const key = (e: KeyboardEvent) => { if (keyActs(e.key)) fn(); };
  window.addEventListener('pointerdown', tap, true);
  window.addEventListener('keydown', key, true);
  return () => {
    window.removeEventListener('pointerdown', tap, true);
    window.removeEventListener('keydown', key, true);
  };
}

export interface SayEvents {
  /** The line shows, with the text for `mode` (again with 'quiet' if the sound turns out to need internet). */
  shown: (mode: SayMode) => void;
  /** The "your turn" sign plays once more (the line is shown). */
  pulse: () => void;
  /**
   * The echo will not come any more, or its voice is still: told once per card (at once when there
   * is no echo). Continue waits for it (Exercises.tsx useSayAloud, src/lib/goHold.ts), so a quick
   * tap no longer cuts the word off halfway (Xavier, 23 December 2026).
   */
  echoOver?: () => void;
}

export interface SayEnv {
  /** Milliseconds until the word's picture is still (0 when it does not move). */
  stillIn: () => number;
  onSpeech: typeof onSpeech;
  onSpeechLength: typeof onSpeechLength;
  onSoundNeedsInternet: typeof onSoundNeedsInternet;
  setTimeout: (fn: () => void, ms: number) => unknown;
  clearTimeout: (id: unknown) => void;
  /** Says the word once more (the echo; silent in "Zonder geluid"). */
  speak: (text: string) => void;
  /** A tap or a key anywhere. Returns a stop. */
  onUserAct: (fn: () => void) => () => void;
  /** "Tijd per woord" (src/lib/wordTime.ts): the turn and the pause before the echo, 1 = as set out above. */
  factor: number;
}

const defaults: Omit<SayEnv, 'stillIn'> = {
  onSpeech,
  onSpeechLength,
  onSoundNeedsInternet,
  speak: (text) => autoSpeakAgain(text),
  onUserAct,
  factor: 1,
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: (id) => clearTimeout(id as ReturnType<typeof setTimeout>),
};

/**
 * Follows the word `text` on its card: when the line shows (at once in 'quiet', else when the word
 * has sounded) and when the "your turn" sign plays (each time the word has sounded, after the
 * picture is still). Returns a stop (the card leaves, or the mode changes). `wasShown`: the line is
 * up already (the mode changed on the card): no sign of its own then, only after the next sound.
 */
export function followSayAloud(text: string, mode: SayMode, on: SayEvents, env: Partial<SayEnv> = {}, wasShown = false): () => void {
  const e: SayEnv = { stillIn: () => 0, ...defaults, ...env };
  const timers = new Set<unknown>();
  const later = (ms: number, fn: () => void) => {
    const id = e.setTimeout(() => { timers.delete(id); fn(); }, Math.max(0, ms));
    timers.add(id);
  };
  let shown = wasShown;
  /** The word started to sound since the last end (an end without a start is another line's stop). */
  let sounding = false;
  /** How often the word started (a later start makes an earlier one's end guard void). */
  let starts = 0;
  /** The play whose turn came already (when its voice fell still): its own end brings no second one. */
  let turned = 0;
  // The echo ("Klopte het?"): 'none' not planned yet, 'due' planned, 'over' played or given up.
  let echo: 'none' | 'due' | 'over' = mode === 'aloud' ? 'none' : 'over';
  let echoTimer: unknown;
  /** The echo is sounding now: its start and end are not the learner's play. */
  let echoing = false;
  let echoStarted = false;
  let told = false;
  const echoOver = () => {
    if (told) return;
    told = true;
    on.echoOver?.();
  };
  const dropEcho = () => {
    if (echo !== 'due') return;
    echoOver();
    echo = 'over';
    e.clearTimeout(echoTimer);
    timers.delete(echoTimer);
  };
  const planEcho = () => {
    if (echo === 'over') echoOver();
    if (echo !== 'none') return;
    echo = 'due';
    const id = e.setTimeout(() => {
      timers.delete(id);
      if (echo !== 'due') return;
      echo = 'over';
      echoing = true;
      // A voice that never reports its end: the next play counts as the learner's again.
      later(SAY_FALLBACK_MS, () => { echoing = false; echoOver(); });
      // It never started (no internet, a phone without the voice): do not wait for it.
      later(ECHO_START_MS, () => { if (!echoStarted) echoOver(); });
      e.speak(text);
    }, echoAfterMs(text, e.factor));
    echoTimer = id;
    timers.add(id);
  };
  const offAct = e.onUserAct(dropEcho);
  const showLine = (m: SayMode) => {
    if (!shown) { shown = true; on.shown(m); }
  };
  const show = (m: SayMode) => {
    showLine(m);
    // At once, without waiting for a moving picture (12 December 2026: the bar came too late).
    on.pulse();
    planEcho();
  };
  if (wasShown) {
    on.shown(mode);
    // Sound switched off on the card: no echo to wait for.
    if (mode === 'quiet') echoOver();
  }
  else if (mode === 'quiet') show('quiet');
  // The word never even started (a clip that never plays): the line shows anyway. A word that did
  // start has its own guard below, so the turn never comes twice.
  else later(SAY_FALLBACK_MS, () => { if (!shown && starts === 0) show('aloud'); });
  const offSpeech = e.onSpeech((said, speaking) => {
    // Another sound (the meaning read out, a next card): no echo over it.
    if (said !== text) { if (speaking) dropEcho(); return; }
    if (echoing) { if (speaking) echoStarted = true; else { echoing = false; echoOver(); } return; }
    if (speaking) {
      dropEcho();
      sounding = true;
      const start = ++starts;
      // The line and the sign come together once the word has sounded (the owner, 12 December
      // 2026: the line a little later, the bar sooner; until then the line came 0.5 s into the word).
      // A phone voice that never reports its end (12 December 2026: then no "your turn" came, and
      // no echo): after SAY_FALLBACK_MS it counts as ended, unless it was played again since.
      later(SAY_FALLBACK_MS, () => { if (sounding && start === starts && turned !== start) { sounding = false; turned = start; show(mode); } });
      return;
    }
    if (!sounding) return;
    sounding = false;
    const start = starts;
    // A play cut off by the next one (a tap on the speaker, the card drawn again) ends and starts
    // again at once: only an end the word does not start again after counts.
    later(SAY_SETTLE_MS, () => { if (!sounding && start === starts && turned !== start) { turned = start; show(mode); } });
  });
  // A recording that starts to play tells its length: the turn comes when its voice is still,
  // not after the silence at its end (15 December 2026). The phone's own voice tells nothing.
  const offLength = e.onSpeechLength((said, clipSeconds, rate, measured) => {
    if (said !== text) return;
    // The echo: over when its voice is still, not after the silence at its end.
    if (echoing) { later(voiceStillMs(clipSeconds, rate, measured), echoOver); return; }
    if (!sounding) return;
    const start = starts;
    later(voiceStillMs(clipSeconds, rate, measured), () => {
      if (sounding && start === starts && turned !== start) { turned = start; show(mode); }
    });
  });
  // The word could not be heard for want of internet (and nothing on the phone could say it).
  const offNet = e.onSoundNeedsInternet(() => {
    if (shown) return;
    shown = true;
    echo = 'over';
    echoOver();
    on.shown('quiet');
    later(e.stillIn(), on.pulse);
  });
  return () => {
    offSpeech();
    offLength();
    offNet();
    offAct();
    timers.forEach((id) => e.clearTimeout(id));
    timers.clear();
  };
}

/**
 * How long until the first round of the CSS animations inside `el` (a moving word picture) is
 * over: 0 when nothing moves (a still picture, less motion, Kalm), or on an old phone without
 * Element.getAnimations (the dots then simply start at once). Only the first round: the picture
 * plays its movement two or three times (styles.css), and the learner need not wait for all.
 */
export function stillInMs(el: Element | null | undefined): number {
  if (!el || typeof el.getAnimations !== 'function') return 0;
  let left = 0;
  for (const a of el.getAnimations({ subtree: true })) {
    if (a.playState === 'finished') continue;
    const t = a.effect?.getComputedTiming();
    const end = Number(t?.delay ?? 0) + Number(t?.duration ?? 0);
    const now = Number(a.currentTime ?? 0);
    if (Number.isFinite(end) && Number.isFinite(now)) left = Math.max(left, end - now);
  }
  return left;
}
