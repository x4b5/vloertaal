import type { JSX } from 'react';
import { Ground, PAL, Shade, Shine } from '../kit';
import { Meat } from './parts';

export default {
  // "de vleeszaag": the meat saw (a machine with a blade that cuts through meat and bone) — a steel
  // band saw: the tall housing with its upper and lower wheel, the blade with its teeth running down
  // between them through the table, the yellow guard over the blade down to just above the meat, and
  // the steel push plate behind the meat: the hands stay away from the blade.
  'w.vleeszaag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={48} ry={4} />
      {/* The body: upper and lower housing joined at the back */}
      <Shade color={PAL.steel} opacity={0.9} at={[100, 60, 8, 60]}>
        <path d="M30 12H94Q98 12 98 16V106H40V80H82V46H30Z" fill={PAL.mist} />
        <rect x="40" y="80" width="58" height="26" fill={PAL.mist} />
      </Shade>
      <rect x="30" y="12" width="64" height="34" rx="3" fill={PAL.mist} />
      {/* The band wheels behind their covers */}
      <circle cx="64" cy="29" r="13" fill="none" stroke={PAL.paperShade} strokeWidth="3" />
      <circle cx="64" cy="29" r="3" fill={PAL.steel} />
      <circle cx="64" cy="92" r="11" fill="none" stroke={PAL.paperShade} strokeWidth="3" />
      {/* The blade, between the housings */}
      <path d="M56 46V74" stroke={PAL.steelDark} strokeWidth="3.4" />
      <path d="M54 58L52 60M54 63L52 65M54 68L52 70" stroke={PAL.steelDark} strokeWidth="1.6" />
      {/* The guard, down to just over the meat */}
      <rect x="51" y="44" width="11" height="12" rx="1.5" fill={PAL.yellow} />
      <rect x="58" y="44" width="4" height="12" rx="1.5" fill={PAL.yellowShade} />
      {/* The table and the meat on it, the push plate behind it */}
      <rect x="10" y="74" width="98" height="6" rx="1.5" fill={PAL.steel} />
      <rect x="10" y="74" width="98" height="2.4" rx="1" fill={PAL.paper} />
      <Meat cx={32} cy={64} s={0.4} />
      <rect x="12" y="54" width="4" height="20" rx="1" fill={PAL.steelDark} />
      <path d="M14 62H6" stroke={PAL.slate} strokeWidth="4" />
      <Shine d="M34 16H58" width={2.4} opacity={0.9} />
      {/* Buttons */}
      <circle cx="90" cy="86" r="4" fill={PAL.green} />
      <circle cx="90" cy="97" r="4" fill={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
