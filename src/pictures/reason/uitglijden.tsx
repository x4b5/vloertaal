import type { JSX } from 'react';
import { Motion, PAL, Shine } from '../kit';
import { Figure } from '../bust';

export default {
  // "uitglijden": to slip — Bram on a wet patch: his front foot shoots forward and up, he tips over
  // backwards, his arms fly up. Motion lines behind the sliding foot, a few splashes.
  'w.uitglijden': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The puddle on the floor */}
      <ellipse cx="62" cy="103" rx="46" ry="5.6" fill={PAL.ice} />
      <ellipse cx="66" cy="104" rx="34" ry="3" fill={PAL.sky} opacity=".35" />
      <Shine d="M30 101.6Q38 100 48 100.6" width={2.4} opacity={0.9} />
      {/* Bram, tipping back from his back foot */}
      <g transform="translate(13 1) rotate(-26 40 100)">
        <Figure who="bram" x={52} y={100} s={0.86} step={1} expr="disappointed" near={[[20, -82], [26, -95]]} far={[[-18, -82], [-20, -96]]} open />
      </g>
      {/* The foot slides away; water splashes */}
      <Motion x={98} y={72} dir={-160} spread={40} n={3} len={9} gap={8} color={PAL.line} width={3.2} />
      <path d="M50 94L46 88M56 92L56 86M62 94L66 88" stroke={PAL.sky} strokeWidth="2.6" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
