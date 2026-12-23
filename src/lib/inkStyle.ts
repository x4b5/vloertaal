import { KEYS } from './storageKeys';

/**
 * "Inkt en kleur" (docs/tekenstijl.md, 23 December 2026): the owner's choice from the study of how
 * the drawings can look more hand-made. With it on, the pictures of the first topic get an uneven
 * ink line round their outside, warmer colours and no gloss, and that topic's place is drawn in ink.
 *
 * OFF on vloertaal.nl until the owner turns it on (INK_LIVE): a trial on one topic. One phone tries
 * it with vloertaal.nl/?inkt=1 (remembered on that phone) and stops with ?inkt=0.
 */
export const INK_LIVE: boolean = false;

const KEY = KEYS.ink;

/** ?inkt=1 switches it on for this phone, ?inkt=0 off. Called once at the start (main.tsx). */
export function readInkParam(search: string): void {
  const v = new URLSearchParams(search).get('inkt');
  if (v === null) return;
  try {
    localStorage.setItem(KEY, v === '0' ? '0' : '1');
  } catch {
    // Blocked storage: then only INK_LIVE decides.
  }
}

/** Is the ink style on for this phone? */
export function inkOn(): boolean {
  if (INK_LIVE) return true;
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}
