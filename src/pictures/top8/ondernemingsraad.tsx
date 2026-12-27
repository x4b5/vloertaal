import { Armen, Plaats } from '../echt/tafelmens';
import { tafelblad, tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "de ondernemingsraad": the works council (the OR: colleagues chosen to talk with the director) — three
  // colleagues (Amina, Bram, Jada) side by side at one end of a table; across the table, on the right, the
  // director in a dark suit and tie (not one of the cast), a little apart from them.
  'w.ondernemingsraad': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="amina" x={14} k={0.42}>
        <Bust who="amina" x={14} y={84} scale={0.42} expr="neutral" bold />
      </Plaats>
      <Plaats who="jada" x={72} k={0.42}>
        <Bust who="jada" x={72} y={84} scale={0.42} expr="neutral" bold />
      </Plaats>
      <Plaats who="bram" x={43} k={0.42}>
        <Bust who="bram" x={43} y={84} scale={0.42} expr="neutral" bold />
      </Plaats>
      <Plaats who="bram" x={105} k={0.42} kleur={PAL.slate}>
        <StrangerBust x={105} y={84} scale={0.42} flip />
      </Plaats>
      {tafelvlak()}
      <g transform="translate(29 109) scale(0.6)">{tafelblad()}</g>
      <g transform="translate(92 109) scale(0.6)">{tafelblad()}</g>
      <Armen who="amina" x={14} k={0.42} sleeve={[PAL.green, PAL.greenShade]} />
      <Armen who="jada" x={72} k={0.42} />
      <Armen who="bram" x={43} k={0.42} />
      <Armen who="bram" x={105} k={0.42} sleeve={[PAL.slate, PAL.slateDark]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
