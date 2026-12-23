import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { HardHat } from '../gear';
import { Bust } from '../bust';

/** The job card of "de werkzoekende", "werkloos" and "de baan": a sheet with the hard hat on top and
 *  two lines; (x, y) = top left, 28 x 32 at s 1. */
function JobCard({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="0" y="3" width="28" height="32" rx="2" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[32, 16, 8, 32]}>
        <rect x="0" y="0" width="28" height="32" rx="2" fill={PAL.paper} />
      </Shade>
      <HardHat x={14} y={16} s={0.22} />
      <path d="M6 23h16M6 28h11" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "het aanbod": the offer (they offer you the job) — across the table Henk holds out the job card
  // of "de baan" (the sheet with the hard hat), and Jada, smiling, reaches out to take it. A memory
  // picture ('hook'): "de baan" is Jada with the card in a bubble; here it is handed over.
  'w.aanbod': () => (
    <g strokeLinecap="round" strokeLinejoin="round" transform="translate(-13.2 -24.64) scale(1.22)">
      <Bust who="jada" x={28} y={106} scale={0.54} emotion="proud" bold reach={[
        { side: 'r', pose: 'pinch', x: 50, y: 80, rotate: 30, scale: 0.4, elbow: [44, 100] },
      ]} />
      <Bust who="henk" x={92} y={106} scale={0.54} expr="pleased" talk flip bold reach={[
        { side: 'l', pose: 'hold', x: 70, y: 84, rotate: -14, scale: 0.42, mirror: true, elbow: [80, 100], keep: true, hold: <JobCard x={48} y={42} s={0.95} /> },
      ]} />
      {/* The table */}
      <rect x="14" y="102" width="7" height="10" rx="2" fill={PAL.cardDark} />
      <rect x="99" y="102" width="7" height="10" rx="2" fill={PAL.cardDark} />
      <rect x="6" y="98" width="108" height="8" rx="3" fill={PAL.wood} />
      <rect x="6" y="98" width="108" height="3" rx="1.5" fill={PAL.card} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
