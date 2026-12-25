import type { JSX } from 'react';
import { Ground } from '../kit';
import { Hond } from '../echt/dieren';

export default {
  // "de hond": the dog — the friendly brown dog of these pictures, standing, side view: a lighter
  // muzzle, chest and paws, a dark floppy ear, a red collar, the tail up.
  'w.hond': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={103} rx={40} ry={4} />
      <Hond x={52} y={103} s={0.94} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
