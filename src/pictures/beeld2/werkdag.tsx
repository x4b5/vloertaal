import type { JSX } from 'react';
import { Box, PAL, r1 } from '../kit';
import { Clock } from '../kitMeer';
import { Bust } from '../bust';

/** A slice of a clock face from hour `a` to hour `b` (clockwise), centred on (cx, cy), radius r. */
function hours(cx: number, cy: number, r: number, a: number, b: number): string {
  const at = (h: number) => {
    const t = ((h * 30 - 90) * Math.PI) / 180;
    return `${r1(cx + Math.cos(t) * r)} ${r1(cy + Math.sin(t) * r)}`;
  };
  const span = (((b - a) % 12) + 12) % 12;
  return `M${cx} ${cy}L${at(a)}A${r} ${r} 0 ${span > 6 ? 1 : 0} 1 ${at(b)}Z`;
}

export default {
  // "de werkdag": the working day — Bram at work, and beside him the clock of "eerder weg" with the
  // whole working day marked orange on it, from eight to five. A memory picture ('hook').
  'w.werkdag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="bram" x={40} y={128} scale={0.78} expr="pleased" bold
        reach={[{ side: 'r', pose: 'palm', x: 80, y: 98, rotate: 74, mirror: true, scale: 0.56, elbow: [71, 119],
          hold: <Box x={70} y={66} w={34} h={28} depth={10} />, keep: true }]} />
      <Clock cx={84} cy={32} r={25} hour={8} minute={0} face={<path d={hours(84, 32, 20, 8, 5)} fill={PAL.orangeLight} />} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
