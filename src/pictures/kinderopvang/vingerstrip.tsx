import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Hand, PAL, SKIN, Shade, Shine } from '../kit';

export default {
  // "de vingerstrip": the finger guard — round 8, 5 December 2026: a close-up of the hinge side of an
  // open door: the white wall and frame on the left, the wooden door on the right, and over the gap
  // between them a wide orange rubber strip with ribs, top to bottom, so small fingers cannot get in.
  // A child's open hand lies flat on the door beside it, safe; a green tick. Before, a whole door with
  // a thin blue strip: the strip was too small to see.
  'w.vingerstrip': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The wall and the door frame */}
      <rect x="0" y="0" width="40" height="120" fill={PAL.mist} />
      <rect x="30" y="0" width="12" height="120" fill={PAL.steel} />
      {/* The door, close */}
      <Shade color={PAL.cardShade} opacity={1} at={[118, 60, 14, 120]}>
        <rect x="62" y="0" width="58" height="120" fill={PAL.card} />
      </Shade>
      <path d="M70 0V120" stroke={PAL.cardShade} strokeWidth="2" />
      {/* The finger strip over the gap, with its ribs */}
      <path d="M38 0H66V120H38Z" fill={PAL.orange} />
      <path d="M58 0H66V120H58Z" fill={PAL.orangeShade} />
      <path d="M40 14H64M40 34H64M40 54H64M40 74H64M40 94H64M40 114H64" stroke={PAL.orangeShade} strokeWidth="2.4" />
      <Shine d="M43 4V40" width={2.6} opacity={0.7} />
      {/* The child's hand flat on the door, beside the strip */}
      <Hand pose="open" x={90} y={92} rotate={-8} scale={0.86} skin={SKIN.jada} sleeve={[PAL.sky, PAL.skyShade]} arm={70} />
      <Tick x={96} y={20} r={14} color={PAL.green} shade={PAL.greenShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
