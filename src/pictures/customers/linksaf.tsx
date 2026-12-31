import { linksKruis } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "linksaf": turn left — the crossroads of "rechtdoor"; the blue arrow goes up the road and
  // turns left into the cross road ("links" is the bare arrow; this one is on the road).
  // On the intro card the arrow goes straight on, then turns.
  'w.linksaf': linksKruis,
} as Record<string, () => JSX.Element>;
