import type { JSX } from 'react';
import { Box, Ground, Motion, Move, PAL } from '../kit';

export default {
  // "vastlopen": to get stuck, to jam — a conveyor belt: one box has turned across the belt and is stuck
  // against the side rail, the next box has run into it and tipped up behind it, and the red lamp on the
  // post is on: the line has jammed.
  // On the intro card the box behind runs into the stuck one, then the lamp comes on (once: it jams once).
  'w.vastlopen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={106} rx={52} ry={4} />
      {/* The belt: its top, its front edge with the rollers, the legs */}
      <path d="M4 78H104L112 70H12Z" fill={PAL.slate} />
      <rect x="4" y="78" width="100" height="9" rx="1.5" fill={PAL.steel} />
      {[12, 34, 56, 78, 98].map((x) => <circle key={x} cx={x} cy="82.5" r="2.6" fill={PAL.steelDark} />)}
      <rect x="10" y="87" width="5" height="17" fill={PAL.steelDark} />
      <rect x="92" y="87" width="5" height="17" fill={PAL.steelDark} />
      {/* The stuck box, turned across the belt */}
      <g transform="rotate(-24 80 72)">
        <Box x={66} y={52} w={28} h={22} depth={10} />
      </g>
      {/* The box behind it, run into it and tipped up */}
      <Move kind="from" dx={-22} once>
        <g transform="rotate(20 46 78)">
          <Box x={22} y={56} w={24} h={22} depth={9} />
        </g>
      </Move>
      <Motion x={60} y={44} dir={-90} spread={80} n={3} len={7} gap={7} color={PAL.red} width={3} />
      {/* The red lamp on its post */}
      <rect x="98" y="40" width="4" height="30" fill={PAL.steelDark} />
      <Move kind="show">
        <path d="M93 40Q93 28 100 28Q107 28 107 40Z" fill={PAL.red} />
        <rect x="92" y="39" width="16" height="4" rx="1" fill={PAL.slate} />
        <path d="M89 27L85 23M100 22V16M111 27L115 23" stroke={PAL.red} strokeWidth="2.6" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
