import type { JSX } from 'react';
import { grommen } from '../echt/dieren';

export default {
  // "grommen": to growl — the brown dog's head from the side, its ears laid back, the brow low, the
  // nose wrinkled and the lips drawn up over its teeth; a red zigzag in front of its mouth for the
  // low, rough sound (no letters).
  'w.grommen': grommen,
} as Record<string, () => JSX.Element>;
