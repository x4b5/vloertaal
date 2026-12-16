import type { JSX } from 'react';
import { Bubble, Dots, Motion, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "het grapje": the joke — Jada tells Bram something funny (her bubble), and Bram laughs out loud,
  // the laugh lines round his head; Jada grins too. A plain joke between two colleagues, the layout of
  // "de opmerking" (one talks on the left, one listens on the right): here the listener laughs.
  'w.grapje': () => (
    <g>
      <Bust who="jada" x={32} y={124} scale={0.56} expr="pleased" talk bold />
      <Bust who="bram" x={89} y={124} scale={0.54} expr="joy" squint tilt={-10} flip bold />
      <Motion x={92} y={64} dir={-40} spread={50} n={3} len={7} gap={24} color={PAL.orange} width={3.4} />
      <Bubble x={8} y={8} w={58} h={36} tail="left">
        <Dots cx={37} cy={26} gap={13} r={4.4} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
