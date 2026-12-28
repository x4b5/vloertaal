import { Film } from '../film';
import { pose } from '../gang';
import { zandberg } from '../echt/dagding';
import type { JSX } from 'react';
import { schepMetZand } from '../echt/eenendertigste';
import { Figure } from '../bust';
import { Ground, PAL, r1, type Pt } from '../kit';

export default {
  // "opscheppen": to scoop up — Amina lifts a long shovel full of sand off a heap, a few grains fall back.
  // On the intro card the shovel swings up out of the heap (three rounds: the work done again and again).
  'w.opscheppen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={94} cy={108} rx={20} ry={3} />
      <g transform="translate(-7.5 -106) scale(1.25 2)">{zandberg()}</g>
      <Film ms={3200} draw={(t) => {
        // Back, down into the heap, and up with the sand: the shovel turns about her far hand, her hands go along
        const { hoek, x, y } = pose(t, [0, { hoek: 0, x: -7, y: 0 }], [0.15, { hoek: 5, x: -7, y: 1 }], [0.42, { hoek: 14, x: 5, y: 5 }], [0.55, { hoek: 14, x: 5, y: 5 }], [0.88, { hoek: -3, x: 0, y: -1 }], [1, { hoek: 0, x: 0, y: 0 }]);
        const a = (hoek * Math.PI) / 180;
        const hand = ([hx, hy]: Pt): Pt => [2 + x + (hx - 2) * Math.cos(a) - (hy + 45) * Math.sin(a), -45 + y + (hx - 2) * Math.sin(a) + (hy + 45) * Math.cos(a)];
        const n = hand([23, -50]);
        return (
          <g transform={`translate(${r1(-x * 0.4)} 0)`}>
            <Figure who="amina" x={95} y={108} s={1} step={0.5} left expr="neutral" gaze={[1, 1]} near={[[12 + (n[0] - 23) * 0.5, -57 + (n[1] + 50) * 0.5], n]} far={[[-8 + x * 0.6, -57 + y * 0.5], hand([2, -45])]}>
              <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(hoek)} 2 -45)`}><g transform="translate(3.500 -45) rotate(-13)">{schepMetZand()}</g></g>
            </Figure>
          </g>
        );
      }} />
      {/* Grains falling back from the blade */}
      <path d="M26 66V66.200M31 74V74.200M24 80V80.200M36 71V71.200M29 84V84.200" stroke={PAL.cardShade} strokeWidth="2.200" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
