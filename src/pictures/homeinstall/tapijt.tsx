import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "het tapijt": the carpet — a red rug on a wooden living-room floor, seen from a little above so it
  // narrows away from us: a darker border, a yellow diamond in the middle, and a fringe at both ends.
  'w.tapijt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The floor: planks running away from us */}
      <path d="M22 10H98L116 112H4Z" fill={PAL.cardLight} />
      <path d="M41 10L34 112M60 10V112M79 10L86 112" stroke={PAL.card} strokeWidth="1.6" />
      {/* The fringes */}
      <path d={Array.from({ length: 9 }, (_, i) => `M${38 + i * 5.5} 24V18`).join('')} stroke={PAL.paperShade} strokeWidth="2" />
      <path d={Array.from({ length: 12 }, (_, i) => `M${20 + i * 7.3} 100V107`).join('')} stroke={PAL.paperShade} strokeWidth="2.4" />
      {/* The rug, its border and the middle */}
      <path d="M36 24H84L102 100H18Z" fill={PAL.redShade} />
      <path d="M41 30H79L93 94H27Z" fill={PAL.red} />
      <path d="M45 35H75L86 89H34Z" fill="none" stroke={PAL.yellow} strokeWidth="2" />
      <path d="M60 44L74 62L60 80L46 62Z" fill={PAL.yellow} />
      <path d="M60 52L67 62L60 72L53 62Z" fill={PAL.redShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
