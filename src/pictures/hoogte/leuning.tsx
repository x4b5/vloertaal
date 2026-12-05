import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de leuning": the railing — a yellow guard rail along the edge of a concrete platform: three
  // posts, a top rail, a middle rail and a toe board; a hand in a blue sleeve holds on to the top rail.
  'w.leuning': () => (
    <g>
      {/* The platform: its top seen a little from above, and its front edge */}
      <path d="M14 88H106L110 94H10Z" fill={PAL.paperShade} />
      <rect x="10" y="94" width="100" height="10" rx="1" fill={PAL.steel} />
      <rect x="10" y="94" width="100" height="2.4" fill={PAL.line} />
      {/* The posts */}
      {[18, 60, 102].map((x) => (
        <g key={x}>
          <rect x={x - 3.5} y="30" width="7" height="60" rx="1" fill={PAL.yellow} />
          <rect x={x + 0.6} y="30" width="2.9" height="60" fill={PAL.yellowShade} />
          <rect x={x - 5} y="87" width="10" height="3.4" rx="1" fill={PAL.yellowDark} />
        </g>
      ))}
      {/* The middle rail and the toe board */}
      <rect x="14" y="57" width="92" height="6" rx="1" fill={PAL.yellow} />
      <rect x="14" y="60.4" width="92" height="2.6" fill={PAL.yellowShade} />
      <rect x="14" y="78" width="92" height="9" rx="1" fill={PAL.yellow} />
      <rect x="14" y="83" width="92" height="4" fill={PAL.yellowShade} />
      {/* The top rail */}
      <rect x="12" y="28" width="96" height="8" rx="1.5" fill={PAL.yellow} />
      <rect x="12" y="32.4" width="96" height="3.6" fill={PAL.yellowShade} />
      <path d="M15 29.6H32" stroke={PAL.yellowShine} strokeWidth="1.6" strokeLinecap="round" opacity=".9" />
      {/* A hand holds on to it: the arm comes up from below, the fist round the rail (5 December
          2026, pose "grip": the rail through the fist, the thumb over it) */}
      <Hand pose="grip" x={47} y={44.8} rotate={6} scale={0.85} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} arm={92} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
