import type { JSX } from 'react';
import { Box, Ground, PAL } from '../kit';
import { Bust } from '../bust';

/** A magnifying glass: the lens centred on (cx, cy), radius r, the handle to the bottom right. */
function Magnifier({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const k = r * 0.707;
  return (
    <g strokeLinecap="round">
      <path d={`M${cx + k + 2} ${cy + k + 2}L${cx + k + 16} ${cy + k + 16}`} stroke={PAL.slateDark} strokeWidth="8" />
      <path d={`M${cx + k + 2} ${cy + k + 2}L${cx + k + 15} ${cy + k + 15}`} stroke={PAL.slate} strokeWidth="6" />
      <circle cx={cx} cy={cy} r={r} fill="#e3f5ff" opacity=".55" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.slate} strokeWidth="4.4" />
      <path d={`M${cx - r * 0.6} ${cy - r * 0.25}A${r * 0.65} ${r * 0.65} 0 0 1 ${cx - r * 0.2} ${cy - r * 0.62}`} fill="none" stroke={PAL.white} strokeWidth="2.6" opacity=".8" />
    </g>
  );
}

export default {
  // "nakijken": to check (look at the work again) — the work is done (a packed box), and Henk looks
  // it over once more through a magnifying glass. A memory picture ('hook').
  'w.nakijken': () => (
    <g>
      <Ground cx={36} cy={106} rx={30} ry={4} />
      <Box x={10} y={62} w={44} h={42} depth={12} label />
      <Bust who="henk" x={88} y={128} scale={0.6} bold expr="thinking" flip reach={[{ side: 'l', mirror: true, pose: 'hold', x: 65.5, y: 76, rotate: -45, scale: 0.46, elbow: [74, 106], keep: true, hold: <Magnifier cx={40} cy={52} r={16} /> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
