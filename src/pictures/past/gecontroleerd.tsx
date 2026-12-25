import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { PAL, Shine } from '../kit';

const ROWS = [30, 48, 66, 84];

export default {
  // "gecontroleerd": checked — the clipboard of "de checklist", but every one of the four rows has
  // its tick (on "de checklist" the last box is still empty), and a big tick badge on the corner: all
  // checked.
  'w.gecontroleerd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The board: depth edge, face */}
      <rect x="16" y="16" width="76" height="94" rx="2" fill={PAL.slateDark} transform="translate(3 3)" />
      <rect x="16" y="16" width="76" height="94" rx="2" fill={PAL.slate} />
      {/* The paper */}
      <rect x="23" y="22" width="62" height="82" rx="1.6" fill={PAL.paperShade} />
      <rect x="23" y="22" width="60" height="80" rx="1.6" fill={PAL.white} />
      {/* Four rows, each with a box, its tick and a line for the job */}
      {ROWS.map((y, i) => (
        <g key={y}>
          <rect x="29" y={y} width="13" height="13" rx="1.6" fill={PAL.white} stroke={PAL.line} strokeWidth="2" />
          <path d={`M31 ${y + 6}L35 ${y + 11}L44 ${y - 2}`} fill="none" stroke={PAL.blue} strokeWidth="3.6" />
          <path d={`M49 ${y + 6.5}H${i % 2 ? 70 : 77}`} stroke={PAL.line} strokeWidth="3" />
        </g>
      ))}
      {/* The clip */}
      <rect x="38" y="10" width="32" height="12" rx="2" fill={PAL.steel} />
      <rect x="44" y="14" width="20" height="4" rx="1.4" fill={PAL.slate} />
      <Shine d="M20 26V44" width={2.6} opacity={0.4} />
      {/* All checked */}
      <Tick x={90} y={88} r={17} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
