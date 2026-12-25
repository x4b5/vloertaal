import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, Move, PAL, Shine, r1 } from '../kit';
import { Pose } from '../poses';

/** The depth axis of the slanted view: one unit of depth goes this far right and up. */
const DX = 0.6;
const DY = -0.8;

/** A block in the slanted view: front rectangle (x, y, w, h), its top and right faces `d` deep. */
const block = (x: number, y: number, w: number, h: number, d: number, front: string, top: string, side: string) => {
  const ox = r1(d * DX);
  const oy = r1(d * DY);
  return (
    <g>
      <path d={`M${x} ${y}L${x + w} ${y}L${r1(x + w + ox)} ${r1(y + oy)}L${r1(x + ox)} ${r1(y + oy)}Z`} fill={top} />
      <path d={`M${x + w} ${y}L${r1(x + w + ox)} ${r1(y + oy)}L${r1(x + w + ox)} ${r1(y + h + oy)}L${x + w} ${y + h}Z`} fill={side} />
      <rect x={x} y={y} width={w} height={h} fill={front} />
    </g>
  );
};

export default {
  // "de tilhulp": the lifting aid — Bram lifts a steel plate with a vacuum lifter: a ribbed grey tube hanging
  // from a rail, the wide black suction pad on the plate, and Bram's hand on the orange handle at its head.
  // Once and slowly: a load is lifted once (the owner's sunrise rule; lifting it three times looks odd).
  'w.tilhulp': () => (
    <g strokeLinejoin="round">
      <Ground cx={58} cy={106} rx={50} ry={4} />
      {/* The rail at the top, with the trolley */}
      {block(10, 12, 64, 7, 8, PAL.slate, PAL.steel, PAL.slateDark)}
      <rect x="35" y="19" width="22" height="6" rx="2" fill={PAL.steel} />
      {/* The tube's lower end, hidden under the head: seen only while the head is lower */}
      <rect x="37" y="56" width="18" height="10" rx="2" fill={PAL.mist} />
      <rect x="48" y="56" width="7" height="10" rx="2" fill={PAL.steel} />
      <path d="M38 60H54" stroke={PAL.line} strokeWidth="2" strokeLinecap="round" />
      {/* The ribbed vacuum tube */}
      <rect x="37" y="24" width="18" height="34" rx="4" fill={PAL.mist} />
      <rect x="48" y="24" width="7" height="34" rx="3" fill={PAL.steel} />
      <path d="M38 30H54M38 36H54M38 42H54M38 48H54M38 54H54" stroke={PAL.line} strokeWidth="2" strokeLinecap="round" />
      {/* The lift: the head, the pad and the plate come up from the floor */}
      <Move kind="from" dy={9} once>
      {/* The head with its orange handle */}
      <rect x="30" y="56" width="32" height="11" rx="3" fill={PAL.slate} />
      <rect x="54" y="56" width="8" height="11" rx="3" fill={PAL.slateDark} />
      <path d="M62 61H72V50" fill="none" stroke={PAL.slate} strokeWidth="4.5" strokeLinecap="round" />
      <rect x="67" y="36" width="10" height="17" rx="4" fill={PAL.orange} />
      <rect x="72.5" y="36" width="4.5" height="17" rx="2.2" fill={PAL.orangeShade} />
      {/* The steel plate, lifted off the floor */}
      {block(8, 80, 70, 6, 16, PAL.steel, PAL.mist, PAL.slate)}
      {/* The black suction pad on the plate's top */}
      {block(26, 72, 36, 5, 7, PAL.ink, PAL.slateDark, PAL.ink)}
      <Shine d="M12 83H34" width={2} opacity={0.6} />
      </Move>
      {/* Bram, his hand on the handle */}
      <Pose who="bram" x={94} y={72} s={0.8} left lean={4} gaze={[1, 0.2]} expr="neutral"
        near={[[3, 21], [2, 40.5]]} far={[[-4, 21], [-6, 40.5]]}
        nearArm={[[17, -17], [24, -34]]}
      />
      {/* The way it goes: up */}
      <Move kind="show">
        <Arrow from={[15, 70]} to={[15, 36]} width={6.5} head={10} />
      </Move>
    </g>
  ),
} as Record<string, () => JSX.Element>;
