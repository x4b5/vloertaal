import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, PAL, Shine } from '../kit';

export default {
  // "het huisverbod": the ban (you may not come in here any more) — a shop's glass entrance door with a
  // big red no-entry sign on it, and a person in a grey hood, turned away, sent off from it.
  'w.huisverbod': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The door */}
      <rect x="12" y="14" width="56" height="90" rx="3" fill={PAL.slate} />
      <rect x="18" y="20" width="44" height="84" rx="2" fill={PAL.ice} />
      <path d="M22 26L34 22M22 36L44 28" stroke={PAL.white} strokeWidth="2.6" strokeLinecap="round" opacity=".8" />
      <rect x="54" y="56" width="5" height="18" rx="2.5" fill={PAL.slateDark} />
      {/* The no-entry sign */}
      <circle cx="40" cy="52" r="20" fill={PAL.redShade} transform="translate(0 2)" />
      <circle cx="40" cy="52" r="20" fill={PAL.red} />
      <rect x="27" y="47" width="26" height="10" rx="2" fill={PAL.white} />
      <Shine d="M25 44Q28 36 35 33" width={2.6} opacity={0.5} />
      {/* The banned person walks off */}
      <Figure who="stranger" x={90} y={104} s={0.92} step={0.8} clothes={[PAL.steel, PAL.steelDark, PAL.steel, PAL.steelDark, PAL.slate, PAL.slateDark]} headSize={0.34}
        head={(
          <>
            {/* Seen from behind: the hood */}
            <path d="M36 98Q34 82 34 62Q34 28 60 28Q86 28 86 62Q86 82 84 98Q60 106 36 98Z" fill={PAL.steel} />
            <path d="M72 31Q86 38 86 62Q86 82 84 98Q79 100 74 101Q80 66 72 31Z" fill={PAL.steelDark} />
          </>
        )}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
