import { bankschroef } from '../echt/metaal';
import type { JSX } from 'react';

export default {
  // "de bankschroef": the bench vise — a heavy blue vise on a dark base, two jaws with steel jaw plates
  // clamping an upright steel bar, the screw coming out of the front jaw with its T-handle.
  'w.bankschroef': bankschroef,
} as Record<string, () => JSX.Element>;
