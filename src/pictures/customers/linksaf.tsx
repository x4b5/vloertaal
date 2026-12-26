import { linksKruis } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "linksaf": turn left — the crossroads of "rechtdoor"; the blue arrow goes up the road and
  // turns left into the cross road ("links" is the bare arrow; this one is on the road).
  'w.linksaf': linksKruis,
} as Record<string, () => JSX.Element>;
