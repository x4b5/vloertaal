import { grasstrook } from '../echt/figspul2';
import type { JSX } from 'react';
import { PAL, Move } from '../kit';
import { Figure } from '../bust';
import { Hond } from '../echt/dieren';

export default {
  // "uitlaten": to walk a dog — Jada walks outside on the grass with the brown dog on its red lead,
  // the dog a little ahead of her.
  // On the intro card the two walk in together.
  'w.uitlaten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The grass, with a few tufts */}
      {grasstrook()}
      <Move kind="from" dx={-34} once>
      <Figure who="jada" x={34} y={103} s={0.86} step={0.85} near={[[17, -58], [27, -51]]} />
      <Hond x={84} y={103} s={0.44} />
      {/* The lead, from her hand to the collar */}
      <path d="M60.6 61.6Q80 68 94.8 82.6" fill="none" stroke={PAL.red} strokeWidth="2.4" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
