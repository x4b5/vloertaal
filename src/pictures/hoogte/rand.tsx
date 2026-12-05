import type { JSX } from 'react';
import { Arrow, ExclaimMark, Ground, PAL } from '../kit';

export default {
  // "de rand": the edge — a flat roof seen from the side, the wall going straight down to the ground
  // far below. The edge of the roof has a yellow-black hazard stripe; a warning sign stands on the
  // roof near it, and a red arrow goes down the drop beside the wall. No railing (that is "de leuning").
  'w.rand': () => (
    <g>
      <Ground cx={60} cy={105} rx={50} ry={3} />
      {/* The ground far below */}
      <rect x="10" y="102" width="100" height="4" rx="1" fill={PAL.line} />
      {/* The building: its wall going down, with a few windows, and its shaded side */}
      <rect x="10" y="46" width="58" height="58" fill={PAL.mist} />
      <rect x="60" y="46" width="8" height="58" fill={PAL.paperShade} />
      {[[18, 58], [38, 58], [18, 80], [38, 80]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="13" height="13" rx="1" fill={PAL.steel} />
          <rect x={x} y={y} width="13" height="4" rx="1" fill={PAL.line} />
        </g>
      ))}
      {/* The flat roof, seen a little from above */}
      <path d="M10 36H62L68 43H10Z" fill={PAL.paperShade} />
      {/* The edge: a hazard stripe along the rim of the roof */}
      <rect x="10" y="42" width="58" height="6.4" rx="1" fill={PAL.yellow} />
      <path d={[16, 26, 36, 46, 56].map((x) => `M${x} 42H${x + 5}L${x} 48.4H${x - 5}Z`).join('') + 'M66 42H68V45.8L66 48.4H61Z'} fill={PAL.ink} />
      {/* The warning sign on the roof (a thin yellow rim outside the black edge, as on printed signs) */}
      <rect x="28.6" y="30" width="2.8" height="8" fill={PAL.steelDark} />
      <path d="M30 13L41 32H19Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="5.4" strokeLinejoin="round" />
      <path d="M30 13L41 32H19Z" fill={PAL.yellow} stroke={PAL.ink} strokeWidth="2.6" strokeLinejoin="round" />
      <ExclaimMark x={30} y={25.8} size={10.6} color={PAL.ink} />
      {/* The drop */}
      <Arrow from={[88, 52]} to={[88, 96]} color={PAL.red} width={6} head={11} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
