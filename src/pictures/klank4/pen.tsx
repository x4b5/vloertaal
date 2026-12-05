import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "de pen": the pen — a ballpoint pen lying diagonally, tip at the bottom left: a blue barrel, a
  // dark grip and push button (with a lighter rim for the dark card), a steel clip and cone, a
  // blue ink tip, and the short blue scribble it has just written.
  'w.kl.pen': () => (
    <g>
      {/* The scribble from the tip */}
      <path d="M26 96Q34 86 40 96T54 96T68 96T82 96" fill="none" stroke={PAL.blue} strokeWidth="3" strokeLinecap="round" />
      <g transform="rotate(-42 60 60)">
        {/* The ink tip and the steel cone */}
        <circle cx="13" cy="60" r="2.6" fill={PAL.blueShade} />
        <path d="M14 58.4L30 52.5V67.5L14 61.6Z" fill={PAL.silver} />
        <path d="M14 60.6L30 61V67.5L14 61.6Z" fill={PAL.silverShade} />
        {/* The rubber grip and the push button, dark with a lighter rim */}
        <g fill={PAL.slate} stroke={PAL.steel} strokeWidth="2.4" paintOrder="stroke">
          <rect x="30" y="52" width="24" height="16" rx="1.5" />
          <path d="M96 53.5H103Q107 53.5 107 57V63Q107 66.5 103 66.5H96Z" />
        </g>
        <path d="M36 54.5V65.5M42 54.5V65.5M48 54.5V65.5" stroke={PAL.slateDark} strokeWidth="1.6" strokeLinecap="round" />
        {/* The barrel */}
        <rect x="53" y="53" width="44" height="14" rx="1" fill={PAL.blue} />
        <rect x="53" y="62.5" width="44" height="4.5" fill={PAL.blueShade} />
        {/* The clip, along the top */}
        <path d="M70 50H98V54H76Q72 54 70 50Z" fill={PAL.silver} />
        <rect x="70" y="48" width="27" height="3" rx="1.2" fill={PAL.silverShade} />
        <Shine d="M58 57H90" width={2.4} opacity={0.55} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
