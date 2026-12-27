import { Reikt, type Moment } from '../reikt';
import type { JSX } from 'react';
import { PAL } from '../kit';

export default {
  // "tandenpoetsen": to brush your teeth — Henk (the client) brushes his teeth: a blue toothbrush held
  // across his mouth in his own hand, white toothpaste foam at the corners of his mouth.
  // On the intro card the brush goes back and forth along his teeth (three rounds).
  'w.tandenpoetsen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Foam at the mouth; the toothbrush (bristles on the teeth, the handle out to the right) in
          his fist (the grip pose), his arm from the shoulder, the elbow down (6 December 2026) */}
      <Reikt ms={3200} momenten={Array.from({ length: 10 }, (_, i): Moment => [i / 10, { x: i % 2 ? 89 : 96 }])} who="bram" bare trui={[PAL.sky, PAL.skyShade]} x={57.2} y={150} scale={1.05} expr="joy" bold reach={[{ side: 'r', pose: 'rug', x: 92, y: 108, rotate: -8, scale: 0.86, elbow: [101, 134], front: <>
        {[[55.4, 95.4, 1.9], [68.6, 95, 2], [58.6, 97.6, 1.5]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={PAL.white} stroke={PAL.ice} strokeWidth="1" />
        ))}
      </>, hold: <>
        <rect x="55.6" y="89" width="13" height="5.2" rx="1.2" fill="#f7fbfd" stroke={PAL.line} strokeWidth=".7" />
        <path d="M58.4 89.4V94M61.2 89.4V94M64 89.4V94M66.6 89.4V94" stroke={PAL.sky} strokeWidth="1" opacity=".7" />
        <path d="M56 95.8H72Q80 95.6 104 95" stroke={PAL.skyShade} strokeWidth="4" />
        <path d="M56 95.2H72Q80 95 104 94.4" stroke={PAL.sky} strokeWidth="2.8" />
      </> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
