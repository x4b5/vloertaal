import { Telefoon } from '../echt/vast';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Bubble } from '../kitMeer';

export default {
  // "reageren": to reply, to react — the phone of "het bericht" with the message that came in (white,
  // on the left) and under it your answer (green, on the right); the arrow goes from the message to
  // the answer.
  'w.reageren': () => (
    <g>
      <Telefoon x={14} y={10} w={62} h={98}>
        <Bubble x={21} y={20} w={40} h={23} tail="left" fill={PAL.white} depth={PAL.mist}>
          <path d="M28 27.5H54M28 35.5H46" stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" />
        </Bubble>
        <Bubble x={29} y={61} w={40} h={23} tail="right" fill={PAL.lime} depth={PAL.leaf}>
          <path d="M36 68.5H62M36 76.5H54" stroke={PAL.leafShade} strokeWidth="3.2" strokeLinecap="round" />
        </Bubble>
      </Telefoon>
      <CurveArrow from={[82, 30]} to={[84, 74]} bend={22} color={PAL.sky} width={7} head={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
