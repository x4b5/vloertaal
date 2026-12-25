import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';
import { Glove } from '../gear';
import { Bolt } from './parts';

export default {
  // "bevoegd": authorised — Henk, in his work jacket, holds up his certificate card (a white card with a
  // yellow lightning bolt and a green tick: trained for high-voltage work) and in his other hand one of
  // the red insulating gloves.
  'w.bevoegd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust
        who="henk" x={52} y={126} scale={0.64} expr="pleased"
        reach={[
          {
            side: 'r', pose: 'pinch', x: 76, y: 82, rotate: 6, scale: 0.6, elbow: [94, 112],
            hold: (
              <g>
                <rect x="62" y="38" width="40" height="30" rx="2" fill={PAL.paperShade} transform="translate(1.6 2)" />
                <rect x="62" y="38" width="40" height="30" rx="2" fill={PAL.white} />
                <path d="M62 40Q62 38 64 38H100Q102 38 102 40V45H62Z" fill={PAL.blue} />
                <Bolt x={74} y={56} s={17} />
                <Tick x={91} y={56} r={7.4} color={PAL.ok} shade={PAL.okShade} />
              </g>
            ),
          },
          {
            side: 'l', pose: 'hold', x: 24, y: 92, rotate: -6, scale: 0.6, mirror: true, elbow: [12, 116],
            hold: <Glove x={25} y={70} s={0.44} rotate={-6} kind="rubber" />,
          },
        ]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
