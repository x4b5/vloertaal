import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { vis } from '../echt/eten';

export default {
  // "de vis": the fish — one whole fish seen from the side, head to the left: a silver belly under a
  // blue back, a dorsal fin, a forked tail, a gill line and a big eye. Not on a plate.
  'w.kl.vis': vis,
} as Record<string, () => JSX.Element>;
