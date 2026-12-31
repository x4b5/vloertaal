import { stilleband } from '../echt/figspul2';
import type { JSX } from 'react';
import { Box, Ground } from '../kit';
import { Pose } from '../poses';

export default {
  // "de stilstand": the standstill — a production line (a conveyor belt on legs) with three boxes standing
  // still on it and the red lamp on its signal post lit; Bram stands beside it, hands on his hips, waiting.
  'w.stilstand': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={3.5} />
      {/* The signal post: the red lamp lit, the green one dark */}
      {stilleband()}
      {/* Three boxes, standing still */}
      <Box x={20} y={65} w={14} h={14} depth={5} />
      <Box x={39} y={65} w={14} h={14} depth={5} />
      <Box x={58} y={65} w={14} h={14} depth={5} />
      {/* Bram, waiting, his hands on his hips */}
      <Pose who="bram" x={96} y={64} s={0.98} left gaze={[1, 0.3]} emotion="worried"
        near={[[3, 21], [2, 40.5]]} far={[[-3, 21], [-5, 40.5]]}
        nearArm={[[16, -14], [8, -2]]} farArm={[[-17, -14], [-9, -2]]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
