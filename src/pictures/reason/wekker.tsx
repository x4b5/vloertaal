import { wekker } from '../echt/dagelijks';
import type { JSX } from 'react';
import { Clock, Motion, Ground, PAL } from '../kit';

export default {
  // "de wekker": the alarm clock — the classic twin-bell alarm clock on its two feet, red, the hands
  // at seven o'clock, the hammer between the bells, short ringing lines on both sides.
  'w.wekker': wekker,
} as Record<string, () => JSX.Element>;
