import type { JSX } from 'react';
import { PAL, Shine } from '../kit';
import { BallotBox } from './verkiezing';

export default {
  // "de stempas": the voting pass — the card that comes by post: an opened envelope with the pass
  // half out of it; on the pass the ballot box of "stemmen" and lines for your name and address. Also
  // the Belgian "de oproepingsbrief" (the letter that says where and when you vote). A memory picture
  // ('hook'): the ballot box is also "stemmen" and "de verkiezing".
  'w.stempas': () => (
    <g strokeLinejoin="round">
      {/* The back of the envelope with its flap open */}
      <path d="M14 58L60 30L106 58Z" fill={PAL.paperShade} stroke={PAL.paperShade} strokeWidth="3" />
      <rect x="14" y="56" width="92" height="50" rx="2" fill={PAL.paperShade} />
      {/* The pass, half out: a depth edge, the white card, the ballot box and the lines */}
      <g transform="rotate(-5 60 60)">
        <rect x="27" y="17" width="66" height="70" rx="2.5" fill={PAL.silverShade} />
        <rect x="25" y="14" width="66" height="70" rx="2.5" fill={PAL.white} />
        <rect x="25" y="14" width="66" height="9" rx="2.5" fill={PAL.orange} />
        <g transform="translate(19.6 11) scale(0.44)">
          <BallotBox />
        </g>
        <path d="M66 36H84M66 44H82M66 52H84" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {/* The front of the envelope: the pocket the pass sticks out of */}
      <path d="M14 66L60 90L106 66V104Q106 106 104 106H16Q14 106 14 104Z" fill={PAL.white} />
      <path d="M14 66L60 90L106 66" fill="none" stroke={PAL.paperShade} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M76 106H104Q106 106 106 104V66L76 82Z" fill={PAL.paperShade} opacity=".7" />
      <Shine d="M20 76V96" opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
