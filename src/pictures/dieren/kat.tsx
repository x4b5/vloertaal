import type { JSX } from 'react';
import { Ground } from '../kit';
import { Kat } from '../echt/dieren';

export default {
  // "de kat": the cat — a grey tabby sitting, seen from the front: upright pointed ears, dark stripes,
  // a light chest, whiskers, the tail curled up beside it.
  'w.kat': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={30} ry={4} />
      <Kat x={60} y={104} s={1.22} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
