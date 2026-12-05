import type { JSX } from 'react';
import { Ground, Hand, Motion, PAL, SKIN } from '../kit';

export default {
  // "het laken": the sheet (on a bed) — round 8, 5 December 2026: a hand spreads a white sheet over
  // a bare blue mattress on a low wooden bed base: the back half is covered already, the front edge of
  // the sheet still billows up in a wave, folding over, the hand holding it; motion lines. No pillow or
  // duvet (that is "opmaken"). Before, the sheet already on: it read as a mattress or a box.
  'w.laken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={58} cy={103} rx={52} ry={4.5} />
      {/* The bed base */}
      <rect x="8" y="86" width="82" height="15" rx="2" fill={PAL.card} />
      <path d="M90 86L108 60V75L90 101Z" fill={PAL.cardDark} />
      {/* The bare mattress */}
      <path d="M8 66L26 46H108L90 66Z" fill={PAL.ice} />
      <rect x="8" y="66" width="82" height="20" fill={PAL.sky} />
      <path d="M90 66L108 46V66L90 86Z" fill={PAL.skyShade} />
      {/* The sheet: it billows up over the mattress as it is spread, its far edge already down at the
          back, its underside in shade, the front edge in the hand */}
      <path d="M26 46H108L104 38Q96 16 66 16Q36 16 20 38Z" fill={PAL.paper} stroke={PAL.steel} strokeWidth="1.8" paintOrder="stroke" />
      <path d="M20 38Q36 28 66 28Q96 28 104 38L108 46H26Z" fill={PAL.paperShade} />
      <path d="M44 20Q40 30 42 38M80 18Q86 28 84 38" fill="none" stroke={PAL.mist} strokeWidth="2" />
      <path d="M90 66L108 46V60L92 76Z" fill={PAL.paperShade} />
      {/* The hand holding the front edge up */}
      <Hand pose="pinch" x={2} y={52} rotate={40} scale={0.62} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={30} />
      <Motion x={66} y={10} dir={-90} spread={50} n={3} len={6} gap={7} color={PAL.line} width={2.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
