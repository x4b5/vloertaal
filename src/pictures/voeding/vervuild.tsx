import type { JSX } from 'react';
import { Cross } from '../kitMeer';
import { Ground, Move, PAL, Shine } from '../kit';

export default {
  // "vervuild": contaminated (something dirty got in) — round 8, 5 December 2026: a tall glass of clear
  // water with a brown cloud of dirt drifting down into it, and a red cross beside it: not clean, do not
  // use. Before, a bowl of dough with dark specks: it read as "soup with pepper".
  // On the intro card the dirty cloud sinks into the water, once and slowly.
  'w.vervuild': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={50} cy={105} rx={30} ry={4} />
      {/* The glass and its water */}
      <path d="M22 14H78L72 100Q71 106 64 106H36Q29 106 28 100Z" fill={PAL.ice} opacity=".45" stroke={PAL.steel} strokeWidth="2" />
      <path d="M25 40H75L72 100Q71 104 64 104H36Q29 104 28 100Z" fill={PAL.sky} opacity=".55" />
      <ellipse cx="50" cy="40" rx="25" ry="3" fill={PAL.ice} />
      {/* The dirty cloud in the water */}
      <Move kind="slow" dy={-14} once>
        <path d="M34 60Q30 50 40 48Q46 42 54 48Q64 46 64 56Q70 62 62 70Q60 80 50 76Q40 82 36 72Q28 68 34 60Z" fill={PAL.brown} opacity=".85" />
        <g fill={PAL.brown}>
          <circle cx="44" cy="86" r="2.4" />
          <circle cx="58" cy="90" r="2" />
          <circle cx="50" cy="96" r="1.6" />
        </g>
      </Move>
      <Shine d="M30 22L34 92" width={3} opacity={0.8} />
      <Cross x={96} y={30} r={16} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
