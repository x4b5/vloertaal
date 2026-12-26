import type { JSX } from 'react';
import { JAS, TRUI } from '../leven/vreemde';
import { PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "de menigte": the crowd — many people close together: in front Jada, Amina and Henk, behind them
  // Bram and two strangers, and at the back a third row of faces.
  'w.menigte': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Each row fills the gaps of the one in front, whose shoulders cover where it ends */}
      <Bust who="jada" x={46} y={96} scale={0.38} expr="neutral" trui={[PAL.purple, PAL.purpleShade]} />
      <Bust who="henk" x={74} y={96} scale={0.38} bare flip trui={[PAL.green, PAL.greenShade]} />
      <StrangerBust x={32} y={110} scale={0.42} trui={TRUI} />
      <Bust who="bram" x={60} y={109} scale={0.42} expr="neutral" />
      <Bust who="bram" x={88} y={110} scale={0.42} bare flip trui={JAS} />
      <Bust who="henk" x={102} y={124} scale={0.46} expr="neutral" flip />
      <Bust who="jada" x={18} y={124} scale={0.46} expr="pleased" />
      <Bust who="amina" x={46} y={125} scale={0.46} expr="pleased" />
      <StrangerBust x={74} y={125} scale={0.46} expr="neutral" trui={[PAL.orange, PAL.orangeShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
