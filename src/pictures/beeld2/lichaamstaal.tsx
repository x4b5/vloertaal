import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { Ground, PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Figure } from '../bust';

export default {
  // "de lichaamstaal": body language — Bram from head to toe (the other words of the lesson are
  // close-ups of a face or of hands), his mouth closed; a speech bubble beside his chest has its
  // tail on his body, not at his mouth: the body itself is talking. A memory picture ('hook').
  'w.lichaamstaal': () => (
    <g>
      <Ground cx={38} cy={106} rx={26} ry={4} />
      <Figure who="bram" x={38} y={105} s={1} step={0.2} expr="pleased" near={[[17, -56], [8.4, -47]]} far={[[-17, -56], [-8.4, -47]]} />
      <g>
        <path d="M68 50L50 54L68 62Z" fill={PAL.ice} transform="translate(0 3)" />
        <Bubble x={64} y={38} w={46} h={36} tail="none">
          <Dots cx={87} cy={56} gap={11} r={4} />
        </Bubble>
        <path d="M68 50L50 54L68 62Z" fill="#e3f5ff" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
