import type { JSX } from 'react';
import { kinderstoel } from '../echt/heffen';

export default {
  // "de kinderstoel": the high chair — a tall wooden high chair from the front: four long legs spread
  // wide, a footrest, a small seat with a high back, and a white tray in front at table height.
  'w.kinderstoel': kinderstoel,
} as Record<string, () => JSX.Element>;
