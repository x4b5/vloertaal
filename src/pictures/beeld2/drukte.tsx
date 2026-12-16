import type { JSX } from 'react';
import { Box, Ground, Motion, PAL } from '../kit';
import { Bust } from '../bust';

/** A wooden pallet seen from the front, the top-left corner of its deck at (x, y). */
function Pallet({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="5" rx="1.4" fill={PAL.wood} />
      <rect x={x + 2} y={y + 5} width="10" height="6" rx="1" fill={PAL.woodShade} />
      <rect x={x + w / 2 - 5} y={y + 5} width="10" height="6" rx="1" fill={PAL.woodShade} />
      <rect x={x + w - 12} y={y + 5} width="10" height="6" rx="1" fill={PAL.woodShade} />
      <rect x={x} y={y + 10} width={w} height="4" rx="1.4" fill={PAL.woodShade} />
    </g>
  );
}

/** A bead of sweat, its tip at (x, y). */
function Sweat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0Q6 9 6 13A6 6 0 0 1 -6 13Q-6 9 0 0Z" fill={PAL.ice} />
      <path d="M-2.5 12.5A3 3 0 0 0 -1 15" fill="none" stroke={PAL.white} strokeWidth="1.8" strokeLinecap="round" opacity=".8" />
    </g>
  );
}

export default {
  // "de drukte": the busy time (a lot of work) — a pallet piled high with boxes, more boxes waiting
  // beside it, and Jada in front of it, worried and sweating: so much work at once.
  // (Kin of "druk", Amina between two piles of boxes: here the pile is the subject.)
  'w.drukte': () => (
    <g>
      <Ground cx={52} cy={106} rx={50} ry={4} />
      <Pallet x={8} y={92} w={58} />
      <Box x={8} y={72} w={28} h={20} depth={7} />
      <Box x={36} y={72} w={28} h={20} depth={7} />
      <Box x={10} y={52} w={26} h={20} depth={7} />
      <Box x={36} y={52} w={26} h={20} depth={7} />
      <Box x={14} y={32} w={26} h={20} depth={7} />
      <Box x={40} y={32} w={22} h={20} depth={7} label />
      <Box x={22} y={12} w={26} h={20} depth={7} />
      <Bust who="jada" x={86} y={126} scale={0.58} emotion="worried" bold />
      <Sweat x={106} y={52} s={0.9} />
      <Motion x={86} y={50} dir={-90} spread={110} n={3} len={8} gap={22} width={3.2} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
