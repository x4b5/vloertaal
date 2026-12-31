import { Sweat } from '../gedeeld';
import type { JSX } from 'react';
import { Box, Motion, Ground, PAL } from '../kit';
import { Clock } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "de werkdruk": the pressure of work (too much work in too little time) — a tower of boxes
  // (much work) and a clock whose hands race on towards twelve (little time), and Bram in
  // front of it, worried and sweating. Kin of "druk" and "de drukte" (the boxes); the clock is
  // what is new here. A memory picture ('hook').
  'w.werkdruk': () => (
    <g>
      <Ground cx={30} cy={106} rx={26} ry={3.6} />
      <Box x={6} y={84} w={34} h={22} depth={8} />
      <Box x={8} y={62} w={30} h={22} depth={8} label />
      <Box x={6} y={40} w={32} h={22} depth={8} />
      <Box x={10} y={18} w={28} h={22} depth={8} />
      <Clock cx={88} cy={30} r={20} hour={11} minute={54} rim={PAL.red} rimShade={PAL.redShade} />
      <Motion x={88} y={30} dir={-90} spread={110} n={3} len={6} gap={25} width={3.2} />
      <Bust who="bram" x={72} y={128} scale={0.64} emotion="worried" bold />
      <Sweat x={100} y={64} s={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
