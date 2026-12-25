import { grasGat, aardhoop, plantje, gatRand } from '../echt/huisspul';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Hand, Move, PAL, SKIN } from '../kit';

export default {
  // "planten": to plant — a hand lowers a young plant with its ball of soil into a hole in the grass, a
  // heap of dug soil beside it and a blue arrow down.
  // Once on the intro card: the hand lowers the plant into the hole (it is put in once).
  'w.planten': () => (
    <g>
      {grasGat()}
      {aardhoop()}
      <Arrow from={[96, 26]} to={[96, 62]} color={PAL.sky} width={7} head={12} />
      <Move kind="from" dy={-26} once>
        {plantje()}
        <Hand pose="grip" x={40} y={66} rotate={90} scale={0.8} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={66} />
      </Move>
      {gatRand()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
