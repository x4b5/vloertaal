import { rechtdoorKruis } from '../echt/vijftiende';
import type { JSX } from 'react';

export default {
  // "rechtdoor": straight on — a crossroads in perspective with a big blue arrow straight up the
  // road ahead, across the cross road (the same crossroads as "linksaf" and "rechtsaf").
  // On the intro card the arrow goes straight on.
  'w.rechtdoor': rechtdoorKruis,
} as Record<string, () => JSX.Element>;
