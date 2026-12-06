import type { JSX } from 'react';
import { Hand, PAL, SKIN } from '../kit';

export default {
  // "de deurbel": the doorbell — a green front door in its white frame, and on the brick wall beside it
  // the doorbell: a steel plate with a round lit button. A hand (in the blue sleeve of Bram's work shirt)
  // presses it, and the bell rings (sound arcs).
  'w.deurbel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The brick wall */}
      <rect x="50" y="4" width="66" height="112" fill={PAL.clayLight} />
      <path d="M50 18H116M50 34H116M50 50H116M50 66H116M50 82H116M50 98H116" stroke={PAL.clay} strokeWidth="1.6" />
      {/* The door in its frame: the glass, the letterbox, the handle */}
      <rect x="4" y="4" width="50" height="112" fill={PAL.paper} />
      <rect x="10" y="10" width="38" height="106" fill={PAL.green} />
      <rect x="40" y="10" width="8" height="106" fill={PAL.greenShade} />
      <rect x="16" y="16" width="22" height="26" rx="1" fill={PAL.ice} />
      <rect x="16" y="78" width="20" height="5" rx="1" fill={PAL.steel} />
      <rect x="40" y="58" width="4" height="12" rx="1" fill={PAL.steel} />
      {/* The bell plate and its button */}
      <rect x="72" y="46" width="20" height="30" rx="2" fill={PAL.steelDark} transform="translate(1.4 1.6)" />
      <rect x="72" y="46" width="20" height="30" rx="2" fill={PAL.silver} />
      <rect x="75" y="49" width="14" height="6" rx="1" fill={PAL.white} />
      <circle cx="82" cy="65" r="6" fill={PAL.yellowLight} stroke={PAL.steel} strokeWidth="1.6" />
      {/* The ring */}
      <g fill="none" stroke={PAL.slate} strokeWidth="2.6">
        <path d="M98 44Q104 50 102 58" />
        <path d="M104 38Q112 48 110 60" />
      </g>
      {/* The finger on the button */}
      <Hand pose="press" x={107} y={99} rotate={-30} scale={0.9} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
