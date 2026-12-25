import { WritingHand } from '../handwerk';
import type { JSX } from 'react';
import { Ground, PAL, SKIN, Move } from '../kit';
import { Child } from '../child';
import { Bust } from '../bust';

export default {
  // "observeren": to observe, to watch carefully and write it down — Henk holds a clipboard and writes
  // while he watches a toddler (child.tsx) stacking blocks on the floor next to him.
  // On the intro card the pen writes along the line (three rounds).
  'w.observeren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={96} cy={106} rx={20} ry={3} />
      {/* Henk watches, the clipboard in his hand */}
      {/* The clipboard on his forearm in front of him, his other hand writes down what he sees */}
      <Bust who="henk" look="r" x={32} y={124} scale={0.74} expr="neutral" bold reach={[
        { side: 'l', pose: 'side', x: 24, y: 118, rotate: 76, scale: 0.42, mirror: true, elbow: [4, 126], under: (
          <g transform="rotate(4 36 104)">
            <rect x="22" y="90" width="30" height="36" rx="3" fill={PAL.card} />
            <rect x="25" y="95" width="24" height="30" rx="1.5" fill={PAL.white} />
            <rect x="31" y="87" width="12" height="6.4" rx="2" fill={PAL.steel} />
            <path d="M28 100H46M28 106H40" stroke={PAL.line} strokeWidth="2.2" />
          </g>
        ) },
        { side: 'r', x: 62, y: 114, elbow: [70, 126], ownHand: <WritingHand x={40} y={111} scale={0.4} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={20} /> },
      ]} />
      <g transform="translate(19 0)">
            {/* The toddler (child.tsx) sitting on the floor, putting a block on its stack */}
      <rect x="88" y="88" width="11" height="11" rx="1.6" fill={PAL.red} />
      <rect x="88" y="88" width="11" height="2.8" rx="1" fill={PAL.redLight} opacity=".6" />
      <Child
        x={73} y={106} s={1.08} age="toddler" sit skin={SKIN.amina} hair="curls" tone="dark"
        top={[PAL.green, PAL.greenShade]} legs={[PAL.blue, PAL.blueShade]} expr="pleased" look={[1, 0.6]}
        near={[[12.6, -15.6], [17.6, -21]]} wrapNear={(arm) => <Move kind="from" dy={-8} dx={-3}>{arm}</Move>}
      >
        <rect x="13.6" y="-29.4" width="9.6" height="9.6" rx="1.6" fill={PAL.yellow} />
      </Child>
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
