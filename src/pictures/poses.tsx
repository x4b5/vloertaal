import type { ReactNode } from 'react';
import { CastHead, type CharacterId } from '../components/Characters';
import type { Emotion, Expr } from '../components/Faces';
import { PAL, SKIN, limb, r1, type Pt } from './kit';

/*
 * A cast member in a pose that the kit's `Figure` (./bust.tsx) cannot stand in: sitting, getting up,
 * bending, falling, lying, riding a bike (5 December 2026). The same figure as `Figure`: the cast's own
 * head, the clothes of their bust, the torso with its small corners, tapered arms and legs (`limb`),
 * work shoes with a sole, the same sizes (at s = 1 a standing figure is about 98 tall). Only the
 * joints are free: the torso leans about the hip, each leg has a knee and an ankle, each arm an elbow
 * and a hand.
 *
 * Everything is in the figure's own units with the hip at (0, 0), facing right (`left` mirrors it):
 * up is negative, forward is positive. `lean` turns the torso about the hip (degrees: + forward,
 * - back). A leg is [knee, ankle] and an arm [elbow, hand], in the same units (not turned with the
 * torso), so a hand can be put on a knee, a wheel or the floor. Standing straight, the knees are at
 * about (3, 21) and the ankles at (3, 40.5); the shoulders at (±9.6, -27.4) before the lean.
 *
 * The clothes, the torso, the arms and the shoes are copies of those of `Figure` (bust.tsx did not
 * export them): change them there and here together. One addition: navy trousers get their lighter rim.
 * Used by "gaan zitten", "opstaan" (group43), "vallen" (group7), "gevallen" (group9), "de rugpijn",
 * "rechtop", "de zitmaaier" and "de fietser".
 */

/** The clothes of the cast on a whole figure, as on `Figure`: [top, top shade, sleeve, back sleeve, trousers, trousers shade]. */
const CLOTHES: Record<CharacterId, [string, string, string, string, string, string]> = {
  bram: [PAL.orange, PAL.orangeShade, PAL.blue, PAL.blueShade, PAL.navy, PAL.navyShade],
  amina: [PAL.green, PAL.greenShade, PAL.green, PAL.greenShade, PAL.navyLight, PAL.navy],
  henk: [PAL.navy, PAL.navyShade, PAL.navyLight, PAL.navyShade, PAL.steelDark, PAL.slate],
  jada: [PAL.yellow, PAL.yellowShade, PAL.yellow, PAL.yellowShade, PAL.blue, PAL.blueShade],
};

export type PoseLimb = [Pt, Pt];

export type PoseProps = {
  who: CharacterId;
  /** The hip, in picture units. */
  x: number;
  y: number;
  s?: number;
  /** Face left (mirror). */
  left?: boolean;
  /** The torso's lean about the hip, in degrees (+ forward, - back). */
  lean?: number;
  /** The near leg: knee and ankle. */
  near: PoseLimb;
  /** The far leg: knee and ankle. */
  far: PoseLimb;
  /** The near arm: elbow and hand (default: hanging along the torso). */
  nearArm?: PoseLimb;
  farArm?: PoseLimb;
  /** The shoes' turn about the ankle, in degrees (+ toe down). */
  nearFoot?: number;
  farFoot?: number;
  /**
   * Where the shoulders are across the torso, before the lean ([near, far]; default [9.6, -9.6], as
   * on Figure). A near shoulder further back (about 0) lets the near arm reach behind the body.
   */
  shoulders?: [number, number];
  /** The head's own tilt about the neck, on top of the lean (degrees, + forward). */
  tilt?: number;
  expr?: Expr;
  emotion?: Emotion;
  gaze?: [number, number];
  /**
   * Draw the near leg over the torso (sitting, squatting, a knee pulled up: the thigh comes towards
   * the viewer in front of the body). Off: the torso overlaps the top of the legs, as standing.
   */
  thighFront?: boolean;
  /** Drawn in the figure's units between the body and the near arm (a box in the hands). */
  children?: ReactNode;
};

