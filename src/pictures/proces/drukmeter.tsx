import { manometer, manometerglas } from '../echt/vijfentwintigste';
import type { JSX } from 'react';
import { Move, PAL, r1 } from '../kit';

/** The gauge: centre and radius. The scale runs 270 degrees, from the bottom left (low) to the bottom right (high). */
const CX = 60;
const CY = 48;
/** A point at `deg` degrees (0 = right, -90 = up) and radius r from the centre. */
const p = (deg: number, r: number) => `${r1(CX + Math.cos((deg * Math.PI) / 180) * r)} ${r1(CY + Math.sin((deg * Math.PI) / 180) * r)}`;
/** Where the needle points: high, but still short of the red zone. */
const NEEDLE = -40;

export default {
  // "de drukmeter": the pressure gauge — a round gauge on a short stem on a steel pipe: a white dial with
  // tick marks, a red zone at the high end and a black needle standing high, just short of the red.
  // On the intro card the needle swings up from low to its value (three rounds: a gauge at work).
  'w.drukmeter': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(0 5)">{manometer()}</g>
      <path d={`M${p(-10, 22)}A22 22 0 0 1 ${p(45, 22)}`} fill="none" stroke={PAL.red} strokeWidth="6" strokeLinecap="butt" />
      {[135, 180, 225, 270, 315].map((d) => (
        <path key={d} d={`M${p(d, 18)}L${p(d, 24)}`} stroke={PAL.ink} strokeWidth="2.4" />
      ))}
      {/* The needle swings up to its value */}
      <Move kind="turn" turn={-120} at={[CX, CY]}>
        <path d={`M${p(NEEDLE + 180, 6)}L${p(NEEDLE, 22)}`} stroke={PAL.ink} strokeWidth="4" />
      </Move>
      <circle cx={CX} cy={CY} r="4.5" fill={PAL.ink} />
      <g transform="translate(0 5)">{manometerglas()}</g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
