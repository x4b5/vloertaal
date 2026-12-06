import type { JSX } from 'react';
import { Box, Ground, PAL, Shine } from '../kit';
import { Pose } from '../poses';

export default {
  // "de stilstand": the standstill — a production line (a conveyor belt on legs) with three boxes standing
  // still on it and the red lamp on its signal post lit; Bram stands beside it, hands on his hips, waiting.
  'w.stilstand': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={3.5} />
      {/* The signal post: the red lamp lit, the green one dark */}
      <rect x="13" y="30" width="4" height="50" rx="1" fill={PAL.steel} />
      <circle cx="15" cy="22" r="12" fill={PAL.red} opacity=".18" />
      <rect x="8" y="14" width="14" height="14" rx="3" fill={PAL.red} />
      <rect x="10" y="16" width="5" height="5" rx="1.4" fill={PAL.white} opacity=".5" />
      <rect x="8" y="29" width="14" height="10" rx="3" fill={PAL.greenShade} opacity=".55" />
      {/* The conveyor: legs, belt, end rolls */}
      <path d="M18 92V104M70 92V104" stroke={PAL.steel} strokeWidth="5" />
      <path d="M18 98H70" stroke={PAL.steel} strokeWidth="3" />
      <rect x="8" y="80" width="70" height="13" rx="6.5" fill={PAL.slateDark} />
      <circle cx="14.5" cy="86.5" r="4.2" fill={PAL.steel} />
      <circle cx="71.5" cy="86.5" r="4.2" fill={PAL.steel} />
      <path d="M26 86.5H34M44 86.5H52" stroke={PAL.slate} strokeWidth="2.4" />
      {/* Three boxes, standing still */}
      <Box x={22} y={66} w={14} h={14} depth={5} />
      <Box x={40} y={66} w={14} h={14} depth={5} />
      <Box x={58} y={66} w={14} h={14} depth={5} />
      <Shine d="M12 82H30" width={1.6} opacity={0.4} />
      {/* Bram, waiting, his hands on his hips */}
      <Pose who="bram" x={96} y={64} s={0.98} left gaze={[1, 0.3]} emotion="worried"
        near={[[3, 21], [2, 40.5]]} far={[[-3, 21], [-5, 40.5]]}
        nearArm={[[16, -14], [8, -2]]} farArm={[[-17, -14], [-9, -2]]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
