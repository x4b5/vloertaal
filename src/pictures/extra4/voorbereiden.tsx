import type { JSX } from 'react';
import { Bust } from '../bust';
import { Move, PAL } from '../kit';

export default {
  // "voorbereiden": to prepare (to get ready for something) — Amina at home at a small table writes a
  // short list on a notepad before the talk: three points, each a dot and a line (no text).
  // On the intro card her hand writes the third point of the list from left to right (three rounds:
  // writing).
  'w.voorbereiden': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The small table and the notepad (spiral top, three points with a dot and a line) stand
          under her forearm; her hand with the pen, its tip at the end of the third
          point (pose "pinch"), her arm from her own shoulder, the forearm on the table (6 December 2026) */}
      <Bust who="amina" x={37.8} y={112} scale={0.6} expr="thinking" bold reach={[{ side: 'l', pose: 'pinch', x: 44.9, y: 96.3, rotate: 50, scale: 0.6, elbow: [24, 106], move: { kind: 'turn', turn: -10 }, under: <>
        <rect x="20" y="98" width="7" height="12" rx="2" fill={PAL.cardDark} />
        <rect x="98" y="98" width="7" height="12" rx="2" fill={PAL.cardDark} />
        <rect x="12" y="92" width="102" height="9" rx="3" fill={PAL.wood} />
        <rect x="12" y="92" width="102" height="3.2" rx="1.6" fill={PAL.card} />
        <rect x="50" y="42" width="40" height="52" rx="3.5" fill={PAL.paperShade} />
        <rect x="48" y="39" width="40" height="52" rx="3.5" fill={PAL.white} />
        <rect x="48" y="39" width="40" height="8" rx="3.5" fill={PAL.purple} />
        {[56, 64, 72, 80].map((x) => (
          <rect key={x} x={x - 1.6} y="35" width="3.2" height="9" rx="1.6" fill={PAL.slate} />
        ))}
        {[56, 67, 78].map((y) => (
          <circle key={y} cx="54" cy={y} r="2.6" fill={PAL.purple} />
        ))}
        <path d="M60 56H82M60 67H78" stroke={PAL.navy} strokeWidth="2.8" />
        <Move kind="grow" grow={0.1}>
          <path d="M60 78H74" stroke={PAL.navy} strokeWidth="2.8" />
        </Move>
      </>, hold: (
        <g transform="translate(75 79) rotate(143)">
          <path d="M0 0L8 -3.6V3.6Z" fill={PAL.mist} />
          <path d="M0 0L2.8 -1.3V1.3Z" fill={PAL.ink} />
          <rect x="8" y="-3.8" width="26" height="7.6" rx="2" fill={PAL.blue} />
          <rect x="8" y="-3.8" width="26" height="3" rx="1.4" fill={PAL.blueShade} />
        </g>
      ) }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
