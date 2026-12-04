import type { JSX } from 'react';
import { Box, Ground, Motion, PAL, Shine } from '../kit';

export default {
  // "gestopt": stopped — the conveyor belt of "de lopende band" standing still (no motion lines),
  // the boxes waiting on it, and the light tower on its post: the red light at the top is on, the
  // amber and green ones below are off.
  'w.gestopt': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={105} rx={52} ry={4} />
      {/* The light tower: post, base, three lights (red on), a cap */}
      <rect x="95" y="58" width="5" height="47" rx="1" fill={PAL.steelDark} />
      <rect x="90" y="101" width="15" height="4" rx="1" fill={PAL.slate} />
      <rect x="89" y="54" width="17" height="6" rx="1" fill={PAL.slate} />
      {/* The amber and green lights, off: dull, only a hint of their colour */}
      <rect x="90" y="42" width="15" height="12" rx="1" fill={PAL.mist} />
      <rect x="90" y="42" width="15" height="12" rx="1" fill={PAL.green} opacity=".3" />
      <rect x="90" y="30" width="15" height="12" rx="1" fill={PAL.mist} />
      <rect x="90" y="30" width="15" height="12" rx="1" fill={PAL.yellowShade} opacity=".3" />
      <path d="M90 42H105" stroke={PAL.steel} strokeWidth="1.4" />
      <rect x="90" y="16" width="15" height="14" rx="1" fill={PAL.red} />
      <rect x="100" y="16" width="5" height="14" rx="1" fill={PAL.redShade} />
      <rect x="89" y="12" width="17" height="5" rx="1.4" fill={PAL.slate} />
      <Shine d="M92.6 19.6V26" width={2.4} opacity={0.75} />
      {/* The red light shines */}
      <Motion x={97.5} y={23} dir={180} spread={80} n={3} len={6} gap={13} color={PAL.red} width={3} />
      {/* The belt: legs, a cross bar, the belt on its rollers */}
      <path d="M16 80V102M76 80V102M46 80V102" stroke={PAL.steel} strokeWidth="5" />
      <path d="M16 96H76" stroke={PAL.steel} strokeWidth="3.4" />
      <rect x="6" y="66" width="80" height="16" rx="2" fill={PAL.slateDark} />
      <rect x="9" y="66" width="74" height="5" rx="1.4" fill={PAL.slate} />
      {[14, 78].map((x) => (
        <g key={x}>
          <circle cx={x} cy="74" r="5.6" fill={PAL.mist} />
          <circle cx={x} cy="74" r="2" fill={PAL.steel} />
        </g>
      ))}
      {/* The boxes standing still on it */}
      <Box x={12} y={46} w={22} h={20} depth={8} />
      <Box x={48} y={46} w={22} h={20} depth={8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
