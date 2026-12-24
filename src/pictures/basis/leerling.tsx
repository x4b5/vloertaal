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
        <ChildBust x={58} y={96} scale={0.9} skin={SKIN.amina} hair="tails" tone="dark" shirt={[PAL.sky, PAL.skyShade]} />
        <path d="M41.4 66.6L39.6 88M74.6 66.6L76.4 88" stroke={PAL.purple} strokeWidth="5.4" />
        {/* The desk */}
        <rect x="8" y="88" width="104" height="18" rx="3" fill={PAL.card} />
        <rect x="8" y="100" width="104" height="6" rx="2" fill={PAL.cardShade} />
        {/* The exercise book */}
        <path d="M30 83H88L92 97H26Z" fill={PAL.paperShade} transform="translate(0 2)" />
        <path d="M30 83H88L92 97H26Z" fill={PAL.white} />
        <path d="M59 83L59 97" stroke={PAL.mist} strokeWidth="1.6" />
        <path d="M33 88H54M32 92H52M65 88H84" stroke={PAL.line} strokeWidth="1.6" />
        {/* Her arm from the shoulder, the elbow on the desk, her hand writing with the pencil */}
        <path d={limb([80, 72], [102.4, 87], 13.4, 11)} fill={PAL.skyShade} />
        <circle cx="102.8" cy="87" r="5.6" fill={PAL.skyShade} />
        <WritingHand x={63} y={94} scale={0.48} rotate={-18} skin={SKIN.amina} sleeve={[PAL.sky, PAL.skyShade]} arm={29} pen={[PAL.yellow, PAL.yellowShade]} tip={PAL.card} end={PAL.redLight} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
