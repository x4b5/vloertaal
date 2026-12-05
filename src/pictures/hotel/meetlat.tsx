import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { LostBoy } from '../child';

export default {
  // "de meetlat": the height board at a ride — a tall board in coloured bands (no digits) on a foot,
  // with a red bar sticking out at the minimum height, and the boy in the red coat and blue cap
  // standing under it: the top of his cap just reaches the bar.
  'w.meetlat': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={40} ry={3.6} />
      {/* The board on its foot, in bands */}
      <rect x="62" y="100" width="34" height="5" rx="1.4" fill={PAL.steelDark} />
      <rect x="70" y="12" width="18" height="90" rx="2" fill={PAL.yellow} />
      {[20, 38, 56, 74, 92].map((y) => <rect key={y} x="70" y={y} width="18" height="9" fill={PAL.sky} />)}
      <rect x="82" y="12" width="6" height="90" fill="#000" opacity=".12" />
      <path d="M70 29.5H76M70 47.5H76M70 65.5H76M70 83.5H76" stroke={PAL.ink} strokeWidth="1.6" />
      {/* The boy under the bar */}
      <LostBoy x={48} y={104} s={1.04} />
      {/* The bar at the minimum height */}
      <rect x="30" y="34.4" width="42" height="6" rx="1.4" fill={PAL.redShade} transform="translate(0 2)" />
      <rect x="30" y="34.4" width="42" height="6" rx="1.4" fill={PAL.red} />
      <Shine d="M73 18V40" width={2.2} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
