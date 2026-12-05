import type { JSX } from 'react';
import { BUST_SLEEVE, Bubble, Hand, Motion, PAL, SKIN, limb } from '../kit';
import { Bust } from '../bust';

export default {
  // "waarschuwen": to warn — Bram calls out, mouth open, one hand raised palm out ("watch out!"); in
  // his speech bubble a yellow warning triangle with a red edge and a red exclamation mark (no letters).
  'w.waarschuwen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="bram" x={40} y={124} scale={0.62} talk bold />
      {/* The raised hand, palm out: a forearm in his blue sleeve with its darker cuff */}
      <path d={limb([70, 126], [82, 92], 9, 7.6)} fill={BUST_SLEEVE.bram[0]} />
      <path d={limb([80.7, 95.8], [82, 92], 7.2, 7.4)} fill={BUST_SLEEVE.bram[1]} />
      <Hand pose="open" x={82.4} y={93} rotate={12} scale={0.56} skin={SKIN.bram} mirror />
      {/* Calling: short lines from the mouth side */}
      <Motion x={20} y={84} dir={-170} spread={60} n={3} len={6} gap={5} color={PAL.red} width={3} />
      {/* The speech bubble with the warning in it */}
      <Bubble x={52} y={8} w={58} h={44} tail="left">
        <path d="M81 16.5L99 46H63Z" fill={PAL.yellow} stroke={PAL.red} strokeWidth="4" />
        <path d="M88.5 31.5L99 46H81Z" fill={PAL.yellowShade} opacity=".5" />
        <path d="M81 25.5V35.5" stroke={PAL.red} strokeWidth="4" />
        <circle cx="81" cy="41" r="2.3" fill={PAL.red} />
      </Bubble>
    </g>
  ),
} as Record<string, () => JSX.Element>;
