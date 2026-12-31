import { tafelvlak } from '../echt/aantafel';
import { Armen, Plaats } from '../echt/tafelmens';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { BeTownHall } from './be-burgemeester';

export default {
  // "de gemeenteraad" (Belgium): the municipal council. This is the Dutch drawing (beeld2/gemeenteraad.tsx)
  // with the Belgian town hall of "het gemeentehuis" behind it. The Dutch town hall flies the Dutch flag.
  // In front are three people of the town side by side at one long table. A memory picture ('hook'):
  // "de burgemeester" is the same town hall with one man on his own.
  'be.w.gemeenteraad': () => (
    <g>
      <BeTownHall />
      <g transform="translate(0 13)">
        <Plaats who="amina" x={21} k={0.46} y={85}><Bust who="amina" x={21} y={85} scale={0.46} expr="neutral" bold /></Plaats>
        <Plaats who="jada" x={99} k={0.46} y={85}><Bust who="jada" x={99} y={85} scale={0.46} expr="neutral" bold /></Plaats>
        <Plaats who="henk" x={60} k={0.46} y={85}><Bust who="henk" x={60} y={85} scale={0.46} expr="neutral" bold /></Plaats>
        {tafelvlak()}
        <Armen who="amina" x={21} k={0.46} y={85} />
        <Armen who="jada" x={99} k={0.46} y={85} />
        <Armen who="henk" x={60} k={0.46} y={85} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
