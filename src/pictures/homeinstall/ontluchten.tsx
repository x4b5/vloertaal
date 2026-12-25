import type { JSX } from 'react';
import { Motion, Hand, PAL, SKIN } from '../kit';

export default {
  // "ontluchten": to bleed a radiator — close up on the top right corner of a white radiator: a hand turns
  // the small radiator key in the bleed valve at the top of its side; air puffs out of it, and a cloth
  // under the valve catches a drop of water.
  'w.ontluchten': () => (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(-16 0)">
      {/* The radiator corner: front with flutes, shade side, the grille on top */}
      <rect x="2" y="40" width="80" height="80" rx="2" fill={PAL.steel} transform="translate(2.4 2.4)" />
      <rect x="2" y="40" width="80" height="80" rx="2" fill={PAL.paper} />
      <path d={Array.from({ length: 11 }, (_, i) => `M${8 + i * 6.4} 50V116`).join('')} stroke={PAL.paperShade} strokeWidth="2" />
      <rect x="72" y="40" width="10" height="80" rx="1.6" fill={PAL.paperShade} />
      <rect x="2" y="40" width="80" height="6" rx="1.6" fill={PAL.steel} />
      {/* The cloth under the valve */}
      <path d="M74 60Q86 56 98 62Q100 74 94 86Q84 90 76 84Q72 72 74 60Z" fill={PAL.yellow} />
      <path d="M86 60Q94 70 90 86" fill="none" stroke={PAL.yellowShade} strokeWidth="2.4" />
      {/* The drop falling into it */}
      <path d="M88 52Q91.4 57 91.4 59A3.4 3.4 0 0 1 84.6 59Q84.6 57 88 52Z" fill={PAL.sky} />
      {/* The bleed valve and the key in it */}
      <rect x="82" y="44" width="7" height="8" rx="1" fill={PAL.brass} />
      <rect x="89" y="46" width="5" height="4" fill={PAL.steel} />
      <path d="M94 42V54" stroke={PAL.steelDark} strokeWidth="4" />
      {/* The air puffing out */}
      <Motion x={86} y={42} dir={-110} spread={60} n={3} len={8} gap={5} color={PAL.line} />
      {/* The hand on the key, from the right */}
      <Hand pose="pinch" x={130} y={55} rotate={-90} scale={0.86} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
