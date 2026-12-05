import type { JSX } from 'react';
import { Ground, Hand, Move, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "schillen": to peel — a big brown potato with a pale peeled strip down its right side; a hand pulls the
  // orange peeler down along the strip and a ribbon of peel hangs from the blade.
  // On the intro card the hand and peeler stroke down along the potato (three rounds: a job done again and again).
  'w.schillen': () => (
    <g strokeLinejoin="round">
      <Ground cx={52} cy={104} rx={40} ry={4.5} />
      {/* The potato */}
      <Shade color={PAL.cardShade} opacity={1} at={[78, 70, 14, 34]}>
        <ellipse cx="46" cy="62" rx="31" ry="38" fill={PAL.card} transform="rotate(-12 46 62)" />
      </Shade>
      <circle cx="30" cy="48" r="2.2" fill={PAL.cardDark} />
      <circle cx="40" cy="80" r="2" fill={PAL.cardDark} />
      <circle cx="28" cy="70" r="1.8" fill={PAL.cardDark} />
      <Shine d="M24 40Q28 30 38 26" width={3.4} opacity={0.5} />
      {/* The peeled strip: pale flesh */}
      <path d="M56 28Q68 34 72 56Q74 74 66 90Q60 94 58 88Q64 72 62 54Q60 38 52 30Z" fill={PAL.yellowShine} />
      {/* The ribbon of peel, hanging from the blade */}
      <path d="M66 88Q76 94 72 100Q68 104 76 106" fill="none" stroke={PAL.cardShade} strokeWidth="6" strokeLinecap="round" />
      {/* The hand with the peeler (5 December 2026): the kit's fist round a handle (pose "grip"), the
          orange handle across the palm, the steel blade out on the thumb side onto the strip */}
      <Move kind="from" dy={-34}>
        <g transform="translate(92 96) rotate(-16) scale(0.86)">
          <path d="M-31 -19.6H-13V-10.4H-31Q-33 -10.4 -33 -12.4V-17.6Q-33 -19.6 -31 -19.6Z" fill={PAL.steel} />
          <path d="M-31 -19.6H-13V-16.4H-33V-17.6Q-33 -19.6 -31 -19.6Z" fill={PAL.mist} />
          <path d="M-14 -20.4H24Q27 -20.4 27 -17.4V-12.6Q27 -9.6 24 -9.6H-14Z" fill={PAL.orange} />
          <path d="M-14 -13H27V-12.6Q27 -9.6 24 -9.6H-14Z" fill={PAL.orangeShade} />
        </g>
        <Hand pose="grip" x={92} y={96} rotate={-16} scale={0.86} skin={SKIN.amina} sleeve={[PAL.paper, PAL.paperShade]} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
