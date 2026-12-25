import type { JSX } from 'react';
import { Dots } from '../kitMeer';
import { Bubble } from '../kitMeer';
import { Bust, StrangerBust } from '../bust';

export default {
  // "aanspreken": to speak to someone (start talking to them) — Bram, at work, turns to the
  // visitor (the man in the suit of "de weg wijzen") and speaks first, an open hand held out ("can I help you?"): one bubble, from him. The visitor
  // has not said anything yet. A memory picture ('hook').
  'w.aanspreken': () => (
    <g>
      <g transform="translate(1 0) scale(0.85)">
        <Bubble x={10} y={10} w={46} h={28} naar={[44.2, 97.3, 44.4]} zak={6}>
          <Dots cx={33} cy={24} gap={11} r={4} />
        </Bubble>
      </g>
      {/* His open hand between them: may I say something? */}
      <StrangerBust x={95} y={124} scale={0.68} flip />
      <Bust who="bram" x={26} y={124} scale={0.68} expr="pleased" talk bold reach={[{ side: 'r', pose: 'open', x: 60, y: 99, rotate: 10, scale: 0.44, elbow: [55, 119] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
