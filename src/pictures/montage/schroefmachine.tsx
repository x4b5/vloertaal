import { luchtschroever } from '../echt/apparaten';
import { useId, type JSX } from 'react';
import { Ground, Move, PAL, r1 } from '../kit';

/** The screwdriver is drawn lying along x (back end left, bit right) and tipped so the bit points down to the right. */
const TURN = 'translate(43 59) rotate(40) scale(1.1)';

/** The coiled hose from the tool's back end up out of the picture: loops along a line from A to B. */
const A: [number, number] = [20, 34];
const B: [number, number] = [30, -2];
const LOOPS = 6;
const loops = (front: boolean) =>
  Array.from({ length: LOOPS }, (_, i) => {
    const t = (i + 0.5) / LOOPS;
    const x = A[0] + (B[0] - A[0]) * t;
    const y = A[1] + (B[1] - A[1]) * t;
    return `M${r1(x - 6)} ${r1(y)}A6 2.6 0 0 ${front ? 0 : 1} ${r1(x + 6)} ${r1(y)}`;
  }).join('');

export default {
  // "de schroefmachine": the (pneumatic) assembly screwdriver — a big orange pistol-grip power screwdriver tipped on a
  // slant, its steel bit pressing down into a screw in a grey part at the bottom right; a thin green coiled hose runs
  // from its back end up out of the picture.
  'w.schroefmachine': () => {
    const id = `sm-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    return (
    <g strokeLinejoin="round">
      <Ground cx={64} cy={105} rx={44} ry={4} />
      {/* The part: its shaded right side, the light top, the front */}
      <polygon points="100,103 100,96 108,86 108,93" fill={PAL.steel} />
      <polygon points="44,96 100,96 108,86 52,86" fill={PAL.mist} />
      <rect x="44" y="96" width="56" height="7" fill={PAL.line} />
      {/* The screw head the bit sits in (Move: the screw goes in; its shank, clipped at the part's
          top, shows only while it sticks out) */}
      <clipPath id={id}>
        <rect x="60" y="40" width="40" height="51.4" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
      <Move kind="from" dy={-12}>
        <rect x="77" y="90" width="6" height="16" fill={PAL.steel} />
        <path d="M77 94L83 92.4M77 98L83 96.4M77 102L83 100.4" stroke={PAL.slate} strokeWidth="1.4" strokeLinecap="round" />
      </Move>
      </g>
      <Move kind="from" dy={-12}>
        <ellipse cx="80" cy="91.4" rx="7.4" ry="3.2" fill={PAL.slate} />
        <ellipse cx="80" cy="90.6" rx="5.8" ry="2.4" fill={PAL.steel} />
      </Move>
      {/* The back halves of the hose loops, and the straight bit into the tool */}
      <path d={loops(false)} fill="none" stroke={PAL.greenShade} strokeWidth="2.6" strokeLinecap="round" />
      {/* The tool comes in along its axis to the screw */}
      <Move kind="from" dx={-15} dy={-13}>
      <g transform={TURN}>
        {luchtschroever()}
      </g>
      </Move>
      {/* The front halves of the hose loops, and where it plugs into the back cap */}
      <path d={loops(true)} fill="none" stroke={PAL.green} strokeWidth="2.6" strokeLinecap="round" />
    </g>
    );
  },
} as Record<string, () => JSX.Element>;
