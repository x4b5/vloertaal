import { mokBlauw, mokWit, tafelvlak } from '../echt/aantafel';
import { Armen, Plaats } from '../echt/tafelmens';
import { openHuisBlauw } from '../echt/gebouwen';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "de huisgenoot": the housemate (a person who lives in the same house) — Bram and Jada side by side,
  // together under one roof (a big clay roof with a chimney over both of them).
  'w.huisgenoot': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The house, open at the front: one roof over both, coffee at their kitchen table */}
      {openHuisBlauw()}
      <g transform="translate(18.600 23.500) scale(.69)">
        <Plaats who="bram" x={31} kleur={PAL.red}>
          <Bust who="bram" bare trui={[PAL.red, PAL.redShade]} x={31} y={84} scale={0.56} expr="pleased" bold />
        </Plaats>
        <Plaats who="jada" x={89}>
          <Bust who="jada" x={89} y={84} scale={0.56} expr="pleased" flip bold />
        </Plaats>
        {tafelvlak()}
        <Armen who="bram" x={31} mok={mokWit()} sleeve={[PAL.red, PAL.redShade]} />
        <Armen who="jada" x={89} mok={mokBlauw()} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
