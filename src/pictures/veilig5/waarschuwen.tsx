import { Waarschuwing } from '../echt/borden';
import type { JSX } from 'react';
import { Motion, PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "waarschuwen": to warn — Bram calls out, mouth open, one hand raised palm out ("watch out!"); in
  // his speech bubble a yellow warning triangle with a red edge and a red exclamation mark (no letters).
  'w.waarschuwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The raised hand, palm out, his arm from the shoulder, the elbow down and out (6 December 2026) */}
      <Bust who="bram" x={40} y={124} scale={0.62} talk bold reach={[{ side: 'r', pose: 'stop', x: 82.4, y: 93, rotate: 12, scale: 0.56, elbow: [76, 118] }]} />
      {/* Calling: short lines from the mouth side */}
      <Motion x={20} y={84} dir={-170} spread={60} n={3} len={6} gap={5} color={PAL.red} width={3} />
      {/* The speech bubble with the warning in it */}
      <Bubble x={52} y={8} w={58} h={44} naar={[51.8, 86.3, 63]} zak={8.5}>
        <Waarschuwing x={81} y={34} s={0.4} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
