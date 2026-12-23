import type { JSX } from 'react';
import { PAL, SKIN, limb } from '../kit';
import { ChildBust } from '../child';
import { WritingHand } from '../handwerk';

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
        {/* Her arm from the shoulder, the elbow on the desk, her hand writing with the pencil */}
        <path d={limb([81, 78], [102.6, 88], 11, 10.4)} fill={PAL.skyShade} />
        <circle cx="102.8" cy="87" r="5.9" fill={PAL.sky} />
        <WritingHand x={63} y={92} scale={0.48} rotate={-18} skin={SKIN.amina} sleeve={[PAL.sky, PAL.skyShade]} arm={29} pen={[PAL.yellow, PAL.yellowShade]} tip={PAL.card} end={PAL.redLight} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
