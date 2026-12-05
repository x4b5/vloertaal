import type { JSX } from 'react';
import { Ground, Move, PAL, SKIN, Shine } from '../kit';
import { Child } from '../child';

/** A toy block: front square, a lit top and a shaded right side. */
const block = (x: number, y: number, s: number, c: string, sh: string, light: string) => (
  <g>
    <path d={`M${x} ${y}L${x + 5} ${y - 5}H${x + s + 5}L${x + s} ${y}Z`} fill={light} />
    <path d={`M${x + s} ${y}L${x + s + 5} ${y - 5}V${y + s - 5}L${x + s} ${y + s}Z`} fill={sh} />
    <rect x={x} y={y} width={s} height={s} rx="2" fill={c} />
  </g>
);

export default {
  // "spelen": to play — a toddler (the style-B child of child.tsx) sits on the floor and builds a tower of toy blocks: the blue block
  // in its hand goes on top of the red and the yellow one.
  // On the intro card the arm brings the block up and over onto the tower (playing: three rounds).
  'w.spelen': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={105} rx={50} ry={4} />
      {/* The tower */}
      {block(78, 86, 18, PAL.red, PAL.redShade, PAL.redLight)}
      {block(78, 68, 18, PAL.yellow, PAL.yellowShade, PAL.yellowShine)}
      {/* The toddler (child.tsx), sitting on the floor, its legs out to the tower; the arm and the blue
          block turn up from the shoulder onto the tower */}
      <Child
        x={37} y={104} s={1.8} age="toddler" sit skin={SKIN.amina} hair="short" tone="dark"
        top={[PAL.green, PAL.greenShade]} legs={[PAL.blue, PAL.blueShade]} expr="pleased" look={[1, -0.4]}
        near={[[14.4, -17.8], [21, -23]]}
        wrapNear={(arm) => (
          <Move kind="turn" turn={-40} at={[6.2, -19.2]}>
            <g transform="scale(0.5556) translate(-37 -104)">{block(78, 50, 18, PAL.sky, PAL.skyShade, PAL.ice)}</g>
            {arm}
          </Move>
        )}
      />
      <Shine d="M82 90V98" width={3} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
