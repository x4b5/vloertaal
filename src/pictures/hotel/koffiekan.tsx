import { koffiekan } from '../echt/huishoud';
import type { JSX } from 'react';

export default {
  // "de koffiekan": the coffee pot — a round-bellied steel coffee jug as on a breakfast buffet: a black
  // lid with a push lever, a beak spout on the left with steam coming out, a black handle on the right;
  // a cup of coffee on its saucer in front. Not "de thermoskan", the tall slim pump jug.
  'w.koffiekan': koffiekan,
} as Record<string, () => JSX.Element>;
