import type { JSX } from 'react';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';
import { Bust } from '../bust';
import group44 from '../group44';

export default {
  // "wachten": to wait — a guest sits at the laid table with an empty plate and waits for the food;
  // the clock above: time goes by ("Tafel zes wacht op het eten").
  'w.wachten': () => (
    <g>
      <g transform="translate(-8 -15) scale(1.15)">
        <Bust who="amina" x={54} y={88} scale={0.66} expr="neutral" bold />
        <g transform="translate(8 42) scale(0.82)">{group44['w.tafel']()}</g>
      </g>
      <Clock cx={95} cy={27} r={18} hour={1} minute={35} face={<path d="M95 27V11.3A15.7 15.7 0 0 1 104.2 39.7Z" fill={PAL.blueLight} opacity=".55" />} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
