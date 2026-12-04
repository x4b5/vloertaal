import type { JSX } from 'react';
import { Ground, PAL } from '../kit';
import { Figure } from '../bust';

export default {
  // "buiten je boekje gaan" (literally: to go outside your little book): to go beyond what you may
  // do — an open book lying flat, grey lines on its pages, and a small worker stepping off the edge
  // of the right page, one foot already outside the book.
  'w.boekje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={100} rx={50} ry={4} />
      {/* The cover, under the pages */}
      <path d="M6 96L14 62H98L106 96Z" fill={PAL.blueShade} />
      {/* The two pages, curving up from the spine */}
      <path d="M56 66Q36 58 16 62L10 92Q34 88 56 96Z" fill={PAL.white} />
      <path d="M56 66Q76 58 96 62L102 92Q78 88 56 96Z" fill={PAL.paper} />
      <path d="M56 66Q76 58 96 62L97 66Q76 62 56 70Z" fill={PAL.paperShade} opacity=".6" />
      <path d="M56 66V96" stroke={PAL.paperShade} strokeWidth="2" />
      {/* The lines of text on both pages */}
      <path d="M22 70Q34 67 48 71M21 76Q34 73 48 77M20 82Q33 79 48 83" fill="none" stroke={PAL.line} strokeWidth="1.8" />
      <path d="M64 71Q76 67 88 69M64 77Q76 73 89 75M64 83Q76 79 90 81" fill="none" stroke={PAL.line} strokeWidth="1.8" />
      {/* The worker stepping off the right page */}
      <Figure who="amina" x={96} y={74} s={0.5} step={1} expr="neutral" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
