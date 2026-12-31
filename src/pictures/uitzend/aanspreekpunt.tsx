import type { JSX } from 'react';
import { QuestionMark, PAL } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "het aanspreekpunt": the contact person (the person you go to with questions) — Henk, friendly, with
  // a badge on a lanyard; a question in a bubble comes to him, and a hand points at him: go to him.
  'w.aanspreekpunt': () => (
    <g strokeLinejoin="round">
      <Bust who="henk" x={84} y={118} scale={0.66} expr="pleased" bold gaze={[-1, 0]} />
      <g transform="translate(12 0)">
      {/* The lanyard and the badge */}
      <path d="M64.5 91Q65 97 70 100.5M80.5 91Q79.5 97 74.5 100.5" stroke={PAL.orange} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="63" y="98" width="18" height="15" rx="2" fill={PAL.paperShade} transform="translate(0 1.6)" />
      <rect x="63" y="98" width="18" height="15" rx="2" fill={PAL.white} />
      <rect x="63" y="98" width="18" height="4.4" rx="2" fill={PAL.orange} />
      <circle cx="68.6" cy="107.4" r="3" fill={PAL.navy} />
      <path d="M73.4 106H78M73.4 109.4H77" stroke={PAL.line} strokeWidth="1.4" strokeLinecap="round" />
      </g>
      {/* The question */}
      <Bubble x={10} y={8} w={36} h={30} tail="left">
        <QuestionMark x={28} y={23} size={22} color={PAL.sky} />
      </Bubble>
      {/* Jada, who comes to him with it */}
      <Bust who="jada" x={28} y={118} scale={0.55} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
