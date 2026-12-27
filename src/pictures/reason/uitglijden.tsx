import { gladplas } from '../echt/figspul2';
import type { JSX } from 'react';
import { Motion, PAL, Move } from '../kit';
import { Figure } from '../bust';

export default {
  // "uitglijden": to slip — Bram on a wet patch: his front foot shoots forward and up, he tips over
  // backwards, his arms fly up. Motion lines behind the sliding foot, a few splashes.
  // On the intro card he skids over the wet patch, then he tips over backwards.
  'w.uitglijden': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The puddle on the floor */}
      {gladplas()}
      {/* Bram, tipping back from his back foot */}
      <Move kind="from" dx={-26} once><g transform="translate(13 1) rotate(-26 40 100)"><Move kind="tip" turn={26} at={[40, 100]} once>
        <Figure who="bram" x={52} y={100} s={0.86} step={1} expr="disappointed" near={[[20, -82], [26, -95]]} far={[[-18, -82], [-20, -96]]} open />
      </Move></g></Move>
      {/* The foot slides away; water splashes */}
      <Move kind="show" once>
      <Motion x={98} y={72} dir={-160} spread={40} n={3} len={9} gap={8} color={PAL.line} width={3.2} />
      <path d="M50 94L46 88M56 92L56 86M62 94L66 88" stroke={PAL.sky} strokeWidth="2.6" />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
