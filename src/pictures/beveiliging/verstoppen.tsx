import type { JSX } from 'react';
import { Box, Move, PAL } from '../kit';
import { Bust } from '../bust';

export default {
  // "verstoppen": to hide — Jada crouches behind a stack of cardboard boxes: only the top of her head
  // and her eyes peek over the top edge, the rest of her is out of sight.
  // On the intro card her head comes up from behind the boxes to peek (once).
  'w.verstoppen': () => (
    <g strokeLinejoin="round">
      <ellipse cx="58" cy="106" rx="48" ry="4" fill="#000" opacity=".14" />
      {/* Jada behind the boxes, peeking over */}
      <Move kind="from" dy={16} once>
        <Bust who="jada" x={58} y={100} scale={0.58} emotion="worried" />
      </Move>
      {/* The stack in front of her */}
      <Box x={10} y={74} w={46} h={32} depth={10} />
      <Box x={56} y={74} w={46} h={32} depth={10} label />
    </g>
  ),
} as Record<string, () => JSX.Element>;
