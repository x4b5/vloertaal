import type { JSX } from 'react';
import { Arrow } from '../kitMeer';
import { Ground, PAL, SKIN, limb, r1, type Pt } from '../kit';
import { HardHat } from '../gear';

/*
 * The ladder leans against a wall on the right; its near rail runs from (40, 104) up to (63, 12),
 * the far rail 14 units to the right of it (the 3/4 view of "de ladder", group14.tsx).
 */
const rail = (y: number) => 40 + (104 - y) / 4;
const RUNGS = [92, 80, 68, 56, 44, 32, 20];

/*
 * The climber, seen from the side, facing the ladder (right), leaning with it: the torso is a slab
 * from the hip H, T(t, s) is t units up the spine and s units to the front (as "buigen").
 */
const K = 1.18;
const H: Pt = [35.6, 54];
const LEAN = (14 * Math.PI) / 180;
const T = (t: number, s: number): Pt => [H[0] + (Math.sin(LEAN) * t + Math.cos(LEAN) * s) * K, H[1] + (-Math.cos(LEAN) * t + Math.sin(LEAN) * s) * K];
const pt = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;
const slab = (t0: number, t1: number, s0: number, s1: number) => `M${[T(t0, s0), T(t1, s0), T(t1, s1), T(t0, s1)].map(pt).join('L')}Z`;

/** The middle joint (knee, elbow) of a limb a-b with parts l1 and l2, bent to the side `side` (1 or -1). */
function joint(a: Pt, b: Pt, l1: number, l2: number, side: number): Pt {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const ux = dx / Math.hypot(dx, dy);
  const uy = dy / Math.hypot(dx, dy);
  return [a[0] + ux * x - uy * h * side, a[1] + uy * x + ux * h * side];
}

/** A work shoe, heel at the ankle, toe to the right, standing on a rung. */
const shoe = ([ax, ay]: Pt, fill: string) => (
  <g transform={`translate(${r1(ax)} ${r1(ay)}) scale(${r1(0.72 * K * 100) / 100})`}>
    <path d="M-4.2 -2.6H3Q10.6 -1.8 11 2.4V3.4H-4.2Z" fill={fill} stroke={PAL.steelDark} strokeWidth="2" paintOrder="stroke" strokeLinejoin="round" />
    <rect x="-4.4" y="2.8" width="15.8" height="2.2" rx=".6" fill={PAL.slateDark} />
  </g>
);

