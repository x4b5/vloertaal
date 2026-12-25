import { pijpsnijder } from '../echt/apparaten';
import type { JSX } from 'react';

export default {
  // "de pijpsnijder": the pipe cutter — a thick red C-frame open to the left, clamped round a thick copper
  // pipe: two small rollers on top of the pipe, a round steel cutting wheel biting into it from below, a long
  // red turning knob sticking out downwards, and a curved arrow beside it: the cutter turns round the pipe.
  'w.pijpsnijder': pijpsnijder,
} as Record<string, () => JSX.Element>;
