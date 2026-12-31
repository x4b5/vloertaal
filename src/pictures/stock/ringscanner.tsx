import type { JSX } from 'react';
import { Box, Ground, Hand, PAL, SKIN } from '../kit';

export default {
  // "de ringscanner": the ring scanner (a small scanner you wear on your finger) — a hand seen from the
  // side, index finger straight, with the small black scanner strapped on it like a ring; its red beam
  // goes from the window at its front to the barcode on a box.
  'w.ringscanner': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={86} cy={104} rx={26} ry={4} />
      <g transform="translate(0 -6)">
      {/* The box with its barcode label */}
      <Box x={70} y={50} w={32} h={60} depth={10} tape={false} />
      <rect x="74" y="62" width="24" height="26" rx="1.5" fill={PAL.white} />
      <path d="M77 66V82M80 66V82M84 66V82M87 66V82M91 66V82M94 66V82" stroke={PAL.ink} strokeWidth="1.8" />
      {/* The beam */}
      <path d="M56.6 71L76 60V84Z" fill={PAL.red} opacity=".22" />
      <path d="M75 73H97" stroke={PAL.red} strokeWidth="2.4" />
      <Hand pose="press" x={6} y={88} rotate={90} scale={1.15} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={14} />
      {/* The small scanner on the finger, as a ring: the strap round it, the body on top, the window at the front */}
      <path d="M40.6 74.6Q38.6 80.4 40.6 86.4L46.6 86.8Q44.8 80.6 46.8 74.6Z" fill={PAL.slateDark} />
      <rect x="35.4" y="64.4" width="20" height="11.4" rx="3" fill={PAL.slate} />
      <path d="M38.4 64.4H52.4Q55.4 64.4 55.4 67.4H35.4Q35.4 64.4 38.4 64.4Z" fill={PAL.steelDark} />
      <rect x="53.6" y="67.6" width="3" height="6.4" rx="1" fill={PAL.red} />
      <circle cx="41" cy="71" r="1.6" fill={PAL.lime} />
      <path d="M36 70Q24 68 18 76" fill="none" stroke={PAL.slateDark} strokeWidth="1.8" />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
