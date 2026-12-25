import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** A red round badge with a white "!" (the urgent sign), its middle at (cx, cy). */
function Urgent({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 3} r={r} fill={PAL.redShade} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.red} />
      <path d={`M${cx} ${cy - r * 0.52}V${cy + r * 0.12}`} stroke={PAL.white} strokeWidth={r * 0.26} strokeLinecap="round" />
      <circle cx={cx} cy={cy + r * 0.48} r={r * 0.15} fill={PAL.white} />
    </g>
  );
}

export default {
  // "spoed": urgent — Bram calls the doctor, his phone at his ear, worried, talking; a red "!" by the
  // phone: "Het heeft spoed." (The person calling of "bellen", with the alarm of the call.)
  'w.spoed': () => (
    <g>
      <Bust who="bram" look="l" x={48} y={126} scale={0.8} emotion="worried" talk bold reach={[{ side: 'r', pose: 'bel', x: 75.6, y: 94, rotate: 2, scale: 0.72, elbow: [92, 123] }]} />
      <Urgent cx={95} cy={28} r={17} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
