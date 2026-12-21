import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { HardHat } from '../gear';
import { Bust } from '../bust';

export default {
  // "de werkvergunning": the work permit — an official sheet (portrait, a navy band on top) with a
  // photo of Jada, grey lines, a small hard hat beside the photo (it is about work) and a round green
  // stamp with a tick: approved, you may work. Not a card on a lanyard (het pasje), not a booklet
  // (het paspoort), not the folder of "de papieren". A memory picture ('hook').
  'w.werkvergunning': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The sheet */}
      <rect x="22" y="14" width="74" height="94" rx="3" fill={PAL.paperShade} />
      <Shade color={PAL.paperShade} opacity={1} at={[104, 60, 10, 60]}>
        <rect x="18" y="10" width="74" height="94" rx="3" fill={PAL.white} />
      </Shade>
      <path d="M18 13A3 3 0 0 1 21 10H89A3 3 0 0 1 92 13V20H18Z" fill={PAL.navy} />
      {/* The photo */}
      <rect x="25" y="27" width="26" height="30" rx="2" fill={PAL.ice} />
      <svg x={25} y={27} width={26} height={30} viewBox="25 27 26 30" overflow="hidden">
        <Bust who="jada" x={38} y={63} scale={0.3} expr="neutral" />
      </svg>
      {/* For work: the hard hat */}
      <HardHat x={72} y={43} s={0.34} />
      <path d="M58 52H86" stroke={PAL.line} strokeWidth="3.4" />
      {/* The lines of the permit */}
      <path d="M26 67H84M26 77H76M26 87H62" stroke={PAL.line} strokeWidth="3.4" />
      {/* The green stamp: approved */}
      <g transform="rotate(-14 82 88)">
        <circle cx="82" cy="88" r="15" fill={PAL.white} opacity=".7" />
        <circle cx="82" cy="88" r="14" fill="none" stroke={PAL.ok} strokeWidth="3.4" />
        <path d="M74.5 88.5L80 94L90 82.5" fill="none" stroke={PAL.ok} strokeWidth="4.4" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
