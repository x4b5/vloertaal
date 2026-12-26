import { Leunmouw } from '../samen';
import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';
import { WritingHand } from '../handwerk';

export default {
  // "de leerling": the student (at school) — a school child (the style-B child of child.tsx) with the straps of a backpack, at a
  // school desk, writing in an exercise book with a big yellow pencil.
  'w.leerling': () => {
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The school child (child.tsx) in a sky-blue sweater, with the purple straps of a backpack */}
        <ChildBust x={58} y={96} scale={0.9} skin={SKIN.amina} hair="tails" tone="dark" look={[0.2, 1]} shirt={[PAL.sky, PAL.skyShade]} />
        <path d="M41.4 66.6L39.6 88M74.6 66.6L76.4 88" stroke={PAL.purple} strokeWidth="5.4" />
        {/* The desk */}
        <rect x="8" y="88" width="104" height="18" rx="3" fill={PAL.card} />
        <rect x="8" y="101" width="104" height="25" fill={PAL.cardShade} />
        {/* The exercise book */}
        <path d="M30 83H88L92 97H26Z" fill={PAL.paperShade} transform="translate(0 2)" />
        <path d="M30 83H88L92 97H26Z" fill={PAL.white} />
        <path d="M59 83.6V96.4" stroke={PAL.mist} strokeWidth=".9" strokeLinecap="butt" />
        <path d="M33 88H54M32 92H52M65 88H84" stroke={PAL.line} strokeWidth="1.6" />
        {/* Her arm from the shoulder, the elbow on the desk, her hand writing with the pencil */}
        <Leunmouw c={[PAL.sky, PAL.skyShade]} d="M77 67.4C87 66.6 97 73.6 102.6 83.6C105.6 89 104.4 95.4 99 96.6C93 97.4 87 96.2 82.4 95.6L82 86.4C84.4 86.8 87.6 87 89.6 86C85.4 83 81 80.4 77.4 78.6Z" plooi="M89.6 86Q93.6 86.4 96.4 84.4M91 88.6Q96 89.6 99.6 87M80 71.4Q86 73.4 90 77.6" />
        <WritingHand x={56} y={94.6} scale={0.44} rotate={-14} skin={SKIN.amina} sleeve={[PAL.sky, PAL.skyShade]} arm={5} pen={[PAL.yellow, PAL.yellowShade]} tip={PAL.card} end={PAL.redLight} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
