import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';
import { Bust } from '../bust';
import { BustBody } from '../bustBody';
import { VreemdeKop } from '../leven/vreemde';

export default {
  // "wegwijzen": to show someone the way — a new colleague on the site (a hard hat and a vest as well: the owner,
  // 23 December 2026) asks Bram the way; he points it out, the elbow a little bent, and both look there. A blue arrow goes on from his hand.
  // On the intro card the arrow goes on from his hand.
  'w.wegwijzen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <BustBody who="bram" x={20} y={122} scale={0.58} look="r" kop={(look) => <VreemdeKop look={look} expr="neutral" helm />} />
      <Bust who="bram" x={54} y={122} scale={0.68} look="r" expr="pleased" reach={[{ side: 'r', pose: 'press', x: 92, y: 80, rotate: 70, scale: 0.46, elbow: [84, 101] }]} />
      <Move kind="grow" once><Arrow from={[82, 40]} to={[116, 40]} color={PAL.sky} width={6} head={11} /></Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
