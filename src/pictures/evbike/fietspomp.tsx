import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { BikeWheel } from './parts';

export default {
  // "de fietspomp": the bike pump — a standing floor pump (a red barrel on two feet, the T-handle on top,
  // a small gauge at its foot) with its black hose running to the valve of a bike wheel beside it.
  'w.fietspomp': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      <BikeWheel cx={86} cy={78} r={24} />
      {/* The valve on the rim, at the top left */}
      <rect x="72.6" y="62" width="4" height="7" rx="1" fill={PAL.steelDark} transform="rotate(-40 74 66)" />
      {/* The hose from the foot of the pump to the valve */}
      <path d="M38 96Q50 108 60 92Q66 80 70 66" fill="none" stroke={PAL.steel} strokeWidth="5.6" />
      <path d="M38 96Q50 108 60 92Q66 80 70 66" fill="none" stroke={PAL.slateDark} strokeWidth="3.4" />
      <rect x="66" y="60" width="8" height="9" rx="1.6" fill={PAL.slate} transform="rotate(-40 70 64)" />
      {/* The handle, the shaft and the barrel */}
      <rect x="14" y="14" width="40" height="7" rx="2" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="1.4" />
      <rect x="32" y="20" width="4" height="14" fill={PAL.steel} />
      <rect x="27" y="32" width="14" height="62" rx="2" fill={PAL.red} />
      <rect x="35" y="32" width="6" height="62" rx="1.6" fill={PAL.redShade} />
      {/* The gauge */}
      <circle cx="34" cy="84" r="6" fill={PAL.white} stroke={PAL.slate} strokeWidth="2" />
      <path d="M34 84L37 80.6" stroke={PAL.red} strokeWidth="1.6" />
      {/* The feet */}
      <rect x="14" y="94" width="40" height="7" rx="2" fill={PAL.slate} />
      <Shine d="M30 38V70" width={2.4} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
