import type { JSX } from 'react';
import { Box, Ground, PAL, r1 } from '../kit';
import { Film } from '../film';
import { pose } from '../gang';

export default {
  // "omvallen": to fall over — a tall stack of cardboard boxes tipping over to the right: the bottom box
  // still on the floor, the boxes above it leaning more and more (gaps open on the left), the top one
  // sliding off. Motion lines behind the falling top.
  // On the intro card the straight stack tips over, each box a little further; then the lines.
  'w.omvallen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={52} cy={105} rx={36} ry={4.5} />
      <Box x={22} y={82} w={40} h={22} depth={10} />
      <Film ms={3000} draw={(t) => {
        // The stack sways, too far, and goes
        const { p: [q] } = pose(t, [0, { p: [0] }], [0.2, { p: [0.22] }], [0.38, { p: [-0.1] }], [0.58, { p: [0.34] }], [0.72, { p: [0.18] }], [1, { p: [1] }]);
        const h = (a: number) => r1(a * q);
        return <>
      <g transform={`rotate(${h(8)} 62 82)`}>
        <Box x={22} y={60} w={40} h={22} depth={10} />
        <g transform={`rotate(${h(9)} 62 60)`}>
          <Box x={22} y={38} w={40} h={22} depth={10} />
          <g transform={`translate(${h(10)} ${h(1)}) rotate(${h(17)} 62 38)`}>
            <Box x={22} y={18} w={40} h={20} depth={10} />
          </g>
        </g>
      </g>
      {/* Motion lines behind the falling top */}
      {q > 0.8 && <path d="M30 26Q34 17 44 13M22 40Q24 31 30 25" fill="none" stroke={PAL.line} strokeWidth="3.2" opacity=".8" />}
        </>;
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
