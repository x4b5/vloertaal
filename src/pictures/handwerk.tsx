import { Vinger, diep } from './hand';
import type { ReactNode } from 'react';
import { digit } from './handMeer';
import { MouwIn, MouwUit, PAL, SKIN, Shade, limb, r1, type Pt } from './kit';

/**
 * Two hands that no turn of the kit's `Hand` shows well (23 December 2026, the owner on "tekenen" and
 * "duim omhoog"): a hand that writes, and a thumbs-up seen from the side. Not in the kit itself:
 * that is in the app's start file, and these only belong to the word pictures.
 */

const fine = (d: string, color: string, w = 1) => <path className="pic-fine" d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" opacity=".8" />;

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
      {sleeve && <g transform={`translate(${off(1)}) rotate(-68)`}><MouwIn c={sleeve} w={11} arm={arm} /></g>}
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
      {sleeve && <g transform={`translate(${off(1)}) rotate(-68)`}><MouwUit c={sleeve} w={11} /></g>}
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
  const huid = { s, sh, lijn: diep(sh), rechts: false };
  // [middle y, thickness, tip x, knuckle x], from the little finger up: each lies a little over the one below
  const fingers: [number, number, number, number][] = [[17.4, 7.4, 21.6, 35.6], [9.4, 8.7, 18.6, 38.6], [0.6, 9.3, 17.4, 40], [-8.4, 9.2, 19.4, 38.6]];
  const lijn = (d: string, w = 1, o = 0.55): ReactNode => <path className="pic-fine" d={d} fill="none" stroke={huid.lijn} strokeWidth={w} strokeLinecap="round" opacity={o} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${mirror ? -scale : scale} ${scale})`}>
      {sleeve && <g transform="translate(-4 4.2) rotate(90)"><MouwIn c={sleeve} arm={arm} /></g>}
      <path d="M-7 -5.2H-12V13.6H-7Z" fill={s} />
      {/* The hand from the wrist. The thumb is thick at its ball, narrow between its joints, full at the top, and bends back a little */}
      <path d="M-8 -5.2C-2 -5.2 2.6 -6 6 -8.6C9.4 -11.4 11.2 -15 11.6 -18.6C12 -21.6 11 -24 9.8 -27.4C8.6 -31 9.4 -35.4 13 -36.8C16.8 -38.2 20.6 -36 21.8 -32.2C22.6 -29.4 22.4 -26.8 23.2 -24.2C24.2 -21 26 -18.6 27 -14.6L37 -11L35 19.6C30 22.8 19 23 11.6 19.2C6 16.2 -1 13.6 -8 13.6Z" fill={s} />
      {/* Its shade: along the fingers' side of the thumb, and under the ball down to the wrist */}
      <path d="M17.6 -37.2C20 -36.4 21.2 -34.4 21.8 -32.2C22.6 -29.4 22.4 -26.8 23.2 -24.2C24.2 -21 26 -18.6 27 -14.6L21 -13C20.6 -18 18.6 -22.6 18.2 -27C18 -31 18.8 -34 17.6 -37.2Z" fill={sh} opacity=".55" />
      <path d="M-8 13.6C-1 13.6 6 16.2 11.6 19.2C19 23 30 22.8 35 19.6L33 13C22 17.4 8 11.6 -8 8.6Z" fill={sh} opacity=".5" />
      {!back && <path d="M11 -9C6.4 -4.6 6.4 5 12.4 11.6C15 8 16.6 -6 17.6 -12Z" fill={sh} opacity=".22" />}
      {/* The nail from the side, and the folds at the joint and at the root of the thumb */}
      <path className="pic-fine" d="M9.5 -30.4C9 -34 10.8 -36.2 13.4 -36.8C13.4 -33.6 12.6 -30.8 11.2 -28C10.2 -28.4 9.7 -29.2 9.5 -30.4Z" fill="#ffe6da" fillOpacity=".65" stroke={huid.lijn} strokeWidth=".5" strokeOpacity=".5" />
      {lijn('M12.6 -24.2Q15.4 -25.6 18.2 -24.6M13.2 -22.2Q15.4 -23.2 17.4 -22.6', 0.8)}
      {!back && lijn('M12.6 -14.4C8.6 -8 9 4 14.6 12', 1.1, 0.5)}
      {fingers.map(([yc, h, tx, kx]) => (
        <Vinger key={yc} q={[[kx - h * 0.42, yc + 0.5], [kx * 0.68 + tx * 0.32 - 1.6, yc - 0.8], [kx * 0.33 + tx * 0.67 - 1.4, yc - 0.4], [tx - h * 0.34, yc + 1]]} w={h} huid={huid} nagel={back ? undefined : 0.3} knok />
      ))}
      {/* The bend of each finger at its middle joint */}
      {!back && lijn(fingers.map(([yc, h, tx, kx]) => `M${r1((tx + kx) / 2 + 2)} ${r1(yc - h * 0.3)}Q${r1((tx + kx) / 2 + 3)} ${yc} ${r1((tx + kx) / 2 + 1.8)} ${r1(yc + h * 0.26)}`).join(''), 0.8, 0.35)}
      {/* The back of the hand: the knuckles in a row, the fingers going away behind them */}
      {back && lijn(fingers.map(([yc, , , kx]) => `M${kx - 8.6} ${yc - 2.4}Q${kx - 6.4} ${yc - 0.4} ${kx - 8.2} ${yc + 2}`).join(''), 1.1)}
      {sleeve && <g transform="translate(-4 4.2) rotate(90)"><MouwUit c={sleeve} /></g>}
    </g>
  );
}