export default {
  // "klimmen": to climb — a worker in a hi-vis vest and a hard hat halfway up a ladder that leans
  // against a wall: face to the ladder, one foot a rung higher than the other, gloved hands on the
  // rail; a blue up arrow beside him.
  'w.klimmen': () => {
    const [skin, shade] = SKIN.jada;
    const farHip = T(0, -1);
    const nearHip = T(0, 1.5);
    const farAnkle: Pt = [rail(92) - 3, 92 - 6.2];
    const nearAnkle: Pt = [rail(80) - 3, 80 - 6.2];
    const farKnee = joint(farHip, farAnkle, 14.4 * K, 13.4 * K, -1);
    const nearKnee = joint(nearHip, nearAnkle, 14.4 * K, 13.4 * K, -1);
    const farShoulder = T(17, -1.4);
    const nearShoulder = T(17, 0.6);
    const farWrist: Pt = [rail(49) - 3.6, 49];
    const nearWrist: Pt = [rail(35) - 3.6, 35];
    const farElbow = joint(farShoulder, farWrist, 9.6 * K, 9 * K, 1);
    const nearElbow = joint(nearShoulder, nearWrist, 9.6 * K, 9 * K, 1);
    /** A gloved hand round the rail: a short mitten past the wrist. */
    const glove = (w: Pt, fill: string) => <path d={limb(w, [w[0] + 5.2, w[1] - 0.6], 4.6, 3.8)} fill={fill} />;
    const [thigh, knee, ankle, arm, elbow, wrist] = [7.4 * K, 5.8 * K, 4.4 * K, 5 * K, 4.3 * K, 3.8 * K];
    const legs = (
      <>
        <path d={limb(farHip, farKnee, thigh, knee)} />
        <path d={limb(farKnee, farAnkle, knee, ankle)} />
        <path d={limb(nearHip, nearKnee, thigh, knee)} />
        <path d={limb(nearKnee, nearAnkle, knee, ankle)} />
      </>
    );
    return (
      <g>
        <Ground cx={60} cy={105} rx={36} ry={3.5} />
        {/* The wall the ladder leans on: grey concrete blocks */}
        <rect x="80" y="10" width="22" height="96" rx="1.5" fill={PAL.mist} />
        <rect x="95" y="10" width="7" height="96" fill={PAL.paperShade} />
        <path d="M80 30H102M80 54H102M80 78H102M91 10V30M88 54V78M91 78V106M95 30V54" stroke={PAL.line} strokeWidth="1.4" />
        {/* The ladder: far rail, rungs, near rail, rubber feet */}
        <path d={`M${rail(104) + 14} 104L${rail(12) + 14} 12`} stroke={PAL.orangeShade} strokeWidth="6" strokeLinecap="round" />
        {RUNGS.map((y) => (
          <path key={y} d={`M${r1(rail(y))} ${y}H${r1(rail(y) + 14)}`} stroke={PAL.steel} strokeWidth="4.4" strokeLinecap="round" />
        ))}
        <path d={`M${rail(104)} 104L${rail(12)} 12`} stroke={PAL.orange} strokeWidth="6" strokeLinecap="round" />
        <rect x="35" y="101" width="11" height="5" rx="1.2" fill={PAL.slate} />
        <rect x="49" y="101" width="11" height="5" rx="1.2" fill={PAL.slate} />
        {/* The far arm and leg (behind the body) */}
        <path d={limb(farShoulder, farElbow, arm, elbow)} fill={PAL.blueShade} />
        <path d={limb(farElbow, farWrist, elbow, wrist)} fill={PAL.blueShade} />
        {glove(farWrist, PAL.coatShade)}
        <g fill={PAL.navyRim} stroke={PAL.navyRim} strokeWidth="2.4" strokeLinejoin="round">{legs}</g>
        <path d={limb(farHip, farKnee, thigh, knee)} fill={PAL.navyShade} />
        <path d={limb(farKnee, farAnkle, knee, ankle)} fill={PAL.navyShade} />
        {shoe(farAnkle, PAL.slateDark)}
        {/* The torso: blue shirt, hi-vis vest with a silver band */}
        <path d={slab(-1, 19, -4.6, 4.6)} fill={PAL.blue} stroke={PAL.blue} strokeWidth="1.4" strokeLinejoin="round" />
        <path d={slab(-1.5, 15.5, -5, 5)} fill={PAL.orange} stroke={PAL.orange} strokeWidth="1.4" strokeLinejoin="round" />
        <path d={slab(-1.5, 15.5, 1.8, 5)} fill={PAL.orangeShade} />
        <path d={slab(5, 7.6, -5.6, 5.6)} fill={PAL.silver} />
        <path d={slab(5, 5.9, -5.6, 5.6)} fill={PAL.silverShade} />
        {/* Neck and head, looking at the ladder; short dark hair (with a lighter rim) under the hard hat */}
        <path d={limb(T(18, 0.6), T(23, 1.8), 4 * K, 4 * K)} fill={shade} />
        <g transform={`translate(${pt(T(26.6, 2.2))}) rotate(8) scale(${r1(0.7 * K * 100) / 100}) translate(-61.5 -28.5)`}>
          <path d="M55.4 27.6Q55 21 61.4 20.8Q67.2 21 67.6 26.4L68.2 29.2L69 30.8L67.8 31.4Q67.6 35.4 64.2 35.8L60.4 36Q56 35.2 55.6 31Z" fill={skin} />
          <path d="M55 31Q54 24 57 22L63 23L60.4 28.6Q58.6 27.2 57.4 31Z" fill="#2b211c" stroke="#6b5446" strokeWidth="1.8" paintOrder="stroke" strokeLinejoin="round" />
          <ellipse cx="59.2" cy="29.6" rx="1.3" ry="1.9" fill={shade} />
          <ellipse cx="64.8" cy="28.4" rx=".95" ry="1.1" fill={PAL.ink} />
          <path d="M65.2 33H66.8" stroke={shade} strokeWidth="1.2" strokeLinecap="round" />
          <HardHat x={62.4} y={24.4} s={0.2} worn />
        </g>
        {/* The near leg, a rung higher, the knee bent */}
        <path d={limb(nearHip, nearKnee, thigh, knee)} fill={PAL.navy} />
        <path d={limb(nearKnee, nearAnkle, knee, ankle)} fill={PAL.navy} />
        {shoe(nearAnkle, PAL.slate)}
        {/* The near arm, the gloved hand on the rail */}
        <path d={limb(nearShoulder, nearElbow, arm, elbow)} fill={PAL.blue} />
        <path d={limb(nearElbow, nearWrist, elbow, wrist)} fill={PAL.blue} />
        {glove(nearWrist, PAL.coat)}
        {/* Up */}
        <Arrow from={[18, 82]} to={[18, 36]} color={PAL.sky} width={6} head={11} />
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
