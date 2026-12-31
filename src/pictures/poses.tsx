import { useId, type ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';
import type { Expr } from '../components/Faces';
import { Kop, type Gevoel } from './leven/kop';
import { CAST_SIZE } from './bustBody';
import { Arm, Armsgat, Been, Hoofd, Romp, SIDE_ON, Schoen, Schouder, armLength, bouwVan, isRaised, isSide, kap, schouders, shoulderTo } from './leven/lijf';
import { Hand, PAL, SKIN, r1, type Pt } from './kit';

/*
 * A cast member in a pose that the kit's `Figure` (./bust.tsx) cannot stand in: sitting, getting up,
 * bending, falling, lying, riding a bike (5 December 2026). The same figure as `Figure`: the cast's own
 * head, the clothes of their bust, the torso with its small corners, curved arms and legs,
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
 * The torso, the arms, the legs and the shoes are those of `Figure` (./leven/lijf.tsx). One addition: navy
 * trousers get their lighter rim.
 * Used by "gaan zitten", "opstaan" (group43), "vallen" (group7), "gevallen" (group9), "de rugpijn",
 * "rechtop", "de zitmaaier" and "de fietser".
 */

/** The clothes of the cast on a whole figure, as on `Figure`: [top, top shade, sleeve, back sleeve, trousers, trousers shade]. */
const CLOTHES: Record<CharacterId, [string, string, string, string, string, string]> = {
  bram: [PAL.orange, PAL.orangeShade, PAL.blue, PAL.blueShade, PAL.navy, PAL.navyShade],
  amina: [PAL.green, PAL.greenShade, PAL.green, PAL.greenShade, PAL.navyLight, PAL.navy],
  henk: [PAL.navy, PAL.navyShade, PAL.navyLight, PAL.navyShade, '#5d6a76', PAL.slate],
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
  /** Seen from the side wherever the hands are (else: only with both hands in front): the far arm is behind the torso. */
  side?: boolean;
  /** Off: the near arm ends at the cuff, for hands drawn there (`Greep`). */
  hand?: boolean;
  /** Off: the far arm ends at the cuff too. */
  farHand?: boolean;
  /** Both hands open, the fingers spread (someone who falls), or 'slap': hanging, the fingers loose. */
  open?: boolean | 'slap';
  /** The shoes' turn about the ankle, in degrees (+ toe down). */
  nearFoot?: number;
  farFoot?: number;
  /** The head's own tilt about the neck, on top of the lean (degrees, + forward). */
  tilt?: number;
  expr?: Expr;
  emotion?: Gevoel;
  gaze?: [number, number];
  /**
   * Draw the near leg over the torso (sitting, squatting, a knee pulled up: the thigh comes towards
   * the viewer in front of the body). Off: the torso overlaps the top of the legs, as standing.
   */
  thighFront?: boolean;
  /** Other clothes than their own, as a row of CLOTHES, with `wear` drawn on the torso (Figure's units). */
  clothes?: [string, string, string, string, string, string];
  wear?: ReactNode;
  /** Without the hard hat or the glasses: in bed. */
  bare?: boolean;
  /** Drawn in the figure's units between the body and the near arm (a box in the hands). */
  children?: ReactNode;
};

const rot = ([x, y]: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};

/** The parts of a posed figure, each in the figure's own units (hip at 0, 0), in drawing order. */
export function poseParts({ who, lean = 0, near, far, nearArm, farArm, side: opzij, nearFoot = 0, farFoot = 0, tilt = 0, expr = 'pleased', emotion, gaze = [1, 0], clothes, wear, bare: bareHead, hand = true, farHand = true, open = false }: PoseProps) {
  const [skin, skinShade] = SKIN[who];
  const [top, topShade, sleeve, backSleeve, legs, legsShade] = clothes ?? CLOTHES[who];
  const nearHip: Pt = [2, 0];
  const farHip: Pt = [-2, 0];
  const side = opzij ?? isSide(nearArm, farArm);
  const { breed, arm: dik } = bouwVan(who);
  const [nearX, farX, hoog] = schouders(who, side);
  const topY = hoog + 45;
  const nearS = shoulderTo(rot([nearX, topY], lean), nearArm?.[1] ?? rot([nearX, -2], lean));
  const farS = shoulderTo(rot([farX, topY], lean), farArm?.[1] ?? rot([farX, -2], lean));
  const nearA = armLength(nearS, nearArm ?? [rot([12.4 * breed, -14], lean), rot([12.6 * breed, -1.5], lean)]);
  const farA = armLength(farS, farArm ?? [rot([-12.4 * breed, -14], lean), rot([-12.6 * breed, -1.5], lean)]);

  const bare = who === 'jada' && !clothes;
  // The shoulder on a sleeve that hangs beside the body (a vest has its own edge there)
  const kapje = (far: boolean, e: Pt) => {
    const [k, S] = far ? ([-1, farS] as const) : ([1, nearS] as const);
    const [d, z] = [rot(e, -lean), rot(S, -lean)];
    return !side && !(who === 'bram' && !clothes) && d[1] > z[1] + 7 && k * d[0] > 8 * breed ? kap(S, k, breed, dik, lean) : '';
  };
  const arm = (joints: PoseLimb, far: boolean, back = far && side) => (
    <>
    {open === true && <Hand x={joints[1][0]} y={joints[1][1]} rotate={(Math.atan2(joints[1][1] - joints[0][1], joints[1][0] - joints[0][0]) * 180) / Math.PI + 90} scale={0.23} skin={[skin, skinShade]} mirror={far} />}
    <Arm joints={[far ? farS : nearS, ...joints]} cloth={back ? backSleeve : sleeve}
      shade={back ? backSleeve : who === 'bram' && !clothes ? PAL.blueShade : topShade} skin={back ? [skinShade, skinShade] : [skin, skinShade]} bare={bare} hand={open !== true && (far ? farHand : hand)} grip={!open && !!(far ? farArm : nearArm)} flip={!far && !nearArm} scale={dik} top={kapje(far, joints[0])} />
    </>
  );
  // The torso and head of Figure, drawn in Figure's units (the hip there at y -45), turned about the hip.
  // People keep their head level: it turns back against the lean.
  const stand = `${lean ? `rotate(${r1(lean)}) ` : ''}translate(0 45)`;
  const romp = <g transform={`scale(${(side ? SIDE_ON : 1) * breed} 1)`}><Romp who={who} own={!clothes} top={top} shade={topShade} sway={0.4} side={side} />{wear}</g>;
  const body = (
    <g transform={stand}>
      {romp}
      <Hoofd tilt={tilt - Math.max(-14, Math.min(14, lean * 0.35))}>
        <Kop who={who} expr={expr} emotion={emotion} gaze={[gaze[0] * 0.6, gaze[1] * 0.8]} bare={bareHead} collar={!clothes} />
      </Hoofd>
    </g>
  );
  // Navy trousers get a lighter rim (docs/tekenstijl.md: dark clothes whose edge meets the background), as
  // one layer under the whole figure.
  const L: [Pt, Pt, Pt] = [nearHip, ...near];
  const G: [Pt, Pt, Pt] = [farHip, ...far];
  const rim = legs === PAL.navy || legs === PAL.navyLight ? <><Been joints={G} cloth={PAL.navyRim} shade={PAL.navyRim} rim={PAL.navyRim} /><Been joints={L} cloth={PAL.navyRim} shade={PAL.navyRim} rim={PAL.navyRim} /></> : null;
  const strap = clothes ? undefined : who === 'bram' ? PAL.silver : undefined;
  const nearUp = !side && isRaised([nearX, topY], [rot(nearA[0], -lean), rot(nearA[1], -lean)]);
  const farUp = !side && isRaised([farX, topY], [rot(farA[0], -lean), rot(farA[1], -lean)]);
  return {
    /** A raised arm is behind the torso. */
    nearUp,
    farUp,
    /** Both hands in front: the far arm is behind the torso. Otherwise it lies over it. */
    side,
    /** The trousers' rim: draw it first, under everything. */
    legRim: rim,
    farArm: arm(farA, true),
    farThigh: <Been joints={G} cloth={legsShade} shade={legsShade} />,
    /** The leg in two, for a pose that moves about the knee. */
    farUpper: <Been joints={G} cloth={legsShade} shade={legsShade} part="thigh" />,
    farShin: <Been joints={G} cloth={legsShade} shade={legsShade} part="shin" />,
    farShoe: <Schoen at={far[1]} turn={farFoot} far />,
    nearThigh: <Been joints={L} cloth={legs} shade={legsShade} />,
    nearUpper: <Been joints={L} cloth={legs} shade={legsShade} part="thigh" />,
    nearShin: <Been joints={L} cloth={legs} shade={legsShade} part="shin" />,
    nearShoe: <Schoen at={near[1]} turn={nearFoot} />,
    body,
    /** The torso again, for its hem over the top of a thigh in front. */
    romp: <g transform={stand}>{romp}</g>,
    /** The clothes over the top of the near sleeve, side-on. */
    schouder: side && !strap && <g transform={`${stand} translate(0 ${breed < 1 ? 1 : 0}) scale(${breed} 1)`}><Schouder shade={topShade} /></g>,
    /** The edge of the clothes over the sleeves: draw it last. */
    armhole: !side && strap && (
      <g transform={`${lean ? `rotate(${r1(lean)}) ` : ''}translate(0 45)`}>
        <Armsgat near={!nearUp && rot(nearA[0], -lean)[0] > 8} far={!farUp && rot(farA[0], -lean)[0] < -8} top={top} shade={topShade} strap={strap} />
      </g>
    ),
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
  const zoom = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <PoseFrame x={props.x} y={props.y} s={props.s} left={props.left}>
      {p.legRim}
      {(p.side || p.farUp) && p.farArm}
      {p.nearUp && p.nearArm}
      {p.farShoe}
      {p.farThigh}
      {p.nearShoe}
      {!front && p.nearThigh}
      {p.body}
      {!p.side && !p.farUp && p.farArm}
      {front && p.nearThigh}
      {front && (
        <>
          {/* The hem of the clothes lies over the hip, so the thigh comes out from under it */}
          <clipPath id={zoom}><path d="M-22 -12L-3 -12C.6 -8 2 -3.6 1.4 3.4L-22 6Z" transform={props.lean ? `rotate(${r1(props.lean)})` : undefined} /></clipPath>
          <g clipPath={`url(#${zoom})`}>{p.romp}</g>
        </>
      )}
      {props.children}
      {!p.nearUp && p.nearArm}
      {p.schouder}
      {p.armhole}
    </PoseFrame>
  );
}

CAST_SIZE.set(Pose, (p) => (p.s ?? 1) / 2);
