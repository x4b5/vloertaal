import { playWelcome, soundBeforeTap } from './audio';
import { KEYS } from './storageKeys';

/**
 * The welcome sound (the owner's request, 23 December 2026): once a day, as the four colleagues
 * come up on the start screen. Many browsers let a page make no sound until someone touches it (an
 * iPhone always); there the first open of the day shows the name with a start button (index.html
 * data-tap, src/App.tsx tapFirst), and that tap lets the colleagues and the sound start together. "Without sound" keeps it silent (src/lib/audio.ts playWelcome).
 */

/** The day on this phone's own clock, as 2026-12-23. */
export function dayOf(now: Date): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function welcomedToday(now = new Date()): boolean {
  try { return localStorage.getItem(KEYS.welcomed) === dayOf(now); } catch { return true; }
}

/** Whether the welcome is still due today; saying yes marks today as welcomed. */
export function welcomeDue(now = new Date()): boolean {
  try {
    if (welcomedToday(now)) return false;
    localStorage.setItem(KEYS.welcomed, dayOf(now));
    return true;
  } catch {
    return false; // Nothing can be kept here: better no welcome than one on every open.
  }
}

/** With the splash (src/main.tsx), where the browser allows it: the welcome as the colleagues come up. */
export async function welcomeAtStart(quiet: boolean): Promise<void> {
  if (quiet || document.hidden || welcomedToday()) return;
  const c = await soundBeforeTap();
  if (!c || !welcomeDue()) return;
  playWelcome(c);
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
