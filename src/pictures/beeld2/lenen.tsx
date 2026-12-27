import { tafelvlak } from '../echt/aantafel';
import { Armen, Plaats, Rusthand, Tafelarm } from '../echt/tafelmens';
import { Bust } from '../bust';
import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, SKIN } from '../kit';
import { Coin } from './lening';

export default {
  // "lenen": to borrow, to lend — two open hands, palm up, from the two sides: the left one holds a few
  // coins, one coin is on its way along the arrow to the other hand. Both directions of the word (borrow
  // and lend) are the same scene, seen from either hand. A memory picture ('hook'); de lening is the
  // agreement with the coins, uitbetalen the coins falling into one hand.
  'w.lenen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <CurveArrow from={[44, 27]} to={[78, 28]} bend={12} color={PAL.sky} width={4.500} head={8} />
      <Coin cx={60} cy={17} r={8} />
      <Plaats who="henk" x={29} y={86}>
        <Bust who="henk" x={29} y={86} scale={0.56} bold expr="pleased" gaze={[1, 0.6]} />
      </Plaats>
      <Plaats who="amina" x={91} y={86}>
        <Bust who="amina" x={91} y={86} scale={0.56} bold expr="pleased" flip />
      </Plaats>
      {tafelvlak()}
      <Armen who="henk" x={29} y={86} wat="l" />
      <Armen who="amina" x={91} y={86} wat="r" sleeve={[PAL.green, PAL.greenShade]} />
      {/* He pushes the money over to her, her hand lies ready */}
      <g transform="translate(30.500 48.500) scale(.6)"><MuntStapel cx={50} base={94} n={2} rx={11} /></g>
      <Rusthand x={46.500} y={95.500} s={0.34} rotate={40} skin={SKIN.henk} />
      <Tafelarm who="henk" x={29} y={86} scale={0.56} side="r" elbow={[43.500, 87]} to={[46, 95]} />
      <Rusthand x={74.500} y={95.500} s={0.34} rotate={-40} mirror skin={SKIN.amina} />
      <Tafelarm who="amina" x={91} y={86} scale={0.56} side="l" elbow={[77.500, 87]} to={[75, 95]} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
