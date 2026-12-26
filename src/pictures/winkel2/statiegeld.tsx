import { legeflessen } from '../echt/vierentwintigste';
import { Munt } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "het statiegeld": the deposit (money back for an empty bottle or can) — an empty green bottle and an
  // empty can on the left, a big gold coin on the right, a blue arrow curving from the bottle to the coin.
  // On the intro card the coin comes out of the bottle and along the arrow to its place: once.
  'w.statiegeld': () => (
    <g strokeLinejoin="round">
      {legeflessen()}
      {/* The way of the money back */}
      <CurveArrow from={[30, 30]} to={[66, 26]} bend={14} color={PAL.sky} width={7} head={12} />
      {/* The coin */}
      <Move kind="from" dx={-56} dy={10} once>
        <Munt x={88} y={68} r={20} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
