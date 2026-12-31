import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { Hand, PAL, SKIN } from '../kit';
import { Coin, Envelope } from './lening';

export default {
  // "de teruggave": the refund — an open envelope on the left with coins in it, and a curved arrow that
  // brings a coin out of it to an open hand on the right: money you get back. The reverse of
  // "terugbetalen" (coins from the hand into the envelope); a plain white envelope, no tax-office logo.
  // A memory picture ('hook').
  'w.teruggave': () => (
    <g>
      <Envelope x={8} y={60} w={58} h={40}>
        <Coin cx={28} cy={60} r={11} />
        <Coin cx={45} cy={63} r={11} />
      </Envelope>
      <CurveArrow from={[52, 44]} to={[98, 68]} bend={20} color={PAL.sky} width={6} head={10} />
      <Coin cx={80} cy={47} r={10} />
      <Hand pose="palm" x={120} y={100} rotate={-90} scale={0.95} skin={SKIN.bram} sleeve={[PAL.orange, PAL.orangeShade]} arm={12} />
      <Coin cx={92} cy={82} r={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
