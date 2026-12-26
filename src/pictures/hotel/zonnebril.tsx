import { zonneglazen } from '../echt/veertiende';
import type { JSX } from 'react';

export default {
  // "de zonnebril": the sunglasses — front view: two big dark lenses in a black frame with a straight
  // brow line, a bridge, the temples going back at both sides; the sky reflected low in the lenses and a glare.
  // The frame has a light grey rim, so the dark glasses stand out on a dark card too (5 December 2026).
  // Not "de (veiligheids)bril": clear lenses under a yellow brow bar.
  'w.zonnebril': () => zonneglazen(),
} as Record<string, () => JSX.Element>;
