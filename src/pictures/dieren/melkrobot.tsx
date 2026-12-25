import { type JSX } from 'react';
import { Ground, PAL, limb } from '../kit';
import { Koe } from '../echt/dieren';

/*
 * The cow of the sector Dieren (4 December 2026), copied from "de koe" (./koe.tsx) so the farm
 * words read as a set: a black-and-white dairy cow, side view, head to the left.
 */

/** A teat cup held upright by the robot: a steel shell with its shade side and the dark liner rim on
 *  top. (x, y) is the top of the cup. */
const cup = (x: number, y: number) => (
  <g>
    <path d={`M${x - 2.6} ${y}H${x + 2.6}L${x + 2} ${y + 9}H${x - 2}Z`} fill={PAL.silver} />
    <path d={`M${x + 0.6} ${y}H${x + 2.6}L${x + 2} ${y + 9}H${x + 0.6}Z`} fill={PAL.silverShade} />
    <rect x={x - 3} y={y - 1} width="6" height="2.4" rx=".8" fill={PAL.slateDark} />
  </g>
);

export default {
  // "de melkrobot": the milking robot — the cow of "de koe" stands in the robot's stall (one rail and
  // one post behind her); from the robot's tall cabinet, with its green status light, a big jointed
  // yellow arm (shoulder, elbow up behind her, wrist, each a dark joint with a bolt, a piston on the upper
  // arm) reaches in under her and holds
  // four teat cups up on her udder.
  'w.melkrobot': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={105} rx={52} ry={3.6} />
      {/* The stall behind her: one rail, one post */}
      <path d="M12 104V44H90" fill="none" stroke={PAL.steel} strokeWidth="3.4" />
      <g transform="translate(-1 31.2) scale(0.7)">
        <Koe op={8} />
      </g>
      {/* The robot's cabinet: dark, with a lighter rim for the dark card, its shade side, a screen and
          the green status light */}
      <rect x="88" y="32" width="22" height="72" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <rect x="102" y="32" width="8" height="72" rx="1" fill={PAL.slateDark} />
      <rect x="91" y="46" width="9" height="7" rx="1" fill={PAL.ice} />
      <circle cx="95.4" cy="38.4" r="5.2" fill={PAL.leaf} opacity=".35" />
      <circle cx="95.4" cy="38.4" r="3.2" fill={PAL.leaf} />
      {/* The arm: from the shoulder low on the cabinet the upper arm goes up to the elbow behind the
          cow, the forearm comes down in under her to the wrist; a steel piston along the upper arm,
          a dark joint with a bolt at each bend */}
      <path d={limb([93, 92], [82, 66], 12, 10.4)} fill={PAL.yellow} />
      <path d={limb([82, 66], [66, 95], 10.4, 8.6)} fill={PAL.yellow} />
      <path d={limb([89.4, 64.6], [97.8, 84], 4.4, 3.6)} fill={PAL.yellowShade} />
      <path d="M88.4 66L92.4 75.4" stroke={PAL.steelDark} strokeWidth="2.6" />
      {/* The four cups, held up on the teats by the carrier at the end of the arm */}
      {cup(46, 86.4)}
      {cup(51.4, 86.4)}
      {cup(56.8, 86.4)}
      {cup(62.2, 86.4)}
      <rect x="42" y="95" width="26" height="4.6" rx="1.4" fill={PAL.slate} />
      <circle cx="93" cy="92" r="7.4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" />
      <circle cx="93" cy="92" r="2.4" fill={PAL.silver} />
      <circle cx="82" cy="66" r="6.6" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" />
      <circle cx="82" cy="66" r="2.1" fill={PAL.silver} />
      <circle cx="66" cy="96" r="5.4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" />
      <circle cx="66" cy="96" r="1.8" fill={PAL.silver} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
