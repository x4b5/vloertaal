import { remfles } from '../echt/veertiende';
import type { JSX } from 'react';

export default {
  // "de remvloeistof": the brake fluid — a see-through plastic bottle in 3/4 view with golden-yellow fluid
  // inside, its level between the two marks on the side (max above, min below), and a ribbed yellow cap.
  'w.remvloeistof': () => remfles(),
} as Record<string, () => JSX.Element>;
