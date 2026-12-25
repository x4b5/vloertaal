import type { JSX } from 'react';
import { oogDichtbij } from '../echt/bijplekken';
import { blikje, tasAchter, tasVoor } from '../echt/handdingen';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "op heterdaad": in the act (you see it happen) — a big watching eye (top left) looks along a dashed
  // line straight at a hand that is just slipping a red can into an open bag.
  // On the intro card the hand with the can goes down into the bag. Once (it happens once, and you see it).
  'w.heterdaad': () => (
    <g strokeLinejoin="round">
      {/* The eye that sees it, and its look */}
      <g transform="translate(2 0) scale(.44)">{oogDichtbij()}</g>
      <path d="M52 40L66 52" stroke={PAL.steel} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="1 6" />
      {tasAchter()}
      {/* The hand slipping the can in, from above */}
      <Move kind="from" dy={-24} once>
        <g transform="translate(24.4 6) scale(.92)">{blikje()}</g>
        <Hand pose="hold" x={80} y={30} rotate={180} scale={0.84} skin={SKIN.bram} sleeve={['#8a96a1', PAL.slate]} arm={71} />
      </Move>
      {tasVoor()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
