import type { JSX } from 'react';
import { Ground, PAL, Shine } from '../kit';
import { Car } from './parts';

export default {
  // "de hybride auto": the hybrid car — a green car side on (the car of the unit), and above it its two
  // ways to drive side by side: a red fuel pump with its hose and nozzle (the engine) and a green battery
  // with a lightning bolt (the big battery), a small plus between them.
  'w.hybride': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      <g transform="translate(60 94) scale(1.06)">
        <Car body={PAL.green} shade={PAL.greenShade} />
      </g>
      {/* The fuel pump */}
      <rect x="20" y="12" width="20" height="34" rx="2" fill={PAL.redShade} transform="translate(1.6 1.6)" />
      <rect x="20" y="12" width="20" height="34" rx="2" fill={PAL.red} />
      <rect x="24" y="16" width="12" height="9" rx="1" fill={PAL.paper} />
      <path d="M40 22H44Q47 22 47 25V40Q47 43 44 41" fill="none" stroke={PAL.slate} strokeWidth="2.6" />
      <rect x="18" y="44" width="24" height="4" rx="1" fill={PAL.slate} />
      {/* The plus */}
      <path d="M60 22V36M53 29H67" stroke={PAL.line} strokeWidth="3.4" />
      {/* The battery */}
      <rect x="77" y="17" width="28" height="24" rx="2" fill={PAL.greenShade} transform="translate(1.6 1.6)" />
      <rect x="77" y="17" width="28" height="24" rx="2" fill={PAL.leaf} />
      <rect x="82" y="13" width="6" height="4" rx="1" fill={PAL.slate} />
      <rect x="94" y="13" width="6" height="4" rx="1" fill={PAL.slate} />
      <path d="M93 20L85 30H91L88 38L97 27H91L94 20Z" fill={PAL.white} />
      <Shine d="M23 30V40" width={2.4} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
