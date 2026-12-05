import type { JSX } from 'react';
import { Ground, PAL, SKIN, limb, r1, type Pt } from '../kit';

/*
 * A worker seen from the side, facing right (as "tillen", group4.tsx): the torso is a straight slab
 * leaning `lean` degrees forward from the hip; T(t, s) is a point t units up the spine from the hip
 * and s units to the front of the body.
 */
const HIP: Pt = [45, 70];
const LEAN = (16 * Math.PI) / 180;
const TORSO = 29;
const T = (t: number, s: number): Pt => [
  HIP[0] + Math.sin(LEAN) * t + Math.cos(LEAN) * s,
  HIP[1] - Math.cos(LEAN) * t + Math.sin(LEAN) * s,
];
const pt = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;
function Slab({ t0, t1, fill, s0 = -5.5, s1 = 6.5 }: { t0: number; t1: number; fill: string; s0?: number; s1?: number }) {
  const f = (t: number) => s1 - 0.5 * (t / TORSO);
  const d = `M${[T(t0, s0), T(t1, s0), T(t1, f(t1)), T(t0, f(t0))].map(pt).join('L')}Z`;
  return <path d={d} fill={fill} stroke={fill} strokeWidth="1.6" strokeLinejoin="round" />;
}

export default {
  // "buigen": to bend (the knees) — a worker in hi-vis down in a deep squat, knees bent, back
  // straight, forearms on the knees, no box; a big down arrow beside him says "go down".
  'w.buigen': () => {
    const [skin, shade] = SKIN.amina;
    const shoulder = T(TORSO - 3, 0.5);
    const elbow: Pt = [62, 60];
    const hand: Pt = [72.5, 70.5];
    const farKnee: Pt = [63, 81.4];
    const nearKnee: Pt = [67, 80.6];
    const legs = (
      <>
        <path d={limb([49.5, 99], farKnee, 6.2, 6.6)} />
        <path d={limb([43, 70.5], farKnee, 8.6, 6.6)} />
        <path d={limb([53, 99], nearKnee, 6.6, 7.2)} />
        <path d={limb(HIP, nearKnee, 9.4, 7.4)} />
      </>
    );
    return (
      <g>
        <Ground cx={60} cy={105} rx={32} ry={3.5} />
        <g transform="translate(60 105) scale(1.12) translate(-60 -105)">
          {/* The navy trousers' lighter rim, under everything, so the legs read on the dark card */}
          <g fill={PAL.navyRim} stroke={PAL.navyRim} strokeWidth="2.6" strokeLinejoin="round">{legs}</g>
          {/* The far leg and shoe */}
          <path d={limb([49.5, 99], farKnee, 6.2, 6.6)} fill={PAL.navyShade} />
          <path d={limb([43, 70.5], farKnee, 8.6, 6.6)} fill={PAL.navyShade} />
          <path d="M44.6 98.6H56.2Q60.6 98.6 61.2 102.4V105H44.6Z" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
          {/* The torso: blue shirt, hi-vis vest with a silver band, the back straight */}
          <Slab t0={0} t1={TORSO + 1.5} fill={PAL.blue} s0={-5} s1={6.2} />
          <Slab t0={0} t1={TORSO - 5} fill={PAL.orange} />
          <Slab t0={0} t1={TORSO - 5} fill={PAL.orangeShade} s0={2.8} s1={6.5} />
          <Slab t0={8} t1={11.4} fill={PAL.silver} />
          <Slab t0={8} t1={9.2} fill={PAL.silverShade} />
          {/* Neck and head, looking ahead; short dark hair with a lighter rim */}
          <path d={limb(T(TORSO - 1, 1.5), [57.4, 39], 4.6, 4.6)} fill={shade} />
          <g transform="translate(-3.2 6.4)">
            <path d="M55.4 27.6Q55 21 61.4 20.8Q67.2 21 67.6 26.4L68.2 29.2L69 30.8L67.8 31.4Q67.6 35.4 64.2 35.8L60.4 36Q56 35.2 55.6 31Z" fill={skin} />
            <path d="M55.2 28.6Q54.6 20 61.6 20Q67.6 20.2 67.8 25.2Q64.2 23.8 61.2 24.6L60.4 28.6Q58.6 27.2 57.4 31Z" fill="#2b211c" stroke="#6b5446" strokeWidth="1.8" paintOrder="stroke" strokeLinejoin="round" />
            <ellipse cx="59.2" cy="29.6" rx="1.3" ry="1.9" fill={shade} />
            <ellipse cx="64.8" cy="28.4" rx=".85" ry="1" fill={PAL.ink} />
            <path d="M63.4 26.4L66.2 26.2" stroke="#2b211c" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M65.2 33H66.8" stroke={shade} strokeWidth="1.2" strokeLinecap="round" />
          </g>
          {/* The near leg, deeply bent: work trousers with a knee-pad pocket */}
          <path d={limb([53, 99], nearKnee, 6.6, 7.2)} fill={PAL.navy} />
          <path d={limb(HIP, nearKnee, 9.4, 7.4)} fill={PAL.navy} />
          <rect x="63" y="77.6" width="7.4" height="9.4" rx="1.4" fill={PAL.navyShade} transform="rotate(-36 66.7 82.3)" />
          {/* Safety shoe: toe cap and thick sole */}
          <path d="M49 98.4H60.6Q67.2 98.4 67.8 102.2V103.4H49Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
          <rect x="48.4" y="102.6" width="20" height="2.8" rx="1" fill={PAL.slateDark} />
          {/* The near arm, the forearm resting on the knee, a gloved hand hanging over it */}
          <path d={limb(shoulder, elbow, 5.6, 5.2)} fill={PAL.blue} />
          <path d={limb(elbow, hand, 5.2, 4.8)} fill={PAL.blue} />
          <path d={limb(hand, [75.4, 76.4], 5.2, 4)} fill={PAL.coat} />
          {/* Down: bend the knees */}
          <path d="M90 30V66" stroke={PAL.sky} strokeWidth="4.6" strokeLinecap="round" />
          <path d="M83.6 63L90 71.4L96.4 63Z" fill={PAL.sky} stroke={PAL.sky} strokeWidth="2.6" strokeLinejoin="round" />
        </g>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
