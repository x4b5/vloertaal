import type { JSX } from 'react';
import { Box, PAL } from '../kit';
import { Bust } from '../bust';

/** A heart, centred near (x, y), `s` times 1 (the heart of "de vrijwilliger"). */
const heart = (x: number, y: number, s: number) =>
  `M${x} ${y - 4 * s}C${x} ${y - 12 * s} ${x - 14 * s} ${y - 12 * s} ${x - 14 * s} ${y - 2 * s}C${x - 14 * s} ${y + 6 * s} ${x} ${y + 12 * s} ${x} ${y + 14 * s}C${x} ${y + 12 * s} ${x + 14 * s} ${y + 6 * s} ${x + 14 * s} ${y - 2 * s}C${x + 14 * s} ${y - 12 * s} ${x} ${y - 12 * s} ${x} ${y - 4 * s}Z`;

/** The lime volunteer's tabard of "de vrijwilliger", with its red heart, in the bust's box. */
const TABARD = (
  <g>
    <path d="M31 134L32 108Q34 97 46 94L54 94L60 112L66 94L74 94Q86 97 88 108L89 134Z" fill={PAL.lime} />
    <path d="M76 95Q86 98 88 108L89 134L78 134Z" fill={PAL.leaf} opacity=".7" />
    <path d={heart(60, 119, 0.9)} fill={PAL.red} />
  </g>
);

/** A box of food (a loaf, a milk carton, apples in a low open box), its front's top-left corner at
 *  (x, y), 40 wide. */
function FoodBox({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {/* What sticks out of the box: a milk carton, a loaf and two apples */}
      <rect x={x + 3} y={y - 22} width="11" height="24" rx="1" fill={PAL.white} />
      <rect x={x + 10} y={y - 22} width="4" height="24" fill={PAL.paperShade} />
      <path d={`M${x + 3} ${y - 22}L${x + 8.5} ${y - 28}L${x + 14} ${y - 22}Z`} fill={PAL.sky} />
      <rect x={x + 3} y={y - 15} width="11" height="6" fill={PAL.sky} />
      <path d={`M${x + 14} ${y + 2}Q${x + 14} ${y - 16} ${x + 25} ${y - 16}Q${x + 36} ${y - 16} ${x + 36} ${y + 2}Z`} fill={PAL.card} />
      <path d={`M${x + 30} ${y - 16}Q${x + 36} ${y - 14} ${x + 36} ${y + 2}H${x + 30}Z`} fill={PAL.cardShade} />
      <path d={`M${x + 19} ${y - 10}L${x + 22} ${y - 6}M${x + 25} ${y - 12}L${x + 28} ${y - 8}`} stroke={PAL.cardDark} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx={x + 30} cy={y - 1} r="6.4" fill={PAL.red} />
      <circle cx={x + 40} cy={y + 1} r="6" fill={PAL.leaf} />
      <Box x={x} y={y} w={42} h={18} depth={8} tape={false} />
    </g>
  );
}

export default {
  // "het vrijwilligerswerk": the volunteer work — Jada in the lime tabard with the red heart of "de
  // vrijwilliger", now at the work itself: she holds out a box of food (bread, apples), as at the
  // food bank. The tabard says "volunteer", the box says "the work". A memory picture ('hook').
  'w.vrijwilligerswerk': () => (
    <g strokeLinejoin="round">
      <Bust who="jada" x={42} y={124} scale={0.82} expr="pleased" bold wear={TABARD} reach={[
        { side: 'r', pose: 'side', x: 74, y: 90, rotate: 90, mirror: true, scale: 0.52, elbow: [64, 114], over: <FoodBox x={68} y={70} /> },
      ]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
