import type { JSX } from 'react';
import { oogDichtbij } from '../echt/bijplekken';
import { blikje, tasAchter, tasVoor } from '../echt/handdingen';
import { Figure } from '../bust';
import { Ground, Move, PAL } from '../kit';
import { JAS } from '../leven/vreemde';

export default {
  // "op heterdaad": in the act (you see it happen) — a big watching eye (top left) looks along a dashed
  // line straight at a stranger who is just slipping a red can into a bag.
  // On the intro card the can goes down into the bag. Once (it happens once, and you see it).
  'w.heterdaad': () => (
    <g strokeLinejoin="round">
      {/* The eye that sees it, and its look */}
      <g transform="translate(2 0) scale(.44)">{oogDichtbij()}</g>
      <path d="M50 38L60 48" stroke={PAL.steel} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="1 6" />
      <Ground cx={88} cy={110} rx={26} ry={3.500} />
      {/* A stranger, not one of the cast: one hand holds the bag, the other has the can in its fist, just above the opening */}
      <Figure who="stranger" x={92} y={110} s={1.02} step={0.35} left gaze={[-0.6, 0.2]} emotion="worried" trui={JAS} far={[[14, -60], [18.600, -51]]} near={[[5, -61], [16.500, -61]]}>
        <g transform="translate(52 -76.500) scale(-.42 .42)">
          {tasAchter()}
          <Move kind="from" dy={-8} once><g transform="translate(24.4 -13) scale(.92)">{blikje()}</g></Move>
          {tasVoor()}
        </g>
      </Figure>
    </g>
  ),
} as Record<string, () => JSX.Element>;
