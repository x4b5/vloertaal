import type { JSX } from 'react';
import { Bust } from '../bust';
import { Bubble, QuestionMark, PAL } from '../kit';

export default {
  // "nabellen": to call back (to ask how it is going) — Jada with a phone at her ear asks a
  // question (a speech bubble with a question mark): "Have you decided yet?"
  'w.nabellen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bubble x={74} y={8} w={36} h={30} naar={[64.2, 75.6, 83.4]}>
        <QuestionMark x={92} y={23} size={24} color={PAL.sky} />
      </Bubble>
      {/* The phone at her ear, in her fist, her arm from her own shoulder, the elbow out */}
      <Bust who="jada" x={50} y={124} scale={0.8} expr="neutral" talk bold reach={[{ side: 'r', pose: 'grip', x: 77.6, y: 79, rotate: -30, scale: 0.6, elbow: [98, 108], keep: true, hold: (
        <g transform="translate(-6 9) rotate(14 74 60)">
          <rect x="68" y="42" width="14" height="28" rx="3.5" fill={PAL.slateDark} />
          <rect x="70" y="45" width="10" height="20" rx="1.6" fill={PAL.slate} />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
