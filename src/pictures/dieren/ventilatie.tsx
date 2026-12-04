import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

/** One blade of the fan, from the hub out, turned `a` degrees about the hub at (50, 58). */
const blade = (a: number) => (
  <path key={a} d="M50 58Q44 44 50 34Q60 36 60 46Q58 54 50 58Z" fill={PAL.silver} transform={`rotate(${a} 50 58)`} />
);

export default {
  // "de ventilatie": the ventilation — a big stable fan hanging on two chains from the roof: a
  // square steel housing, the round opening with three broad blades round a hub, the guard over
  // it, and air blowing out of it to the right in three curved blue arrows.
  'w.ventilatie': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The chains */}
      <path d="M24 26L30 8M76 26L70 8" stroke={PAL.steelDark} strokeWidth="2.4" strokeDasharray="3 2.4" />
      {/* The housing, its depth on the right */}
      <path d="M80 28L88 22V88L80 94Z" fill={PAL.steelDark} />
      <path d="M16 28H88L80 22H24Z" fill={PAL.mist} />
      <rect x="14" y="26" width="72" height="68" rx="2" fill={PAL.steel} />
      <circle cx="50" cy="60" r="30" fill={PAL.slateDark} />
      {/* The blades and the hub */}
      <g transform="translate(0 2)">
        {blade(0)}
        {blade(120)}
        {blade(240)}
        <circle cx="50" cy="58" r="6" fill={PAL.slate} />
        <circle cx="50" cy="58" r="2.4" fill={PAL.steel} />
      </g>
      {/* The guard: rings and a cross */}
      <circle cx="50" cy="60" r="30" fill="none" stroke={PAL.mist} strokeWidth="2.4" />
      <circle cx="50" cy="60" r="19" fill="none" stroke={PAL.mist} strokeWidth="1.4" opacity=".8" />
      <path d="M20 60H80M50 30V90" stroke={PAL.mist} strokeWidth="1.4" opacity=".8" />
      <Shine d="M19 33H40" width={2.6} opacity={0.6} />
      {/* The air blowing out */}
      <path d="M92 40Q100 36 108 40M92 60Q100 56 110 60M92 80Q100 76 108 80" fill="none" stroke={PAL.sky} strokeWidth="4" />
      <path d="M104 35L110 40.6L103 44M106 55L112 60.6L105 64M104 75L110 80.6L103 84" fill="none" stroke={PAL.sky} strokeWidth="3.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
