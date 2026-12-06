import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "de order": the order (what one customer ordered) — the order slip of one customer: at its top the
  // customer (a person sign) and a barcode, below it the three things ordered, each drawn small with a
  // line, and beside it the crate with those same three things picked into it.
  'w.order': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="14" y="10" width="60" height="84" rx="2" fill={PAL.paperShade} transform="translate(2 3)" />
      <rect x="14" y="10" width="60" height="84" rx="2" fill={PAL.white} />
      {/* The customer */}
      <rect x="20" y="16" width="48" height="18" rx="2" fill={PAL.ice} opacity=".6" />
      <circle cx="30" cy="22" r="4" fill={PAL.blue} />
      <path d="M23 32Q23 26 30 26Q37 26 37 32Z" fill={PAL.blue} />
      <path d="M44 20V30M47 20V30M51 20V30M54 20V30M58 20V30M61 20V30" stroke={PAL.ink} strokeWidth="1.6" />
      {/* The three things: a tin, a bottle, a box */}
      <rect x="22" y="42" width="8" height="10" rx="1" fill={PAL.red} />
      <path d="M24 60H28V62L30 65V74H22V65L24 62Z" fill={PAL.green} />
      <rect x="21" y="80" width="10" height="9" rx="1" fill={PAL.card} />
      <path d="M36 47H64M36 68H60M36 84H62" stroke={PAL.line} strokeWidth="2.6" />
      {/* The crate with them in it */}
      <rect x="84" y="62" width="8" height="12" rx="1" fill={PAL.red} />
      <path d="M96 52H100V55L103 59V72H93V59L96 55Z" fill={PAL.green} />
      <rect x="104" y="58" width="10" height="14" rx="1" fill={PAL.card} />
      <rect x="78" y="70" width="40" height="34" rx="2" fill={PAL.blue} />
      <rect x="110" y="70" width="8" height="34" rx="2" fill={PAL.blueShade} />
      <rect x="86" y="76" width="16" height="6" rx="2" fill={PAL.blueShade} />
      <path d="M82 92H112M82 98H112" stroke={PAL.blueShade} strokeWidth="1.8" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
