import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';
import { schakelkast } from '../echt/figspul2';
import { Bolt } from './parts';

export default {
  // "bevoegd": authorised — Henk, in his work jacket, holds up his certificate card (a white card with a
  // yellow lightning bolt and a green tick: trained for high-voltage work); the open switch cabinet is behind him.
  'w.bevoegd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(-2 4) scale(.82)">{schakelkast()}</g>
      <Bust
        who="henk" x={70} y={126} scale={0.64} expr="pleased"
        reach={[
          {
            side: 'r', pose: 'vel', x: 97, y: 84, rotate: 6, scale: 0.6, elbow: [111, 114],
            hold: (
              <g>
                <rect x="77" y="42" width="40" height="30" rx="2" fill={PAL.paperShade} transform="translate(1.6 2)" />
                <rect x="77" y="42" width="40" height="30" rx="2" fill={PAL.white} />
                <path d="M77 44Q77 42 79 42H115Q117 42 117 44V49H77Z" fill={PAL.blue} />
                <Bolt x={88} y={60} s={17} />
                <Tick x={105} y={60} r={7.4} color={PAL.ok} shade={PAL.okShade} />
              </g>
            ),
          },
        ]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
