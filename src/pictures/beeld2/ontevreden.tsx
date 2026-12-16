import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "ontevreden": not happy, dissatisfied — the customer of "klagen" (Amina), disappointed (not
  // angry), holds out a thumb down. A memory picture ('hook').
  'w.ontevreden': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="amina" x={46} y={124} scale={0.78} expr="disappointed" bold
        reach={[{ side: 'r', pose: 'thumb', x: 99, y: 70, rotate: 180, scale: 0.66, elbow: [84, 84] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
