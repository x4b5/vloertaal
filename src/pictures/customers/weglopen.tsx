import type { JSX } from 'react';
import { Ground, Motion, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "weglopen": to walk away — Jada stands on the left; the customer (the stranger in the suit)
  // has turned his back on her and strides off to the right, motion lines behind him.
  'w.weglopen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={52} ry={3.6} />
      <Figure who="jada" x={24} y={104} s={0.8} step={0} expr="disappointed" />
      <Motion x={70} y={64} dir={180} spread={36} n={3} len={10} gap={2} color={PAL.line} width={3.4} />
      <Figure who="stranger" x={88} y={104} s={0.84} step={1} near={[[16, -61], [22, -49]]} far={[[-16, -61], [-24, -50]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
