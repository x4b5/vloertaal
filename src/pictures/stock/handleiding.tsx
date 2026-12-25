import type { JSX } from 'react';
import { handBoek } from '../echt/boek';
import { Arrow } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Kettle } from './parts';

export default {
  // "de handleiding": the manual (the booklet that says how it works) — an open booklet: on the left
  // page a drawing of the kettle with an arrow (how to put it on its base), on the right page the steps,
  // each a round step mark and a line.
  'w.handleiding': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={102} rx={54} ry={4} />
      {handBoek()}
      {/* Left page: the kettle and the arrow */}
      <Kettle x={33} y={80} s={0.72} />
      <Arrow from={[48, 40]} to={[48, 62]} color={PAL.sky} width={4} head={8} />
      {/* Right page: the steps */}
      {[44, 58, 72].map((ry, i) => (
        <g key={ry}>
          <circle cx="70" cy={ry} r="4.4" fill={PAL.sky} />
          <path d={`M78 ${ry - 1}L${[102, 98, 100][i]} ${ry - 3}`} stroke={PAL.line} strokeWidth="2.6" />
        </g>
      ))}
    </g>
  ),
} as Record<string, () => JSX.Element>;
