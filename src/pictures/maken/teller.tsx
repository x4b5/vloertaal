import type { JSX } from 'react';
import { Box, Ground, Motion, PAL, Shine } from '../kit';

export default {
  // "de teller": the counter (round 8, 5 December 2026) — a blue counter box hangs over a conveyor
  // belt; three boxes ride past under it (motion lines behind them), a dashed line goes from the
  // counter down to the box under it, and a big green plus beside the counter: one more. Its window
  // shows four white wheels with a dark bar each (no digits). Before, the counter box alone with a
  // button: "counting" did not read.
  'w.teller': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={54} ry={4} />
      {/* The belt */}
      <rect x="4" y="82" width="112" height="9" rx="2" fill={PAL.slateDark} />
      <rect x="4" y="82" width="112" height="3" rx="1.4" fill={PAL.steel} />
      <rect x="14" y="91" width="5" height="13" fill={PAL.steelDark} />
      <rect x="100" y="91" width="5" height="13" fill={PAL.steelDark} />
      {/* The boxes riding past */}
      <Box x={6} y={64} w={20} h={18} depth={7} tape={false} />
      <Box x={46} y={64} w={20} h={18} depth={7} tape={false} />
      <Box x={86} y={64} w={20} h={18} depth={7} tape={false} />
      <Motion x={4} y={70} dir={180} spread={30} n={2} len={6} gap={6} color={PAL.line} width={2.6} />
      {/* The counter on its arm, and the dashed line down to the box under it */}
      <path d="M60 4V12" stroke={PAL.steelDark} strokeWidth="4" />
      <rect x="30" y="12" width="60" height="30" rx="3" fill={PAL.blue} />
      <rect x="82" y="12" width="8" height="30" rx="2.4" fill={PAL.blueShade} />
      <rect x="35" y="18" width="44" height="18" rx="2" fill={PAL.slateDark} />
      {[38, 48, 58, 68].map((x) => (
        <g key={x}>
          <rect x={x} y="20" width="8" height="14" rx="1.4" fill={PAL.white} />
          <path d={`M${x + 2.4} 27H${x + 5.6}`} stroke={PAL.slate} strokeWidth="2.4" />
        </g>
      ))}
      <Shine d="M33 15H60" width={2} opacity={0.5} />
      <path d="M56 46V58" stroke={PAL.sky} strokeWidth="2.6" strokeDasharray="3 4" />
      {/* The plus: one more */}
      <circle cx="104" cy="26" r="12" fill={PAL.green} />
      <path d="M104 19V33M97 26H111" stroke={PAL.white} strokeWidth="4.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
