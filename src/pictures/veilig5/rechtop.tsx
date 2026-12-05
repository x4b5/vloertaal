import type { JSX } from 'react';
import { Ground, PAL, SKIN, limb, r1, type Pt } from '../kit';

/*
 * A worker seen from the side, facing right (as "tillen", group4.tsx, but standing): the torso is
 * a straight slab, upright; T(t, s) is a point t units up the spine from the hip and s units to
 * the front of the body.
 */
const HIP: Pt = [56, 57];
const TORSO = 29;
const T = (t: number, s: number): Pt => [HIP[0] + s, HIP[1] - t];
const pt = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;
function Slab({ t0, t1, fill, s0 = -5.5, s1 = 6.5 }: { t0: number; t1: number; fill: string; s0?: number; s1?: number }) {
  const f = (t: number) => s1 - 0.5 * (t / TORSO);
  const d = `M${[T(t0, s0), T(t1, s0), T(t1, f(t1)), T(t0, f(t0))].map(pt).join('L')}Z`;
  return <path d={d} fill={fill} stroke={fill} strokeWidth="1.6" strokeLinejoin="round" />;
}

export default {
  // "rechtop": upright, with the back straight — a worker standing tall, seen from the side; a
  // green plumb line (a line with its weight) runs straight down along his straight back.
  'w.rechtop': () => {
    const [skin, shade] = SKIN.henk;
    const shoulder = T(TORSO - 3, 0);
    const elbow: Pt = [56.6, 43.6];
    const hand: Pt = [58.4, 56.4];
    const farKnee: Pt = [54.6, 78.4];
    const nearKnee: Pt = [57.4, 78];
    const legs = (
      <>
        <path d={limb([53, 57.6], farKnee, 10.6, 7.8)} />
        <path d={limb(farKnee, [53.4, 99], 7.8, 6.6)} />
        <path d={limb(HIP, nearKnee, 11.4, 8.4)} />
        <path d={limb(nearKnee, [57, 99], 8.4, 7)} />
      </>
    );
    return (
      <g>
        <Ground cx={60} cy={105} rx={26} ry={3.5} />
        <g transform="translate(63 105) scale(1) translate(-60 -105)">
          {/* The plumb line along the back: the cord from a small hook, the weight at its end */}
          <path d="M37 14H47" stroke={PAL.leafShade} strokeWidth="4" strokeLinecap="round" />
          <path d="M42 15V80" stroke={PAL.leaf} strokeWidth="4" strokeLinecap="round" />
          <path d="M42 78L48 85.6L42 96.4L36 85.6Z" fill={PAL.leaf} stroke={PAL.leaf} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M42 78L48 85.6L42 96.4Z" fill={PAL.leafShade} />
          {/* The navy trousers' lighter rim, under everything, so the legs read on the dark card */}
          <g fill={PAL.navyRim} stroke={PAL.navyRim} strokeWidth="2.6" strokeLinejoin="round">{legs}</g>
          {/* The far leg and shoe */}
          <path d={limb([53, 57.6], farKnee, 10.6, 7.8)} fill={PAL.navyShade} />
          <path d={limb(farKnee, [53.4, 99], 7.8, 6.6)} fill={PAL.navyShade} />
          <path d="M49 98.6H60.6Q65 98.6 65.6 102.4V105H49Z" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
          {/* The torso: blue shirt, hi-vis vest with a silver band; the back a straight line */}
          <Slab t0={0} t1={TORSO + 1.5} fill={PAL.blue} s0={-7} s1={7.6} />
          <Slab t0={0} t1={TORSO - 5} fill={PAL.orange} s0={-7.6} s1={8.2} />
          <Slab t0={0} t1={TORSO - 5} fill={PAL.orangeShade} s0={3.6} s1={8.2} />
          <Slab t0={8} t1={11.4} fill={PAL.silver} s0={-7.6} s1={8.2} />
          <Slab t0={8} t1={9.2} fill={PAL.silverShade} s0={-7.6} s1={8.2} />
          {/* Neck and head, chin level, looking ahead */}
          <path d={limb(T(TORSO - 1, 1.5), [57.6, 23.4], 4.6, 4.6)} fill={shade} />
          <g transform="translate(-3 -9.2)">
            <path d="M55.4 27.6Q55 21 61.4 20.8Q67.2 21 67.6 26.4L68.2 29.2L69 30.8L67.8 31.4Q67.6 35.4 64.2 35.8L60.4 36Q56 35.2 55.6 31Z" fill={skin} />
            <path d="M55.2 28.6Q54.6 20 61.6 20Q67.6 20.2 67.8 25.2Q64.2 23.8 61.2 24.6L60.4 28.6Q58.6 27.2 57.4 31Z" fill={PAL.brown} />
            <ellipse cx="59.2" cy="29.6" rx="1.3" ry="1.9" fill={shade} />
            <ellipse cx="64.8" cy="28.4" rx=".85" ry="1" fill={PAL.ink} />
            <path d="M63.4 26.4L66.2 26.2" stroke={PAL.brown} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M65.2 33H66.8" stroke={shade} strokeWidth="1.2" strokeLinecap="round" />
          </g>
          {/* The near leg, straight: work trousers with a knee-pad pocket */}
          <path d={limb(HIP, nearKnee, 11.4, 8.4)} fill={PAL.navy} />
          <path d={limb(nearKnee, [57, 99], 8.4, 7)} fill={PAL.navy} />
          <rect x="56.4" y="72.6" width="6.4" height="9.4" rx="1.4" fill={PAL.navyShade} />
          {/* Safety shoe: toe cap and thick sole */}
          <path d="M52.6 98.4H64.2Q70.8 98.4 71.4 102.2V103.4H52.6Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
          <rect x="52" y="102.6" width="20" height="2.8" rx="1" fill={PAL.slateDark} />
          {/* The near arm hanging down, a gloved hand */}
          <path d={limb(shoulder, elbow, 6.6, 5.8)} fill={PAL.blue} />
          <path d={limb(elbow, hand, 5.8, 5.2)} fill={PAL.blue} />
          <path d={limb(hand, [59.6, 62.4], 5.6, 4.4)} fill={PAL.coat} />
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
