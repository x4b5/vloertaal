import type { JSX } from 'react';
import { PAL } from '../kit';
import { Figure } from '../bust';
import { Forklift } from '../gear';

export default {
  // "de voetganger": the pedestrian (a person on foot) — round 8, 5 December 2026: Bram in his orange
  // vest walks across a white-striped crossing painted on the warehouse floor, big in front; far behind
  // in the grey lane a small yellow forklift waits. Before, Bram and a big forklift side by side: who
  // was the pedestrian?
  'w.voetganger': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The floor: the grey lane far back, the crossing in front */}
      <path d="M4 56H116V108H4Z" fill={PAL.mist} />
      <path d="M4 64H116" stroke={PAL.yellow} strokeWidth="2.4" />
      <g fill={PAL.white} stroke={PAL.steel} strokeWidth="1" paintOrder="stroke">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${30 + i * 2} ${70 + i * 8}H${90 - i * 2}L${92 - i * 2} ${75 + i * 8}H${28 + i * 2}Z`} transform={`translate(${-i * 0} 0)`} />
        ))}
      </g>
      {/* The small forklift far back in the lane */}
      <g transform="translate(84 38) scale(0.26)">
        <Forklift load={false} detail={false} />
      </g>
      {/* Bram walking across */}
      <Figure who="bram" x={52} y={104} s={0.9} step={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
