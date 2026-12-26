import { Scroll } from '../gedeeld';
import { heuvel } from '../echt/dagding';
import type { JSX } from 'react';
import { Sparkle } from '../kit';
import { Figure } from '../bust';

export default {
  // "verder komen": to get ahead — a path winds up a green hill; Jada walks up it, and at the top
  // lies the diploma of "het diploma": learning takes you further. A memory picture ('hook').
  'w.verderkomen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The hill */}
      {heuvel()}
      {/* The diploma at the top */}
      <g transform="translate(77 18) scale(0.3) rotate(-10 62 80)">
        <Scroll />
      </g>
      <Sparkle x={106} y={28} r={5} />
      <Sparkle x={84} y={26} r={3.4} />
      <Figure who="jada" x={62} y={89} s={0.5} step={0.8} expr="pleased" gaze={[1, -0.3]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
