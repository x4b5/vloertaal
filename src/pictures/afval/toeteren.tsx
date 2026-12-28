import { stuurwiel } from '../echt/klusspul';
import { HandRug } from '../handrug';
import type { JSX } from 'react';
import { PAL, r1, Shine, SKIN } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

/** The horn is pushed: once short, once long. */
const toets = (t: number) => zacht(t, 0.16, 0.22) - zacht(t, 0.34, 0.4) + zacht(t, 0.52, 0.58);

export default {
  // "toeteren": to sound the horn — the driver's view of the steering wheel of the wheel loader: a
  // hand presses flat on the round horn pad in the middle, and loud sound waves come out to the right.
  // On the intro card the hand comes to the pad and presses, then the sound waves appear (three rounds:
  // a short toot, again and again).
  'w.toeteren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {stuurwiel()}
      {/* The hand pressing the pad */}
      <Film ms={3000} draw={(t) => {
        const duw = toets(t);
        return (
      <g transform={`translate(0 ${r1(14 * (1 - zacht(t, 0, 0.14)))}) translate(56 80) scale(${r1((1.05 - 0.05 * duw) * 100) / 100}) translate(-56 -80)`}>
        <HandRug x={56} y={104} scale={0.78} skin={SKIN.amina} sleeve={[PAL.orange, PAL.orangeShade]} />
      </g>
        );
      }} />
      {/* The sound, as long as he pushes */}
      <Film ms={3000} draw={(t) => <>{toets(t) > 0.5 && <>
        <g fill="none" stroke={PAL.sky} strokeWidth="5">
          <path d="M98 36Q106 46 100 56" />
          <path d="M104 24Q118 44 106 64" />
        </g>
        <Shine d="M92 44Q95 46 94 50" color={PAL.sky} width={4} opacity={1} />
      </>}</>} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
