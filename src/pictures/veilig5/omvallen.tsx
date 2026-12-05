import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';

export default {
  // "omvallen": to fall over — a tall stack of cardboard boxes tipping over to the right: the bottom box
  // still on the floor, the boxes above it leaning more and more (gaps open on the left), the top one
  // sliding off. Motion lines behind the falling top.
  'w.omvallen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={52} cy={105} rx={36} ry={4.5} />
      <Box x={22} y={82} w={40} h={22} depth={10} />
      <g transform="rotate(8 62 82)">
        <Box x={22} y={60} w={40} h={22} depth={10} />
        <g transform="rotate(9 62 60)">
          <Box x={22} y={38} w={40} h={22} depth={10} />
          <g transform="translate(10 1) rotate(17 62 38)">
            <Box x={22} y={18} w={40} h={20} depth={10} />
          </g>
        </g>
      </g>
      {/* Motion lines behind the falling top */}
      <path d="M30 26Q34 17 44 13M22 40Q24 31 30 25" fill="none" stroke={PAL.line} strokeWidth="3.2" opacity=".8" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
