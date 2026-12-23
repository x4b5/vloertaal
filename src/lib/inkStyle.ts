import { KEYS } from './storageKeys';

/**
 * "Inkt en kleur" (docs/tekenstijl.md, 23 December 2026): the owner's choice from the study of how
 * the drawings can look more hand-made. With it on, the pictures get an uneven ink line round their
 * outside (src/pictures/inkStore.ts), warmer colours and no gloss, and the first topic's place is
 * drawn in ink. Safety signs stay as they are on the wall.
 *
 * The standard on vloertaal.nl since 23 December 2026 (the owner: "ik wil dat de nieuwe stijl
 * standaard is"). One phone goes back with vloertaal.nl/?inkt=0
 * (remembered on that phone) and returns with ?inkt=1.
 */
export const INK_LIVE: boolean = true;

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
  try {
    const own = localStorage.getItem(KEY);
    if (own !== null) return own === '1';
  } catch {
    // Blocked storage: the site's own setting.
  }
  return INK_LIVE;
}
