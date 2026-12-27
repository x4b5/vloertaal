import { aankloppen } from '../echt/derde';
import type { JSX } from 'react';

export default {
  // "aankloppen": to knock on the door — Jada stands in the corridor beside a closed room door and knocks
  // on it with her knuckles; lines at the knock. Before, only a fist from below in front of the door: it
  // read as a hand with a key (the owner, 26 December 2026).
  // On the intro card the knock sounds three times.
  'w.aankloppen': aankloppen,
} as Record<string, () => JSX.Element>;
