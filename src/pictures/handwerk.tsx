import type { ReactNode } from 'react';
import { PAL, SKIN, Shade, digit, limb, r1, type Pt } from './kit';

/**
 * Two hands that no turn of the kit's `Hand` shows well (23 December 2026, the owner on "tekenen" and
 * "duim omhoog"): a hand that writes, and a thumbs-up seen from the side. Not in the kit itself:
 * that is in the app's start file, and these only belong to the word pictures.
 */

const fine = (d: string, color: string, w = 1) => <path className="pic-fine" d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" opacity=".8" />;

/** A piece of sleeve from a to b with straight ends (`limb` has round ones). */
const cloth = (a: Pt, b: Pt, w0: number, w1: number): string => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n: Pt = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  const c = (p: Pt, h: number) => `${r1(p[0] + n[0] * h)} ${r1(p[1] + n[1] * h)}`;
  return `M${c(a, w0 / 2)}L${c(b, w1 / 2)}L${c(b, -w1 / 2)}L${c(a, -w0 / 2)}Z`;
};

/**
 * A right hand writing, with its pen. (x, y) is the pen's point on the paper; the hand rests to the
 * right of it and the forearm goes off to the lower right. The pen lies between the thumb and the
 * index finger, which runs along it, on the middle finger, its end sticking out over the hand; the
 * ring and little finger are curled under the hand, on the paper. About 58 wide at scale 1 without
 * the sleeve. `rotate` turns it all about the pen's point.
 */
export function WritingHand({ x, y, scale = 1, rotate = 0, skin = SKIN.bram, sleeve, arm = 40, pen = [PAL.blue, PAL.blueShade], tip = PAL.mist, end = PAL.slate, len = 56 }: {
  x: number; y: number; scale?: number; rotate?: number; skin?: [string, string]; sleeve?: [string, string];
  /** How far the sleeve runs from the wrist. */
  arm?: number;
  /** The pen: [colour, shade], the cone at its point, its end, its length. */
  pen?: [string, string]; tip?: string; end?: string; len?: number;
}) {
  const [s, sh] = skin;
  const wrist: Pt = [55, 5];
  const u: Pt = [0.93, 0.37];
  const off = (d: number): Pt => [wrist[0] + u[0] * d, wrist[1] + u[1] * d];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {sleeve && <path d={cloth(off(8), off(arm), 21, 25)} fill={sleeve[0]} />}
      <path d={limb([42, 0], off(8), 19, 15)} fill={s} />
      {/* The ring and little finger, curled under the hand on the paper */}
      <path d={digit([42, 11], [30, 17], [22.6, 13.4], 9, 7)} fill={sh} />
      <path d={digit([38, 6], [24, 12], [16.6, 8.2], 9, 7.2)} fill={s} />
      {fine('M36 11.4Q27 15 19 12', sh)}
      {/* The middle finger, under the pen */}
      <path d={digit([34, -2], [22, 6.4], [12.4, 1.8], 9, 7)} fill={s} />
      {fine('M32 5Q22 9 14 5.4', sh)}
      {/* The pen */}
      <g transform="rotate(-44)">
        <path d="M0 0L10 -3.6V3.6Z" fill={tip} />
        <path d="M0 0L3.4 -1.3V1.3Z" fill={PAL.ink} />
        <rect x="9.6" y="-3.7" width={len - 9.6} height="7.4" rx="1.6" fill={pen[0]} />
        <rect x="9.6" y=".8" width={len - 9.6} height="2.9" rx="1.2" fill={pen[1]} />
        <rect x={len - 5} y="-3.9" width="7" height="7.8" rx="1.8" fill={end} />
      </g>
      {/* The back of the hand, from the knuckles to the wrist */}
      <Shade color={sh} opacity={0.6} at={[48, 14, 26, 9]}>
        <path d="M59 16.3C49 13.6 40 12 32 6L18 -7L24 -15C29 -21.4 36 -21.4 42 -17C49 -11.6 56 -5 65 -0.6Z" fill={s} />
      </Shade>
      {/* The thumb, on the near side of the pen */}
      <path d={digit([37, 3.4], [25, 4.4], [13.6, -3.2], 10, 7)} fill={sh} opacity=".85" />
      <path d={digit([37, 1.4], [25, 2.4], [13.8, -5.2], 10, 7)} fill={s} />
      <ellipse className="pic-fine" cx="14.8" cy="-5" rx="2.3" ry="1.6" transform="rotate(34 14.8 -5)" fill="#fff" opacity=".2" />
      {/* The index finger, along the top of the pen */}
      <path d={digit([32, -13.6], [22, -21.4], [11.4, -13.4], 9.8, 6.8)} fill={s} />
      {fine('M31 -8.2Q23 -13.6 15.6 -11.6', sh, 1.2)}
      <ellipse className="pic-fine" cx="12" cy="-14.6" rx="2.3" ry="1.5" transform="rotate(-36 12 -14.6)" fill="#fff" opacity=".2" />
      {sleeve && <path d={cloth(off(6), off(15), 22, 22.8)} fill={sleeve[1]} stroke={sleeve[1]} strokeWidth="1.6" strokeLinejoin="round" />}
    </g>
  );
}

