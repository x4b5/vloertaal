import { stam } from '../echt/stoffen';
import type { JSX } from 'react';

export default {
  // "de stam": the trunk — the thick round trunk of a felled tree, cut flat at the top so its light
  // wood and year rings show, brown bark with grooves, roots spreading at the foot.
  'w.stam': stam,
} as Record<string, () => JSX.Element>;
