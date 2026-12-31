import { Armen, Plaats } from '../echt/tafelmens';
import { tafelblad, tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "onderhandelen": to negotiate — Bram (for the workers) and the director (the man in the suit of "de
  // ondernemingsraad") across a table with a paper between them; two arrows go back and forth: they talk
  // until both agree.
  'w.onderhandelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="bram" x={29} k={0.56}>
        <Bust who="bram" x={29} y={84} scale={0.56} expr="thinking" talk bold />
      </Plaats>
      <Plaats who="bram" x={91} k={0.56} kleur={PAL.slate}>
        <StrangerBust x={91} y={84} scale={0.56} flip />
      </Plaats>
      <g transform="translate(24 -9) scale(0.6)">
        <CurveArrow from={[40, 34]} to={[80, 34]} bend={12} color={PAL.sky} width={6} head={10} />
        <CurveArrow from={[80, 52]} to={[40, 52]} bend={12} color={PAL.orange} width={6} head={10} />
      </g>
      {tafelvlak()}
      <g transform="translate(60 107) scale(0.8)">{tafelblad()}</g>
      <Armen who="bram" x={29} k={0.56} />
      <Armen who="bram" x={91} k={0.56} sleeve={[PAL.slate, PAL.slateDark]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
