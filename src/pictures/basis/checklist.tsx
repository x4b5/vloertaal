import { WritingHand } from '../handwerk';
import type { JSX } from 'react';
import { PAL, r1, Shine, SKIN } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

const ROWS = [30, 48, 66, 84];

export default {
  // "de checklist": the checklist — a dark clipboard with a list of four jobs, each with a check box in
  // front: three have a blue tick, and a hand with a pen is at the last, empty box.
  'w.checklist': () => (
    <g strokeLinejoin="round">
      {/* The board: depth edge, face */}
      <rect x="22" y="16" width="76" height="94" rx="6" fill={PAL.slateDark} transform="translate(3 3)" />
      <rect x="22" y="16" width="76" height="94" rx="6" fill={PAL.slate} />
      {/* The paper */}
      <rect x="29" y="22" width="62" height="82" rx="3" fill={PAL.paperShade} />
      <rect x="29" y="22" width="60" height="80" rx="3" fill={PAL.white} />
      {/* The rows: a box, a tick (not in the last one), a line for the job */}
      {ROWS.map((y, i) => (
        <g key={y}>
          <rect x="35" y={y} width="13" height="13" rx="2.5" fill={PAL.white} stroke={PAL.line} strokeWidth="2" />
          {i < 2 && <path d={`M37 ${y + 6}L41 ${y + 11}L50 ${y - 2}`} fill="none" stroke={PAL.blue} strokeWidth="3.6" strokeLinecap="round" />}
          <path d={`M55 ${y + 6.5}H${i % 2 ? 76 : 83}`} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      {/* The clip with the pen */}
      <rect x="44" y="10" width="32" height="12" rx="4" fill={PAL.steel} />
      <rect x="50" y="14" width="20" height="4" rx="2" fill={PAL.slate} />
      {/* A hand with a pen at the last box */}
      <Film ms={3600} draw={(t) => {
        // She ticks the third job and goes on to the last one
        const [x, y] = [ROWS[2], ROWS[2]].map((v, i) => (i ? v : 35));
        const q = zacht(t, 0.14, 0.56);
        const verder = zacht(t, 0.64, 0.9);
        const [px, py] = q < 0.3 ? [x + 2 + 13 * q, y + 6 + 17 * q] : [x + 6 + 9 * (q - 0.3) / 0.7, y + 11 - 13 * (q - 0.3) / 0.7];
        const [ex, ey] = [44 - 5, ROWS[3] + 7];
        return (
          <>
            {q > 0 && <path d={`M${x + 2} ${y + 6}L${q < 0.3 ? `${r1(px)} ${r1(py)}` : `${x + 6} ${y + 11}L${r1(px)} ${r1(py)}`}`} fill="none" stroke={PAL.blue} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />}
            <g transform={`translate(${r1((px - ex) * (1 - verder))} ${r1((py - ey) * (1 - verder))})`}>
      <WritingHand x={44} y={92} scale={0.7} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={110} />
            </g>
          </>
        );
      }} />
      <Shine d="M26 26V44" width={2.6} opacity={0.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
