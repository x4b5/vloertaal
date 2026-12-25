import { bureaustoel } from '../echt/huishoud';
import type { JSX } from 'react';

export default {
  // "de bureaustoel": the office chair — a navy office chair: a tall padded back, a padded seat with two
  // armrests, the steel gas lift and the five-star base on little black wheels. The back and the seat have
  // the navy rim (PAL.navyRim), so the chair reads on the dark card (docs/tekenstijl.md, 5 December 2026).
  'w.bureaustoel': bureaustoel,
} as Record<string, () => JSX.Element>;
