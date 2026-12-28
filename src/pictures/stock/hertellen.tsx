import type { JSX } from 'react';
import { Box, Ground, Hand, PAL, SKIN } from '../kit';
import { Langs } from '../film';

export default {
  // "hertellen": to count again — three boxes in a row, a finger on the last one, and over them a
  // sky-blue arrow that goes round and back to the start: the count starts again.
  'w.hertellen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={106} rx={50} ry={4} />
      {[10, 40, 70].map((bx) => <Box key={bx} x={bx} y={78} w={26} h={26} depth={7} />)}
      {/* The arrow round and back */}
      <path d="M86 50A28 22 0 1 0 32 44" fill="none" stroke={PAL.sky} strokeWidth="7" />
      <path d="M22 46L34 30L42 50Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="2" />
      <Langs ms={4200} weg={[[0, -60, 0], [0.12, -60, 0], [0.18, -60, 4], [0.25, -60, 0], [0.38, -30, 0], [0.44, -30, 4], [0.51, -30, 0], [0.64, 0, 0], [0.7, 0, 4], [0.77, 0, 0]]}><Hand pose="press" x={104} y={114} rotate={-40} scale={0.8} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} /></Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
