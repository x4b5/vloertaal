import type { JSX } from 'react';
import { PAL } from '../kit';
import { Cross } from '../kitMeer';
import { Figure } from '../bust';

export default {
  // "buiten je boekje gaan" (to go outside your little book): to go beyond what you may do — the meaning,
  // not the book: a yellow-and-black line on the warehouse floor marks where Bram's work ends, and he
  // steps right over it into the zone beyond, with a red cross over that side: he goes too far.
  'w.boekje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The floor, in depth; beyond the hazard line it is not his: red */}
      <path d="M18 88H102L117 112H3Z" fill={PAL.mist} />
      <path d="M62 88H102L117 112H64Z" fill={PAL.redLight} opacity=".5" />
      <clipPath id="boekje-lijn"><path d="M56 88H63L66 112H56Z" /></clipPath>
      <g clipPath="url(#boekje-lijn)">
        <path d="M50 84H70V114H50Z" fill={PAL.yellow} />
        <path d="M52 94L70 86M52 102L70 94M52 110L70 102M54 117L70 110" stroke={PAL.ink} strokeWidth="3.4" />
      </g>
      <Cross x={98} y={28} r={13} />
      {/* Bram, one foot already over the line */}
      <Figure who="bram" x={60} y={104} s={0.92} step={1.15} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
