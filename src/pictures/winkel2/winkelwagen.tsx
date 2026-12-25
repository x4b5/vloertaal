import type { JSX } from 'react';
import { winkelwagen } from '../echt/rijwielen';

export default {
  // "de winkelwagen": the shopping trolley — side view at a slant: a wire basket (grid of steel bars on
  // a light-grey fill) narrowing to the front, the handle at the back with a red grip, the frame going
  // down to the low base and four dark wheels. Ronde 5 (a vehicle): on the intro card it rolls in once
  // from the left and stops where it is drawn; the shadow stays.
  'w.winkelwagen': winkelwagen,
} as Record<string, () => JSX.Element>;
