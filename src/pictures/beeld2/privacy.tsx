import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

export default {
  // "de privacy": the privacy — a bed in a care room with a folding screen in front of it: the pillow
  // shows at the head and the blanket over the feet at the foot end, so someone lies there, but who
  // it is stays behind the screen. Calm, nobody is shown. A memory picture ('hook').
  'w.privacy': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={54} ry={4} />
      {/* The bed: head end, mattress, frame, legs on wheels */}
      <rect x="8" y="44" width="6" height="58" rx="1.5" fill={PAL.steelDark} />
      <rect x="10" y="62" width="104" height="15" rx="2" fill={PAL.white} />
      <rect x="10" y="73" width="104" height="4" rx="1" fill={PAL.paperShade} />
      <rect x="10" y="77" width="104" height="6" rx="1.5" fill={PAL.steel} />
      <rect x="108" y="56" width="6" height="46" rx="1.5" fill={PAL.steelDark} />
      <path d="M22 83V100M100 83V100" stroke={PAL.steel} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="22" cy="102" r="3.4" fill={PAL.slateDark} />
      <circle cx="100" cy="102" r="3.4" fill={PAL.slateDark} />
      {/* The pillow at the head, the blanket over the feet at the foot end */}
      <rect x="14" y="52" width="24" height="12" rx="4" fill={PAL.paperShade} />
      <rect x="14" y="51" width="24" height="11" rx="4" fill={PAL.white} />
      <path d="M30 64Q30 60 34 60H86Q94 60 96 54Q102 50 106 56V72H30Z" fill={PAL.purpleLight} />
      <path d="M96 54Q102 50 106 56V72H98Z" fill={PAL.purple} opacity=".45" />
      {/* The folding screen: three panels in a zigzag, in frames on small wheels */}
      <path d="M26 28H50V98H26Z" fill="#e3f5ff" stroke={PAL.steel} strokeWidth="3" />
      <path d="M50 28L74 32V94L50 98Z" fill={PAL.ice} stroke={PAL.steel} strokeWidth="3" />
      <path d="M74 32H98V94H74Z" fill="#e3f5ff" stroke={PAL.steel} strokeWidth="3" />
      <path d="M50 28L74 32V94L50 98Z" fill={PAL.skyShade} opacity=".18" />
      <path d="M26 98V102M50 98V104M74 94V100M98 94V100" stroke={PAL.steelDark} strokeWidth="3" strokeLinecap="round" />
      <path d="M31 36Q31 32 35 32" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M33 48V84M79 50V82" stroke={PAL.blueLight} strokeWidth="1.4" strokeLinecap="round" opacity=".6" className="pic-fine" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
