import { Blad, Voorkant } from '../zitten';
import type { JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Bust, StrangerBust } from '../bust';

export default {
  // "onderhandelen": to negotiate — Bram (for the workers) and the director (the man in the suit of "de
  // ondernemingsraad") across a table with a paper between them; two arrows go back and forth: they talk
  // until both agree.
  'w.onderhandelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="bram" x={18} y={104} scale={0.66} expr="thinking" talk bold />
      <StrangerBust x={102} y={104} scale={0.68} flip />
      <g transform="translate(9 6) scale(0.85)">
        <CurveArrow from={[40, 34]} to={[80, 34]} bend={12} color={PAL.sky} width={6} head={10} />
        <CurveArrow from={[80, 52]} to={[40, 52]} bend={12} color={PAL.orange} width={6} head={10} />
      </g>
      <g transform="translate(-11 -19) scale(1.18)">
        {/* The table: its top, then its front */}
        <Voorkant x0={-6} x1={126} y={104} floor={136} />
        <Blad x0={-8} x1={128} y={96} h={7} />
        <path d="M48 98.5L52 93H70L66 98.5Z" fill={PAL.white} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
