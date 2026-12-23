import type { JSX } from 'react';
import { JAS, TRUI } from '../leven/vreemde';
import { PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

/** A head and shoulders far back in the crowd: a plain grey silhouette, (x, y) the middle of the shoulders, the body running on down behind the people in front. */
const far = (x: number, y: number, s: number, fill: string) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <path d="M-14 40V-8Q-14 -15 -6 -16H6Q14 -15 14 -8V40Z" />
    <circle cx="0" cy="-23" r="7" />
  </g>
);

export default {
  // "de menigte": the crowd — many people close together: in front Jada, Amina and Henk, behind them
  // Bram and two strangers, and at the back a row of grey heads and shoulders that goes on.
  'w.menigte': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The back of the crowd, plain silhouettes */}
      {[[14, 56], [30, 54], [46, 56], [62, 53], [78, 56], [94, 54], [108, 56]].map(([x, y], i) => far(x, y, 0.72, i % 2 ? PAL.steel : PAL.line))}
      {/* The middle row */}
      <StrangerBust x={34} y={91} scale={0.36} trui={TRUI} />
      <Bust who="bram" x={60} y={89} scale={0.36} expr="neutral" />
      <StrangerBust x={86} y={91} scale={0.36} flip trui={JAS} />
      {/* The front row */}
      <Bust who="jada" x={28} y={122} scale={0.46} expr="pleased" />
      <Bust who="henk" x={92} y={122} scale={0.46} expr="neutral" flip />
      <Bust who="amina" x={60} y={124} scale={0.48} expr="pleased" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
