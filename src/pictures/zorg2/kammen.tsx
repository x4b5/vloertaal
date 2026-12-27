import { Reikt } from '../reikt';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "kammen": to comb — the carer's hand pulls an orange comb through Henk's (the client's) grey hair,
  // its teeth in his hair, the handle out to the right, the hand round it from above.
  // On the intro card the comb goes through his hair from the left (three rounds).
  'w.kammen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* He combs his own hair: the handle upright in his fist, his thumb along it, the teeth in the hair */}
      <Reikt ms={3400} momenten={[[0, { zwenk: -9 }], [0.18, { zwenk: 9 }], [0.36, { zwenk: -9 }], [0.54, { zwenk: 9 }], [0.72, { zwenk: -9 }]]} who="henk" x={50} y={148} scale={0.95} expr="pleased" bold reach={[{ side: 'r', pose: 'hold', x: 90, y: 72, rotate: -52, scale: 0.8, elbow: [107, 106], keep: true, hold: (
        <g transform="translate(90 72) rotate(-52) scale(.8 .84)">
          <path d="M-1 0V-62" stroke={PAL.orangeShade} strokeWidth="8" />
          <path d="M-2 0V-62" stroke={PAL.orange} strokeWidth="6" />
          <path d="M-5 -62H-14M-5 -57H-15M-5 -52H-15M-5 -47H-15M-5 -42H-15M-5 -37H-14" stroke={PAL.orange} strokeWidth="2.6" />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
