import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de oplader": the phone charger — a white charger block with two round pins, its cable running to a
  // phone; on the phone's screen a battery filling up with a lightning bolt. Not "de stekker" (the plug
  // of a machine on its black cable).
  'w.oplader': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The cable: white with a grey edge, from the block down and round to the phone */}
      <path d="M32 62V84Q32 102 50 102H70Q82 102 82 96" fill="none" stroke={PAL.steel} strokeWidth="6" />
      <path d="M32 62V84Q32 102 50 102H70Q82 102 82 96" fill="none" stroke={PAL.paper} strokeWidth="3.4" />
      {/* The pins */}
      <rect x="22" y="12" width="5" height="14" rx="1.6" fill={PAL.steel} />
      <rect x="37" y="12" width="5" height="14" rx="1.6" fill={PAL.steel} />
      <path d="M23.4 14V23M38.4 14V23" stroke={PAL.mist} strokeWidth="1.4" />
      {/* The charger block: white, its right side in shade */}
      <path d="M46 26L52 20V52L46 58Z" fill={PAL.mist} />
      <path d="M18 26L24 20H52L46 26Z" fill={PAL.white} />
      <Shade color={PAL.paperShade} opacity={1} at={[52, 44, 8, 20]}>
        <rect x="18" y="26" width="28" height="32" rx="1.6" fill={PAL.paper} />
      </Shade>
      <rect x="26" y="58" width="12" height="6" rx="1.2" fill={PAL.paperShade} />
      <path d="M18 57.4H46" stroke={PAL.paperShade} strokeWidth="1.6" />
      <Shine d="M22 32V50" width={2.4} opacity={1} />
      {/* The phone, standing, the cable in its bottom */}
      <rect x="64" y="22" width="36" height="70" rx="4" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <rect x="68" y="28" width="28" height="58" rx="1.6" fill={PAL.slate} />
      <rect x="78" y="92" width="8" height="5" rx="1" fill={PAL.steel} />
      {/* The battery filling up, with the bolt */}
      <rect x="76" y="40" width="12" height="34" rx="1.6" fill="none" stroke={PAL.white} strokeWidth="2.4" />
      <rect x="79" y="36.6" width="6" height="3.4" rx=".8" fill={PAL.white} />
      <rect x="78.6" y="56" width="6.8" height="15.4" rx=".6" fill={PAL.leaf} />
      <path d="M84 44L78.6 55H83L80 64L86.6 52H82Z" fill={PAL.yellow} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
