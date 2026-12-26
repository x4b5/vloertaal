import { Bubble } from '../kitMeer';
import { Bust } from '../bust';
import type { JSX } from 'react';
import { QuestionMark, Move, PAL } from '../kit';

export default {
  // "navragen": to check, to ask about (to find out if something is right) — a payslip with one amount
  // under a magnifying glass, and a big question mark next to it: is this right? On the intro card the
  // magnifying glass goes along the rows to that amount (three rounds: checking).
  'w.navragen': () => (
    <g strokeLinejoin="round">
      {/* She asks a colleague about the paper in her hand */}
      <Move kind="from" dy={-10}>
        <Bubble x={26} y={6} w={34} h={32} naar={[36, 66, 40]}><QuestionMark x={43} y={22} size={24} color={PAL.sky} /></Bubble>
      </Move>
      <Bust who="henk" x={99} y={124} scale={0.64} expr="thinking" flip bold />
      <Bust who="jada" x={30} y={124} scale={0.68} expr="neutral" talk bold reach={[{ side: 'r', pose: 'vel', x: 62, y: 112, rotate: 4, scale: 0.54, elbow: [62, 130], hold: (
        <g>
          <rect x="49" y="66" width="28" height="38" rx="1.600" fill={PAL.paperShade} transform="translate(1.200 1.200)" />
          <rect x="49" y="66" width="28" height="38" rx="1.600" fill={PAL.white} />
          <circle cx="55" cy="72" r="3" fill={PAL.yellow} />
          <path d="M61 71H72M54 80H62M67 80H72M54 86H62M67 86H72" stroke={PAL.navy} strokeWidth="1.800" strokeLinecap="round" />
          <rect x="53" y="91" width="20" height="5" rx="1.600" fill={PAL.lime} />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
