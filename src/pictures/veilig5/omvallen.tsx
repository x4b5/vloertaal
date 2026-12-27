import type { JSX } from 'react';
import { Box, Ground, PAL, Move } from '../kit';

export default {
  // "omvallen": to fall over — a tall stack of cardboard boxes tipping over to the right: the bottom box
  // still on the floor, the boxes above it leaning more and more (gaps open on the left), the top one
  // sliding off. Motion lines behind the falling top.
  // On the intro card the straight stack tips over, each box a little further; then the lines.
  'w.omvallen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={52} cy={105} rx={36} ry={4.5} />
      <Box x={22} y={82} w={40} h={22} depth={10} />
      <g transform="rotate(8 62 82)"><Move kind="tip" turn={-8} at={[62, 82]} once>
        <Box x={22} y={60} w={40} h={22} depth={10} />
        <g transform="rotate(9 62 60)"><Move kind="tip" turn={-9} at={[62, 60]} once>
          <Box x={22} y={38} w={40} h={22} depth={10} />
          <Move kind="drop" dx={-10} dy={-1} once><g transform="translate(10 1) rotate(17 62 38)"><Move kind="tip" turn={-17} at={[62, 38]} once>
            <Box x={22} y={18} w={40} h={20} depth={10} />
          </Move></g></Move>
        </Move></g>
      </Move></g>
      {/* Motion lines behind the falling top */}
      <Move kind="show" once><path d="M30 26Q34 17 44 13M22 40Q24 31 30 25" fill="none" stroke={PAL.line} strokeWidth="3.2" opacity=".8" /></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
