import { autoruit } from '../echt/tweeentwintigste';
import type { JSX } from 'react';
import { Hand, PAL, r1, SKIN } from '../kit';
import { Film } from '../film';

export default {
  // "de ruit": the window — close up on the side window of a red car door: the glass in its dark frame,
  // a clean shining arc where a hand wipes it with a yellow cloth.
  'w.ruit': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {autoruit()}
      <Film ms={4000} draw={(t) => <g transform={`translate(${r1(-13 + 13 * Math.cos(t * Math.PI * 6))} ${r1(6 * Math.sin(Math.PI * t) + 2 * Math.sin(t * Math.PI * 12))})`}>
      {/* The cloth, folded under the hand */}
      <path d="M46 40C52 32 62 35 70 32C78 31 84 37 85 44C89 51 85 60 78 62C70 67 60 62 53 62C44 58 43 47 46 40Z" fill={PAL.yellow} />
      <path d="M50 42C56 37 63 40 70 37M49 52C54 56 60 55 65 59M78 38C82 44 83 51 79 58" fill="none" stroke={PAL.yellowShade} strokeWidth="1.600" />
      <Hand pose="side" x={82} y={84} rotate={-30} scale={0.8} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={80} />
      </g>} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
