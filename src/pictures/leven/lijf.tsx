import type { ReactNode } from 'react';
import type { CharacterId } from '../../components/Characters';
import { PAL, SKIN, r1, type Pt } from '../kit';
import { crease, dist, mix, plooi, rand, tube, type Profile } from './vorm';

/**
 * A body with more life (the owner, 23 December 2026: "nog te veel houten poppetjes"). The parts of
 * `Figure` and `Pose` in one hand: an arm or a leg is one curved shape along its joints (shoulder,
 * elbow, wrist), thicker where the muscle is, with a shade along its dark side and folds where it
 * bends, instead of two straight bars; the torso has a neck line, a waist and a hem.
 */

/** A small hand at the end of an arm: the palm, the fingers a little curled, the thumb in front. */
export function Handje({ at, dir, skin, shade, grip = false, flip = false, scale = 1 }: { at: Pt; dir: number; skin: string; shade: string; grip?: boolean; flip?: boolean; scale?: number }) {
  return (
    <g transform={`translate(${r1(at[0])} ${r1(at[1])}) rotate(${r1(dir)}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* Pointing down: the wrist at 0, the thumb to the front (+x) */}
      {grip ? (
        <>
          {/* The back of the hand, the four fingers closed under the knuckles, the thumb along the front */}
          <path d="M-2.3 -1.8H2.3C2.5 0 3.3 .8 3.5 2.4L3.6 5Q3.4 6.8 2.1 6.7Q1.5 7.6 .4 7.2Q-.5 7.7 -1.3 7Q-2.6 7 -3 5.6L-3.2 2.8C-3.1 1.2 -2.4 .2 -2.3 -1.8Z" fill={skin} />
          <path className="pic-fine" d="M1.9 6.4V4.7M.3 6.9V4.7M-1.4 6.7L-1.5 4.7" stroke={shade} strokeWidth=".6" strokeLinecap="round" />
          <path d="M1.8 .2C3.7 .2 4.9 1.5 4.8 3.3C4.7 5 3.8 5.9 2.9 5.5C2.1 5.1 2.5 4.2 2.6 3.5C2.6 2.7 2 2.2 1.2 2Z" fill={skin} />
          <path className="pic-fine" d="M2.9 5.5C2.1 5.1 2.5 4.2 2.6 3.5C2.6 2.7 2 2.2 1.2 2" fill="none" stroke={shade} strokeWidth=".6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M-2 -1.6H2C2.3 .4 3 1.4 2.9 3.4C2.8 5.4 2.9 6.6 2.2 8C1.5 9.4 -.2 9.5 -.8 8.6C-1.8 7.6 -2.6 5.6 -2.7 3.6C-2.8 1.8 -2.2 .4 -2 -1.6Z" fill={skin} />
          <path d="M1.8 .2C3.4 1 4.5 2.6 4.5 4.4C4.5 5.8 3 6 2.7 4.8C2.5 3.8 1.8 3.2 1 2.6Z" fill={skin} />
          <path className="pic-fine" d="M2.5 4.6C2.2 3.8 1.8 3.4 1.2 3M.2 8.6L-.2 5.8M1.4 8.2L1.1 6" fill="none" stroke={shade} strokeWidth=".6" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

const ARM: Profile = [[0, 8], [0.16, 8.2], [0.44, 6.6], [0.62, 7], [1, 5.4]];
const BARE: Profile = [[0, 7.4], [0.16, 7.8], [0.46, 5.4], [0.62, 5.8], [1, 3.9]];
const LEG: Profile = [[0, 11.8], [0.2, 11.4], [0.48, 8.7], [0.66, 8.6], [0.9, 7.2], [1, 7.6]];

/** An arm: shoulder, elbow, wrist. `bare` (skin) is the forearm out of a short sleeve. */
export function Arm({ joints, cloth, shade, cuff, skin, bare = false, grip = false, hand: withHand = true, flip, scale = 1, top = '' }: {
  joints: [Pt, Pt, Pt]; cloth: string; shade: string; cuff?: string; skin: [string, string]; bare?: boolean; grip?: boolean; hand?: boolean;
  /** The thumb on the other side: the arm that hangs on the picture's right has it towards the body. */
  flip?: boolean;
  /** How thick, against a whole figure's arm. */
  scale?: number;
  /** The shoulder on the sleeve (`kap`). */
  top?: string;
}) {
  const [, e, h] = joints;
  const wide = (p: Profile): Profile => (scale === 1 ? p : p.map(([t, w]) => [t, w * scale]));
  const sleeve = wide(ARM);
  const skinW = wide(BARE);
  const dir = (Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI - 90;
  // A relaxed wrist: the hand bends a little further than the forearm
  const hand = <Handje at={h} dir={dir + (grip ? 0 : -8)} skin={skin[0]} shade={skin[1]} grip={grip} flip={flip} scale={scale < 0.9 ? 0.88 : 1} />;
  return (
    <>
      {withHand && hand}
      {bare && <path d={tube(joints, skinW, { t0: 0.2 })} fill={skin[0]} />}
      {bare && rand(joints, skinW, skin[1], 0.3)}
      <path d={tube(joints, sleeve, { round: true, t1: bare ? 0.36 : 1 }) + top} fill={cloth} className="pic-stil" />
      {rand(joints, sleeve, shade, 0.06, bare ? 0.36 : 1, 0.75)}
      {!bare && cuff && <path d={tube(joints, sleeve, { t0: 0.88 })} fill={cuff} />}
      {!bare && crease(joints, 6.6, shade)}
    </>
  );
}

/** The upper arm and the forearm of a whole figure: the wrist of a hanging arm comes to the hip. */
const UPPER = 13.2;
const FORE = 12.8;

/**
 * An arm of its own length (the owner, 23 December 2026, on "helpen": "de arm van Bram is te lang"):
 * the hand stays where it is, the elbow comes nearer when the upper arm or the forearm was longer
 * than an arm is. An arm that lies partly towards us may be shorter.
 */
export function armLength(S: Pt, [e, h]: [Pt, Pt]): [Pt, Pt] {
  if (dist(S, e) <= UPPER * 1.06 && dist(e, h) <= FORE * 1.06) return [e, h];
  const d = dist(S, h);
  if (d >= UPPER + FORE) return [mix(S, h, UPPER / (UPPER + FORE)), h];
  const a = (UPPER * UPPER - FORE * FORE + d * d) / (2 * d);
  const out = Math.sqrt(Math.max(0, UPPER * UPPER - a * a));
  const u: Pt = [(h[0] - S[0]) / d, (h[1] - S[1]) / d];
  const side = (e[0] - S[0]) * -u[1] + (e[1] - S[1]) * u[0] < 0 ? -1 : 1;
  return [[S[0] + u[0] * a - u[1] * out * side, S[1] + u[1] * a + u[0] * out * side], h];
}

/**
 * Which shoulder an arm belongs to (the owner, 23 December 2026, on "opstaan" and "zwaar werk": "de
 * schouder lijkt de verkeerde schouder te zijn"). The figure faces right, so the shoulder near to us
 * is the back one on the card (left) and the far one the front one (right). With both hands in front
 * of the body it stands more side-on: the near arm starts at the back edge of the narrower torso (not in
 * the middle: that looked like an arm out of the chest) and lies over it, the far arm comes from behind it (`side`). With one hand in front, that is the arm at
 * the front shoulder, and the other one hangs at the back shoulder, over the torso as well.
 */
/** Where the shoulders are, for a body of this build, in the figure's units: x of the near and the far one, and y. */
export const schouders = (who: CharacterId | 'stranger', side: boolean): [number, number, number] => {
  const { breed, val } = bouwVan(who);
  const [near, far] = side ? SHOULDERS.side : SHOULDERS.front;
  return [near * breed, far * breed, -71.2 + val * 1.2];
};
/**
 * The shoulder line from the neck over the top of a sleeve beside the body (`k`: which side), as a piece of the
 * sleeve's own shape: without it the sleeve began as a ball next to the torso. `lean` turns it with the body.
 */
export const kap = ([x, y]: Pt, k: 1 | -1, breed: number, dik: number, lean = 0) => {
  const r = 4 * dik;
  const a = (lean * Math.PI) / 180;
  const p = (dx: number, dy: number) => `${r1(x + dx * k * Math.cos(a) - dy * Math.sin(a))} ${r1(y + dx * k * Math.sin(a) + dy * Math.cos(a))}`;
  const [nek, bocht, bol, uit, voet] = [p(-5.2 * breed, -r - 1.6), p(-2, -r - 0.5), p(r * 0.75, -r * 1.05), p(r * 1.02, 0.6), p(-3, 1)];
  // The same way round as `tube` runs, so the two make one shape
  return k > 0 ? `M${uit}C${bol} ${bocht} ${nek}L${voet}Z` : `M${nek}C${bocht} ${bol} ${uit}L${voet}Z`;
};
export const isSide = (near?: [Pt, Pt], far?: [Pt, Pt]) => !!near && !!far && near[1][0] > 5 && far[1][0] > 5;
/** The shoulder comes forward with a hand that reaches far. */
export const shoulderTo = (S: Pt, h: Pt): Pt => mix(S, h, Math.min(3, Math.max(0, dist(S, h) - UPPER - FORE)) / (dist(S, h) || 1));
/**
 * A raised arm (the elbow above the shoulder) comes out from behind the torso, so the round of its
 * shoulder does not lie on the chest; not one whose hand is at the face. In the torso's own directions.
 */
export const isRaised = (S: Pt, [e, h]: [Pt, Pt]) => e[1] < S[1] - 2 && !(Math.abs(h[0]) < 12 && h[1] > S[1] - 23);
/** The x of the near and the far shoulder, and how wide the torso is drawn. */
export const SHOULDERS = { side: [-6.4, 4.6], front: [9.6, -9.6] } as const;
export const SIDE_ON = 0.86;

/** A leg in work trousers, with a break in the cloth above the shoe. */
export function Been({ joints, cloth, shade, rim, part }: {
  joints: [Pt, Pt, Pt]; cloth: string; shade: string; rim?: string;
  /** Only the thigh or the shin (they overlap at the knee), for a leg that moves about it. */
  part?: 'thigh' | 'shin';
}) {
  const [, k, h] = joints;
  const hem = mix(h, k, 0.16);
  const t0 = part === 'shin' ? 0.44 : 0;
  const t1 = part === 'thigh' ? 0.6 : 1;
  return (
    <>
      <path d={tube(joints, LEG, { round: part !== 'shin', calf: 0.9, t0, t1 })} fill={cloth} stroke={rim} strokeWidth={rim ? 1.4 : undefined} paintOrder="stroke" />
      {rand(joints, LEG, shade, part === 'shin' ? t0 : 0.06, t1, 0.75)}
      {part !== 'shin' && crease(joints, 8.6, shade)}
      {part !== 'thigh' && <path className="pic-fine" d={plooi([hem[0] - 3.2, hem[1] + 0.6], [hem[0] + 2.4, hem[1] - 0.6], 1.5, 0.9) + plooi([hem[0] + 3, hem[1] - 2.6], [hem[0] - 1.6, hem[1] - 3.4], 1.3, -0.7)} fill={shade} opacity=".8" />}
    </>
  );
}

/**
 * A work shoe (redrawn 23 December 2026, the owner: "hun schoenen zien er heel vreemd uit": it was long and
 * flat, as a slipper): a high toe, laces on the instep, a sole with a heel; the ankle at (x, y), turned
 * about it. `short`: the back foot of someone who stands, turned a little to us.
 */
export function Schoen({ at: [x, y], turn = 0, short = false, far = short }: { at: Pt; turn?: number; short?: boolean; /** The foot at the back, in the shade. */ far?: boolean }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(turn)})${short ? ' scale(.88 1)' : ''}`}>
      <path d="M-3.6 -3H3.4C3.8 -2 4.6 -1.6 5.8 -1.3C8.4 -.8 9.7 .7 9.6 3.4H-4.4C-4.7 1.6 -4.4 -.8 -3.6 -3Z" fill={far ? SHOE[1] : SHOE[0]} />
      <path d="M5.9 -1.3C8.4 -.8 9.7 .7 9.6 3.4H5.4C5 1.6 5.2 0 5.9 -1.3Z" fill={SHOE[1]} />
      <path className="pic-fine" d="M4.4 -2L2.6 -.9M5.4 -1.1L3.8 .3" stroke={PAL.cardLight} strokeWidth=".9" strokeLinecap="round" />
      <path d="M-4.7 2.8H9.7C10 3.9 9.6 4.7 8.8 4.7H1.8L1 4H-.6V4.7H-4.1C-4.9 4.7 -5 3.8 -4.7 2.8Z" fill={PAL.slateDark} />
    </g>
  );
}
/** Brown leather and its shade: apart from the dark trousers and from the sole. */
const SHOE = ['#80553a', '#63402a'];

