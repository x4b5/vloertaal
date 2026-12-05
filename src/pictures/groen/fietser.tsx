import type { JSX } from 'react';
import { Ground, Move, PAL, r1, type Pt } from '../kit';
import { PoseFrame, poseParts } from '../poses';

/** A bike wheel: black tyre, thin spokes, steel hub. */
const wheel = (cx: number, cy: number, r: number) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={PAL.ink} strokeWidth="4.6" />
    <path d={`M${cx - r + 3} ${cy}H${cx + r - 3}M${cx} ${cy - r + 3}V${cy + r - 3}`} stroke={PAL.line} strokeWidth="1.4" />
    <circle cx={cx} cy={cy} r="3" fill={PAL.steel} />
  </g>
);

/** Amina on the saddle: the hip at HIP, the figure's units at scale S (./poses.tsx). */
const HIP: Pt = [48, 56];
const S = 0.88;
const u = (p: Pt): Pt => [r1((p[0] - HIP[0]) / S), r1((p[1] - HIP[1]) / S)];

export default {
  // "de fietser": the cyclist — Amina riding a red city bike to the right, seen from the side: leaning a
  // little forward, her hands on the handlebar, one foot down on the pedal, the other knee up (the posed
  // figure of ./poses.tsx: the cast's own head and clothes).
  // Moves: she rides in from the left and stops where she is drawn, the wheels turning (once).
  'w.fietser': () => {
    const p = poseParts({
      who: 'amina', x: HIP[0], y: HIP[1], s: S, lean: 22, expr: 'pleased', gaze: [1, 0],
      near: [u([63, 68.6]), u([60.6, 86.4])],
      far: [u([58, 71.4]), u([47, 83.6])],
      nearFoot: 14, farFoot: 26,
      nearArm: [u([70.4, 47.6]), u([78.6, 44.2])],
      farArm: [u([67.4, 44.6]), u([76.4, 42.4])],
    });
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={106} rx={50} ry={4} />
        <Move kind="from" dx={-40} once>
          <Move kind="turn" turn={-135} at={[28, 87]}>{wheel(28, 87, 17)}</Move>
          <Move kind="turn" turn={-135} at={[92, 87]}>{wheel(92, 87, 17)}</Move>
          {/* The far leg and arm, behind the frame */}
          <PoseFrame x={HIP[0]} y={HIP[1]} s={S}>
            {p.legRim}
            {p.farArm}
            {p.farThigh}
            {p.farShin}
            {p.farShoe}
          </PoseFrame>
          {/* The frame (a step-through city bike), the fork, the crank */}
          <path d="M28 87L56 89L47.6 60M28 87L48.6 63M56 89Q64 70 82 59M83.4 51L92 87" fill="none" stroke={PAL.red} strokeWidth="4.4" />
          <path d="M56 89L62.6 91.6" stroke={PAL.slate} strokeWidth="3" />
          <circle cx="56" cy="89" r="4.6" fill={PAL.slate} />
          {/* The saddle, the stem and the handlebar */}
          <path d="M40.4 58.6Q47 56.4 54.4 58.4V60.4H41.4Z" fill={PAL.brown} />
          <path d="M83.4 51L82.6 44.4L76.4 43.6" fill="none" stroke={PAL.steel} strokeWidth="3.6" />
          {/* Amina: the body, the near leg on the pedal, the near arm to the handlebar */}
          <PoseFrame x={HIP[0]} y={HIP[1]} s={S}>
            {p.body}
            {p.nearThigh}
            {p.nearShin}
            {p.nearShoe}
            {p.nearArm}
          </PoseFrame>
        </Move>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
