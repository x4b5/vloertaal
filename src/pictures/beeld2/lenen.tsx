import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Hand, PAL, SKIN } from '../kit';
import { Coin } from './lening';

export default {
  // "lenen": to borrow, to lend — two open hands, palm up, from the two sides: the left one holds a few
  // coins, one coin is on its way along the arrow to the other hand. Both directions of the word (borrow
  // and lend) are the same scene, seen from either hand. A memory picture ('hook'); de lening is the
  // agreement with the coins, uitbetalen the coins falling into one hand.
  'w.lenen': () => (
    <g>
      <CurveArrow from={[32, 46]} to={[90, 48]} bend={22} color={PAL.sky} width={6} head={10} />
      <Coin cx={60} cy={34} r={11} />
      <Hand pose="side" x={4} y={84} rotate={90} scale={1} skin={SKIN.henk} sleeve={[PAL.green, PAL.greenShade]} arm={20} mirror />
      <MuntStapel cx={34} base={76} n={2} rx={11} />
      <Hand pose="side" x={116} y={84} rotate={-90} scale={1} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} arm={20} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
