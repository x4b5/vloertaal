import { perron, perronTrein, rolkoffer } from '../echt/plaatsen';
import type { JSX } from 'react';
import { Figure } from '../bust';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "het perron": the platform (where you get on the train) — a long grey platform with the yellow
  // safety line along its edge, the track right next to it below, a green roof on two posts and a
  // blue sign with a white train front hanging from it; a traveller waits with her bag.
  'w.perron': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {perron()}
      {/* The train comes nearer along the rails, towards the point where they meet */}
      <Film ms={4200} draw={(t) => <g transform={`translate(24 53.500) scale(${(1 / (1 + 2.6 * (1 - zacht(t, 0.04, 0.96)))).toFixed(3)}) translate(-24 -53.500)`}>{perronTrein()}</g>} />
      {/* The traveller waits with her suitcase */}
      <Figure who="amina" x={93} y={102} s={0.72} step={0.1} left />
      <g transform="translate(8 0)">{rolkoffer()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
