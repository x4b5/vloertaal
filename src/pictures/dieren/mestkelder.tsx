import type { JSX } from 'react';
import { PAL } from '../kit';

/** Manure in the pit: PAL.brown, its surface a step lighter. */
const SURFACE = '#8a5634';

export default {
  // "de mestkelder": the manure pit — a cross-section of the stable floor: the concrete slats with
  // the gaps between them, under them the pit with its concrete walls, dark, the brown manure in
  // the bottom with gas bubbles rising from it; at the right an open hatch in the floor, and on a
  // post at the left a yellow warning triangle with an exclamation mark.
  'w.mestkelder': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The pit: walls, the dark air, the manure */}
      <path d="M12 50H108V106H12Z" fill={PAL.steel} />
      <path d="M17 52H103V101H17Z" fill={PAL.slate} />
      <path d="M17 74Q38 70 60 74Q82 78 103 74V101H17Z" fill={PAL.brown} />
      <path d="M17 74Q38 70 60 74Q82 78 103 74" fill="none" stroke={SURFACE} strokeWidth="3" />
      {/* Gas bubbles rising */}
      <circle cx="34" cy="64" r="2.4" fill="none" stroke={PAL.line} strokeWidth="1.6" />
      <circle cx="40" cy="57" r="1.8" fill="none" stroke={PAL.line} strokeWidth="1.4" />
      <circle cx="62" cy="64" r="2.4" fill="none" stroke={PAL.line} strokeWidth="1.6" />
      <circle cx="56" cy="58" r="1.8" fill="none" stroke={PAL.line} strokeWidth="1.4" />
      {/* The slatted floor: concrete slats with gaps, up to the hatch */}
      {[10, 20, 30, 40, 50, 60, 70].map((x) => (
        <rect key={x} x={x} y="44" width="7" height="8" rx="1" fill={PAL.mist} />
      ))}
      <rect x="98" y="44" width="12" height="8" rx="1" fill={PAL.mist} />
      {/* The open hatch: the hole and the lid standing up on its hinge */}
      <path d="M80 44H98V52H80Z" fill={PAL.slateDark} />
      <path d="M97 44L91 22H95L101 44Z" fill={PAL.steelDark} />
      <path d="M80 44L74 22H91L97 44Z" fill={PAL.steel} />
      <path d="M79 30H90" stroke={PAL.steelDark} strokeWidth="2" />
      {/* The warning sign on its post */}
      <path d="M26 44V34" stroke={PAL.steelDark} strokeWidth="3" />
      <path d="M26 11L41 36H11Z" fill={PAL.yellow} stroke={PAL.ink} strokeWidth="2.6" />
      <path d="M26 11L41 36H11Z" fill="none" stroke={PAL.yellow} strokeWidth="1.2" transform="translate(26 24.6) scale(1.16) translate(-26 -24.6)" />
      <path d="M26 19V28" stroke={PAL.ink} strokeWidth="3.4" />
      <circle cx="26" cy="32" r="1.9" fill={PAL.ink} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
