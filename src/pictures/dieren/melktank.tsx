import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "de melktank": the bulk milk tank — a stainless steel tank lying on four legs, the round lid of
  // its manhole and the stirrer's motor on top, the milk pipe coming in, and at the bottom of its
  // end the outlet with its red tap, a drop of milk under it.
  'w.melktank': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={48} ry={4} />
      {/* The milk pipe in at the top */}
      <path d="M96 32V20Q96 16 100 16H110" fill="none" stroke={PAL.steel} strokeWidth="4" />
      {/* Legs with their feet */}
      <path d="M32 80V102M56 82V102M94 80V102" stroke={PAL.steelDark} strokeWidth="4.4" />
      <path d="M28 102.6H36M52 102.6H60M90 102.6H98" stroke={PAL.slate} strokeWidth="3" />
      {/* The tank: round ends, steel bands */}
      <path d="M28 30H96Q108 30 108 56Q108 84 96 84H28Q16 84 16 56Q16 30 28 30Z" fill={PAL.silver} />
      <path d="M16 62Q17 84 28 84H96Q108 84 108 62Z" fill={PAL.silverShade} />
      <path d="M94 30Q108 30 108 56Q108 84 96 84Q102 58 94 30Z" fill={PAL.steel} opacity=".55" />
      <path d="M28 31V83M92 31V83" stroke={PAL.silverShade} strokeWidth="1.8" />
      <Shine d="M30 40H80" width={3.4} opacity={0.85} />
      {/* The manhole lid and the stirrer's motor on top */}
      <path d="M40 30Q40 22 52 22Q64 22 64 30Z" fill={PAL.steel} />
      <path d="M48 22V18H56V22" fill={PAL.steelDark} />
      <rect x="74" y="18" width="14" height="12" rx="1.6" fill={PAL.slate} />
      <rect x="83" y="18" width="5" height="12" rx="1" fill={PAL.slateDark} />
      {/* The outlet with its red tap, a drop of milk */}
      <path d="M20 74H12V81" fill="none" stroke={PAL.steelDark} strokeWidth="5" />
      <path d="M12 76L20 66" stroke={PAL.red} strokeWidth="4" />
      <path d="M12 86Q16.4 92.4 16.4 95.6Q16.4 100 12 100Q7.6 100 7.6 95.6Q7.6 92.4 12 86Z" fill={PAL.white} stroke={PAL.silverShade} strokeWidth="1.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
