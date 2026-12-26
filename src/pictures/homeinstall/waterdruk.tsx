import { drukmeter } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "de waterdruk": the water pressure — the round pressure gauge of the heating (a steel case, a white
  // dial): a red band where the pressure is too low and too high, a green band in between, the needle in
  // the green, and a small blue water drop on the dial. No digits. Under it the brass fitting on its pipe.
  'w.waterdruk': drukmeter,
} as Record<string, () => JSX.Element>;
