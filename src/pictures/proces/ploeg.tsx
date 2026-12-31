import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

export default {
  // "de ploeg": the shift team — the four of the cast as one group, in depth (a back row a little higher
  // up, two in front), each in their own work clothes: Henk's navy jacket and Jada's dungarees behind,
  // Amina's green fleece and Bram's hi-vis vest in front. The kit's Bust (the cast's own head and clothes).
  'w.ploeg': () => (
    <g>
      <path d="M34 100H60V124H34Z" fill={PAL.navy} />
      <path d="M56 100H84V124H56Z" fill={PAL.blue} />
      <Bust who="henk" x={47} y={105} scale={0.6} expr="pleased" bold />
      <Bust who="jada" x={72} y={105} scale={0.6} expr="pleased" bold flip />
      {/* In front, a little lower: their shoulders cover where the back row ends */}
      <Bust who="amina" x={25} y={124} scale={0.58} expr="pleased" bold />
      <Bust who="bram" x={95} y={124} scale={0.58} expr="pleased" bold flip />
    </g>
  ),
} as Record<string, () => JSX.Element>;
