import { staliftArm } from '../echt/magazijnwagens';
import { staliftVoor } from '../echt/magazijnwagens';
import { staliftAchter } from '../echt/magazijnwagens';
import type { JSX } from 'react';
import { Move } from '../kit';
import { Figure } from '../bust';

export default {
  // "de stalift": the standing hoist — round 8, 5 December 2026: from the side: a low base on castors,
  // a sky-blue column with a black knee pad and at the top an arm with a purple belt; Henk, the client,
  // stands on the foot plate, his knees against the pad, his hands on the grip, the belt round his
  // back; Amina stands behind the column and works it. Before, the hoist alone: it read as a coat stand.
  // On the intro card the arm lifts the belt up from low. Once and slowly (it helps the client stand up once).
  'w.stalift': () => (
    <g>
      {staliftAchter()}
      {/* The client, standing on the plate, hands forward on the grip */}
      <Figure who="henk" x={42} y={99} s={0.72} step={0} expr="pleased" near={[[8, -58], [21.6, -61.4]]} far={[[9, -59], [21, -62.6]]} />
      {staliftVoor()}
      <Move kind="turn" turn={-10} at={[82, 20]} once>
        {staliftArm()}
      </Move>
      {/* Amina beside it, working it */}
      <Figure who="amina" x={108} y={106} s={0.78} step={0.1} left expr="pleased" near={[[16, -60], [24, -62]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
