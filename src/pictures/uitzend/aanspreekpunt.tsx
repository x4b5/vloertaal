import type { JSX } from 'react';
import { QuestionMark, Hand, PAL, SKIN } from '../kit';
import { Bubble } from '../kitMeer';
import { Bust } from '../bust';

export default {
  // "het aanspreekpunt": the contact person (the person you go to with questions) — Henk, friendly, with
  // a badge on a lanyard; a question in a bubble comes to him, and a hand points at him: go to him.
  'w.aanspreekpunt': () => (
    <g strokeLinejoin="round">
      <Bust who="henk" x={72} y={118} scale={0.66} expr="pleased" bold />
      {/* The lanyard and the badge */}
      <path d="M64.500 91Q65 97 70 100.500M80.500 91Q79.500 97 74.500 100.500" stroke={PAL.orange} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="63" y="98" width="18" height="15" rx="2" fill={PAL.paperShade} transform="translate(0 1.6)" />
      <rect x="63" y="98" width="18" height="15" rx="2" fill={PAL.white} />
      <rect x="63" y="98" width="18" height="4.4" rx="2" fill={PAL.orange} />
      <circle cx="68.6" cy="107.4" r="3" fill={PAL.navy} />
      <path d="M73.4 106H78M73.4 109.4H77" stroke={PAL.line} strokeWidth="1.4" strokeLinecap="round" />
      {/* The question */}
      <Bubble x={8} y={10} w={36} h={30} tail="none">
        <QuestionMark x={26} y={25} size={22} color={PAL.sky} />
      </Bubble>
      {/* The index finger pointing at him, seen from the side (5 December 2026, pose "press") */}
      <Hand pose="press" x={13} y={100} rotate={76} scale={0.72} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={30} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
