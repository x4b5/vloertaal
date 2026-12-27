import { leuning, Mouwarm, tafelblad, tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "de advocaat": the lawyer — a man in a suit (the stranger: not one of the cast) at his desk with the papers,
  // beside Bram, who needs his help. A memory picture ('hook'): "de agent" and "de rechter" of the same
  // lesson are the same stranger in a uniform or a gown; here he is in his suit at his desk.
  'w.advocaat': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(31 62) scale(0.88)">{leuning()}</g>
      <g transform="translate(89 62) scale(0.88)">{leuning()}</g>
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={31} y={98} scale={0.56} expr="thinking" bold />
      <StrangerBust x={89} y={98} scale={0.56} />
      {tafelvlak()}
      {/* The papers of the case; the lawyer shows Bram the place */}
      <g transform="translate(62 104) scale(1.15)">{tafelblad()}</g>
      <Mouwarm from={[14.5, 84]} elbow={[6, 99]} to={[21, 103]} w={11} pose="side" rotate={84} scale={0.36} mirror skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      <Mouwarm from={[47.5, 84]} elbow={[56, 99]} to={[41, 104]} w={11} pose="side" rotate={-84} scale={0.36} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      <Mouwarm from={[105.5, 84]} elbow={[114, 100]} to={[82, 103]} w={11} pose="press" rotate={-84} scale={0.36} skin={SKIN.bram} sleeve={[PAL.slate, PAL.slateDark]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
