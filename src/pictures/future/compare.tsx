import type { JSX } from 'react';
import { Box, Ground, PAL, Shine, r1 } from '../kit';

/**
 * Word pictures of "Straks en morgen" (u.future), lesson "Heavier, longer, just as big": two of the
 * same thing side by side, and the one difference is the word. Still pictures.
 */

/** A straight ladder standing upright, seen from the front: feet at y `foot`, top at y `top`, rails at x and x + w. */
function Ladder({ x, w, top, foot }: { x: number; w: number; top: number; foot: number }) {
  const rungs: number[] = [];
  for (let y = foot - 10; y > top + 4; y -= 11) rungs.push(y);
  return (
    <g strokeLinecap="round">
      <path d={rungs.map((y) => `M${x} ${r1(y)}H${x + w}`).join('')} stroke={PAL.steel} strokeWidth="4.4" />
      <path d={`M${x} ${foot - 2}V${top}`} stroke={PAL.orange} strokeWidth="6" />
      <path d={`M${x + w} ${foot - 2}V${top}`} stroke={PAL.orangeShade} strokeWidth="6" />
      <rect x={x - 4.5} y={foot - 5} width="9" height="6" rx="1.6" fill={PAL.ink} />
      <rect x={x + w - 4.5} y={foot - 5} width="9" height="6" rx="1.6" fill={PAL.ink} />
    </g>
  );
}

export default {
  // "zwaarder": heavier (from zwaar: heavy) — a beam balance with the same box on each pan: the left
  // side hangs clearly down, so that box is the heavier one. (Not "zwaar": the iron weight on the floor.)
  'w.zwaarder': () => {
    const pivot = [60, 30] as const;
    const tilt = (16 * Math.PI) / 180;
    const arm = 40;
    const L = [pivot[0] - arm * Math.cos(tilt), pivot[1] + arm * Math.sin(tilt)] as const;
    const R = [pivot[0] + arm * Math.cos(tilt), pivot[1] - arm * Math.sin(tilt)] as const;
    const hang = 34;
    const pan = (px: number, py: number) => (
      <g>
        <path d={`M${r1(px)} ${r1(py)}L${r1(px - 15)} ${r1(py + hang)}M${r1(px)} ${r1(py)}L${r1(px + 15)} ${r1(py + hang)}`} stroke={PAL.steelDark} strokeWidth="1.8" />
        <path d={`M${r1(px - 19)} ${r1(py + hang)}H${r1(px + 19)}L${r1(px + 14)} ${r1(py + hang + 5)}H${r1(px - 14)}Z`} fill={PAL.steel} stroke={PAL.steel} strokeWidth="1.4" />
        <path d={`M${r1(px + 8)} ${r1(py + hang + 0.6)}H${r1(px + 19)}L${r1(px + 14)} ${r1(py + hang + 5)}H${r1(px + 6)}Z`} fill={PAL.steelDark} />
      </g>
    );
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={106} rx={30} ry={3.5} />
        {/* The stand */}
        <path d="M44 104L50 98H70L76 104Z" fill={PAL.slate} stroke={PAL.slate} strokeWidth="2" />
        <rect x="57" y="30" width="6" height="70" rx="1.4" fill={PAL.steelDark} />
        <rect x="60" y="30" width="3" height="70" fill={PAL.slate} />
        {/* The boxes on the pans (the same size), then the pans over their bottoms */}
        <Box x={L[0] - 15} y={L[1] + hang - 22} w={24} h={22} depth={7} />
        <Box x={R[0] - 15} y={R[1] + hang - 22} w={24} h={22} depth={7} />
        {pan(L[0], L[1])}
        {pan(R[0], R[1])}
        {/* The beam, tilted down to the left, and its pivot */}
        <path d={`M${r1(L[0])} ${r1(L[1])}L${r1(R[0])} ${r1(R[1])}`} stroke={PAL.slate} strokeWidth="5.4" />
        <path d="M60 30L60 22" stroke={PAL.slate} strokeWidth="3.4" />
        <path d="M56 22H64L60 14Z" fill={PAL.red} stroke={PAL.red} strokeWidth="1.6" />
        <circle cx={pivot[0]} cy={pivot[1]} r="4.4" fill={PAL.brass} />
        <circle cx={r1(L[0])} cy={r1(L[1])} r="2.6" fill={PAL.steelDark} />
        <circle cx={r1(R[0])} cy={r1(R[1])} r="2.6" fill={PAL.steelDark} />
      </g>
    );
  },

  // "langer": longer (from lang: long) — two straight ladders standing side by side, one short and
  // one clearly longer, with a yellow folding rule beside them and a dashed line at the top of the
  // short one. (Not "de ladder": one ladder leaning against a wall.)
  'w.langer': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={106} rx={46} ry={3.5} />
      {/* The dashed line at the height of the short ladder, across to the rule */}
      <path d="M18 56H96" stroke={PAL.line} strokeWidth="2" strokeDasharray="4 3.4" />
      <Ladder x={20} w={22} top={56} foot={104} />
      <Ladder x={56} w={22} top={14} foot={104} />
      {/* The folding rule standing up beside them */}
      <rect x="92" y="14" width="11" height="90" rx="1.2" fill={PAL.yellow} />
      <rect x="99" y="14" width="4" height="90" fill={PAL.yellowShade} />
      <path d="M92 34H103M92 54H103M92 74H103M92 94H103" stroke={PAL.yellowDark} strokeWidth="1.4" />
      <path d="M92 24H97M92 44H97M92 64H97M92 84H97" stroke={PAL.yellowDark} strokeWidth="1.4" />
      <Shine d="M94 18V30" color={PAL.yellowShine} width={2} opacity={0.7} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
