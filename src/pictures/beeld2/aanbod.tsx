import { Armen, Plaats } from '../echt/tafelmens';
import { tafelvlak } from '../echt/aantafel';
import { JobCard } from '../gedeeld';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Hand, SKIN } from '../kit';

export default {
  // "het aanbod": the offer (they offer you the job) — across the table Henk holds out the job card
  // of "de baan" (the sheet with the hard hat), and Jada, smiling, reaches out to take it. A memory
  // picture ('hook'): "de baan" is Jada with the card in a bubble; here it is handed over.
  'w.aanbod': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="jada" x={29} k={0.56}>
        <Bust who="jada" x={29} y={84} scale={0.56} emotion="proud" bold reach={[
          { side: 'r', pose: 'vel', x: 52, y: 71.5, rotate: 4, scale: 0.42, elbow: [53, 84] },
        ]} />
      </Plaats>
      <Plaats who="henk" x={91} k={0.56}>
        <Bust who="henk" x={91} y={84} scale={0.56} expr="pleased" talk flip bold reach={[
          { side: 'l', pose: 'vel', x: 71, y: 72, rotate: -8, scale: 0.46, mirror: true, elbow: [71, 90], keep: true, hold: <JobCard x={49} y={30} s={0.95} /> },
        ]} />
      </Plaats>
      {/* Her thumb over the sheet: she takes it over */}
      <Hand pose="velduim" x={52} y={71.5} rotate={4} scale={0.47} skin={SKIN.jada} />
      {tafelvlak()}
      <Armen who="jada" x={29} k={0.56} wat="l" />
      <Armen who="henk" x={91} k={0.56} wat="r" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
