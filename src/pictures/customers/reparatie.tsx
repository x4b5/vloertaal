import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de reparatie": a repair — a dripping kitchen tap on the edge of a sink; an open-end spanner
  // grips the nut at its base to fix it. (Not "lekkage", the pipe that leaks, or "repareren", the
  // spanner turning a nut with an arrow.)
  'w.reparatie': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={106} rx={52} ry={3.4} />
      {/* The worktop and the sink in it */}
      <rect x="8" y="86" width="106" height="8" rx="1.5" fill={PAL.mist} />
      <rect x="8" y="93" width="106" height="12" rx="1" fill={PAL.wood} />
      <rect x="8" y="93" width="106" height="2.4" fill={PAL.woodShade} />
      <path d="M70 86H108L106 90H72Z" fill={PAL.steel} />
      {/* The tap: base, swan neck, spout */}
      <path d="M48 38Q48 22 66 22Q84 22 84 38V48" fill="none" stroke={PAL.silverShade} strokeWidth="8" />
      <path d="M48 38Q48 22 66 22Q84 22 84 38V48" fill="none" stroke={PAL.silver} strokeWidth="5" />
      <rect x="80" y="46" width="8" height="5" rx="1" fill={PAL.steel} />
      <Shade color={PAL.steel} opacity={1} at={[56, 64, 4, 30]}>
        <rect x="42" y="36" width="12" height="44" rx="1.5" fill={PAL.silver} />
      </Shade>
      <rect x="38" y="80" width="20" height="6" rx="1" fill={PAL.steel} />
      <path d="M46 30H50" stroke={PAL.white} strokeWidth="2" opacity=".7" />
      {/* The drip: one drop falling, one on the spout */}
      <path d="M84 56Q84 56 86.6 60.4A3.2 3.2 0 1 1 81.4 60.4Q84 56 84 56Z" fill={PAL.sky} />
      <path d="M84 68Q84 68 87.8 74A4.4 4.4 0 1 1 80.2 74Q84 68 84 68Z" fill={PAL.sky} />
      {/* The spanner: its jaws round the hex nut at the tap's base, the handle out to the left */}
      <g transform="rotate(-28 48 70)">
        <path d="M48 66H10Q7 66 7 69V71Q7 74 10 74H48Z" fill={PAL.steel} />
        <path d="M48 71H10Q7 71 7 71.4V71Q7 74 10 74H48Z" fill={PAL.steelDark} opacity=".7" />
        <path d="M44 70A11 11 0 1 1 65.4 74H58V66H65.4A11 11 0 0 0 44 70Z" fill={PAL.steel} />
      </g>
      <path d="M41.6 66.4L48 62.6L54.4 66.4V73.6L48 77.4L41.6 73.6Z" fill={PAL.steelDark} />
      <Shine d="M14 58L34 47.4" width={2.4} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
