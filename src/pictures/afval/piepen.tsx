import type { JSX } from 'react';
import { piepen } from '../echt/achterkant';

export default {
  // "piepen": to beep — the back of the bin lorry, close up: the dark hopper with a black beeper box under it
  // and its white reversing light; orange sound waves go out of the beeper to the right.
  // On the intro card the sound waves go out in pulses, each fading as it goes (it keeps beeping; the owner, 30 November 2026).
  'w.piepen': piepen,
} as Record<string, () => JSX.Element>;
