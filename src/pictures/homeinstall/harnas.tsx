import { vallijn, valtuig } from '../echt/figspul';
import type { JSX } from 'react';
import { Ground } from '../kit';
import { Figure } from '../bust';

export default {
  // "het harnas": the safety harness — Henk stands in a yellow full-body harness over his work clothes:
  // straps over both shoulders, a chest strap with its buckle, a waist belt and a loop round each thigh;
  // on his back the D-ring with a red lanyard and its steel hook hanging from it.
  'w.harnas': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={26} ry={4} />
      {/* The rope from the ring on his back, with its snap hook */}
      <g transform="translate(62 104) scale(1.04) translate(-15 -71) scale(.25)">{vallijn()}</g>
      <Figure who="henk" x={62} y={104} s={1.04} step={0.3}>
        {/* The harness: webbing over the shoulders to a ring on the chest, the belt, a loop round each leg */}
        <g transform="translate(-15 -71) scale(.25)">{valtuig()}</g>
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
