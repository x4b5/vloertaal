import { KEYS } from './storageKeys';

/**
 * Whether the reminder and home-screen offer (KeepScreen in src/components/Milestone.tsx) is due.
 * Its own small file so App.tsx can ask without loading the Milestone screens' file
 * (src/lazyScreens.tsx).
 *
 * Asked at most three times (22 December 2026; before, once, after the very first lesson, when a
 * learner cannot know yet whether they will practise more):
 *  1. after the first lesson, with the first day's streak;
 *  2. from the third day of practising on (KEEP_AGAIN_DAYS), or at a first certificate before it;
 *  3. at a later certificate, only for who left the second one without an answer.
 * "Nee, dank je" on the second or third is the last word: never asked again. Nor with a reminder in
 * the calendar, nor after the learner stopped one (Settings always has it).
 *
 * Stored: '1' shown once (also every phone from before this rule), '2' shown twice, 'no' done.
 */
const KEY = KEYS.keepOffered;
/** Days practised from which it is asked a second time. */
export const KEEP_AGAIN_DAYS = 3;

type KeepAsked = '1' | '2' | 'no';

function asked(): KeepAsked | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === '1' || v === '2' || v === 'no' ? v : null;
  } catch { return null; }
}
function store(v: KeepAsked) {
  try { localStorage.setItem(KEY, v); } catch { /* private mode: offered again next time */ }
}

/** Was it shown at all (the first day's milestone shows it only when not)? */
export const keepOffered = (): boolean => asked() !== null;

/** A reminder is in the calendar (the key of src/lib/reminder.ts, read here so that file stays out of the start file). */
function hasReminder(): boolean {
  try { return localStorage.getItem(KEYS.reminderTime) !== null; } catch { return false; }
}

/** Is it due after this lesson? `days`: days practised so far; `cert`: this lesson earned a certificate. */
export function keepDueNow({ days, cert }: { days: number; cert: boolean }): boolean {
  const was = asked();
  if (was === null) return true;
  if (was === 'no' || hasReminder()) return false;
  if (was === '1') return days >= KEEP_AGAIN_DAYS || (cert && days > 1);
  return cert;
}

/** The offer is on screen: one time more. */
export function markKeepOffered(): void {
  store(asked() === null ? '1' : asked() === '1' ? '2' : 'no');
}

/** "Nee, dank je": the first time only "not now", after that the last word. */
export function keepRefused(): void {
  if (asked() !== '1') store('no');
}

/** Stopped in Settings: the learner decided, so no offer any more. */
export const keepNeverAgain = (): void => store('no');
