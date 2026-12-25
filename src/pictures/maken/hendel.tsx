import { hendelkast, hendelArm } from '../echt/metaal';
import type { JSX } from 'react';
import { Move, PAL, r1 } from '../kit';

/** The pivot (the axle) of the lever, on the machine's wall. */
const PIVOT: [number, number] = [28, 76];
/** A point at angle `deg` (0 = right, -90 = up) and distance `r` from the pivot. */
const at = (deg: number, r: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [r1(PIVOT[0] + Math.cos(a) * r), r1(PIVOT[1] + Math.sin(a) * r)];
};
/** The swing: an arc round the axle, on the right of the arm, its head at the bottom: pull it down. */
const ARC_R = 72;
const ARC_FROM = at(-24, ARC_R);
const ARC_TO = at(8, ARC_R);
const HEAD = (() => {
  const tip = at(15, ARC_R);
  const [bx, by] = ARC_TO;
  const ux = tip[0] - bx;
  const uy = tip[1] - by;
  const len = Math.hypot(ux, uy);
  const nx = -uy / len;
  const ny = ux / len;
  const h = 7.5;
  return `M${tip[0]} ${tip[1]}L${r1(bx + nx * h)} ${r1(by + ny * h)}L${r1(bx - nx * h)} ${r1(by - ny * h)}Z`;
})();

export default {
  // "de hendel": the lever — a long steel arm with a red ball grip sticking out of a round boss on
  // a plain blue machine plate, a blue arc arrow from the ball down: you pull it.
  'w.hendel': () => (
    <g>
      {hendelkast()}
      {/* The swing arrow */}
      <path
        d={`M${ARC_FROM[0]} ${ARC_FROM[1]}A${ARC_R} ${ARC_R} 0 0 1 ${ARC_TO[0]} ${ARC_TO[1]}`}
        fill="none"
        stroke={PAL.sky}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d={HEAD} fill={PAL.sky} stroke={PAL.sky} strokeWidth="3" strokeLinejoin="round" />
      {/* The arm: steel, a dark edge on its lower right, a light edge on its upper left */}
      <Move kind="turn" turn={-22} at={PIVOT}>
        {hendelArm()}
      </Move>
      {/* The hinge: a round dark boss the arm comes out of, with its axle */}
          </g>
  ),
} as Record<string, () => JSX.Element>;
