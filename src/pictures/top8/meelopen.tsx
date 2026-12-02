import type { JSX } from 'react';
import { Figure } from '../bust';
import { Box, Ground, Move, PAL } from '../kit';

export default {
  // "meelopen": to go along with a colleague (and watch how they work) — in the warehouse, in front of a
  // blue rack with boxes, Bram walks with a box in his arms and Jada, the new one, walks right beside
  // him and looks at what he does. On the intro card the two walk in together from the left (once:
  // they come along). Style B (2 December 2026): the shared whole figures of the cast (Figure).
  'w.meelopen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The rack behind them */}
      <path d="M8 12V92M112 12V92M60 12V92" stroke={PAL.blue} strokeWidth="4" />
      <path d="M8 38H112M8 66H112" stroke={PAL.orange} strokeWidth="4" />
      <rect x="14" y="20" width="18" height="16" rx="1.6" fill={PAL.card} />
      <rect x="66" y="22" width="22" height="14" rx="1.6" fill={PAL.cardShade} />
      <rect x="90" y="48" width="18" height="16" rx="1.6" fill={PAL.card} />
      <rect x="14" y="50" width="20" height="14" rx="1.6" fill={PAL.cardShade} />
      <Ground cx={60} cy={106} rx={44} ry={4} />
      <Move kind="from" dx={-34} once>
        {/* Jada, the new one, walks beside him and looks at what he does */}
        <Figure who="jada" x={34} y={105} s={0.8} step={0.75} />
        {/* Bram with a box in his arms */}
        <Figure who="bram" x={78} y={105} s={0.8} step={0.55} near={[[15.5, -60], [23, -55]]} far={[[-6, -60], [4, -57]]}>
          <Box x={3} y={-70} w={22} h={17} depth={7} tape={false} />
        </Figure>
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
