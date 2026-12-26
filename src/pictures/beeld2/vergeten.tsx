import { List } from '../gedeeld';
import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** Jada's scale, and a point of her bust's box on the card (her middle at x 34). */
const K = 0.76;
const at = (bx: number) => 34 + (bx - 60) * K;

export default {
  // "vergeten": to forget — Jada puts her hand to her forehead: oh no! On the checklist of "de
  // checklist" one job in the middle has no tick: she forgot it. The template of "overdoen" (the
  // same Jada and list). A memory picture ('hook').
  'w.vergeten': () => (
    <g>
      <Bust
        who="jada"
        x={34}
        y={134}
        scale={0.76}
        bold
        emotion="worried"
        reach={[{ side: 'l', pose: 'side', x: at(34), y: 134 - 83 * K, rotate: 72, mirror: true, scale: 0.8 * K, elbow: [at(22), 134 - 30 * K] }]}
      />
      <List mid="empty" />
      <ExclaimMark x={24} y={30} size={24} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
