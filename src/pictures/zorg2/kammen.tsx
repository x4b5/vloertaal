import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

export default {
  // "kammen": to comb — the carer's hand pulls an orange comb through Henk's (the client's) grey hair,
  // its teeth in his hair, the handle out to the right, the hand round it from above.
  // On the intro card the comb goes through his hair from the left (three rounds).
  'w.kammen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* He combs his own hair: the teeth down in the hair, the handle in his fist */}
      <Bust who="henk" x={50} y={148} scale={0.95} expr="pleased" bold reach={[{ side: 'r', pose: 'grip', x: 90, y: 66, rotate: 20, scale: 0.8, elbow: [107, 98], move: { kind: 'turn', turn: 9 }, keep: true, hold: (
        <g transform="translate(94 54) rotate(20)">
          <path d="M-46 1H12" stroke={PAL.orangeShade} strokeWidth="8" />
          <path d="M-46 0H12" stroke={PAL.orange} strokeWidth="6" />
          <path d="M-46 4V13M-41 4V14M-36 4V14M-31 4V14M-26 4V14M-21 4V14M-16 4V13" stroke={PAL.orange} strokeWidth="2.6" />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
