import type { JSX } from 'react';
import { Ground, PAL, Sparkle } from '../kit';

/** A sharp glass shard (a polygon), ice-blue with its darker side and a white glint. */
const shard = (pts: string, dark: string, glint: string) => (
  <g>
    <path d={pts} fill={PAL.ice} />
    <path d={dark} fill={PAL.sky} opacity=".55" />
    <path d={glint} stroke={PAL.white} strokeWidth="2" strokeLinecap="round" opacity=".95" />
  </g>
);

export default {
  // "de scherf": the shard (a sharp piece of broken glass) — round 8, 5 December 2026: one big sharp,
  // pointed piece of glass lying on the floor, ice-blue with its darker side, white glints along its
  // edges and a sparkle on its point. Before, a broken tile, two shards, a brush and a dustpan: four things.
  'w.scherf': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={100} rx={46} ry={5} />
      {shard('M12 98L30 62L98 12L72 66L88 82L54 98Z', 'M98 12L72 66L88 82L78 84L66 66Z', 'M24 84L36 62M48 52L80 30')}
      <path d="M12 98L30 62L98 12L72 66L88 82L54 98Z" fill="none" stroke={PAL.sky} strokeWidth="1.8" />
      <Sparkle x={98} y={12} r={10} color={PAL.sky} />
      <Sparkle x={30} y={46} r={6} color={PAL.sky} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
