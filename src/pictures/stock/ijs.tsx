import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

/** The top of a block of ice: a lighter step of `PAL.ice` (white would vanish on the white card). */
const TOP = '#d2f2ff';

/** A block of ice seen a little from above and from the right: front face (x, y) w × h, `d` deep. */
const block = (x: number, y: number, w: number, h: number, d: number) => (
  <g>
    <path d={`M${x + w} ${y}L${x + w + d} ${y - d * 0.62}V${y + h - d * 0.62}L${x + w} ${y + h}Z`} fill={PAL.sky} opacity=".75" />
    <path d={`M${x} ${y}L${x + d} ${y - d * 0.62}H${x + w + d}L${x + w} ${y}Z`} fill={TOP} />
    <rect x={x} y={y} width={w} height={h} rx="1.5" fill={PAL.ice} />
    <path d={`M${x + w * 0.7} ${y + h * 0.22}L${x + w * 0.46} ${y + h * 0.56}`} fill="none" stroke={PAL.white} strokeWidth="2.2" opacity=".8" />
    <Shine d={`M${x + 4} ${y + h - 6}V${y + 6}`} width={3} opacity={0.9} />
  </g>
);

export default {
  // "het ijs": the ice — two clear blocks of ice, light blue with pale tops and white glints, one on
  // top of the other, on a patch of frost.
  'w.ijs': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={104} rx={48} ry={4} />
      <path d="M10 104Q20 96 34 100Q50 94 66 100Q82 94 106 102V106H10Z" fill={PAL.ice} opacity=".6" />
      {block(14, 66, 40, 36, 18)}
      {block(58, 70, 34, 32, 16)}
      {block(30, 34, 36, 32, 16)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
