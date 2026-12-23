import type { JSX } from 'react';
import { Bubble, Dots } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "aanspreken": to speak to someone (start talking to them) — Bram, at work, turns to the
  // visitor (the man in the suit of "de weg wijzen") and speaks first, an open hand held out ("can I help you?"): one bubble, from him. The visitor
  // has not said anything yet. A memory picture ('hook').
  'w.aanspreken': () => (
    <g>
      <g transform="translate(1.2 0.3) scale(0.85)">
        <Bubble x={10} y={10} w={46} h={28} tail="left">
          <Dots cx={33} cy={24} gap={11} r={4} />
        </Bubble>
      </g>
      <g transform="translate(-12 -22.4) scale(1.2)">
        <Bust who="bram" x={34} y={126} scale={0.6} expr="pleased" talk bold reach={[{ side: 'r', pose: 'side', x: 58, y: 100, rotate: 70, mirror: true, scale: 0.44, elbow: [48, 112] }]} />
        <StrangerBust x={92} y={126} scale={0.6} flip />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
