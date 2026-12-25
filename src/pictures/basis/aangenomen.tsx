import type { JSX } from 'react';
import { Handshake } from '../handen';
import { Tick } from '../kitMeer';
import { Sparkle, PAL, SKIN } from '../kit';

export default {
  // "aangenomen": hired (you got the job) — a handshake: the boss's hand (navy sleeve, from the left)
  // and the new worker's hand (orange sleeve, from the right) clasped, with a blue tick badge and
  // sparkles above: the deal is done.
  // 5 December 2026: the kit's handshake (docs/tekenstijl.md "Handen"), the boss's hand in front.
  'w.aangenomen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Tick x={60} y={26} r={16} />
      <Sparkle x={26} y={28} r={8} />
      <Sparkle x={94} y={20} r={6} />
      <Handshake x={60} y={78} s={1.08} rotate={-8} left={SKIN.henk} right={SKIN.jada} leftSleeve={[PAL.navyLight, PAL.navyShade]} rightSleeve={[PAL.orange, PAL.orangeShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
