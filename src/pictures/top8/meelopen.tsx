import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, Move, PAL } from '../kit';

export default {
  // "meelopen": to go along with a colleague (and watch how they work) — round 8, 5 December 2026: in
  // the warehouse Bram walks ahead and points to the rack, and Jada, the new one, follows a step behind
  // him, looking where he points; a dotted trail of footsteps runs behind them both. Before, the two
  // side by side: two workers, not one going along with the other.
  // On the intro card the two walk in together from the left (once: they come along).
  'w.meelopen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The rack behind them */}
      <path d="M8 12V92M112 12V92M60 12V92" stroke={PAL.blue} strokeWidth="4" />
      <path d="M8 38H112M8 66H112" stroke={PAL.orange} strokeWidth="4" />
      <rect x="66" y="22" width="22" height="14" rx="1.6" fill={PAL.cardShade} />
      <rect x="90" y="48" width="18" height="16" rx="1.6" fill={PAL.card} />
      <rect x="14" y="20" width="18" height="16" rx="1.6" fill={PAL.card} />
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {/* The footsteps behind them */}
      <g fill={PAL.steel}>
        {[4, 12, 20].map((x, i) => <ellipse key={x} cx={x} cy={i % 2 ? 108 : 104} rx="3" ry="1.6" />)}
      </g>
      <Move kind="from" dx={-34} once>
        {/* Jada follows a step behind, looking where he points */}
        <Figure who="jada" x={36} y={105} s={0.8} step={0.6} gaze={[1, -0.4]} />
        {/* Bram ahead, pointing up at the rack */}
        <Figure who="bram" x={78} y={105} s={0.84} step={0.5} gaze={[1, -0.4]} near={[[20, -76], [30, -90]]} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