export type Clothes = [string, string, string, string, string, string];

/** How each of the cast is built: shoulders, waist, hips, belly (in the torso's units, before `breed`). */
const BUILD: Record<CharacterId | 'stranger', [number, number, number, number]> = {
  bram: [12.4, 9.8, 9.6, 0.4],
  amina: [11, 8.5, 10.8, 0],
  henk: [12.2, 10.6, 10.4, 2],
  jada: [10.8, 8.2, 10.1, 0],
  stranger: [12.6, 9.8, 9.8, 0.4],
};
/**
 * The frame of a man and of a woman (the owner, 25 December 2026, on Jada: "ze ziet er te mannelijk uit. Ik denk
 * door de schouders"): how wide the torso is drawn, how thick the arms are, and how far the shoulder line drops
 * from the neck to the shoulder.
 */
const MAN = { breed: 1, arm: 0.95, val: 0.7 };
export const bouwVan = (who: CharacterId | 'stranger') => (who === 'jada' || who === 'amina' ? { breed: 0.88, arm: 0.82, val: 1.7 } : MAN);

/**
 * The torso in the figure's units (the hip line at y -45, the neck base at (0, -76.4)). `own` draws
 * the cast's own clothes on it. The back (left) shoulder is a little higher: the weight is on the
 * front leg.
 */
