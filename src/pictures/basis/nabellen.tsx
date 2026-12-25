import type { JSX } from 'react';
import { Bust } from '../bust';
import { QuestionMark, PAL } from '../kit';
import { Bubble } from '../kitMeer';

export default {
  // "nabellen": to call back (to ask how it is going) — Jada with a phone at her ear asks a
  // question (a speech bubble with a question mark): "Have you decided yet?"
  'w.nabellen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bubble x={6} y={8} w={36} h={30} naar={[37, 78, 18]}>
        <QuestionMark x={24} y={23} size={24} color={PAL.sky} />
      </Bubble>
      {/* The phone at her ear, her fingers round it, her arm from her own shoulder, the elbow out */}
      <Bust who="jada" x={50} y={124} scale={0.8} expr="neutral" talk bold look="l" reach={[{ side: 'r', pose: 'bel', x: 69.4, y: 91, rotate: 4, scale: 0.66, elbow: [92, 119] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
