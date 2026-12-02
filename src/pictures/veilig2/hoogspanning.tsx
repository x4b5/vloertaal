import type { JSX } from 'react';
import { PAL, Shine } from '../kit';

export default {
  // "hoogspanning": high voltage — a yellow triangle with its point up and a black edge, as in ISO 7010
  // (W012, electricity), with a black lightning bolt inside that ends in an arrowhead. No text. (Until
  // 29 November 2026 the same triangle with an exclamation mark was "het waarschuwingsbord".)
  'w.hoogspanning': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The depth edge, a thin yellow rim (so the black edge also reads on the dark card; style B, 2
          December 2026, like "pas op"), the black edge and the yellow field */}
      <path d="M60 18L105 98H15Z" fill={PAL.yellowDark} stroke={PAL.yellowDark} strokeWidth="17" transform="translate(0 3.5)" />
      <path d="M60 18L105 98H15Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="17" />
      <path d="M60 18L105 98H15Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="10" />
      <path d="M60 32L94 93H26Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="5" />
      <path d="M77 62L94 93H60Z" fill={PAL.yellowShade} opacity=".55" />
      {/* The lightning bolt: down to the left, with an arrowhead at its end */}
      <path d="M66 46L54 66H64L55 80" fill="none" stroke={PAL.ink} strokeWidth="5" />
      <path d="M49 76L54 88L61 77Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="2" />
      <Shine d="M46 44L36 62" color={PAL.yellowShine} width={4} opacity={0.9} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
