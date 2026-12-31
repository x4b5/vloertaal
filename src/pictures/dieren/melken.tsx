import { type JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

/** A teat cup on a teat (in the cow's units): a steel shell with its shade side, the dark rim of its
 *  rubber liner at the top. (x, y) is the top of the cup; `far` draws it a step darker (the far pair). */
const cup = (x: number, y: number, far = false) => (
  <g>
    <path d={`M${x - 4.6} ${y}H${x + 4.6}L${x + 3.4} ${y + 14.4}Q${x + 3.2} ${y + 16} ${x + 1.4} ${y + 16}H${x - 1.4}Q${x - 3.2} ${y + 16} ${x - 3.4} ${y + 14.4}Z`} fill={far ? PAL.steelDark : PAL.steel} />
    <path d={`M${x + 1.1} ${y}H${x + 4.6}L${x + 3.4} ${y + 14.4}Q${x + 3.2} ${y + 16} ${x + 1.4} ${y + 16}Z`} fill={far ? PAL.slate : PAL.steelDark} />
    <rect x={x - 5.2} y={y - 1.7} width="10.4" height="3.6" rx="1.2" fill={PAL.slateDark} />
  </g>
);

export default {
  // "melken": to milk — the cow of "de koe", whole, from the side, a little taller on her legs: on her
  // udder the milking cluster (four steel teat cups, their short tubes to the claw under them), and
  // from the claw a thick black milk hose, behind her hind leg, to a steel milk churn behind her.
  'w.melken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={52} ry={3.6} />
      {/* The milk churn: a steel can, its shoulder, neck and lid, two bands */}
      <path d="M91 104V87Q91 83 94.4 81L97 79.4V75H105V79.4L107.6 81Q111 83 111 87V104Z" fill={PAL.silver} />
      <path d="M103.4 104V87Q103.4 83 102.6 81L101.8 79.4V75H105V79.4L107.6 81Q111 83 111 87V104Z" fill={PAL.silverShade} />
      <rect x="95" y="71.4" width="12" height="4.4" rx="1.4" fill={PAL.steelDark} />
      <path d="M91 91H111M91 99H111" stroke={PAL.steel} strokeWidth="1.8" />
      <g transform="translate(-3 16.6) scale(0.84)">
        <Koe op={6} />
          {/* The thick milk hose from the claw, low along the floor, up into the churn's lid; a lighter rim
              under it, so it also reads on the dark card */}
          <path d="M86 101Q100 106 106 100Q110 95 110.4 80Q111 68 118.4 67.4" fill="none" stroke={PAL.steelDark} strokeWidth="8" />
          <path d="M86 101Q100 106 106 100Q110 95 110.4 80Q111 68 118.4 67.4" fill="none" stroke={PAL.slateDark} strokeWidth="5.2" />
          {/* The far pair of cups, the short tubes to the claw, the near pair */}
          {cup(79.6, 78, true)}
          {cup(90.4, 78, true)}
          <path d="M74 95Q74.4 97.6 77 99M84.6 95Q84.2 97.6 82 99M79.4 94.6V98M90 94.6Q89.6 98 85.4 99.2" fill="none" stroke={PAL.slateDark} strokeWidth="2.2" />
          {cup(73.4, 80)}
          {cup(85, 80)}
          {/* The claw: a steel bowl with a clear top, under the cups */}
          <path d="M70.4 99H89L87.4 103.4Q86.8 104.6 85.2 104.6H74.2Q72.6 104.6 72 103.4Z" fill={PAL.silver} />
          <path d="M83 99H89L87.4 103.4Q86.8 104.6 85.2 104.6H82Z" fill={PAL.silverShade} />
          <path d="M71.4 99.2Q71.4 95.4 79.7 95.4Q88 95.4 88 99.2Z" fill={PAL.ice} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