export function Romp({ who, own, top, shade, sway = 0, side = false, shirt = PAL.blue }: {
  who: CharacterId | 'stranger'; own: boolean; top: string; shade: string; sway?: number;
  /** Side-on (both hands in front): the front of the clothes is at the front edge, and the near arm covers the middle. */
  side?: boolean;
  /** The shirt under the vest. */
  shirt?: string;
}) {
  const [s, w, h, belly] = BUILD[who];
  const k = sway;
  const v = bouwVan(who).val;
  const R = r1;
  // Left (back) and right (front) edge, from the shoulder to the hem
  const left = `C${R(-s - 0.2)} ${R(-73.4 + v - k)} ${R(-s - 0.4)} -69 ${R(-s + 0.6)} -65.6C${R(-w - 0.6)} -61.6 ${R(-w)} -58.6 ${R(-w)} -56C${R(-w)} -52 ${R(-h)} -49 ${R(-h - 0.2)} -43.6`;
  const right = `L${R(h + 0.2)} -43.2C${R(h + 0.2)} -48 ${R(w + belly)} -51 ${R(w + belly)} -55.4C${R(w + belly * 0.7)} -59 ${R(w + 1)} -62 ${R(s - 0.6)} -65.4C${R(s + 0.5)} -69 ${R(s + 0.2)} ${R(-72.8 + v + k)} ${R(s - 2.4)} ${R(-74.4 + v + k)}`;
  const d = `M-4.2 -77.6C-4.6 -76.8 -6.6 ${R(-76.2 + v * 0.7 - k)} ${R(-s + 2.4)} ${R(-75 + v - k)}${left}Q0 -41.6 ${R(h + 0.2)} -43.2${right}C6.6 ${R(-75.8 + v * 0.7 + k)} 4.6 -76.8 4.2 -77.6Z`;
  const dim = `M6.6 ${R(-75.6 + v * 0.8 + k)}L${R(s - 2.4)} ${R(-74.4 + v + k)}C${R(s + 0.2)} ${R(-72.8 + v + k)} ${R(s + 0.5)} -69 ${R(s - 0.6)} -65.4C${R(w + 1)} -62 ${R(w + belly * 0.7)} -59 ${R(w + belly)} -55.4C${R(w + belly)} -51 ${R(h + 0.2)} -48 ${R(h + 0.2)} -43.2Q7 -42.6 4.6 -42.3C6.4 -49 5 -54 6 -60C6.8 -66 8.4 -70 6.6 ${R(-75.6 + v * 0.8 + k)}Z`;
  const band = (y: number) => (
    <>
      <path d={`M${R(-w - 0.1)} ${y}Q1 ${y + 2.6} ${R(w + belly)} ${y + 0.5}V${y + 3.6}Q1 ${y + 5.7} ${R(-w - 0.1)} ${y + 3.1}Z`} fill={PAL.silver} />
      <path d={`M${R(-w - 0.1)} ${y + 2.2}Q1 ${y + 4.8} ${R(w + belly)} ${y + 2.7}V${y + 3.6}Q1 ${y + 5.7} ${R(-w - 0.1)} ${y + 3.1}Z`} fill={PAL.silverShade} />
    </>
  );
  return (
    <>
      <path d={d} fill={top} stroke={own && who === 'henk' ? PAL.navyRim : own && who === 'stranger' ? PAL.steelDark : undefined} strokeWidth="1.6" paintOrder="stroke" />
      <path d={dim} fill={shade} opacity=".85" />
      {side && own && who === 'bram' && (
        <>
          <path d="M1 -77.6C2.4 -72 5.4 -68 8.6 -64C9.6 -68 9.4 -72 7 -75.4L4.2 -77.8Z" fill={shirt} />
          <path d="M8.6 -64C9.2 -57 9 -50 8.4 -42.8" fill="none" stroke={PAL.orangeShade} strokeWidth="1" />
          <path d="M-2.4 -77.2C-1.2 -66 -1.4 -54 -1.7 -43.6" fill="none" stroke={PAL.silver} strokeWidth="2.4" />
          {band(-54.6)}
        </>
      )}
      {side && own && who === 'henk' && (
        <>
          <path d="M8 -72C9.4 -60 9.8 -50 9 -42.8" fill="none" stroke={PAL.navyShade} strokeWidth="1.2" />
          {band(-54)}
        </>
      )}
      {side && own && who === 'amina' && <path d="M7.4 -73C7.8 -62 7.8 -50 8 -42.8" fill="none" stroke={PAL.greenShade} strokeWidth="1.2" />}
      {side && own && who === 'jada' && (
        <>
          <path d={`M-1 -61C4 -62 7 -62.4 ${R(w + 0.6)} -62C${R(w)} -58 ${R(w)} -56 ${R(w)} -54C${R(w)} -51 ${R(h)} -48 ${R(h + 0.2)} -43.2Q0 -41.6 ${R(-h - 0.2)} -43.6C${R(-h)} -49 ${R(-w)} -52 ${R(-w)} -55C-6 -56 -2.4 -57 -1 -61Z`} fill={PAL.blue} stroke={PAL.blue} strokeWidth=".7" />
          <path d="M5 -61C6.4 -55 5.4 -49 4.8 -42.4Q7.6 -42.7 9.9 -43.2C9.8 -48 8.3 -51 8.3 -54C8.2 -56.4 8 -58 8 -61Z" fill={PAL.blueShade} opacity=".7" />
          <path d="M-1.6 -77C-1 -71 .4 -66 1.4 -60.6M7.4 -75.4C8.6 -70 8.4 -66 7.8 -61.6" fill="none" stroke={PAL.blue} strokeWidth="2.4" />
          <circle cx="7.4" cy="-61" r="1.2" fill={PAL.brass} />
        </>
      )}
      {!side && own && who === 'bram' && (
        <>
          <path d="M-4 -77.6C-2.6 -72 -.2 -66 2.4 -61C3.4 -66 4.4 -72 4.2 -77.6Z" fill={shirt} />
          <path d="M2.4 -61C2.8 -55 2.8 -48 2.6 -42.6" fill="none" stroke={PAL.orangeShade} strokeWidth="1" />
          <path d="M-7.6 -75.4C-6.4 -66 -6.2 -54 -6.6 -43M7.7 -74.7C7.4 -66 7.4 -54 7.6 -42.8" fill="none" stroke={PAL.silver} strokeWidth="2.3" />
          {band(-54.6)}
        </>
      )}
      {!side && own && who === 'henk' && (
        <>
          <path d="M2 -70C3.4 -60 3.2 -50 2.8 -42.6" fill="none" stroke={PAL.navyShade} strokeWidth="1.2" />
          {band(-54)}
          <path d="M5 -66.6H9.4V-62.4H5Z" fill={PAL.navyLight} />
        </>
      )}
      {!side && own && who === 'amina' && (
        <>
          <path d="M1.4 -72C2.6 -62 2.4 -50 2 -42.4" fill="none" stroke={PAL.greenShade} strokeWidth="1.2" />
          <path d="M-7 -50L-3.6 -48.4M8 -50L5.6 -48.4" stroke={PAL.greenShade} strokeWidth="1" strokeLinecap="round" />
          <rect x="5" y="-67" width="4.2" height="3" rx=".5" fill={PAL.white} />
        </>
      )}
      {!side && own && who === 'jada' && (
        <>
          <path d={`M-6.2 -62.4H8C8 -58 ${R(w)} -56 ${R(w)} -54C${R(w)} -51 ${R(h)} -48 ${R(h + 0.2)} -43.2Q0 -41.6 ${R(-h - 0.2)} -43.6C${R(-h)} -49 ${R(-w)} -52 ${R(-w)} -55C-7 -57 -6.2 -59 -6.2 -62.4Z`} fill={PAL.blue} stroke={PAL.blue} strokeWidth=".7" />
          <path d="M5 -61C6.4 -55 5.4 -49 4.8 -42.4Q7.6 -42.7 9.9 -43.2C9.8 -48 8.3 -51 8.3 -54C8.2 -56.4 8 -58 8 -61Z" fill={PAL.blueShade} opacity=".7" />
          <path d="M-5.4 -75.8C-5.4 -71 -5 -66 -4.8 -61.6M5.4 -75.4C5.8 -70 6.4 -66 6.5 -61.6" fill="none" stroke={PAL.blue} strokeWidth="2.4" />
          <circle cx="-4.8" cy="-61.2" r="1.2" fill={PAL.brass} /><circle cx="6.7" cy="-61.2" r="1.2" fill={PAL.brass} />
          <path d="M-2 -57H4.4V-53.4Q1.2 -52 -2 -53.4Z" fill={PAL.blueShade} opacity=".6" />
        </>
      )}
      {/* Folds: from the armpits, and where the cloth gathers at the waist; not over the tape of a vest */}
      <path className="pic-fine" d={plooi([-w - 0.1, -48.4], [-1.5, -50.6], 1.6, -0.6) + plooi([w + belly - 0.4, -49], [1.6, -47.4], 1.4, 0.7) + (own && (who === 'bram' || who === 'jada') ? '' : plooi([-s + 1.2, -66.8], [-1, -61.6], 1.8, 0.8) + plooi([s - 1.4, -66.6], [2.6, -59.6], 1.7, -0.8) + plooi([-w + 0.2, -56.8], [0, -56.4], 1.5, -1) + plooi([w + belly - 0.2, -55.4], [2, -53.6], 1.4, 0.8))} fill={own && who === 'jada' ? PAL.blueShade : shade} opacity=".62" />
    </>
  );
}

