import { KEYS } from './storageKeys';

/**
 * "Tijd per woord" (the owner, 19 December 2026: "een schuifknop waarmee de gebruiker kan bepalen
 * hoe snel de flow gaat"): how much time a new word's card gives, on a slider in Settings (Lessen,
 * under Tempo). One card of a new word runs in four parts (src/components/Exercises.tsx IntroCard):
 *  1. the picture and the meaning, then the Dutch word appears: when the learner taps "Luister" (28 December
 *     2026), or by itself on a word seen before and in Settings' example (WORD_AFTER_MEANING_MS);
 *  2. the word is said (its speed is "Tempo", src/lib/tempo.ts: not this slider);
 *  3. "Zeg het hardop": the bar that gives the time to say it yourself (src/lib/sayAloud.ts turnMs);
 *  4. a short pause (ECHO_GAP_MS), and the word is said once more ("Klopte het?").
 * The slider stretches or shortens the waits 1, 3 and 4 by one factor. Only the word cards: a tip's
 * "Zeg het zo" and the work-rules track keep their own time.
 *
 * Five steps, the middle one as before. Kept on this phone (like "Spreken oefenen"), not in the
 * progress: it is about the learner at this phone now. Missing or unknown = the middle step.
 */
export const WORD_TIME_STEPS = 5;
/** The factor per step: 0 = most time (twice as long), 4 = least (half). */
export const WORD_TIME_FACTORS: readonly number[] = [2, 1.5, 1, 0.75, 0.5];
export const WORD_TIME_DEFAULT = 2;

const KEY = KEYS.wordTime;
/** The step while storage is blocked (private mode): it holds for this visit. */
let memory: number | null = null;

const valid = (n: number): boolean => Number.isInteger(n) && n >= 0 && n < WORD_TIME_STEPS;

/** The chosen step (0 to 4). */
export function wordTimeStep(): number {
  if (memory !== null) return memory;
  try {
    const raw = localStorage.getItem(KEY);
    const n = raw === null || raw.trim() === '' ? NaN : Number(raw);
    memory = valid(n) ? n : WORD_TIME_DEFAULT;
  } catch {
    memory = WORD_TIME_DEFAULT;
  }
  return memory;
}

export function setWordTimeStep(step: number): void {
  const s = valid(step) ? step : WORD_TIME_DEFAULT;
  memory = s;
  try {
    if (s === WORD_TIME_DEFAULT) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, String(s));
  } catch {
    // Private mode: the choice holds for this visit only.
  }
}

/** Forget the step read before (tests; another tab changed it). */
export function forgetWordTime(): void {
  memory = null;
}

/** The factor of a step (the chosen one by default). */
export function wordTimeFactor(step = wordTimeStep()): number {
  return WORD_TIME_FACTORS[valid(step) ? step : WORD_TIME_DEFAULT];
}

/**
 * After "Luister" the Dutch word shows at once and is said this much later, so the learner reads it
 * first (Xavier, 28 December 2026: 0.8 s, longer for a longer word): 60 ms more for every letter past
 * eight, at most 2 s, times "Tijd per woord". The button is out of sight meanwhile (LessonPlayer).
 */
export function readMs(nl: string, factor = wordTimeFactor()): number {
  return Math.round(Math.min(2000, 800 + 60 * Math.max(0, nl.replace(/[^\p{L}]/gu, '').length - 8)) * factor);
}

/** The Dutch name of each step (Settings shows it in the help language too). */
export const WORD_TIME_NL: readonly string[] = ['Veel tijd', 'Meer tijd', 'Normaal', 'Minder tijd', 'Weinig tijd'];
