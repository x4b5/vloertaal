import { Armen, Plaats } from '../echt/tafelmens';
import { mokRood, mokWit, tafelvlak } from '../echt/aantafel';
import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "de praattafel" (Belgium): a group where you practise speaking Dutch — the literal table: Amina
  // and Bram at one table with a coffee each, both talking (a bubble each). A memory picture
  // ('hook'): "oefenen" and "luisteren" are words of the same lesson.
  'be.w.taalhuis': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bubble x={30} y={2} w={28} h={16} naar={[45, 50, 49]}>
        <Dots cx={44} cy={10} gap={7} r={2.4} />
      </Bubble>
      <Bubble x={63} y={2} w={28} h={16} naar={[74, 50, 71]}>
        <Dots cx={77} cy={10} gap={7} r={2.4} />
      </Bubble>
      <Plaats who="amina" x={31} k={0.56}>
        <Bust who="amina" x={31} y={84} scale={0.56} bold talk expr="pleased" />
      </Plaats>
      <Plaats who="bram" x={89} k={0.56}>
        <Bust who="bram" x={89} y={84} scale={0.56} bold talk expr="pleased" bare trui={[PAL.blue, PAL.blueShade]} flip />
      </Plaats>
      {tafelvlak()}
      <Armen who="amina" x={31} k={0.56} sleeve={[PAL.green, PAL.greenShade]} mok={mokWit()} />
      <Armen who="bram" x={89} k={0.56} sleeve={[PAL.blue, PAL.blueShade]} mok={mokRood()} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
