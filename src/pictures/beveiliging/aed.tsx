import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';

export default {
  // "de AED": the AED (a machine that helps a heart that stopped) (style B, 2 December 2026) — a yellow
  // AED with small corners and a carrying grip on top; on its dark front the red heart with the white
  // lightning bolt (the AED symbol) and a green start button. In front, on their wires, the two white
  // electrode pads with their grey gel centres: the pads say "AED", not "a radio" or "a box".
  'w.aed': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={48} ry={4} />
      {/* The grip */}
      <path d="M44 22V15Q44 12 47 12H73Q76 12 76 15V22" fill="none" stroke={PAL.steelDark} strokeWidth="5" />
      {/* The case */}
      <Shade color={PAL.yellowShade} opacity={1} at={[98, 56, 10, 44]}>
        <rect x="24" y="20" width="72" height="68" rx="4" fill={PAL.yellow} />
      </Shade>
      <Shine d="M29 28V48" color={PAL.yellowShine} width={3} opacity={0.8} />
      <rect x="32" y="27" width="56" height="54" rx="2" fill={PAL.slate} />
      {/* The heart with the bolt */}
      <path d="M60 70Q40 58 40 44Q40 34 50 34Q56 34 60 40Q64 34 70 34Q80 34 80 44Q80 58 60 70Z" fill={PAL.red} />
      <path d="M62 38L52 53H60L56 66L68 49H60Z" fill={PAL.white} />
      <circle cx="81" cy="75" r="3.4" fill={PAL.leaf} />
      {/* The wires and the two pads, each with its gel centre */}
      <path d="M42 88Q40 96 30 95M78 88Q80 96 90 95" fill="none" stroke={PAL.steelDark} strokeWidth="2.4" />
      <g transform="rotate(-8 21 96)">
        <rect x="9" y="88" width="24" height="17" rx="2" fill={PAL.paper} />
        <rect x="9" y="102" width="24" height="3" rx="1" fill={PAL.paperShade} />
        <circle cx="21" cy="95.5" r="4.6" fill={PAL.mist} />
      </g>
      <g transform="rotate(8 99 96)">
        <rect x="87" y="88" width="24" height="17" rx="2" fill={PAL.paper} />
        <rect x="87" y="102" width="24" height="3" rx="1" fill={PAL.paperShade} />
        <circle cx="99" cy="95.5" r="4.6" fill={PAL.mist} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