/**
 * The armhole: the edge of the clothes over the inside of a sleeve, so an arm comes out of the
 * shoulder and does not lie on the chest as a ball. For a vest or dungarees,
 * whose tape or strap (`strap`) runs over it.
 */
export function Armsgat({ near, far, top, shade, strap }: { near: boolean; far: boolean; top: string; shade: string; strap: string }) {
  const side = (fill: string, d: string) => (
    <>
      <path d="M4.6 -77.4C6.4 -75.8 8.4 -75.2 10.2 -74.4C8.6 -71 8.2 -66 8.8 -60H5.4Z" fill={fill} />
      <path d={d} fill="none" stroke={strap} strokeWidth="2.3" />
    </>
  );
  return (
    <>
      {far && <g transform="translate(0 -.6) scale(-1 1)">{side(top, 'M7.6 -75.3C7 -70 6.6 -65 6.4 -59.6')}</g>}
      {near && side(shade, 'M7.7 -75.2C7.4 -70 7.3 -65 7.3 -60')}
    </>
  );
}

/** Side-on, the seam where a sleeve is set in: the top of the arm itself is the round of the shoulder. In the torso's units. */
export const Schouder = ({ shade }: { shade: string }) => (
  <path className="pic-fine" d="M-4.6 -75.6C-2.6 -73.6 -2 -70.6 -2.6 -66.8" fill="none" stroke={shade} strokeWidth=".8" strokeLinecap="round" opacity=".75" />
);

export const skinOf = (who: CharacterId | 'stranger') => SKIN[who === 'stranger' ? 'henk' : who];
/**
 * The head's size on a whole figure (the owner, 25 December 2026: "of het hoofd niet te groot is ten opzichte van
 * de rest. Maar wel iets groter"): the body is between five and six heads tall; a real one is seven to eight.
 */
export const HOOFD = 0.295;
export const Hoofd = ({ size = HOOFD, tilt = 0, children }: { size?: number; tilt?: number; children: ReactNode }) => (
  <g transform={`${tilt ? `rotate(${r1(tilt)} 0 -76.4) ` : ''}translate(0 -76.4) scale(${size}) translate(-60 -96)`}>{children}</g>
);
