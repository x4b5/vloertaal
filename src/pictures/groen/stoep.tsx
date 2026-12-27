import { stoepSchuin } from '../echt/eenendertigste';
import type { JSX } from 'react';
import { Figure } from '../bust';

export default {
  // "de stoep": the pavement (the path next to the road) — a street seen from the side and a little
  // above: the dark road with its white edge line in front, the kerb stone stepping up, and on the raised
  // pavement of grey tiles behind it Amina walking.
  'w.stoep': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {stoepSchuin()}
      {/* Amina, walking on the pavement */}
      <Figure who="amina" x={56} y={82} s={0.82} step={0.9} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
