import { Scanner } from '../gedeeld';
import type { JSX } from 'react';
import { Bust } from '../bust';

export default {
  // "de begeleiding": the guidance (help from your guide) — Jada at work with the scanner, and Henk,
  // her guide, at her side, pointing at the screen: he helps her along. A memory picture ('hook'):
  // the help itself, not a word of its own lesson.
  'w.begeleiding': () => (
    <g transform="translate(-18 -34) scale(1.3)">
      <Bust who="jada" x={31} y={126} scale={0.58} bold expr="pleased" reach={[{ side: 'r', pose: 'vel', x: 56, y: 104, rotate: 0, scale: 0.42, elbow: [58, 128], keep: true, hold: <Scanner x={49.4} y={73} s={0.6} /> }]} />
      <Bust who="henk" x={92} y={126} scale={0.58} bold expr="pleased" talk flip reach={[{ side: 'l', mirror: true, pose: 'press', x: 71.5, y: 101, rotate: -38, scale: 0.42, elbow: [77, 115] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
