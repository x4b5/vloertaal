import type { JSX } from 'react';
import { PAL, Shade } from '../kit';
import { Bust } from '../bust';

/** The handheld scanner of "de scanner" (group4), small: yellow body, dark front, a screen with two lines. */
function Scanner({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shade color={PAL.yellowShade} opacity={1} at={[24, 30, 6, 30]}>
        <rect x="0" y="0" width="24" height="34" rx="5" fill={PAL.yellow} />
      </Shade>
      <rect x="2.6" y="2.6" width="18.8" height="29" rx="3.6" fill={PAL.slate} />
      <rect x="5" y="5.6" width="14" height="11" rx="1.4" fill={PAL.ice} />
      <path d="M7.4 9.4H16M7.4 13H13.4" stroke={PAL.sky} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="8" y="20" width="8" height="4" rx="1" fill={PAL.yellow} />
      <rect x="9" y="-3" width="6" height="4" rx="1" fill={PAL.red} />
    </g>
  );
}

export default {
  // "de begeleiding": the guidance (help from your guide) — Jada at work with the scanner, and Henk,
  // her guide, at her side, pointing at the screen: he helps her along. A memory picture ('hook'):
  // the help itself, not a word of its own lesson.
  'w.begeleiding': () => (
    <g transform="translate(-18 -33.6) scale(1.3)">
      <Bust who="jada" x={31} y={126} scale={0.58} bold expr="pleased" reach={[{ side: 'r', pose: 'hold', x: 56, y: 104, rotate: 0, scale: 0.42, elbow: [58, 128], keep: true, hold: <Scanner x={45} y={62} s={0.92} /> }]} />
      <Bust who="henk" x={90} y={126} scale={0.58} bold expr="pleased" talk flip reach={[{ side: 'l', mirror: true, pose: 'press', x: 70, y: 90.6, rotate: -25, scale: 0.42, elbow: [74, 118] }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
