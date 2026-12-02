import type { JSX } from 'react';
import { PAL, SKIN, Shine, limb } from '../kit';

export default {
  // "de schaafwond": the graze (the skin is scraped) — a toddler's bent leg seen from the side, blue
  // shorts, a red shoe; on the knee a pink scraped patch with a few short red scratches, and a plaster
  // ready beside it. Style B (2 December 2026): a tapered thigh and shin that meet in a real knee (no
  // round tube with a ball), a shoe with a sole, a plaster with small corners.
  'w.schaafwond': () => {
    const [s, sh] = SKIN.jada;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The shin (a step darker: it is the far side) and the thigh */}
        <path d={limb([62, 54], [74, 92], 17, 11)} fill={sh} />
        <path d={limb([16, 70], [62, 54], 24, 18)} fill={s} />
        {/* The shorts */}
        <path d="M8 56L32 50L38 78L12 86Q6 72 8 56Z" fill={PAL.sky} />
        <path d="M32 50L38 78L30 81L26 52Z" fill={PAL.skyShade} />
        {/* The shoe: upper, white sole */}
        <path d="M64 90H82Q92 90 94 98V102H64Z" fill={PAL.red} />
        <rect x="62" y="100" width="34" height="6" rx="1.5" fill={PAL.paper} />
        <path d="M70 92V98M76 92V98" stroke={PAL.redShade} strokeWidth="1.6" />
        {/* The graze on the knee: a pink patch and short red scratches */}
        <ellipse cx="62" cy="49" rx="10" ry="6.6" fill={PAL.redLight} transform="rotate(-20 62 49)" />
        <path d="M56 51L64 46M59 54L68 48M60 47L65 44" stroke={PAL.red} strokeWidth="1.8" />
        {/* The plaster */}
        <g transform="rotate(-30 92 34)">
          <rect x="74" y="27" width="36" height="14" rx="3" fill={PAL.card} />
          <rect x="85" y="28.5" width="14" height="11" rx="1.5" fill={PAL.cardLight} />
          <g fill={PAL.cardShade}>
            <circle cx="79" cy="34" r="1.1" />
            <circle cx="105" cy="34" r="1.1" />
          </g>
        </g>
        <Shine d="M24 62L40 57" width={3} opacity={0.4} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
