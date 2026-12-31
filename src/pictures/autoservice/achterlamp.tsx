import type { JSX } from 'react';
import { achterlamp } from '../echt/achterkant';

export default {
  // "de achterlamp": the rear light — the back half of a blue hatchback, side on (its rear on the right), with a
  // tall red rear light lit up at the rear corner and a red glow round it; the exhaust pipe under the bumper.
  // On the intro card: the rear light switches on, its glow and rays appear.
  // Once and slowly (a lamp goes on: it happens once).
  'w.achterlamp': achterlamp,
} as Record<string, () => JSX.Element>;
