import type { JSX } from 'react';
import { PAL, Shade, Shine } from '../kit';

export default {
  // "de rok": the skirt — a purple flared A-line skirt with a waistband and a button, on a clip
  // hanger, nothing else.
  'w.kl.rok': () => (
    <g>
      {/* The clip hanger: hook, bar and two clips on the waistband */}
      <path d="M60 22V17Q60 11 66 11Q71 11 71 16" fill="none" stroke={PAL.steel} strokeWidth="3.4" strokeLinecap="round" />
      <rect x="30" y="21" width="60" height="5" rx="1.5" fill={PAL.steelDark} />
      <rect x="37" y="24" width="6" height="11" rx="1" fill={PAL.steel} />
      <rect x="77" y="24" width="6" height="11" rx="1" fill={PAL.steel} />
      {/* The skirt, flaring out to a wavy hem */}
      <Shade color={PAL.purpleShade} opacity={1} at={[108, 74, 20, 40]}>
        <path d="M38 36H82L104 98Q96 103 88 99Q80 104 72 100Q64 104 56 100Q48 104 40 100Q32 104 24 99Q20 101 16 98Z" fill={PAL.purple} />
      </Shade>
      {/* Folds from the waist down */}
      <path d="M50 38L42 100M60 38V100M70 38L78 100" fill="none" stroke={PAL.purpleShade} strokeWidth="2" strokeLinecap="round" opacity=".85" />
      {/* Waistband and button */}
      <rect x="36" y="31" width="48" height="8" rx="1.5" fill={PAL.purpleShade} />
      <circle cx="47" cy="35" r="2.4" fill={PAL.purpleLight} />
      <Shine d="M34 48L24 86" color={PAL.purpleLight} width={3.6} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
