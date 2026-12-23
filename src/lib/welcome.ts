import { playWelcome } from './audio';
import { KEYS } from './storageKeys';

/**
 * The welcome sound (the owner's request, 23 December 2026): once a day, with the first tap in the
 * app. Not before that tap: a browser lets a page make no sound until someone touches it. "Without
 * sound" keeps it silent (src/lib/audio.ts playWelcome).
 */

/** The day on this phone's own clock, as 2026-12-23. */
export function dayOf(now: Date): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

/** Whether the welcome is still due today; saying yes marks today as welcomed. */
export function welcomeDue(now = new Date()): boolean {
  try {
    if (localStorage.getItem(KEYS.welcomed) === dayOf(now)) return false;
    localStorage.setItem(KEYS.welcomed, dayOf(now));
    return true;
  } catch {
    return false; // Nothing can be kept here: better no welcome than one on every open.
  }
}

/** Waits for the first tap or key on a button. Returns a stop. */
export function welcomeOnFirstTap(): () => void {
  // A click, not a pointerdown: iOS allows sound only from the end of a tap.
  const onTap = () => {
    stop();
    // After the tap's own work: a tap that starts a voice has no welcome over it.
    if (welcomeDue()) playWelcome();
  };
  const stop = () => window.removeEventListener('click', onTap);
  window.addEventListener('click', onTap);
  return stop;
}
