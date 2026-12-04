import type { JSX } from 'react';
import { Ground, Motion, PAL, Shade, Shine } from '../kit';

export default {
  // "stofzuigen": to vacuum — an upright vacuum cleaner (handle, a purple body with its dust bag,
  // the wide floor head on the floor) leaning back as it is pushed; in front of its head a few
  // grey dust specks are pulled in (lines towards the mouth). Not "de stofzuiger", the red
  // canister standing still.
  'w.stofzuigen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* The dust on the floor in front of the head, and the pull towards it */}
      <g fill={PAL.steel}>
        <circle cx="14" cy="101" r="2.4" />
        <circle cx="22" cy="99" r="1.8" />
        <circle cx="28" cy="102" r="2.2" />
        <circle cx="20" cy="94" r="1.6" />
        <circle cx="31" cy="95" r="1.4" />
      </g>
      <Motion x={52} y={98} dir={180} spread={40} n={3} len={9} gap={8} color={PAL.line} width={2.8} />
      {/* The upright: leaning back, pivoting on the floor head */}
      <g transform="rotate(16 64 96)">
        {/* Handle and grip */}
        <path d="M64 60V18" stroke={PAL.steelDark} strokeWidth="4" />
        <path d="M58 14H70" stroke={PAL.slate} strokeWidth="7" />
        {/* The body with the dust bag */}
        <Shade color={PAL.purpleShade} opacity={1} at={[78, 60, 7, 30]}>
          <path d="M56 40Q56 36 60 36H68Q72 36 72 40V88H56Z" fill={PAL.purple} />
        </Shade>
        <rect x="59" y="46" width="10" height="20" rx="1.5" fill={PAL.purpleLight} opacity=".55" />
        <rect x="55" y="84" width="18" height="10" rx="1.5" fill={PAL.slate} />
        <Shine d="M59 42V80" color={PAL.purpleLight} width={2.6} opacity={0.9} />
      </g>
      {/* The floor head: wide, low, with its brush mouth to the floor and a wheel */}
      <path d="M44 94Q44 90 48 90H84Q88 90 88 94V102H44Z" fill={PAL.slate} />
      <rect x="44" y="100" width="44" height="3" rx="1" fill={PAL.slateDark} />
      <rect x="47" y="92" width="22" height="3" rx="1" fill={PAL.purple} />
      <circle cx="82" cy="102" r="3.4" fill={PAL.tyre} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
