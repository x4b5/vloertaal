import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de vleeshaak": the meat hook — a steel S-hook hanging from its trolley on the rail, a leg of meat
  // (red with its white fat and the knuckle of the bone) hanging from the hook.
  'w.vleeshaak': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The rail and the trolley */}
      <rect x="6" y="12" width="108" height="8" rx="1.5" fill={PAL.steelDark} />
      <rect x="6" y="17" width="108" height="3" fill={PAL.slate} />
      <circle cx="60" cy="12" r="5" fill={PAL.steel} />
      <rect x="57" y="12" width="6" height="14" rx="1.5" fill={PAL.steel} />
      {/* The S-hook */}
      <path d="M60 26V30Q48 30 48 38Q48 46 60 46V52Q60 58 66 58H72" fill="none" stroke={PAL.steel} strokeWidth="4.4" />
      <path d="M60 26V30Q48 30 48 40" fill="none" stroke={PAL.mist} strokeWidth="1.6" />
      {/* The leg of meat: the knuckle of the bone at the top, where the hook goes through */}
      <path d="M70 60Q60 62 58 72Q38 84 38 98Q40 112 62 111Q86 110 88 96Q90 80 80 70Q78 62 70 60Z" fill={PAL.redLight} />
      <Shade color={PAL.redShade} opacity={1} at={[88, 98, 13, 26]}>
        <path d="M70 65Q64 66 63 74Q44 86 44 98Q46 106 62 106Q82 106 83 96Q84 82 75 72Q74 66 70 65Z" fill={PAL.red} />
      </Shade>
      <path d="M52 90Q60 92 70 86M56 100Q66 100 76 94" fill="none" stroke={PAL.redLight} strokeWidth="2.4" opacity=".8" />
      <rect x="62" y="52" width="16" height="12" rx="5" fill={PAL.paper} />
      <rect x="72" y="52" width="6" height="12" rx="3" fill={PAL.paperShade} />
      <path d="M64 58H76" stroke={PAL.steel} strokeWidth="4.4" />
      <Shine d="M48 88Q50 80 56 76" opacity={0.5} width={3} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