const rot = ([x, y]: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

/** The parts of a posed figure, each in the figure's own units (hip at 0, 0), in drawing order. */
export function poseParts({ who, lean = 0, near, far, nearArm, farArm, nearFoot = 0, farFoot = 0, shoulders = [9.6, -9.6], tilt = 0, expr = 'pleased', emotion, gaze = [1, 0] }: PoseProps) {
  const [skin, skinShade] = SKIN[who];
  const [top, topShade, sleeve, backSleeve, legs, legsShade] = CLOTHES[who];
  const nearHip: Pt = [2, 0];
  const farHip: Pt = [-2, 0];
  const nearA: PoseLimb = nearArm ?? [rot([12.4, -14], lean), rot([12.6, -1.5], lean)];
  const farA: PoseLimb = farArm ?? [rot([-12.4, -14], lean), rot([-12.6, -1.5], lean)];

  /** A work shoe, heel at the ankle, toe forward, turned `tip` degrees about the ankle. */
  const shoe = ([ax, ay]: Pt, tip: number) => (
    <g transform={tip ? `rotate(${r1(tip)} ${r1(ax)} ${r1(ay)})` : undefined}>
      <path d={`M${r1(ax - 4.2)} ${r1(ay - 2.2)}H${r1(ax + 3)}Q${r1(ax + 10.6)} ${r1(ay - 1.4)} ${r1(ax + 11)} ${r1(ay + 2.6)}V${r1(ay + 3.4)}H${r1(ax - 4.2)}Z`} fill={PAL.slate} />
      <rect x={r1(ax - 4.4)} y={r1(ay + 2.8)} width="15.6" height="2" rx=".6" fill={PAL.slateDark} />
    </g>
  );
  const thigh = (hip: Pt, [knee]: PoseLimb, fill: string) => <path d={limb(hip, knee, 10.6, 8.2)} fill={fill} />;
  const shin = ([knee, ankle]: PoseLimb, fill: string) => <path d={limb(knee, ankle, 8.2, 6.2)} fill={fill} />;
  const arm = ([e, h]: PoseLimb, back: boolean) => {
    const shoulder = rot([back ? shoulders[1] : shoulders[0], -27.4], lean);
    const bare = who === 'jada';
    const cloth = back ? backSleeve : sleeve;
    const k = 0.42;
    return (
      <>
        <path d={limb(shoulder, e, 7.4, 6.2)} fill={cloth} />
        <path d={limb(e, h, 6.2, 5)} fill={bare ? (back ? skinShade : skin) : cloth} />
        {!bare && <path d={limb([h[0] - (h[0] - e[0]) * 0.16, h[1] - (h[1] - e[1]) * 0.16], h, 5.6, 5.2)} fill={back ? PAL.slate : (who === 'henk' ? PAL.navy : topShade)} opacity={back ? 0.35 : 0.5} />}
        {/* The hand: a tapered mitten along the forearm, as on Figure */}
        <path d={limb(h, [h[0] + (h[0] - e[0]) * k, h[1] + (h[1] - e[1]) * k], 5.2, 3.8)} fill={back ? skinShade : skin} />
      </>
    );
  };
  // The torso and head of Figure, drawn in Figure's units (the hip there at y -45), turned about the hip.
  const body = (
    <g transform={`${lean ? `rotate(${r1(lean)}) ` : ''}translate(0 45)`}>
      <path d="M-4.6 -77.4L-11 -75.2Q-13 -74.4 -12.8 -72.2L-10.4 -46.6Q-10.2 -44.4 -8 -44.4H8Q10.2 -44.4 10.4 -46.6L12.8 -72.2Q13 -74.4 11 -75.2L4.6 -77.4Z" fill={top} stroke={who === 'henk' ? PAL.navyRim : 'none'} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M6.4 -76.4L11 -75.2Q13 -74.4 12.8 -72.2L10.4 -46.6Q10.2 -44.4 8 -44.4H6.2Z" fill={topShade} />
      {who === 'bram' && (
        <>
          {/* The blue shirt in the open front of the vest, the braces and the silver band */}
          <path d="M-4.4 -77.2L0 -63L4.4 -77.2Z" fill={PAL.blue} />
          <path d="M-7.4 -76.2L-6.6 -44.6M7.4 -76.2L6.6 -44.6" stroke={PAL.silver} strokeWidth="2.4" />
          <rect x="-11.8" y="-55" width="23.6" height="3" fill={PAL.silver} />
          <rect x="-11.8" y="-52.8" width="23.6" height=".9" fill={PAL.silverShade} />
        </>
      )}
      {who === 'henk' && (
        <>
          <path d="M0 -68V-44.6" stroke={PAL.navyShade} strokeWidth="1.3" />
          <rect x="-11.8" y="-54" width="23.6" height="3" fill={PAL.silver} />
          <rect x="-11.8" y="-51.8" width="23.6" height=".9" fill={PAL.silverShade} />
        </>
      )}
      {who === 'amina' && <path d="M0 -71V-44.6" stroke={PAL.greenShade} strokeWidth="1.3" />}
      {who === 'jada' && (
        <>
          {/* Dungarees: the bib, the straps and their brass buttons */}
          <path d="M-8 -61H8V-44.4H-8Z" fill={PAL.blue} />
          <path d="M-8.4 -76.4L-7 -61M8.4 -76.4L7 -61" stroke={PAL.blue} strokeWidth="2.6" />
          <rect x="-8.6" y="-62.6" width="2.4" height="2.4" rx=".5" fill={PAL.brass} />
          <rect x="6.2" y="-62.6" width="2.4" height="2.4" rx=".5" fill={PAL.brass} />
          <path d="M-10.4 -47.4H10.4V-44.4H-10.4Z" fill={PAL.blue} />
        </>
      )}
      {/* The cast's own head, its neck base on the shoulders */}
      <g transform={`${tilt ? `rotate(${r1(tilt)} 0 -76.4) ` : ''}translate(0 -76.4) scale(0.32) translate(-60 -96)`}>
        <CastHead who={who} expr={expr} emotion={emotion} gaze={gaze} bold collar />
      </g>
    </g>
  );
  // Navy trousers get a lighter rim (docs/tekenstijl.md: dark clothes whose edge meets the background), as
  // one layer under the whole figure: it shows only along the outside of the legs, never at a knee.
  const rim = legs === PAL.navy || legs === PAL.navyLight ? (
    <g fill={PAL.navyRim} stroke={PAL.navyRim} strokeWidth="2.6" strokeLinejoin="round">
      <path d={limb(farHip, far[0], 10.6, 8.2)} />
      <path d={limb(far[0], far[1], 8.2, 6.2)} />
      <path d={limb(nearHip, near[0], 10.6, 8.2)} />
      <path d={limb(near[0], near[1], 8.2, 6.2)} />
    </g>
  ) : null;
  return {
    /** The trousers' rim: draw it first, under everything. */
    legRim: rim,
    farArm: arm(farA, true),
    farThigh: thigh(farHip, far, legsShade),
    farShin: shin(far, legsShade),
    farShoe: shoe(far[1], farFoot),
    nearThigh: thigh(nearHip, near, legs),
    nearShin: shin(near, legs),
    nearShoe: shoe(near[1], nearFoot),
    body,
    nearArm: arm(nearA, false),
  };
}

/** Places a posed figure: the hip at (x, y), scale s, mirrored with `left`. */
export function PoseFrame({ x, y, s = 1, left = false, children }: { x: number; y: number; s?: number; left?: boolean; children: ReactNode }) {
  return <g transform={`translate(${r1(x)} ${r1(y)}) scale(${left ? -s : s} ${s})`}>{children}</g>;
}

/** A cast member in a free pose (see above). */
export function Pose(props: PoseProps) {
  const p = poseParts(props);
  const front = props.thighFront;
  return (
    <PoseFrame x={props.x} y={props.y} s={props.s} left={props.left}>
      {p.legRim}
      {p.farArm}
      {p.farThigh}
      {p.farShin}
      {p.farShoe}
      {!front && p.nearThigh}
      {p.nearShin}
      {p.nearShoe}
      {p.body}
      {front && p.nearThigh}
      {props.children}
      {p.nearArm}
    </PoseFrame>
  );
}
