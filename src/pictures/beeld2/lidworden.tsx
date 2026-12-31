import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "lid worden": to join, to become a member — three colleagues stand together in a round (the group);
  // Bram, on the left, steps into it (the arrow), and they welcome him.
  'w.lidworden': () => (
    <g>
      <circle cx="76" cy="70" r="40" fill={PAL.ice} opacity=".6" />
      <Bust who="amina" x={63} y={84} scale={0.37} expr="pleased" bold />
      <Bust who="henk" x={92} y={84} scale={0.37} expr="pleased" flip bold />
      <Bust who="jada" x={78} y={109} scale={0.39} expr="pleased" flip bold />
      <Bust who="bram" x={27} y={120} scale={0.5} expr="pleased" bold />
      <Arrow from={[8, 44]} to={[50, 44]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
