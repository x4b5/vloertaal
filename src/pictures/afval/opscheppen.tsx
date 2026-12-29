import { zandberg } from '../echt/dagding';
import type { JSX } from 'react';
import { schepMetZand } from '../echt/eenendertigste';
import { Ground, PAL, r1, type Pt } from '../kit';
import clips from '../mens/clips.json';
import { draai } from '../mens/hand';
import { Veegt } from '../mens/meet';

/**
 * A shovel in two hands (the handle's line of `Veegt`): its grip in the top hand at the hip, the low hand `op` further
 * on the shaft at `p`. The picture of the shovel has its grip at its own origin and points along x.
 */
export const schep = (p: Pt, h: number, plaat: JSX.Element, op = 22) => {
  const top = draai([-op + 1.5, 0], h);
  return <g transform={`translate(${r1(p[0] + top[0])} ${r1(p[1] + top[1])}) rotate(${r1(h)})`}>{plaat}</g>;
};

export default {
  // "opscheppen": to scoop up — Amina lifts a long shovel full of sand off a heap, a few grains fall back.
  // On the intro card the shovel swings up out of the heap (three rounds: the work done again and again).
  'w.opscheppen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={94} cy={108} rx={20} ry={3} />
      <g transform="translate(-7.5 -106) scale(1.25 2)">{zandberg()}</g>
      <g transform="translate(117 10.6) scale(-.9 .9)"><Veegt clip={clips.vegen} who="amina" x={6} y={62} traag={1.2} steel={[3, 22, -2, 14]} recht={2} ding={(q, h) => schep(q, h, schepMetZand())} /></g>
      {/* Grains falling back from the blade */}
      <path d="M26 66V66.200M31 74V74.200M24 80V80.200M36 71V71.200M29 84V84.200" stroke={PAL.cardShade} strokeWidth="2.200" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
