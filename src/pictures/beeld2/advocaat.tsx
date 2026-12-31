import { Armen, Romp } from '../echt/tafelmens';
import { leuning, tafelblad, tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "de advocaat": the lawyer — a man in a suit (the stranger: not one of the cast) at his desk with the papers,
  // beside Bram, who needs his help. A memory picture ('hook'): "de agent" and "de rechter" of the same
  // lesson are the same stranger in a uniform or a gown; here he is in his suit at his desk.
  'w.advocaat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(31 51) scale(0.88)">{leuning()}</g>
      <g transform="translate(89 51) scale(0.88)">{leuning()}</g>
      <Romp who="bram" x={31} y={84} scale={0.56} />
      <Romp who="bram" x={89} y={84} scale={0.56} kleur={PAL.slate} />
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={31} y={84} scale={0.56} expr="thinking" bold />
      <StrangerBust x={89} y={84} scale={0.56} />
      {tafelvlak()}
      {/* The papers of the case lie between them */}
      <g transform="translate(60 109) scale(.9)">{tafelblad()}</g>
      <Armen who="bram" x={31} sleeve={[PAL.blue, PAL.blueShade]} />
      <Armen who="bram" x={89} sleeve={[PAL.slate, PAL.slateDark]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
