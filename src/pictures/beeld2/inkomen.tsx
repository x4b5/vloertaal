import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL, Shade, Shine } from '../kit';
import { HardHat } from '../kitMeer';
import { Coin } from './lening';

export default {
  // "het inkomen": the income — the hard hat of work, a green arrow from it to a coin that drops into an
  // open wallet: the money that comes in. A memory picture ('hook').
  'w.inkomen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <HardHat x={28} y={32} s={0.5} />
      <CurveArrow from={[30, 44]} to={[62, 50]} bend={-12} color={PAL.green} width={5} head={9} />
      {/* The wallet of "de portemonnee", open: the back half, a coin going in, the front half */}
      <path d="M30 64Q30 60 34 60H104Q108 60 108 64V76H30Z" fill={PAL.brown} />
      <Coin cx={80} cy={46} r={14} />
      <path d="M28 72Q28 68 32 68H106Q110 68 110 72V104Q110 108 106 108H32Q28 108 28 104Z" fill={PAL.cardShade} transform="translate(0 3)" />
      <Shade color={PAL.brown} opacity={0.45} at={[116, 100, 30, 20]}>
        <path d="M28 72Q28 68 32 68H106Q110 68 110 72V104Q110 108 106 108H32Q28 108 28 104Z" fill={PAL.cardDark} />
      </Shade>
      <path d="M32 73H106" stroke={PAL.card} strokeWidth="1.8" opacity=".8" />
      <path d="M84 68H110V92H92Q84 92 84 84Z" fill={PAL.brown} />
      <circle cx="94" cy="80" r="3.6" fill={PAL.brass} />
      <Shine d="M33 80V100" width={2.6} color={PAL.card} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
