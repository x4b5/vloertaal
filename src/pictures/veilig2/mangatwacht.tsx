import { putladder } from '../echt/figspul4';
import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "de mangatwacht": the hole watch — Bram in his orange hi-vis vest stands next to an open manhole on
  // the right (a steel ring, dark inside, the top of a ladder sticking out of it), his head turned to it, a
  // black radio in his raised hand on the left.
  'w.mangatwacht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Bram stands beside it, the radio at his mouth */}
      <Ground cx={34} cy={106} rx={24} ry={3.4} />
      <Figure who="bram" x={34} y={106} s={1} step={0.2} expr="neutral" gaze={[1.6, 2]} near={[[19, -60], [15, -77]]}>
        <g transform="translate(-.500 1) rotate(-6 14 -84)"><path d="M16 -99V-90" stroke={PAL.slateDark} strokeWidth="1.6" /><rect x="10.5" y="-92" width="7" height="15" rx="1.6" fill={PAL.ink} stroke={PAL.steelDark} strokeWidth=".8" /><rect x="12" y="-90" width="4" height="3" fill={PAL.ok} /></g>
      </Figure>
      {/* The manhole and the ladder sticking out of it */}
      <g transform="translate(2 2)">{putladder()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
