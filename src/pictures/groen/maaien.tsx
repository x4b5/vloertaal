import type { JSX } from 'react';
import { maaier } from '../echt/heffen';
import { Gazon } from '../echt/magazijn';


export default {
  // "maaien": to mow — a lawn: tall grass on the right, a short mown strip on the left, and a small
  // red mower in between with the cut grass flying out behind it.
  // On the intro card the mower drives through the grass to the tall part (three rounds: work you
  // do again and again).
  'w.maaien': () => <Gazon maaier={maaier} />,
} as Record<string, () => JSX.Element>;
