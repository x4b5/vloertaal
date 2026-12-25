import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL, Shade } from '../kit';

export default {
  // "de grondstof": the raw material (what you make the product from) — round 8, 5 December 2026: on
  // the left an open white sack heaped full of small blue plastic pellets, a few spilled; a big arrow
  // goes from it to what is made from them on the right: a blue plastic crate. Before, sacks and drums
  // on a pallet: many small parts, and nothing said "what you make it from".
  'w.grondstof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={56} ry={4} />
      {/* The sack, open, rolled down at the top, heaped with pellets */}
      <Shade color={PAL.paperShade} opacity={1} at={[48, 80, 8, 44]}>
        <path d="M8 58Q8 52 14 52H42Q48 52 48 58L50 98Q50 104 44 104H12Q6 104 6 98Z" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
      </Shade>
      <path d="M7 58H49V64H7Z" fill={PAL.paperShade} />
      <path d="M8 56Q14 38 28 38Q42 38 48 56Z" fill={PAL.blue} />
      <g fill={PAL.blueLight}>
        <circle cx="18" cy="50" r="2" />
        <circle cx="26" cy="44" r="2" />
        <circle cx="34" cy="48" r="2" />
        <circle cx="40" cy="52" r="2" />
        <circle cx="28" cy="52" r="2" />
      </g>
      <g fill={PAL.blue}>
        <circle cx="56" cy="100" r="2.4" />
        <circle cx="62" cy="102" r="2" />
      </g>
      <path d="M14 76H40M14 84H34" stroke={PAL.line} strokeWidth="2" />
      {/* From the pellets to the crate */}
      <Arrow from={[52, 40]} to={[78, 40]} color={PAL.sky} width={8} head={14} />
      {/* The plastic crate */}
      <Shade color={PAL.blueShade} opacity={1} at={[116, 80, 10, 40]}>
        <path d="M68 60H116L112 104H72Z" fill={PAL.blue} />
      </Shade>
      <rect x="66" y="56" width="52" height="8" rx="2" fill={PAL.blueShade} />
      <rect x="84" y="70" width="16" height="6" rx="2" fill={PAL.blueShade} />
      <path d="M76 82H108M78 92H106" stroke={PAL.blueShade} strokeWidth="2.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
