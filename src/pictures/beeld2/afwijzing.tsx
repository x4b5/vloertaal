import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { PAL, Shade } from '../kit';
import { HardHat } from '../gear';

export default {
  // "de afwijzing": the rejection (you did not get the job) — an opened letter: the sheet coming out
  // of the envelope is the job card of "de baan" (the hard hat, two lines) with the slate cross over
  // its corner. No person: "werkloos" (the same lesson) is Jada, worried, with the crossed-out card
  // in a bubble. A memory picture ('hook').
  'w.afwijzing': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The back of the envelope and its opened flap */}
      <rect x="14" y="58" width="92" height="46" rx="3" fill={PAL.mist} />
      <path d="M14 60L60 30L106 60Z" fill={PAL.paperShade} stroke={PAL.paperShade} strokeWidth="3" />
      {/* The letter: the job card, pulled half out */}
      <g transform="rotate(-4 60 50)">
        <rect x="32" y="20" width="56" height="70" rx="2.5" fill={PAL.mist} transform="translate(2 3)" />
        <Shade color={PAL.paperShade} opacity={1} at={[94, 50, 12, 50]}>
          <rect x="32" y="20" width="56" height="70" rx="2.5" fill={PAL.white} />
        </Shade>
        <HardHat x={60} y={44} s={0.4} />
        <path d="M43 58H77M43 66H68" stroke={PAL.line} strokeWidth="3.2" />
      </g>
      {/* The front of the envelope */}
      <Shade color={PAL.paperShade} opacity={1} at={[110, 84, 14, 30]}>
        <path d="M14 72L60 90L106 72V101Q106 104 103 104H17Q14 104 14 101Z" fill={PAL.paper} />
      </Shade>
      <path d="M14 72L60 90L106 72" fill="none" stroke={PAL.paperShade} strokeWidth="1.8" />
      <Cross x={90} y={26} r={13} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
