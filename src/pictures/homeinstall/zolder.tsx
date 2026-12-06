import type { JSX } from 'react';
import { Box, PAL, Shine } from '../kit';

export default {
  // "de zolder": the attic — the room under the roof seen across: the two sloping roof sides of wooden
  // beams meeting at the top, light boarding between them, a small roof window in the left slope, the
  // plank floor and two moving boxes standing on it.
  'w.zolder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The space: the boarding under the slopes and the floor */}
      <path d="M8 104L60 14L112 104Z" fill={PAL.cardLight} />
      <path d="M60 22V104M42 50V104M78 50V104" stroke={PAL.card} strokeWidth="1.6" />
      {/* The roof window in the left slope */}
      <path d="M28 66L40 46L48 50L36 70Z" fill={PAL.ice} stroke={PAL.paper} strokeWidth="2.4" />
      {/* The beams: the two slopes and the collar beam */}
      <path d="M4 106L60 10L116 106" fill="none" stroke={PAL.wood} strokeWidth="8" />
      <path d="M9 108L60 20L111 108" fill="none" stroke={PAL.woodShade} strokeWidth="2.4" />
      <path d="M36 52H84" stroke={PAL.wood} strokeWidth="5" />
      {/* The floor */}
      <rect x="4" y="100" width="112" height="8" rx="1" fill={PAL.woodShade} />
      <rect x="4" y="100" width="112" height="3" fill={PAL.wood} />
      {/* Two boxes */}
      <Box x={56} y={80} w={24} h={20} depth={8} />
      <Box x={76} y={70} w={20} h={30} depth={8} />
      <Shine d="M30 62L38 49" width={2} opacity={0.8} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
