import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';
import { peen } from '../echt/eten';

export default {
  // "de peen": the carrot — one big orange carrot lying diagonally, thick end at the top left with a
  // bunch of green leaves, tapering to a point at the bottom right, with ridges across it.
  'w.kl.peen': peen,
} as Record<string, () => JSX.Element>;
