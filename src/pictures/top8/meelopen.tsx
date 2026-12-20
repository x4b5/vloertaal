import type { JSX } from 'react';
import { Figure } from '../bust';
import { Ground, Move, PAL } from '../kit';

/** Footprints on the floor, alternately a little in front and behind, from x0 to x1. */
function Steps({ xs }: { xs: number[] }) {
  return (
    <g fill={PAL.steel}>
      {xs.map((x, i) => <ellipse key={x} cx={x} cy={i % 2 ? 107 : 111} rx="3.4" ry="1.8" />)}
    </g>
  );
}

export default {
  // "meelopen": to go along with a colleague (and watch how they work) — 20 December 2026, drawing
  // review: in the warehouse Bram walks ahead and Jada, the new one, walks right behind him, in step,
  // looking at him; a trail of footsteps behind each of them. Nobody points: "de begeleider" (one
  // fixed person with a badge beside the new worker) and this picture were both "one points, the
  // other looks" and were easy to mix up in the same lesson.
  // On the intro card the two walk in together from the left (once: they come along).
  'w.meelopen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The rack behind them, kept quiet */}
      <path d="M8 14V92M112 14V92M60 14V92" stroke={PAL.mist} strokeWidth="4" />
      <path d="M8 40H112M8 68H112" stroke={PAL.mist} strokeWidth="4" />
      <Ground cx={60} cy={106} rx={54} ry={4} />
      <Steps xs={[6, 14, 50, 58]} />
      <Move kind="from" dx={-34} once>
        {/* Jada follows right behind him, looking at him */}
        <Figure who="jada" x={36} y={105} s={0.84} step={0.9} gaze={[1, 0]} />
        {/* Bram ahead, walking on */}
        <Figure who="bram" x={84} y={105} s={0.86} step={0.9} gaze={[1, 0]} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
