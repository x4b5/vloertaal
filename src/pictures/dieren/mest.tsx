import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

/** Manure brown: PAL.brown, its shade side a step darker, its lit top a step lighter. */
const DARK = '#4f2e18';
const LIGHT = '#8a5634';

export default {
  // "de mest": the dung, the manure — a heap of brown stable manure with bits of straw in it, and
  // wavy lines of the smell rising from it.
  'w.mest': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      <path d="M12 102Q14 86 28 80Q32 66 46 62Q54 50 68 54Q82 56 86 70Q102 78 106 102Z" fill={PAL.brown} />
      <path d="M78 57Q86 62 86 70Q102 78 106 102H84Q92 84 78 57Z" fill={DARK} />
      {/* Lumps on the lit side */}
      <path d="M30 82Q36 74 46 76M48 66Q54 58 64 60M24 94Q32 88 42 90M54 84Q62 78 72 82" fill="none" stroke={LIGHT} strokeWidth="3" />
      {/* Bits of straw */}
      <path d="M36 86l7 -3M58 70l6 3M66 92l7 -2M20 98l6 -1M76 76l5 -4M46 96l6 2" stroke={PAL.yellowLight} strokeWidth="1.8" />
      {/* The smell */}
      <path d="M40 50Q36 44 40 38Q44 32 40 26M60 44Q56 38 60 32Q64 26 60 20M80 50Q76 44 80 38Q84 32 80 26" fill="none" stroke={PAL.line} strokeWidth="3" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
