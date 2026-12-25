import { Voorkant } from '../zitten';
import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { PAL, Shine } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

/** A coffee cup on the table, its bottom centred on (x, y); `flip` turns the handle to the left. */
function Cup({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M6 -9Q11 -9 10.4 -5Q10 -2 5 -3" fill="none" stroke={PAL.paperShade} strokeWidth="2.4" strokeLinecap="round" transform={flip ? 'scale(-1 1)' : undefined} />
      <path d="M-7 -11H7V-2Q7 0 5 0H-5Q-7 0 -7 -2Z" fill={PAL.white} />
      <path d="M3 -11H7V-2Q7 0 5 0H3Z" fill={PAL.paperShade} />
      <ellipse cx="0" cy="-11" rx="7" ry="1.8" fill={PAL.brown} />
    </g>
  );
}

export default {
  // "de praattafel" (Belgium): a group where you practise speaking Dutch — the literal table: Amina
  // and Bram at one table with a coffee each, both talking (a bubble each). A memory picture
  // ('hook'): "oefenen" and "luisteren" are words of the same lesson.
  'be.w.taalhuis': () => (
    <g>
      <Bubble x={10} y={12} w={44} h={26} naar={[44.2, 67.4, 44]}>
        <Dots cx={32} cy={25} gap={10} r={3.6} />
      </Bubble>
      <Bubble x={66} y={12} w={44} h={26} naar={[75.8, 67.4, 76]}>
        <Dots cx={88} cy={25} gap={10} r={3.6} />
      </Bubble>
      <Bust who="amina" x={34} y={98} scale={0.5} bold talk expr="pleased" />
      <Bust who="bram" x={86} y={98} scale={0.5} bold talk expr="pleased" flip />
      {/* The table */}
      <Voorkant x0={12} x1={108} y={94} floor={109} />
      <rect x="8" y="88" width="104" height="10" rx="2" fill={PAL.cardShade} />
      <rect x="8" y="84" width="104" height="8" rx="2" fill={PAL.card} />
      <Shine d="M14 86H32" width={2.4} opacity={0.5} />
      <Cup x={46} y={86} />
      <Cup x={76} y={86} flip />
    </g>
  ),
} as Record<string, () => JSX.Element>;
