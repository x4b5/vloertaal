import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

export default {
  // "tandenpoetsen": to brush your teeth — Henk (the client) brushes his teeth: a blue toothbrush held
  // across his mouth in his own hand, white toothpaste foam at the corners of his mouth.
  // On the intro card the brush goes back and forth along his teeth (three rounds).
  'w.tandenpoetsen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Foam at the mouth; the toothbrush (bristles on the teeth, the handle out to the right) in
          his fist (the grip pose), his arm from the shoulder, the elbow down (6 December 2026) */}
      <Bust who="bram" bare trui={[PAL.sky, PAL.skyShade]} x={57.2} y={150} scale={1.05} expr="joy" bold reach={[{ side: 'r', pose: 'grip', x: 90, y: 99.5, rotate: 0, scale: 0.86, elbow: [100, 130], move: { kind: 'turn', turn: 12 }, front: <>
        {[[47, 84, 2.6], [64, 90.6, 2.4], [49, 90.6, 2], [55, 92, 1.8]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={PAL.white} stroke={PAL.ice} strokeWidth="1.4" />
        ))}
      </>, hold: <>
        <rect x="50" y="81.6" width="13" height="4.4" rx="1.4" fill={PAL.white} />
        <path d="M53 81.6V86M56.6 81.6V86M60 81.6V86" stroke={PAL.mist} strokeWidth="1" />
        <path d="M51 87.8H102" stroke={PAL.skyShade} strokeWidth="4.4" />
        <path d="M51 87.2H102" stroke={PAL.sky} strokeWidth="3.2" />
      </> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
