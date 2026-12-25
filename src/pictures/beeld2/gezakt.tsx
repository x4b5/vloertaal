import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** The sheet of "geslaagd" without the red seal: only the lines. Held low, tipped away. */
function Sheet() {
  return (
    <g transform="rotate(-10 86 66)">
      <rect x="66" y="40" width="40" height="50" rx="3" fill={PAL.paperShade} transform="translate(2 3)" />
      <rect x="66" y="40" width="40" height="50" rx="3" fill={PAL.paper} />
      <path d="M73 50H99M73 58H99M73 66H91M73 74H97" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "gezakt": failed (not good enough this time) — the template of "geslaagd" (the same lesson)
  // turned round: Jada, disappointed, holds her sheet low (no seal on it), and the badge beside her is
  // a red cross instead of the green tick; no sparkles. A memory picture ('hook'): it reads as the
  // other half of "geslaagd".
  'w.gezakt': () => (
    <g>
      <Bust who="jada" x={44} y={120} scale={0.66} expr="disappointed" tilt={-5} reach={[{ side: 'r', pose: 'pinch', x: 70, y: 110, rotate: -4, scale: 0.64, elbow: [74, 124], hold: <Sheet /> }]} />
      <Cross x={24} y={30} r={15} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
