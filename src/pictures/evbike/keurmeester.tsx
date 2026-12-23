import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';
import { Car, Clipboard } from './parts';

export default {
  // "de keurmeester": the MOT inspector — Amina with a clipboard against her chest shines a torch up at
  // the underside of a red car that stands raised on the lift above her (the posts and arms of "de
  // hefbrug").
  'w.keurmeester': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The lift: two posts and the arms under the car */}
      <rect x="8" y="12" width="7" height="94" rx="1.6" fill={PAL.blue} />
      <rect x="105" y="12" width="7" height="94" rx="1.6" fill={PAL.blue} />
      <rect x="11" y="55" width="98" height="5" rx="1.6" fill={PAL.slate} />
      <g transform="translate(60 52) scale(0.8)">
        <Car body={PAL.red} shade={PAL.redShade} />
      </g>
      {/* The beam of the torch on the underside of the car */}
      <path d="M77 74L58 62H92Z" fill={PAL.yellowShine} opacity=".75" />
      <Bust
        who="amina" x={54} y={128} scale={0.56} expr="neutral"
        reach={[
          {
            side: 'r', pose: 'hold', x: 76, y: 96, rotate: -2, scale: 0.5, elbow: [88, 118],
            hold: (
              <g>
                <rect x="72" y="74" width="9" height="20" rx="1.6" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.4" />
                <rect x="71" y="72" width="11" height="5" rx="1.4" fill={PAL.yellow} />
              </g>
            ),
          },
          {
            side: 'l', pose: 'hold', x: 22, y: 114, rotate: 6, scale: 0.5, mirror: true, elbow: [16, 132],
            hold: <Clipboard x={8} y={82} w={26} h={34} marks={['ok', 'ok']} />,
          },
        ]}
      />
    </g>
  ),
} as Record<string, () => JSX.Element>;
