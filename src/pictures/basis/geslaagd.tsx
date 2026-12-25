import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Sparkle, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "geslaagd": passed (you did it well enough) — Jada, laughing, holds up her certificate (a sheet with lines and
  // a red seal with ribbons), a big green tick badge beside her and yellow sparkles.
  'w.geslaagd': () => (
    <g>
      {/* The certificate, held up by its lower edge between thumb and index finger (pose "pinch"), her
          arm from the shoulder (6 December 2026) */}
      <Bust who="jada" x={44} y={120} scale={0.66} expr="joy" squint reach={[{ side: 'r', pose: 'pinch', x: 67.7, y: 91.6, rotate: 8, scale: 0.64, elbow: [80, 122], hold: (
        <g transform="rotate(8 86 46)">
          <rect x="66" y="22" width="40" height="50" rx="3" fill={PAL.paperShade} transform="translate(2 3)" />
          <rect x="66" y="22" width="40" height="50" rx="3" fill={PAL.paper} />
          <path d="M73 32H99M73 40H99M73 48H91" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M88 60L84 72L88 70L91 74L92 62Z" fill={PAL.redShade} />
          <circle cx="90" cy="59" r="6" fill={PAL.red} />
        </g>
      ) }]} />
      <Tick x={24} y={30} r={15} color={PAL.ok} shade={PAL.okShade} />
      <Sparkle x={58} y={16} r={6} />
      <Sparkle x={112} y={84} r={5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
