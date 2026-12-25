import { monsterBand, monsterPot, monsterZak } from '../echt/fabriek';
import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Move, PAL } from '../kit';

export default {
  // "het monster": the sample — a row of identical orange jars on a short belt, one place empty;
  // that jar goes up out of the gap (a small blue arrow) in a clear zip bag with a green tag.
  // On the intro card: the jar goes up out of the gap into the bag, once and slowly (one jar is taken: it happens once).
  'w.monster': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {monsterBand()}
      <Arrow from={[69, 82]} to={[68, 56]} color={PAL.sky} width={5} head={10} />
      <Move kind="from" dx={0} dy={40} once>{monsterPot()}</Move>
      {monsterZak()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
