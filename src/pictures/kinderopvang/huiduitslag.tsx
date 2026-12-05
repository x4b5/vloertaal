import type { JSX } from 'react';
import { PAL, SKIN } from '../kit';
import { ChildBust } from '../child';

/** The rash in the child's own box (ChildBust, 120 x 140): pink patches [x, y, r], each with a few red dots. */
const PATCHES: [number, number, number][] = [
  [47.4, 80, 5.4], [72.6, 80, 5.4], [56.4, 61, 3.8], [64.4, 91.6, 3.4], [57.4, 93, 2.6],
];
const DOTS: [number, number, number][] = [
  [45.4, 78.4, 1.7], [49.2, 79.8, 1.5], [46.6, 82.6, 1.5], [50.4, 83.2, 1.3],
  [74.6, 78.4, 1.7], [70.8, 79.8, 1.5], [73.4, 82.6, 1.5], [69.6, 83.2, 1.3],
  [55, 60.2, 1.4], [58, 62, 1.3], [63.4, 90.8, 1.4], [66.2, 92.6, 1.3], [57.4, 93.4, 1.3],
];

export default {
  // "de huiduitslag": the rash — a toddler's head and shoulders (the style-B child of child.tsx), a
  // little worried, with pink patches of small red spots on its cheeks, forehead and chin.
  'w.huiduitslag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={60} y={118} scale={1.08} age="toddler" skin={SKIN.bram} hair="bob" tone="light" lash shirt={[PAL.yellow, PAL.yellowShade]} emotion="worried" />
      {/* The spots, in the bust's own box */}
      <g transform="translate(60 118) scale(1.08) translate(-60 -134)">
        {PATCHES.map(([x, y, r]) => <circle key={`p${x}-${y}`} cx={x} cy={y} r={r} fill={PAL.redLight} opacity=".85" />)}
        {DOTS.map(([x, y, r]) => <circle key={`d${x}-${y}`} cx={x} cy={y} r={r} fill={PAL.red} />)}
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
