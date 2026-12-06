import type { JSX } from 'react';
import { PAL, SKIN, Shine, limb } from '../kit';

export default {
  // "de schaafwond": the graze (the skin is scraped) — round 8, 5 December 2026: a toddler's two legs
  // seen from the front, blue shorts at the top, red shoes; on the left knee a pink scraped patch with
  // short red scratches, and a plaster ready beside the legs. Before, one bent leg from the side: it
  // read as an arm.
  'w.schaafwond': () => {
    const [s, sh] = SKIN.jada;
    const leg = (x: number) => (
      <g key={x}>
        <path d={limb([x, 54], [x + 1, 94], 17, 13)} fill={sh} />
        <path d={limb([x, 22], [x, 58], 24, 18)} fill={s} />
        <path d={`M${x + 4} 30V52`} stroke={sh} strokeWidth="3" opacity=".6" />
        {/* The shoe from the front */}
        <path d={`M${x - 11} 104Q${x - 11} 92 ${x + 1} 92Q${x + 13} 92 ${x + 13} 104Z`} fill={PAL.red} />
        <rect x={x - 12} y="102" width="26" height="5" rx="1.5" fill={PAL.paper} />
      </g>
    );
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {leg(36)}
        {leg(72)}
        {/* The shorts */}
        <path d="M18 6H90L94 36H58L54 26L50 36H14Z" fill={PAL.sky} />
        <path d="M78 6H90L94 36H82Z" fill={PAL.skyShade} />
        {/* The graze on the left knee: a pink patch and short red scratches */}
        <ellipse cx="36" cy="58" rx="10" ry="8" fill={PAL.redLight} />
        <path d="M30 56L38 52M30 61L41 56M33 65L41 61" stroke={PAL.red} strokeWidth="2" />
        {/* The plaster, ready beside the legs */}
        <g transform="rotate(-60 104 64)">
          <rect x="86" y="57" width="36" height="14" rx="3" fill={PAL.card} />
          <rect x="97" y="58.5" width="14" height="11" rx="1.5" fill={PAL.cardLight} />
          <g fill={PAL.cardShade}>
            <circle cx="91" cy="64" r="1.1" />
            <circle cx="117" cy="64" r="1.1" />
          </g>
        </g>
        <Shine d="M30 28V44" width={3} opacity={0.4} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
