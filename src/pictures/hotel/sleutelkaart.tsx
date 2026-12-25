import type { JSX } from 'react';
import { Hand, PAL, SKIN, Shine } from '../kit';

export default {
  // "de sleutelkaart": the key card — close up on the card lock of the hotel-room door (the steel plate,
  // the reader, the lever handle): a hand holds a blue plastic key card against the reader and the light
  // above it shines green.
  'w.sleutelkaart': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The door (wood) and its edge on the right */}
      <rect x="6" y="6" width="96" height="108" fill={PAL.wood} />
      <rect x="96" y="6" width="8" height="108" fill={PAL.woodShade} />
      {/* The lock plate */}
      <rect x="54" y="12" width="28" height="98" rx="2.4" fill={PAL.steelDark} transform="translate(1.6 1.6)" />
      <rect x="54" y="12" width="28" height="98" rx="2.4" fill={PAL.steel} />
      <Shine d="M58 18V104" width={2.4} color={PAL.mist} opacity={0.9} />
      {/* The reader and its light: green, it opens */}
      <rect x="58" y="18" width="20" height="36" rx="1.6" fill={PAL.slateDark} />
      <circle cx="68" cy="24" r="6" fill={PAL.lime} opacity=".4" />
      <circle cx="68" cy="24" r="3.2" fill={PAL.leaf} />
      <path d="M84 18L90 13M86 25H94M84 31L90 36" stroke={PAL.leaf} strokeWidth="2.6" />
      {/* The lever handle, pointing to the hinge side */}
      <circle cx="68" cy="80" r="8" fill={PAL.mist} />
      <path d="M68 80H18" stroke={PAL.steelDark} strokeWidth="10" />
      <path d="M68 78.6H18" stroke={PAL.mist} strokeWidth="7" />
      {/* The key card held to the reader */}
      <Hand pose="pinch" x={8.4} y={60} rotate={82} scale={0.78} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} mirror />
      <g transform="rotate(-8 52 46)">
        <rect x="30" y="31" width="44" height="28" rx="2" fill={PAL.blueShade} transform="translate(1.6 2)" />
        <rect x="30" y="31" width="44" height="28" rx="2" fill={PAL.blue} />
        <path d="M30 51H74V57Q74 59 72 59H32Q30 59 30 57Z" fill={PAL.blueLight} />
        <path d="M36 38L46 38" stroke={PAL.blueLight} strokeWidth="2.4" />
        {/* A small key on the card */}
        <circle cx="62" cy="40" r="3.4" fill="none" stroke={PAL.white} strokeWidth="2" />
        <path d="M65.4 40H71M69 40V43" stroke={PAL.white} strokeWidth="2" />
      </g>
      {/* The card between thumb and index finger, at its left edge (hands of 5 December 2026, pose "pinch") */}
      <Hand pose="knijp" x={8.4} y={60} rotate={82} scale={0.78} skin={SKIN.henk} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
