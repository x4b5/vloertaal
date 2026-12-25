import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shine } from '../kit';
import { Figure } from '../bust';
import { Handje } from '../leven/lijf';

/** Where each carrier's near hand is, in the 120 box (worked out from the Figure arms below). */
const S = 0.8;
const Y = 104;
const ARM: [[number, number], [number, number]] = [[9, -58], [15, -49]];
const hand = (x: number): [number, number] => [x + ARM[1][0] * S, Y + ARM[1][1] * S];

export default {
  // "de samenwerking": working together — Bram and Amina carry one long plank together, one at each
  // end, walking the same way: neither could carry it alone. (Not "geholpen": there two face each
  // other over one box.) A memory picture ('hook').
  'w.samenwerking': () => {
    const [bx, by] = hand(30);
    const [ax, ay] = hand(84);
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <Ground cx={60} cy={105} rx={54} ry={4} />
        <Figure who="bram" x={30} y={Y} s={S} step={0.6} expr="pleased" gaze={[1, 0]} near={ARM} far={[[-6, -58], [-2, -48]]} />
        <Figure who="amina" x={84} y={Y} s={S} step={0.6} expr="pleased" gaze={[-0.6, 0]} near={ARM} far={[[-6, -58], [-2, -48]]} />
        {/* The long plank, resting in their hands */}
        <rect x="6" y={by - 4} width="110" height="8" rx="1.2" fill={PAL.woodShade} />
        <rect x="6" y={by - 4} width="110" height="5" rx="1.2" fill={PAL.wood} />
        <path d={`M8 ${by - 4}V${by + 4}M114 ${by - 4}V${by + 4}`} stroke={PAL.cardDark} strokeWidth="1.4" />
        <Shine d={`M14 ${by - 2.4}H40`} width={1.8} opacity={0.45} />
        {/* The hands round the plank: the back of the hand over it, the fingers under it */}
        <Handje at={[bx, by - 3.4]} dir={0} skin={SKIN.bram[0]} shade={SKIN.bram[1]} grip />
        <Handje at={[ax, ay - 3.4]} dir={0} skin={SKIN.amina[0]} shade={SKIN.amina[1]} grip />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
