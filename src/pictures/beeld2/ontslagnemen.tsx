import { Envelope } from '../gedeeld';
import type { JSX } from 'react';
import { tafelvlak } from '../echt/aantafel';
import { Armen, Plaats } from '../echt/tafelmens';
import { Bust } from '../bust';

export default {
  // "ontslag nemen": to quit your job — Bram himself hands his letter (an envelope) to Henk, the boss,
  // behind his desk: he stops, it is his own step. A memory picture ('hook'): "het ontslag" (another
  // lesson) is the box with your things going out of the door.
  'w.ontslagnemen': () => (
    <g>
      <Plaats who="henk" x={90} k={0.6} y={82}>
        <Bust who="henk" x={90} y={82} scale={0.6} expr="thinking" flip />
      </Plaats>
      {tafelvlak()}
      <Armen who="henk" x={90} k={0.6} y={82} />
      <Bust who="bram" x={30} y={122} scale={0.7} expr="neutral" reach={[{ side: 'r', pose: 'vel', x: 62, y: 110, rotate: 14, scale: 0.56, elbow: [58, 126], keep: true, hold: (
        <Envelope x={53} y={73} w={28} h={20} rot={-4} />
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
