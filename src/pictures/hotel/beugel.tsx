import { Bust } from '../bust';
import { SKIN } from '../kit';
import { Hand } from '../kit';
import { Arrow } from '../kitMeer';
import { pretneus } from '../echt/magazijnwagens';
import { pretbeugel } from '../echt/magazijnwagens';
import { pretstoel } from '../echt/magazijnwagens';
import type { JSX } from 'react';
import { PAL } from '../kit';
import { Langs } from '../film';

export default {
  // "de beugel": the safety bar of a ride — the red ride car of "de attractie" from the side, on its
  // blue track, facing right: Jada sits in it, and the yellow padded lap bar has come down from its
  // hinge at the front of the car onto her lap, her hands on it. A curved arrow: it comes down.
  'w.beugel': () => (
    <g>
      {pretstoel()}
      <Bust who="jada" x={60} y={98} scale={0.72} expr="pleased" />
      <Langs ms={3000} weg={[[0, 0, -19], [0.14, 0, -19], [0.8, 0, 0]]}>
        {pretbeugel()}
        {/* Her hands on the bar */}
        <Hand pose="grip" x={47} y={82} rotate={10} scale={0.46} skin={SKIN.jada} arm={0} />
        <Hand pose="grip" x={73} y={82} rotate={-10} scale={0.46} skin={SKIN.jada} arm={0} mirror />
      </Langs>
      {pretneus()}
      <Arrow from={[108, 24]} to={[108, 58]} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
