import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Box } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "oplossen": to solve, to sort out — the template of "het misverstand" (w.misverstand, the same
  // lesson): Bram left, Henk right, a bubble each. There Bram means a box and Henk hears tools, with a
  // red cross between them. Here only the meaning changes: Henk's bubble now holds the same box, and
  // the blue "done" tick of the Gesprek family stands where the cross was: they sorted it out. A
  // memory picture ('hook').
  'w.oplossen': () => (
    <g>
      <Bust who="henk" x={98} y={134} scale={0.68} flip bold expr="pleased" />
      <Bust who="bram" x={22} y={134} scale={0.68} bold talk expr="pleased" />
      <g transform="translate(6 0) scale(0.85)">
        <Bubble x={4} y={8} w={46} h={40} naar={[33.6, 109.1, 38.4]} zak={7.5}>
          <g transform="translate(-2 -6)">
            <Box x={14} y={28} w={22} h={18} depth={8} />
          </g>
        </Bubble>
      </g>
      <g transform="translate(12 0) scale(0.85)">
        <Bubble x={70} y={8} w={46} h={40} naar={[86.4, 110, 81.6]} zak={20.5}>
          <g transform="translate(64 -6)">
            <Box x={14} y={28} w={22} h={18} depth={8} />
          </g>
        </Bubble>
      </g>
      <g transform="translate(9 0) scale(0.85)">
        <Tick x={60} y={30} r={10} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
