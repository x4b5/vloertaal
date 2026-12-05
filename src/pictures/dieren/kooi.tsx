import type { JSX } from 'react';
import { Ground, PAL } from '../kit';

/** Vertical wires from x0 to x1 every `gap`, from the line y = top(x) down to y = bottom(x). */
const wires = (x0: number, x1: number, gap: number, top: (x: number) => number, bottom: (x: number) => number) => {
  let d = '';
  for (let x = x0; x <= x1 + 0.01; x += gap) d += `M${x} ${Math.round(top(x) * 10) / 10}V${Math.round(bottom(x) * 10) / 10}`;
  return d;
};

export default {
  // "de kooi": the cage — a wire dog crate seen from the front and a little from the right: the wire
  // walls (the back ones seen through, lighter), a plastic tray at the bottom with a cushion, a carry
  // handle on top, and in the front a door in its own frame with hinges and a slide latch.
  'w.kooi': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={50} ry={4} />
      {/* The back wall and the far edges, seen through the wires */}
      <path d="M38 28H102V86M38 28V40" fill="none" stroke={PAL.steel} strokeWidth="2.6" opacity=".55" />
      <path d={wires(46, 94, 8, () => 28, () => 40)} stroke={PAL.steel} strokeWidth="1.6" opacity=".45" />
      {/* The tray and the cushion on it */}
      <path d="M16 96H84L104 84V90L84 102H16Z" fill={PAL.slate} />
      <path d="M84 96L104 84V90L84 102Z" fill={PAL.slateDark} />
      <path d="M24 94Q22 84 32 84H72Q84 84 86 92L84 94Z" fill={PAL.purple} />
      <path d="M26 86Q40 82 54 84" fill="none" stroke={PAL.purpleLight} strokeWidth="2.4" />
      {/* The right wall: its frame and wires */}
      <path d={wires(87, 97, 5, (x) => 40 - (x - 82) * 0.6, (x) => 96 - (x - 82) * 0.6)} stroke={PAL.steelDark} strokeWidth="1.8" />
      <path d="M82 40L102 28V84L82 96" fill="none" stroke={PAL.steelDark} strokeWidth="3" />
      {/* The top: its wires and the carry handle */}
      <path d="M26 40L46 28M34 40L54 28M42 40L62 28M50 40L70 28M58 40L78 28M66 40L86 28M74 40L94 28" stroke={PAL.steel} strokeWidth="1.8" />
      <path d="M18 40L38 28H102L82 40Z" fill="none" stroke={PAL.steelDark} strokeWidth="3" />
      <path d="M50 34Q50 26 60 26Q70 26 70 34" fill="none" stroke={PAL.slate} strokeWidth="4" />
      {/* The front: the wires either side of the door, the frame */}
      <path d={wires(24, 30, 6, () => 40, () => 96) + wires(72, 78, 6, () => 40, () => 96) + 'M30 46H70'} stroke={PAL.steel} strokeWidth="2" />
      <rect x="18" y="40" width="64" height="56" rx="1.5" fill="none" stroke={PAL.steelDark} strokeWidth="3.4" />
      {/* The door: its frame, its wires, two hinges on the left, the slide latch on the right */}
      <path d={wires(42, 62, 6.6, () => 50, () => 92)} stroke={PAL.steelDark} strokeWidth="2.2" />
      <rect x="35" y="50" width="34" height="42" rx="1.5" fill="none" stroke={PAL.slate} strokeWidth="3.6" />
      <path d="M33 56V60M33 82V86" stroke={PAL.slateDark} strokeWidth="4.4" />
      <rect x="64" y="66" width="13" height="7" rx="1.2" fill={PAL.brass} />
      <circle cx="73" cy="64" r="2.6" fill={PAL.brass} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
