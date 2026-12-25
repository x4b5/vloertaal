import type { JSX } from 'react';
import { PAL, SKIN, Shade } from '../kit';

export default {
  // "de schaafwond": the graze (the skin is scraped) — round 8, 5 December 2026: a toddler's two legs
  // seen from the front, blue shorts at the top, red shoes; on the left knee a pink scraped patch with
  // short red scratches, and a plaster ready beside the legs. Before, one bent leg from the side: it
  // read as an arm.
  'w.schaafwond': () => {
    const [s, sh] = SKIN.jada;
    const leg = (k: number) => (
      <g key={k} transform={`translate(54 -4) scale(${1.16 * k} 1.02)`}>
        <Shade color={sh} opacity={0.8} at={[k > 0 ? 24 : 2, 70, 7, 50]}>
          <path d="M3 34C3 46 4.6 54 5.6 61C4.4 68 4 76 5.6 84C6.6 90 7 94 6.8 101H14.4C14.4 94 16.4 88 18 80C19 74 17.6 67 16.8 61C19.4 52 21 44 21 34Z" fill={s} />
        </Shade>
        <path className="pic-fine" d="M7 57.6Q11 54.8 15.4 57.6M7.6 65Q11.4 67.6 15 64.8" fill="none" stroke={sh} strokeWidth="1.3" />
        <path d="M4 102Q3 108 6 108.6H18.6Q22 108 20 104Q17 100 15 97.6Q10 101 6.4 97.6Q4.4 99 4 102Z" fill={PAL.red} />
        <path d="M4 106.6H20.800V109.6H4Z" fill={PAL.paper} />
      </g>
    );
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {leg(1)}
        {leg(-1)}
        {/* The shorts */}
        <path d="M28 6H80Q86 22 85 41Q71 44 59 41L54 27L49 41Q37 44 23 41Q22 22 28 6Z" fill={PAL.sky} />
        <path d="M72 6H80Q86 22 85 41Q80 42 75 42Q77 22 72 6Z" fill={PAL.skyShade} />
        {/* The graze on the left knee: a pink patch and short red scratches */}
        <ellipse cx="41" cy="58.6" rx="8" ry="7" fill={PAL.redLight} opacity=".9" />
        <path d="M36 57L43 53.6M36 61.4L46 56.6M39 64L46 60.4" stroke={PAL.red} strokeWidth="2" />
        {/* The plaster, ready beside the legs */}
        <g transform="rotate(-60 106 64)">
          <rect x="86" y="57" width="36" height="14" rx="3" fill={PAL.card} />
          <rect x="97" y="58.5" width="14" height="11" rx="1.5" fill={PAL.cardLight} />
          <g fill={PAL.cardShade}>
            <circle cx="91" cy="64" r="1.1" />
            <circle cx="117" cy="64" r="1.1" />
          </g>
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
