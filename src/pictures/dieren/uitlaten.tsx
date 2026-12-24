import type { JSX } from 'react';
import { PAL } from '../kit';
import { Figure } from '../bust';
import { Hond } from '../echt/dieren';

export default {
  // "uitlaten": to walk a dog — Jada walks outside on the grass with the brown dog on its red lead,
  // the dog a little ahead of her.
  'w.uitlaten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The grass, with a few tufts */}
      <path d="M8 104Q60 99 112 104V108Q60 105 8 108Z" fill={PAL.leaf} />
      <path d="M14 103L12 97M17 103L18 96M58 101L56 95M61 101L62 94M104 102L102 96M107 103L108 97" stroke={PAL.leafShade} strokeWidth="2" />
      <Figure who="jada" x={34} y={103} s={0.86} step={0.85} near={[[17, -58], [27, -51]]} />
      <Hond x={84} y={103} s={0.44} />
      {/* The lead, from her hand to the collar */}
      <path d="M60.6 61.6Q80 68 94.8 82.6" fill="none" stroke={PAL.red} strokeWidth="2.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
