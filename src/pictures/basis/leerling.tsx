import type { JSX } from 'react';
import { Hand, PAL, SKIN, limb } from '../kit';
import { ChildBust } from '../child';

export default {
  // "de leerling": the student (at school) — a school child (the style-B child of child.tsx) with the straps of a backpack, at a
  // school desk, writing in an exercise book with a big yellow pencil.
  'w.leerling': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The school child (child.tsx) in a sky-blue sweater, with the purple straps of a backpack */}
        <ChildBust x={60} y={106} scale={1} skin={SKIN.amina} hair="tails" tone="dark" shirt={[PAL.sky, PAL.skyShade]} />
        <path d="M41.6 72.4L39.6 92M78.4 72.4L80.4 92" stroke={PAL.purple} strokeWidth="5.4" />
        {/* The desk */}
        <rect x="8" y="88" width="104" height="18" rx="3" fill={PAL.card} />
        <rect x="8" y="100" width="104" height="6" rx="2" fill={PAL.cardShade} />
        {/* The exercise book */}
        <path d="M30 80H88L92 96H26Z" fill={PAL.paperShade} transform="translate(0 2)" />
        <path d="M30 80H88L92 96H26Z" fill={PAL.white} />
        <path d="M59 80L59 96" stroke={PAL.mist} strokeWidth="1.6" />
        <path d="M33 85H54M32 90H52M65 85H84" stroke={PAL.line} strokeWidth="1.6" />
        {/* The pencil between thumb and index finger (5 December 2026, pose "pinch"), the arm in her sleeve */}
        {/* Her near arm rests on the desk: the upper arm from her shoulder, then the hand */}
        <path d={limb([84, 79], [104, 76], 9, 8)} fill={PAL.skyShade} />
        <g transform="rotate(14 71 88)">
          <path d="M91 64L71 88" stroke={PAL.yellow} strokeWidth="5" />
          <path d="M71 88L68 93L74 90Z" fill={PAL.ink} />
          <path d="M91 64L94 60" stroke={PAL.redLight} strokeWidth="5" />
          <Hand pose="pinch" x={90.9} y={71.6} rotate={-140} scale={0.55} skin={SKIN.amina} sleeve={[PAL.sky, PAL.skyShade]} arm={24} />
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
