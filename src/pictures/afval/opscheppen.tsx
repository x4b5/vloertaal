import { zandberg } from '../echt/dagding';
import type { JSX } from 'react';
import { schepMetZand } from '../echt/eenendertigste';
import { Figure } from '../bust';
import { Ground, Move, PAL } from '../kit';

export default {
  // "opscheppen": to scoop up — Amina lifts a long shovel full of sand off a heap, a few grains fall back.
  // On the intro card the shovel swings up out of the heap (three rounds: the work done again and again).
  'w.opscheppen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={94} cy={108} rx={20} ry={3} />
      {zandberg()}
      <Move kind="turn" turn={7} at={[94, 108]}>
        <Figure who="amina" x={95} y={108} s={1} step={0.5} left expr="neutral" gaze={[1, 1]} near={[[12, -57], [23, -50]]} far={[[-8, -57], [2, -45]]}>
          <g transform="translate(3.500 -45) rotate(-13)">{schepMetZand()}</g>
        </Figure>
      </Move>
      {/* Grains falling back from the blade */}
      <path d="M26 66V66.200M31 74V74.200M24 80V80.200M36 71V71.200M29 84V84.200" stroke={PAL.cardShade} strokeWidth="2.200" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
