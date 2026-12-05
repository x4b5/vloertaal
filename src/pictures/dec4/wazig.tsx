import type { JSX } from 'react';
import { PAL } from '../kit';

/** The box in the photo, drawn once: (dx, dy) shifts it, for the blurred copies. */
const box = (dx: number, dy: number, opacity: number, key: string) => (
  <g key={key} transform={`translate(${dx} ${dy})`} opacity={opacity}>
    <path d="M42 52L52 45H80L70 52Z" fill={PAL.cardLight} />
    <path d="M70 52L80 45V71L70 78Z" fill={PAL.cardShade} />
    <rect x="42" y="52" width="28" height="26" fill={PAL.card} />
  </g>
);

export default {
  // "wazig": blurry — a printed photo with its white border; in it a box on the floor, but blurred:
  // the same box several times, a little shifted and see-through, so it has no sharp edge (5 December
  // 2026: the copies further apart, so it still reads as blurry at icon size, next to the sharp box
  // of "een foto maken").
  'w.wazig': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-5 60 60)">
        {/* The photo: its depth edge, the white border, the picture */}
        <rect x="16" y="20" width="88" height="80" rx="1.6" fill={PAL.paperShade} transform="translate(0 3.5)" />
        <rect x="16" y="20" width="88" height="80" rx="1.6" fill={PAL.white} />
        <rect x="22" y="26" width="76" height="60" fill="#e3f5ff" />
        <rect x="22" y="70" width="76" height="16" fill={PAL.mist} />
        {/* The blurred box: shifted copies, see-through, round a faint core */}
        {box(-8, -2.5, 0.26, 'a')}
        {box(8, 2.5, 0.26, 'b')}
        {box(-4, 1.2, 0.34, 'c')}
        {box(4, -1.2, 0.34, 'd')}
        {box(0, 0, 0.42, 'e')}
        <rect x="22" y="26" width="76" height="60" fill="none" stroke={PAL.paperShade} strokeWidth="1" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
