import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Car } from './parts';

/** A cluster of foam bubbles: white circles with a grey edge so they read on the light card. */
const foam = (pts: [number, number, number][]) => (
  <g>
    {pts.map(([x, y, r], i) => <circle key={`s${i}`} cx={x} cy={y + 0.8} r={r} fill={PAL.paperShade} />)}
    {pts.map(([x, y, r], i) => <circle key={`f${i}`} cx={x} cy={y} r={r} fill={PAL.white} />)}
  </g>
);

export default {
  // "de wasstraat": the car wash — a red car under the spray bar of a car wash, water raining down, white
  // foam on its roof and side, and in front of it the big round blue brush standing upright (its
  // bristles in bands) that it drives into.
  'w.wasstraat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={104} rx={52} ry={4} />
      {/* The spray bar and the water */}
      <rect x="8" y="12" width="100" height="6" rx="1.6" fill={PAL.steelDark} />
      <g stroke={PAL.sky} strokeWidth="2.6">
        <path d="M18 24V32M30 22V30M42 24V32M54 22V30M66 24V32" />
      </g>
      <g transform="translate(46 94) scale(0.86)">
        <Car body={PAL.red} shade={PAL.redShade} />
      </g>
      {foam([[30, 58, 5], [37, 56, 6], [44, 58, 4.4], [24, 78, 4], [30, 80, 5], [56, 80, 4.4], [62, 82, 3.4]])}
      {/* The round brush, upright, in front of the car */}
      <rect x="92" y="18" width="4" height="12" fill={PAL.steelDark} />
      <rect x="80" y="28" width="28" height="74" rx="3" fill={PAL.sky} />
      <rect x="98" y="28" width="10" height="74" rx="2" fill={PAL.skyShade} />
      <g stroke={PAL.blueLight} strokeWidth="2.4">
        <path d="M82 38H106M82 50H106M82 62H106M82 74H106M82 86H106" />
      </g>
      {foam([[80, 44, 4.4], [79, 70, 5], [81, 92, 4]])}
    </g>
  ),
} as Record<string, () => JSX.Element>;
