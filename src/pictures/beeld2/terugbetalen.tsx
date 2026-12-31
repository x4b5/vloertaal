import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Hand, PAL, SKIN } from '../kit';
import { Coin, Envelope } from './lening';

export default {
  // "terugbetalen": to pay back — an open hand on the left with a coin, and a curved arrow that takes
  // the coins back into an open envelope on the right (a coin on its way, one already in). The reverse of
  // "de teruggave" (coins out of the envelope to the hand). A memory picture ('hook').
  'w.terugbetalen': () => (
    <g>
      <Envelope x={52} y={64} w={58} h={40}>
        <Coin cx={81} cy={66} r={11} />
      </Envelope>
      <CurveArrow from={[24, 60]} to={[74, 40]} bend={20} color={PAL.sky} width={6} head={10} />
      <Coin cx={45} cy={41} r={10} />
      <Hand pose="palm" x={0} y={100} rotate={90} scale={0.95} skin={SKIN.jada} sleeve={[PAL.purple, PAL.purpleShade]} arm={12} mirror />
      <Coin cx={28} cy={82} r={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
