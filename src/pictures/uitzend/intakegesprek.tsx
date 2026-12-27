import { Armen, Plaats, Tafelarm } from '../echt/tafelmens';
import { tafelblad, tafelvlak } from '../echt/aantafel';
import { WritingHand } from '../handwerk';
import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { PAL, SKIN } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "het intakegesprek": the intake interview (the first talk at the agency) — Amina of the agency
  // (left) and Bram (right) face each other across the desk; she asks (a speech bubble), and on the
  // desk between them lies the form she fills in, with a pen.
  'w.intakegesprek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="amina" x={31} k={0.56}>
        <Bust who="amina" x={31} y={84} scale={0.56} expr="pleased" talk bold />
      </Plaats>
      <Plaats who="bram" x={89} k={0.56}>
        <Bust who="bram" x={89} y={84} scale={0.56} bare trui={[PAL.blue, PAL.blueShade]} emotion="serious" gaze={[0.6, 1]} look="l" bold />
      </Plaats>
      <Bubble x={42} y={2} w={34} h={20} naar={[43, 52, 52]}>
        <Dots cx={59} cy={12} gap={8} r={2.8} />
      </Bubble>
      {tafelvlak()}
      <Armen who="amina" x={31} k={0.56} sleeve={[PAL.green, PAL.greenShade]} />
      <g transform="translate(80 108) scale(0.95)">{tafelblad()}</g>
      <Armen who="bram" x={89} wat="l" sleeve={[PAL.blue, PAL.blueShade]} />
      <WritingHand x={83} y={107} scale={0.36} rotate={-24} skin={SKIN.bram} arm={0} />
      <Tafelarm who="bram" x={89} y={84} scale={0.56} side="r" elbow={[110, 93]} to={[98.500, 103]} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
