import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "de ploeg": the shift team — the four of the cast as one group, in depth (a back row a little higher
  // up, two in front), each in their own work clothes: Henk's navy jacket and Jada's dungarees behind,
  // Amina's green fleece and Bram's hi-vis vest in front. The kit's Bust (the cast's own head and clothes).
  'w.ploeg': () => (
    <g>
      <Bust who="henk" x={33} y={83} scale={0.52} expr="pleased" bold />
      <Bust who="jada" x={87} y={83} scale={0.52} expr="pleased" bold flip />
      <Bust who="amina" x={44} y={116} scale={0.64} expr="pleased" bold />
      <Bust who="bram" x={76} y={116} scale={0.64} expr="pleased" bold flip />
    </g>
  ),
} as Record<string, () => JSX.Element>;
