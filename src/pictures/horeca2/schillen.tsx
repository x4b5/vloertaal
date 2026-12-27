import { Strijkt } from '../film';
import { aardappel } from '../echt/voedsel';
import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "schillen": to peel — a big brown potato with a pale peeled strip down its right side; a hand pulls the
  // orange peeler down along the strip and a ribbon of peel hangs from the blade.
  // On the intro card the hand and peeler stroke down along the potato (three rounds: a job done again and again).
  'w.schillen': () => (
    <g strokeLinejoin="round">
      {/* The other hand holds the potato */}
      <g transform="translate(17 40) scale(.6)">{aardappel()}</g>
      <Hand pose="hold" x={36} y={104} rotate={14} scale={0.86} skin={SKIN.amina} sleeve={[PAL.paper, PAL.paperShade]} mirror />
      {/* The ribbon of peel, hanging from the blade */}
      <path d="M66 88Q76 94 72 100Q68 104 76 106" fill="none" stroke={PAL.cardShade} strokeWidth="6" strokeLinecap="round" />
      {/* The hand with the peeler (5 December 2026): the kit's fist round a handle (pose "grip"), the
          orange handle across the palm, the steel blade out on the thumb side onto the strip */}
      <Strijkt dy={-34} n={3} ms={3400} op={[7, 0]}>
        <g transform="translate(92 96) rotate(-16) scale(0.86)">
          <path d="M-31 -19.6H-13V-10.4H-31Q-33 -10.4 -33 -12.4V-17.6Q-33 -19.6 -31 -19.6Z" fill={PAL.steel} />
          <path d="M-31 -19.6H-13V-16.4H-33V-17.6Q-33 -19.6 -31 -19.6Z" fill={PAL.mist} />
          <path d="M-14 -20.4H24Q27 -20.4 27 -17.4V-12.6Q27 -9.6 24 -9.6H-14Z" fill={PAL.orange} />
          <path d="M-14 -13H27V-12.6Q27 -9.6 24 -9.6H-14Z" fill={PAL.orangeShade} />
        </g>
        <Hand pose="grip" x={92} y={96} rotate={-16} scale={0.86} skin={SKIN.amina} sleeve={[PAL.paper, PAL.paperShade]} />
      </Strijkt>
    </g>
  ),
} as Record<string, () => JSX.Element>;
