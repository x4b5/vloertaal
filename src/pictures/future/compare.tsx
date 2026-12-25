import { ladders } from '../echt/buiten';
import type { JSX } from 'react';
import { Box, Ground, PAL, r1 } from '../kit';

/**
 * Word pictures of "Straks en morgen" (u.future), lesson "Heavier, longer, just as big": two of the
 * same thing side by side, and the one difference is the word. Still pictures.
 */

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
  'w.langer': ladders,
} as Record<string, () => JSX.Element>;
