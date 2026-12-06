import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { AtticWall } from './parts';

/** A round flexible duct (silver, with ribs) along a path. */
const Duct = ({ d }: { d: string }) => (
  <g fill="none">
    <path d={d} stroke={PAL.silverShade} strokeWidth="12" />
    <path d={d} stroke={PAL.silver} strokeWidth="9" />
    <path d={d} stroke={PAL.silverShade} strokeWidth="9" strokeDasharray="1.4 4" strokeLinecap="butt" />
  </g>
);

export default {
  // "de ventilatiebox": the ventilation unit — on the attic wall, a white box with a round grille on its
  // front, and out of its top four round silver ducts (flexible hoses) bending away up into the roof.
  'w.ventilatiebox': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <AtticWall />
      <Duct d="M38 56V40Q38 26 24 22" />
      <Duct d="M52 56V18" />
      <Duct d="M68 56V18" />
      <Duct d="M82 56V40Q82 26 96 22" />
      {/* The box */}
      <rect x="28" y="52" width="64" height="44" rx="3" fill={PAL.steel} transform="translate(2.6 3)" />
      <rect x="28" y="52" width="64" height="44" rx="3" fill={PAL.paper} />
      <rect x="84" y="52" width="8" height="44" rx="2" fill={PAL.paperShade} />
      {[34, 50, 66, 82].map((x) => <rect key={x} x={x - 2} y="49" width="12" height="5" rx="1" fill={PAL.mist} />)}
      {/* The round grille with the fan behind it */}
      <circle cx="56" cy="74" r="14" fill={PAL.mist} />
      <circle cx="56" cy="74" r="10" fill="none" stroke={PAL.steel} strokeWidth="2" />
      <circle cx="56" cy="74" r="5" fill="none" stroke={PAL.steel} strokeWidth="2" />
      <path d="M42 74H70M56 60V88" stroke={PAL.steel} strokeWidth="1.6" />
      <circle cx="80" cy="88" r="2.2" fill={PAL.lime} />
      <Shine d="M32 58V80" width={2.2} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
