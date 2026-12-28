import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

export default {
  // "de vrijwilliger": the volunteer (someone who helps without pay) — Jada in a lime volunteer's
  // tabard with a white band, one hand raised: "I'll help".
  'w.vrijwilliger': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Her own arm up: "I will help"; the tabard over the shirt, open at the neck */}
      <Bust who="jada" x={52} y={122} scale={0.8} expr="pleased" bold reach={[{ side: 'r', pose: 'open', x: 95, y: 77, rotate: 4, scale: 0.62, elbow: [96.5, 97.5] }]} wear={
        <g>
          <path d="M31 134L32 108Q34 97 46 94L54 94L60 112L66 94L74 94Q86 97 88 108L89 134Z" fill={PAL.lime} />
          <path d="M76 95Q86 98 88 108L89 134L78 134Z" fill={PAL.leaf} opacity=".7" />
          <path d="M33 119H89V126H33Z" fill={PAL.white} />
        </g>
      } />
    </g>
  ),
} as Record<string, () => JSX.Element>;
