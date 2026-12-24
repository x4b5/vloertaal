import type { JSX } from 'react';
import { Bust } from '../bust';
import { PAL } from '../kit';

export default {
  // "de leraar": the teacher — Henk in front of a green school board with chalk shapes on it (a
  // triangle, a circle, lines: no letters), pointing at it.
  'w.leraar': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The school board on its wooden frame */}
      <g transform="translate(28 0)">
      <rect x="8" y="12" width="78" height="56" rx="4" fill={PAL.cardDark} />
      <rect x="12" y="16" width="70" height="48" rx="2" fill={PAL.ok} />
      <path d="M60 16H82V64H52Z" fill={PAL.okShade} opacity=".5" />
      <rect x="8" y="66" width="78" height="5" rx="2" fill={PAL.card} />
      {/* Chalk shapes */}
      <path d="M22 50L32 28L42 50Z" fill="none" stroke={PAL.white} strokeWidth="2.6" opacity=".9" />
      <circle cx="58" cy="36" r="8" fill="none" stroke={PAL.white} strokeWidth="2.6" opacity=".9" />
      <path d="M50 52H72M50 58H64" stroke={PAL.white} strokeWidth="2.4" opacity=".75" />
      </g>
      {/* Henk, pointing at the board */}
      {/* His arm from the shoulder up to the kit's hand with the chalk (pose "pinch", 6 December 2026): the
          chalk on the chalk lines */}
      <Bust who="henk" x={36} y={120} scale={0.74} expr="pleased" bold reach={[{ side: 'r', pose: 'pinch', x: 77, y: 86, scale: 0.6, elbow: [88, 108], hold: <path d="M69.4 55.4L72.4 65.4" stroke={PAL.white} strokeWidth="3.4" /> }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
