import { Bust } from '../bust';
import { SKIN } from '../kit';
import { Hand } from '../kit';
import { Move } from '../kit';
import { Arrow } from '../kitMeer';
import { pretneus } from '../echt/magazijnwagens';
import { pretbeugel } from '../echt/magazijnwagens';
import { pretstoel } from '../echt/magazijnwagens';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "de beugel": the safety bar of a ride — the red ride car of "de attractie" from the side, on its
  // blue track, facing right: Jada sits in it, and the yellow padded lap bar has come down from its
  // hinge at the front of the car onto her lap, her hands on it. A curved arrow: it comes down.
  'w.beugel': () => (
    <g>
      {pretstoel()}
      <Bust who="jada" x={60} y={98} scale={0.72} expr="pleased" />
      <Move kind="from" dy={-22}>
        {pretbeugel()}
        {/* Her hands on the bar */}
        <Hand pose="grip" x={44} y={84} rotate={12} scale={0.5} skin={SKIN.jada} arm={0} />
        <Hand pose="grip" x={76} y={84} rotate={-12} scale={0.5} skin={SKIN.jada} arm={0} mirror />
      </Move>
      {pretneus()}
      <Arrow from={[108, 24]} to={[108, 58]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
