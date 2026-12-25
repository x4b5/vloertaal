import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Hand, PAL, SKIN } from '../kit';
import { Terminal } from './parts';

export default {
  // "handmatig": by hand (not with the scanner) — the barcode is torn and will not scan (red cross), so
  // a finger types the number in on the scanner's keypad: by hand.
  'w.handmatig': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The torn barcode label */}
      <g transform="rotate(-8 30 26)">
        <path d="M8 14H52V26L46 30L52 34V40H8Z" fill={PAL.paperShade} transform="translate(1.4 2)" />
        <path d="M8 14H52V26L46 30L52 34V40H8Z" fill={PAL.white} />
        <path d="M13 18V36M16 18V36M20 18V36M23 18V36M28 18V36M31 18V36M35 18V36M38 18V36M42 18V36" stroke={PAL.ink} strokeWidth="1.8" />
      </g>
      <Cross x={56} y={16} r={10} />
      <Terminal x={52} y={40} s={1.05} screen={
        <path d="M11 22H15M18 22H22M25 22H29" stroke={PAL.slate} strokeWidth="2.4" />
      } />
      <Hand pose="press" x={48} y={118} rotate={30} scale={0.82} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
