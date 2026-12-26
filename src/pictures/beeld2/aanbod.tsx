import { JobCard } from '../gedeeld';
import { Blad, Voorkant } from '../zitten';
import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "het aanbod": the offer (they offer you the job) — across the table Henk holds out the job card
  // of "de baan" (the sheet with the hard hat), and Jada, smiling, reaches out to take it. A memory
  // picture ('hook'): "de baan" is Jada with the card in a bubble; here it is handed over.
  'w.aanbod': () => (
    <g strokeLinecap="round" strokeLinejoin="round" transform="translate(-13 -25) scale(1.22)">
      <Bust who="jada" x={28} y={106} scale={0.54} emotion="proud" bold reach={[
        { side: 'r', pose: 'pinch', x: 53, y: 84, rotate: 34, scale: 0.4, elbow: [44, 95] },
      ]} />
      <Bust who="henk" x={92} y={106} scale={0.54} expr="pleased" talk flip bold reach={[
        { side: 'l', pose: 'hold', x: 70, y: 84, rotate: -14, scale: 0.42, mirror: true, elbow: [80, 100], keep: true, hold: <JobCard x={48} y={42} s={0.95} /> },
      ]} />
      {/* The table */}
      <Voorkant x0={11} x1={109} y={102} floor={112} />
      <Blad x0={6} x1={114} y={99} h={3.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
