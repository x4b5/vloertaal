import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { Hand, PAL, SKIN } from '../kit';
import { Bubble } from '../kitMeer';

export default {
  // "het gebaar": the hand sign, the gesture — one flat hand held up from the edge of the card, and
  // a speech bubble whose tail ends on its fingers: the hand says it, no mouth (the pair of "de
  // lichaamstaal", where the bubble's tail is on the body). No thumb up, no wave lines, no hand at
  // the ear, no finger up or down: those are the other signs of the lesson. A memory picture ('hook').
  'w.gebaar': () => (
    <g>
      <Hand pose="side" x={42} y={100} rotate={14} scale={1.12} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={40} />
      <g>
        <path d="M66 52L58 64L78 52Z" fill={PAL.ice} transform="translate(0 3)" />
        <Bubble x={60} y={14} w={50} h={40} tail="none">
          <Dots cx={85} cy={34} gap={12} r={4.4} />
        </Bubble>
        <path d="M66 52L58 64L78 52Z" fill="#e3f5ff" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
