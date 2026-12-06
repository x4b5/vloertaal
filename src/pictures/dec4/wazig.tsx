import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** The lines of text on the notice, drawn once: (dx, dy) shifts them, for the blurred copies. */
const lines = (dx: number, dy: number, opacity: number, key: string) => (
  <g key={key} transform={`translate(${dx} ${dy})`} opacity={opacity} stroke={PAL.slate} strokeWidth="4" strokeLinecap="round">
    <path d="M58 26H98M58 38H92M58 50H98M58 62H86" />
  </g>
);

export default {
  // "wazig": blurry — Bram looks with screwed-up eyes at a notice on the wall whose lines are blurred:
  // each line drawn several times, a little shifted and see-through, so nothing has a sharp edge.
  'w.wazig': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The notice on the wall */}
      <rect x="50" y="14" width="56" height="60" rx="1.6" fill={PAL.paperShade} transform="translate(0 3)" />
      <rect x="50" y="14" width="56" height="60" rx="1.6" fill={PAL.white} />
      {lines(-3, -2, 0.22, 'a')}
      {lines(3, 2, 0.22, 'b')}
      {lines(-1.5, 1.5, 0.3, 'c')}
      {lines(1.5, -1.5, 0.3, 'd')}
      {/* Bram, squinting at it */}
      <Bust who="bram" x={34} y={126} scale={0.7} expr="thinking" squint />
    </g>
  ),
} as Record<string, () => JSX.Element>;
