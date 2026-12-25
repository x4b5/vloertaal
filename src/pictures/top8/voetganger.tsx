import { zebravloer } from '../echt/figspul2';
import type { JSX } from 'react';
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
      {zebravloer()}
      {/* The small forklift far back in the lane */}
      <g transform="translate(84 38) scale(0.26)">
        <Forklift load={false} />
      </g>
      {/* Bram walking across */}
      <Figure who="bram" x={52} y={104} s={0.9} step={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
