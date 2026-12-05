import type { JSX } from 'react';
import { Bust } from '../bust';
import { Bubble, Hand, PAL, QuestionMark, SKIN, limb } from '../kit';

export default {
  // "nabellen": to call back (to ask how it is going) — Jada with a phone at her ear asks a
  // question (a speech bubble with a question mark): "Have you decided yet?"
  'w.nabellen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bubble x={74} y={8} w={36} h={30} tail="left">
        <QuestionMark x={92} y={23} size={24} color={PAL.sky} />
      </Bubble>
      <Bust who="jada" x={50} y={124} scale={0.8} expr="neutral" talk bold />
      {/* The phone at her ear, held in her hand: her bare forearm comes up from below, her fist round
          the phone, the thumb in front (hands of 5 December 2026, pose "grip") */}
      <path d={limb([94, 122], [86, 66], 13, 10)} fill={SKIN.jada[0]} />
      <g transform="rotate(14 74 60)">
        <rect x="68" y="42" width="14" height="28" rx="3.5" fill={PAL.slateDark} />
        <rect x="70" y="45" width="10" height="20" rx="1.6" fill={PAL.slate} />
      </g>
      <Hand pose="grip" x={84.4} y={62.2} rotate={-76} scale={0.62} skin={SKIN.jada} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
