import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shine } from '../kit';
import { Child } from '../child';
import { Bust } from '../bust';

export default {
  // "observeren": to observe, to watch carefully and write it down — Henk holds a clipboard and writes
  // while he watches a toddler (child.tsx) stacking blocks on the floor next to him.
  // On the intro card the pen writes along the line (three rounds).
  'w.observeren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={88} cy={106} rx={22} ry={3} />
      {/* Henk holds the clipboard and writes on it, both arms from his shoulders */}
      <Bust who="henk" x={44.9} y={116} scale={0.74} expr="thinking" bold reach={[
        { side: 'l', pose: 'hold', x: 12, y: 114, rotate: 8, scale: 0.46, mirror: true, elbow: [14, 130], under: (
          <g>
            {/* The clipboard */}
          <rect x="14" y="70" width="38" height="44" rx="4" fill={PAL.cardDark} transform="rotate(-8 33 92)" />
          <rect x="12" y="68" width="38" height="44" rx="4" fill={PAL.card} transform="rotate(-8 31 90)" />
          <g transform="rotate(-8 31 90)">
            <rect x="16" y="74" width="30" height="34" rx="1.5" fill={PAL.white} />
            <rect x="24" y="64" width="14" height="7" rx="2.5" fill={PAL.steel} />
            <path d="M20 82H42M20 90H42M20 98H34" stroke={PAL.line} strokeWidth="2.2" />
          </g>
          </g>
        ) },
        { side: 'r', pose: 'pinch', x: 62, y: 103, rotate: -58, scale: 0.5, mirror: true, elbow: [76, 114], move: { kind: 'fast', dx: -10 },
          hold: <path d="M38 98L54 86" stroke={PAL.sky} strokeWidth="4.4" /> },
      ]} />
            {/* The toddler (child.tsx) sitting on the floor, putting a block on its stack */}
      <rect x="88" y="88" width="11" height="11" rx="1.6" fill={PAL.red} />
      <rect x="88" y="88" width="11" height="2.8" rx="1" fill={PAL.redLight} opacity=".6" />
      <Child
        x={73} y={106} s={1.08} age="toddler" sit skin={SKIN.amina} hair="curls" tone="dark"
        top={[PAL.green, PAL.greenShade]} legs={[PAL.blue, PAL.blueShade]} expr="pleased" look={[1, 0.6]}
        near={[[12.6, -15.6], [17.6, -21]]}
      >
        <rect x="13.6" y="-29.4" width="9.6" height="9.6" rx="1.6" fill={PAL.yellow} />
      </Child>
      <Shine d="M18 72L28 70.6" width={2.4} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
