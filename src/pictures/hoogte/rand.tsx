import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Pose } from '../poses';

export default {
  // "de rand": the edge — a flat roof seen from the side, its wall going straight down to the ground far
  // below. Bram stands on the roof a step back from where it stops and points at it: the edge itself is
  // marked with a yellow-black hazard stripe and a red line along the drop. No railing (that is "de leuning").
  'w.rand': () => (
    <g>
      <Ground cx={92} cy={105} rx={20} ry={3} />
      {/* The ground far below */}
      <rect x="70" y="102" width="40" height="4" rx="1" fill={PAL.line} />
      {/* The building: the roof slab, the wall going down with its windows */}
      <rect x="10" y="58" width="62" height="48" fill={PAL.mist} />
      <rect x="64" y="58" width="8" height="48" fill={PAL.paperShade} />
      {[[18, 70], [40, 70], [18, 88], [40, 88]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="14" height="14" rx="1" fill={PAL.steel} />
          <rect x={x} y={y} width="14" height="4" rx="1" fill={PAL.line} />
        </g>
      ))}
      <rect x="10" y="56" width="62" height="5" rx="1" fill={PAL.paperShade} />
      {/* The edge: a hazard stripe on the last stretch of the roof, and a red line down the drop */}
      <rect x="50" y="53" width="22" height="4.6" rx="1" fill={PAL.yellow} />
      <path d={[54, 62, 70].map((x) => `M${x} 53H${x + 3.6}L${x - 1} 57.6H${x - 4.6}Z`).join('')} fill={PAL.ink} />
      <path d="M75 56V100" stroke={PAL.red} strokeWidth="3" strokeDasharray="5 4" strokeLinecap="round" />
      {/* Bram, a step back, pointing at the edge */}
      <Pose who="bram" x={30} y={32} s={0.52} lean={6} gaze={[1, 0.6]} expr="neutral"
        near={[[3, 21], [3, 40.5]]} far={[[-3, 21], [-4, 40.5]]}
        nearArm={[[18, -16], [32, -8]]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
