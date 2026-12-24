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
      <Bust who="henk" x={30} y={118} scale={0.68} expr="thinking" bold reach={[
        { side: 'r', pose: 'pinch', x: 61, y: 117, rotate: 4, scale: 0.46, elbow: [60, 134], keep: true, hold: (
          <g transform="translate(36 5) rotate(5 31 90)">
            <rect x="14" y="70" width="32" height="38" rx="3" fill={PAL.card} />
            <rect x="17" y="75" width="26" height="30" rx="1.5" fill={PAL.white} />
            <rect x="24" y="66.6" width="12" height="7" rx="2" fill={PAL.steel} />
            <path d="M21 83H39M21 90H39M21 97H32" stroke={PAL.line} strokeWidth="2.2" />
          </g>
        ) },
      ]} />
      <g transform="translate(17 0)">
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
