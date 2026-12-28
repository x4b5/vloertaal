import { List } from '../gedeeld';
import type { JSX } from 'react';
import { ExclaimMark } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';

/** Jada's scale, and a point of her bust's box on the card (her middle at x 31). */
const K = 0.66;
const at = (bx: number) => 31.4 + (bx - 60) * K;

export default {
  // "vergeten": to forget — Jada puts her hand to her forehead: oh no! On the checklist of "de
  // checklist" one job in the middle has no tick: she forgot it. The template of "overdoen" (the
  // same Jada and list). A memory picture ('hook').
  'w.vergeten': () => (
    <g>
      <Bust
        who="jada"
        x={31.4}
        y={126}
        scale={K}
        bold
        emotion="worried"
        reach={[{ side: 'l', pose: 'side', x: at(31), y: 126 - 78.5 * K, rotate: 76, scale: 0.8 * K, elbow: [at(20), 126 - 50 * K] }]}
      />
      <List mid="empty" />
      <ExclaimMark x={24} y={30} size={24} color={PAL.red} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
