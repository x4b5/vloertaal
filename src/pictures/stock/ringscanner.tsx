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
      <path d="M62 73L76 60V84Z" fill={PAL.red} opacity=".22" />
      <path d="M75 73H97" stroke={PAL.red} strokeWidth="2.4" />
      <Hand pose="press" x={6} y={88} rotate={90} scale={1.15} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={14} />
      {/* The scanner on the finger: its strap round the finger, its body on top, the red window at the front */}
      <g transform="translate(0 7)">
      <rect x="43" y="71" width="9" height="15" rx="1.5" fill={PAL.slateDark} />
      <rect x="34" y="58" width="28" height="16" rx="3" fill={PAL.slate} />
      <rect x="34" y="58" width="28" height="4" rx="2" fill={PAL.steelDark} />
      <rect x="59" y="61" width="4" height="10" rx="1" fill={PAL.red} />
      <circle cx="42" cy="66" r="2.2" fill={PAL.lime} />
      </g>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
