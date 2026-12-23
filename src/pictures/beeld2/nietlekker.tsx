import type { JSX } from 'react';
import { PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "niet lekker": not well (you feel a bit sick) — Henk, pale and a little off, a hand flat on his
  // stomach; two calm wavy lines beside his head. Not the thermometer and the hot forehead of "ziek",
  // not the hand over the mouth of "misselijk": only a bit unwell. A memory picture ('hook').
  'w.nietlekker': () => (
    <g>
      <Bust who="henk" x={52} y={124} scale={0.86} emotion="sick" tilt={-4} bold reach={[{ side: 'r', pose: 'side', x: 83, y: 114, rotate: -72, scale: 0.62, elbow: [96, 128] }]} />
      <path d="M90 34Q95 28 100 34T110 34M92 46Q96 41 100 46T108 46" fill="none" stroke={PAL.steel} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
