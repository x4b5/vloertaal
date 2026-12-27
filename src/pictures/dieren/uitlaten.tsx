import { Film } from '../film';
import { loop } from '../gang';
import { grasstrook } from '../echt/figspul2';
import type { JSX } from 'react';
import { PAL, r1 } from '../kit';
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
      <Film ms={2100} draw={(t) => {
        const gaat = loop(t, { x: 34, s: 0.86, step: 0.85, n: 3 });
        const hop = gaat.gang?.hop ?? 0;
        return <>
      <Figure who="jada" y={103} s={0.86} step={0.85} {...gaat} near={[[17, -58], [27, -51]]} />
      <g transform={`translate(${r1(gaat.x - 34)} ${r1(-hop)})`}>
      {/* The dog takes shorter steps, so more of them; even angles only: each is a drawing of its own */}
      <Hond x={84} y={103 + hop} s={0.44} poten={2 * Math.round(8 * Math.sin((1 - t) * 10 * Math.PI))} />
      {/* The lead, from her hand to the collar */}
      <path d="M60.6 61.6Q80 68 94.8 82.6" fill="none" stroke={PAL.red} strokeWidth="2.4" />
      </g>
        </>;
      }} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
