import type { JSX } from 'react';
import { Bubble, Dots } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "aanspreken": to speak to someone (start talking to them) — Bram, at work, turns to the
  // visitor (the man in the suit of "de weg wijzen") and speaks first, an open hand held out ("can I help you?"): one bubble, from him. The visitor
  // has not said anything yet. A memory picture ('hook').
  'w.aanspreken': () => (
    <g>
      <g transform="translate(1 0) scale(0.85)">
        <Bubble x={10} y={10} w={46} h={28} tail="left">
          <Dots cx={33} cy={24} gap={11} r={4} />
        </Bubble>
      </g>
      {/* His hand on the other's near shoulder */}
      <StrangerBust x={95} y={124} scale={0.68} flip />
      <Bust who="bram" x={26} y={124} scale={0.68} expr="pleased" talk bold reach={[{ side: 'r', pose: 'side', x: 62, y: 108, rotate: 62, scale: 0.44, elbow: [51, 120] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
