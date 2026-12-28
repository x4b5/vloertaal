import type { JSX } from 'react';
import { Bust } from '../bust';
import { BUST_SLEEVE, SKIN } from '../kit';
import { ThumbUp } from '../handwerk';

export default {
  // "ontevreden": not happy, dissatisfied — the customer of "klagen" (Amina), disappointed (not
  // angry), holds out a thumb down. A memory picture ('hook').
  'w.ontevreden': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The upper arm along the body, the forearm out to the side, the fist from the side with the thumb down */}
      <Bust who="amina" x={37} y={124} scale={0.78} expr="disappointed" bold look="r"
        reach={[{ side: 'r', x: 90, y: 98, scale: 0.57, elbow: [72, 112.5], ownHand: (
          <g transform="translate(90 98) scale(1 -1)">
            <ThumbUp x={0} y={0} rotate={39} scale={0.52} skin={SKIN.amina} sleeve={BUST_SLEEVE.amina} arm={8} back />
          </g>
        ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
