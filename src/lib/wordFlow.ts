import { KEYS } from './storageKeys';

/**
 * "Tijd bij nieuwe woorden" in Settings (Lessen, under Tempo; the owner's request, 19 December
 * 2026): one slider for the pace of a new word's card. It sets the waits of that card, not the
 * voice (the voice's pace is "Tempo", src/lib/tempo.ts):
 *  - how long the meaning is seen before the Dutch word comes and is said
 *    (WORD_AFTER_MEANING_MS below, used by src/components/Exercises.tsx IntroCard);
 *  - the time to say it yourself, the "your turn" bar (src/lib/sayAloud.ts turnMs);
 *  - the pause before the word is said once more (src/lib/sayAloud.ts ECHO_GAP_MS).
 * Five steps, from much more time (the turtle, left) to much less (right). Each step multiplies
 * those waits: 2×, 1.5×, 1× (as before), 0.75×, 0.5×. Kept on this phone (like "Spreken oefenen").
 */
export type FlowStep = 0 | 1 | 2 | 3 | 4;

/**
 * The Dutch word comes this long after the card (the owner, 14 December 2026: "eerst het woord in
 * de hulptaal, dan het Nederlandse woord met de uitspraak"): first the picture and the meaning, then
 * the Dutch word appears under them and is said (src/components/Exercises.tsx IntroCard). Its place
 * is kept meanwhile, so nothing moves. This is the middle step; the slider makes it longer or shorter.
 */
export const WORD_AFTER_MEANING_MS = 1000;

/** The waits at each step, from the left of the slider (much more time) to the right. */
export const FLOW_WAITS: readonly number[] = [2, 1.5, 1, 0.75, 0.5];

/** As before the slider: the middle step. */
export const FLOW_DEFAULT: FlowStep = 2;

const KEY = KEYS.wordFlow;

/** The step while storage is blocked (private mode): it holds for this visit. */
let memory: FlowStep | null = null;

const isStep = (n: number): n is FlowStep => Number.isInteger(n) && n >= 0 && n < FLOW_WAITS.length;

/** The chosen step (missing or unreadable: the middle). */
export function flowStep(): FlowStep {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return FLOW_DEFAULT;
    const n = Number(raw);
    return isStep(n) ? n : FLOW_DEFAULT;
  } catch {
    return memory ?? FLOW_DEFAULT;
  }
}

/** Choose a step (anything that is not one of the five is ignored). */
export function setFlowStep(step: number): void {
  if (!isStep(step)) return;
  memory = step;
  try {
    if (step === FLOW_DEFAULT) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, String(step));
  } catch {
    // Private mode: the choice holds for this visit only.
  }
}

/** The factor on the card's waits now (1 = as before). */
export function flowWait(): number {
  return FLOW_WAITS[flowStep()];
}

/** A wait of the card at the chosen pace, in whole milliseconds. */
export function flowMs(ms: number, wait = flowWait()): number {
  return Math.round(ms * wait);
}
