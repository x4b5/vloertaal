import type { JSX } from 'react';
import { Ground, Hand, Motion, PAL, SKIN, Shine } from '../kit';

/** A crumb of dirt: a small rounded lump, its shade under it. */
const crumb = (x: number, y: number, r: number) => (
  <g key={`${x}-${y}`}>
    <ellipse cx={x} cy={y + 0.6} rx={r} ry={r * 0.8} fill={PAL.brown} />
    <ellipse cx={x - r * 0.2} cy={y} rx={r * 0.7} ry={r * 0.55} fill={PAL.cardDark} />
  </g>
);

export default {
  // "opvegen": to sweep up — seen from the side: a hand brush sweeps crumbs of dirt along the floor into a
  // blue dustpan that lies on the left, its thin lip on the floor and its handle up; crumbs go over the lip.
  'w.opvegen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={58} cy={104} rx={52} ry={3.6} />
      {/* The dustpan from the side: the handle, the back wall, the side wall sloping down to the lip */}
      <path d="M20 80L10 62" stroke={PAL.blueShade} strokeWidth="6" />
      <path d="M18 103V78H24L62 101V103Z" fill={PAL.blue} />
      <path d="M18 103V78H24V103Z" fill={PAL.blueShade} />
      <path d="M18 103H64" stroke={PAL.blueShade} strokeWidth="2.4" />
      <Shine d="M28 86L54 100" width={2} opacity={0.5} />
      {/* The crumbs: going in over the lip, and still on the floor */}
      {[[50, 93, 2.4], [58, 96.6, 2.2], [66, 101.4, 2.6], [72, 100.6, 2], [62, 101.6, 1.8]].map(([x, y, r]) => crumb(x, y, r))}
      {/* The brush: bristles on the floor, the wooden back, the handle up to the hand */}
      <path d="M78 94H100L102 104H76Z" fill={PAL.slate} />
      <path d="M93 94H100L102 104H95Z" fill={PAL.slateDark} />
      <rect x="76" y="86" width="26" height="9" rx="1.6" fill={PAL.wood} />
      <rect x="95" y="86" width="7" height="9" rx="1.6" fill={PAL.woodShade} />
      <path d="M97 87L107 68" stroke={PAL.wood} strokeWidth="6" />
      <Shine d="M79 88.6H89" width={2} opacity={0.5} />
      {/* The fist round the handle, the arm off to the right */}
      <Hand pose="grip" x={111.9} y={77.7} rotate={-62} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={20} />
      <Motion x={106} y={98} dir={0} spread={30} n={2} len={5} gap={1} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
