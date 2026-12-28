import { stoepSchuin } from '../echt/eenendertigste';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Film } from '../film';
import { r1 } from '../kit';
import { loop } from '../gang';

export default {
  // "de stoep": the pavement (the path next to the road) — a street seen from the side and a little
  // above: the dark road with its white edge line in front, the kerb stone stepping up, and on the raised
  // pavement of grey tiles behind it Amina walking.
  'w.stoep': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {stoepSchuin()}
      {/* Amina, walking on the pavement */}
      <Film ms={3400} draw={(t) => {
        // The pavement goes up a little: she goes up with it
        const gaat = loop(t, { x: 56, s: 0.82, step: 0.9, n: 3 });
        return <Figure who="amina" {...gaat} y={r1(82 + (56 - gaat.x) * 0.144)} s={0.82} step={0.9} expr="neutral" />;
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
