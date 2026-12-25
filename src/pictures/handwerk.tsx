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
      <path d={limb([42, 0], off(0), 19, 14)} fill={s} />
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
      {/* The hand from the wrist, seen from the side of the palm. The thumb: narrow between its joints, the pad full
          on the side of the fingers, the tip slanting up to the nail, which looks away from us (only its edge shows) */}
      <path d="M-8 -5.2C-1 -5.2 4.4 -7.4 7.4 -12.1C10 -14.4 11.7 -16.8 12.4 -19.1C12.9 -21.2 12.7 -22.8 12.2 -24.7C11.7 -26.5 11.6 -28.8 11.8 -31C11.9 -32.6 12.6 -33.7 13.9 -33.9C16.3 -34 18.5 -32.3 19.7 -30C20.7 -28.1 21 -26.3 20.3 -24.5C20 -23.7 20 -22.8 20.4 -21.5C21.2 -18.6 24.6 -12.6 37 -11L35 19.6C30 22.8 19 23 11.6 19.2C6 16.2 -1 13.6 -8 13.6Z" fill={s} />
      {/* Its shade: along the pad and the side of the fingers, in the bend above the index finger, and under the ball down to the wrist */}
      <path d="M15.9 -33.5C17.6 -32.7 19 -31.4 19.7 -30C20.7 -28.1 21 -26.3 20.3 -24.5C20 -23.7 20 -22.8 20.4 -21.5C21.2 -18.6 23.6 -15 27.4 -12.9L22 -12.4C20.4 -15.6 18.5 -18.9 18 -21.6C17.7 -23.1 18.1 -24.1 18.3 -25.4C18.6 -28.1 17.6 -31.2 15.9 -33.5Z" fill={sh} opacity=".5" />
      {!back && <path d="M10.5 -12.4C15.3 -14.6 20.8 -14.9 26.6 -13.9L37 -11V-8H12Z" fill={huid.lijn} opacity=".22" />}
      <path d="M-8 13.6C-1 13.6 6 16.2 11.6 19.2C19 23 30 22.8 35 19.6L33 13C22 17.4 8 11.6 -8 8.6Z" fill={sh} opacity=".5" />
      {!back && <path d="M11 -9C6.4 -4.6 6.4 5 12.4 11.6C15 8 16.6 -6 17.6 -12Z" fill={sh} opacity=".22" />}
      <path className="pic-fine" d="M12.7 -33.5C11.7 -32.7 11.7 -31.2 11.7 -29.6C11.7 -28.4 11.9 -27.4 12.2 -26.7C12.8 -27.4 13 -28.8 13 -30.3C13 -31.7 13 -32.7 13.4 -33.7Z" fill="#ffe6da" fillOpacity=".7" />
      {lijn('M20.1 -24.1Q17.6 -23.1 15.4 -23.8M20.1 -22.8Q18.3 -22.1 16.6 -22.5', 0.8)}
      {!back && lijn('M12.4 -13.9C8.4 -8 9 4 14.6 12', 1.1, 0.5)}
      {!back && fingers.map(([yc, h, tx, kx]) => (
        <Vinger key={yc} q={[[kx - h * 0.42, yc + 0.5], [kx * 0.68 + tx * 0.32 - 1.6, yc - 0.8], [kx * 0.33 + tx * 0.67 - 1.4, yc - 0.4], [tx - h * 0.34, yc + 1]]} w={h} huid={huid} nagel={back ? undefined : 0.3} knok />
      ))}
      {/* The bend of each finger at its middle joint */}
      {!back && lijn(fingers.map(([yc, h, tx, kx]) => `M${r1((tx + kx) / 2 + 2)} ${r1(yc - h * 0.3)}Q${r1((tx + kx) / 2 + 3)} ${yc} ${r1((tx + kx) / 2 + 1.8)} ${r1(yc + h * 0.26)}`).join(''), 0.8, 0.35)}
      {/* The back of the hand: the knuckles in a row, the fingers going away behind them */}
      {back && <><path d="M24 -12.6C31 -14.4 37 -13.4 39.6 -10.6C41.4 -8.4 41 -5.6 40.2 -4.2C42 -2 42.2 2.4 40.6 4.8C42 7.4 41.4 11.4 39.4 13.2C40 16.6 38 20 34.4 21C28 22 18 22 11.6 19.2Z" fill={s} />
{lijn('M27 -13.2C32 -14.4 37 -13.4 39.6 -10.6C41.4 -8.4 41 -5.6 40.2 -4.2C42 -2 42.2 2.4 40.6 4.8C42 7.4 41.4 11.4 39.4 13.2C40 16.6 38 20 34.4 21', .9, .6)}
{lijn('M40.2 -4.2Q37 -4.8 34.6 -4.2M40.6 4.8Q37.4 4.4 35 4.8M39.4 13.2Q36.6 12.8 34.4 13', .9, .6)}
{lijn('M31.4 -11Q33.6 -8.6 32 -6M32.4 -2Q34.6 .4 33 3M32 6.8Q34 9 32.4 11.4M30.4 14.8Q32 16.4 30.8 18.4', 1, .45)}
{lijn('M27 -7.4L12 -2M28 .8L12 3M27.6 8.6L13 8', .8, .2)}</>}
      {sleeve && <g transform="translate(-4 4.2) rotate(90)"><MouwUit c={sleeve} /></g>}
    </g>
  );
}
