import type { JSX } from 'react';
import { Arrow, Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "wegwijzen": to show someone the way — Bram stands with his arm stretched out, pointing ahead;
  // a visitor (the stranger in the suit) stands just behind him and looks the same way; a small
  // blue arrow goes on from Bram's hand.
  'w.wegwijzen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={46} cy={104} rx={40} ry={3.6} />
      {/* The visitor, a step behind, looking where Bram points */}
      <Figure who="stranger" x={24} y={104} s={0.78} step={0.1} />
      {/* Bram, his near arm straight out at shoulder height */}
      <Figure who="bram" x={50} y={104} s={0.84} step={0.15} expr="pleased" near={[[22, -73], [35, -73.5]]} />
      <Arrow from={[94, 42.5]} to={[112, 42.5]} color={PAL.sky} width={5.4} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
