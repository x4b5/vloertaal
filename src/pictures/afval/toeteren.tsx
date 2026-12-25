import { stuurwiel } from '../echt/klusspul';
import { HandRug } from '../handrug';
import type { JSX } from 'react';
import { Move, PAL, SKIN, Shine } from '../kit';

export default {
  // "toeteren": to sound the horn — the driver's view of the steering wheel of the wheel loader: a
  // hand presses flat on the round horn pad in the middle, and loud sound waves come out to the right.
  // On the intro card the hand comes to the pad and presses, then the sound waves appear (three rounds:
  // a short toot, again and again).
  'w.toeteren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {stuurwiel()}
      {/* The hand pressing the pad */}
      <Move kind="fast" dy={24}>
        <HandRug x={56} y={104} scale={0.78} skin={SKIN.amina} sleeve={[PAL.orange, PAL.orangeShade]} />
      </Move>
      {/* The sound */}
      <Move kind="show">
        <g fill="none" stroke={PAL.sky} strokeWidth="5">
          <path d="M98 36Q106 46 100 56" />
          <path d="M104 24Q118 44 106 64" />
        </g>
        <Shine d="M92 44Q95 46 94 50" color={PAL.sky} width={4} opacity={1} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
