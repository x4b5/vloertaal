import type { JSX } from 'react';
import { Ground, PAL, Shade } from '../kit';

/** A stream of air from the left edge to the fire: a wavy sky-blue line with an arrow head at x 38. */
function AirStream({ y }: { y: number }) {
  return (
    <g>
      <path d={`M10 ${y}q4.5 -5 9 0t9 0`} fill="none" stroke={PAL.sky} strokeWidth="5" strokeLinecap="round" />
      <path d={`M40 ${y}L29 ${y - 7}V${y + 7}Z`} fill={PAL.sky} stroke={PAL.sky} strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  );
}

export default {
  // "de zuurstof": the oxygen (in the air; fire needs it) — a small fire on two crossed logs, and
  // from both sides light-blue streams of air curve in to the foot of the flame: the air feeds the
  // fire. No letters (no O2): the gloss says the word.
  'w.zuurstof': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={34} ry={4} />
      {/* The flame */}
      <path d="M60 18C71 32 82 42 82 60C82 74 72 84 60 84C48 84 38 74 38 60C38 48 45 42 49 33C51 42 53 46 56 48C55 37 56 28 60 18Z" fill={PAL.orange} />
      <path d="M60 46C67 55 72 60 72 69C72 77 67 83 60 83C53 83 48 77 48 69C48 62 54 55 60 46Z" fill={PAL.yellow} />
      <path d="M60 64C63.5 68 65 71 65 74.5C65 78 63 80 60 80C57 80 55 78 55 74.5C55 71 57 68 60 64Z" fill={PAL.yellowShine} />
      {/* Two crossed logs under it */}
      <Shade color={PAL.woodShade} opacity={1} at={[88, 104, 30, 6]}>
        <rect x="32" y="84" width="56" height="11" rx="2" fill={PAL.wood} transform="rotate(14 60 90)" />
      </Shade>
      <rect x="32" y="84" width="56" height="11" rx="2" fill={PAL.woodShade} transform="rotate(-14 60 90)" />
      <circle cx="34.6" cy="96.5" r="4.2" fill={PAL.cardLight} />
      <circle cx="85.4" cy="96.5" r="4.2" fill={PAL.card} />
      {/* The air: wavy streams from both sides that run in to the foot of the flame */}
      <AirStream y={58} />
      <AirStream y={76} />
      <g transform="translate(120 0) scale(-1 1)">
        <AirStream y={58} />
        <AirStream y={76} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
