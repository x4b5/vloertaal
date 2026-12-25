import { ontstopper } from '../echt/dagelijks';
import type { JSX } from 'react';
import { Motion, Move, PAL, Shade, Shine } from '../kit';

export default {
  // "de ontstopper": the plunger — a red rubber cup on a long wooden handle, pressed down on a drain in
  // the floor, with a little water round it.
  // Three rounds: the plunger pumps down onto the drain (its use).
  'w.ontstopper': ontstopper,
} as Record<string, () => JSX.Element>;
