import { afsluiten } from '../echt/derde';
import type { JSX } from 'react';

export default {
  // "afsluiten": to lock (a door) — the closed door seen from the side, the key goes into the lock and is
  // turned; the arm comes in level from the right, where the person stands (the owner, 26 December 2026).
  'w.afsluiten': afsluiten,
} as Record<string, () => JSX.Element>;