/**
 * Thumbs up, seen from the side: the forearm comes in level from the left, the four fingers are
 * folded into the palm with their knuckles on the right, and the thumb stands straight up. (x, y) is
 * the wrist; about 46 wide and 58 tall at scale 1. `mirror` brings the arm in from the right.
 * Which hand it is (the owner, 23 December 2026: "dit lijkt de linkerhand"): with the arm from the
 * left and the fingers in sight it is a left hand; mirrored, a right hand. `back` shows the back of the hand
 * instead: with the arm from the left a right hand (a thumbs up across someone's own chest).
 */
export function ThumbUp({ x, y, scale = 1, rotate = 0, skin = SKIN.bram, sleeve, arm = 34, mirror = false, back = false }: {
  x: number; y: number; scale?: number; rotate?: number; skin?: [string, string]; sleeve?: [string, string]; arm?: number; mirror?: boolean; back?: boolean;
}) {
  const [s, sh] = skin;
  // [middle y, thickness, tip x, knuckle x], from the index finger down
  const fingers: [number, number, number, number][] = [[-8.4, 9.4, 21, 38], [0.6, 9.2, 19.4, 39.6], [9.2, 8.8, 20.4, 38.4], [17, 7.8, 23, 35.4]];
  const line = (d: string): ReactNode => fine(d, sh, 1.2);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${mirror ? -scale : scale} ${scale})`}>
      {sleeve && <path d={cloth([-arm, 4], [-8, 4], 27, 24)} fill={sleeve[0]} />}
      <path d="M-8 -5.4H4V13.4H-8Z" fill={s} />
      <Shade color={sh} opacity={0.7} at={[24, 25, 26, 8]}>
        {/* The hand from the wrist, and the thumb with its ball in one curve up to the tip */}
        <path d="M-2 -5.4C4 -6 8 -9.4 11 -15.4C13.6 -20.6 14.6 -25.4 14.4 -32.4C14.4 -39.6 24.4 -40.6 25.4 -32.6C26.2 -26 25.4 -19.6 23.6 -13.2L36 -10L34 19C28 22.6 18 22.4 11 18.6C7 16.4 3 13.8 -2 13.4Z" fill={s} />
        {fingers.map(([yc, h, tx, kx]) => <path key={yc} d={digit([kx, yc], [30, yc - 0.8], [tx, yc + 0.4], h, h * 0.92)} fill={s} />)}
      </Shade>
      {/* The back of the hand: the knuckles in a row, the fingers going away behind them */}
      {back && line(fingers.slice(1).map(([yc, h, , kx]) => `M${kx - 7} ${yc - h / 2 - 0.2}L${kx + 1.8} ${yc - h / 2 + 0.2}`).join('') + fingers.map(([yc, , , kx]) => `M${kx - 8.6} ${yc - 2.4}Q${kx - 6.4} ${yc - 0.4} ${kx - 8.2} ${yc + 2}`).join(''))}
      {/* Between the fingers, and round their tips on the palm */}
      {!back && fingers.slice(1).map(([yc, h, tx, kx]) => <path key={yc} d={`M${tx + 0.6} ${yc - h / 2 + 0.3}Q30 ${yc - h / 2 - 1} ${kx + 1.6} ${yc - h / 2 + 0.2}`} fill="none" stroke={sh} strokeWidth="1.3" strokeLinecap="round" />)}
      {!back && line(fingers.map(([yc, h, tx]) => `M${tx + 0.4} ${yc - h / 2 + 1}C${tx - 5.4} ${yc - h / 2 + 1.4} ${tx - 5.4} ${yc + h / 2 - 0.6} ${tx + 0.4} ${yc + h / 2 - 0.4}`).join(''))}
      {line('M17 -24.4Q20 -25.6 23 -24.4')}
      <path className="pic-fine" d="M22.6 -36.4Q24.6 -33.6 23.6 -29.4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".22" />
      {sleeve && <path d={cloth([-15, 4], [-5, 4], 25, 24)} fill={sleeve[1]} stroke={sleeve[1]} strokeWidth="1.6" strokeLinejoin="round" />}
    </g>
  );
}
