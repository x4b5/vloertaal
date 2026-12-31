import type { ReactNode } from 'react';
import { MEER, Vinger, deel, diep, streep, type Huid } from './hand';
import { digit } from './handMeer';
import { r1, MouwIn, MouwUit, PAL, SKIN, Shade, limb, type Pt } from './kit';

/**
 * Two hands that no turn of the kit's `Hand` shows well (23 December 2026, the owner on "tekenen" and
 * "duim omhoog"): a hand that writes, and a thumbs-up seen from the side. Not in the kit itself:
 * that is in the app's start file, and these only belong to the word pictures.
 */

/** The back of a fist that reaches away from us and grips an edge: "rug", its first knuckles at the far side. */
MEER.rug = (huid: Huid) => (
  <>
    <Vinger q={[[4.6, -7], [11.4, -13], [12.8, -18], [9.4, -23.4]]} w={7} huid={huid} duim nagel={-0.4} />
    {([[-8, -29.4, 5.8], [-2.8, -31.6, 6.5], [2.9, -31.4, 6.7], [8, -28.8, 6.2]] as const).map(([x, top, w]) => (
      <Vinger key={x} q={[[x * 0.9, -20], [x * 0.95, -23], [x, -26], [x, top]]} w={w} huid={huid} />
    ))}
    {deel(huid, 'M-7.6 1.6C-7.6 -3 -10.6 -8 -11 -14C-11.4 -18 -11.2 -22 -9.4 -24.2C-7.4 -25.4 -5.6 -24.8 -4.6 -24.2C-3 -26 -.6 -26 .6 -24.8C2 -26 4.4 -26 5.6 -24.4C7.6 -25.4 10 -24.4 10.8 -21.6C11.4 -14 8.6 -8 7.6 1.6Z')}
    {streep(huid, 'M-10 -22.6Q-7.4 -26 -4.8 -23.4M-4.4 -23.8Q-2 -27 .6 -24.2M.8 -24.4Q3.2 -27 5.6 -23.8M6 -23.8Q8.4 -25.4 10.4 -22', 0.55)}
    {streep(huid, 'M-6.4 -20L-3.6 -9M-1.4 -20.6L-.8 -10M3.6 -20L2 -10', 0.24)}
  </>
);

/**
 * "stang": closed round a rail or a bar in front of the person, seen from their own side: the back of the hand
 * towards us, the fingers over the bar and down behind it, the thumb under it. The bar runs level through (0, -21).
 */
MEER.stang = (huid) => {
  const f: [number, number, number, number][] = [[8.6, -19.4, 5.8, -28], [3.2, -21.4, 6.6, -31], [-2.7, -21.8, 6.9, -31.6], [-8.6, -20.6, 6.6, -30]];
  return (
    <>
      <Vinger q={[[-4, -6], [-10.6, -10.4], [-14, -13.6], [-17.2, -18]]} w={7.4} huid={huid} duim />
      {f.map(([x, y, w, t]) => (
        <g key={x}>
          <Vinger q={[[x * 0.94, y + 2], [x, y - 2], [x + 0.2, t + 5], [x + 0.5, t]]} w={w} huid={huid} />
          {/* The first joint, and the finger that goes down behind it in the shade */}
          {streep(huid, `M${r1(x - w * 0.27)} ${r1(t + 4.6)}Q${r1(x + 0.3)} ${r1(t + 3.4)} ${r1(x + w * 0.32)} ${r1(t + 4.6)}M${r1(x - w * 0.22)} ${r1(t + 5.8)}Q${r1(x + 0.3)} ${r1(t + 4.8)} ${r1(x + w * 0.26)} ${r1(t + 5.8)}`, 0.35, 0.6)}
        </g>
      ))}
      {deel(huid, 'M-7.4 1.4C-7.6 -2.4 -11 -4.6 -12 -9.4C-12.6 -13.4 -12.4 -17 -11.8 -20.2Q-10.8 -23.4 -8.2 -23.2Q-5.6 -24.8 -2.8 -24.4Q.4 -25.2 3.4 -23.8Q6.6 -24 8.8 -21.8Q11.4 -20.8 11.7 -17.6C12 -12.4 11.2 -7.6 9.2 -4.2C7.9 -2.2 7.4 -.6 7.4 1.4Z')}
      {streep(huid, 'M-10.6 -20Q-8.6 -22.2 -6.4 -20.2M-4.8 -21.2Q-2.8 -23.2 -.6 -21.2M1.4 -20.6Q3.4 -22.6 5.4 -20.4M7 -18.4Q8.8 -20 10.4 -18', 0.5, 0.8)}
      {streep(huid, 'M-7.6 -17.4L-3.8 -7M-2.4 -18.4L-1 -8M3 -17.8L1.6 -7.6M8 -15.4L4 -6', 0.2, 1)}
      {streep(huid, 'M-11.4 -11.6Q-9 -10.6 -7.8 -7', 0.45)}
    </>
  );
};

const fine = (d: string, color: string, w = 1) => <path className="pic-fine" d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" opacity=".8" />;

/**
 * A right hand writing, with its pen. (x, y) is the pen's point on the paper; the hand rests to the
 * right of it and the forearm goes off to the lower right. The pen lies between the thumb and the
 * index finger, which runs along it, on the middle finger, its end sticking out over the hand; the
 * ring and little finger are curled under the hand, on the paper. About 58 wide at scale 1 without
 * the sleeve. `rotate` turns it all about the pen's point.
 */
export function WritingHand({ x, y, scale = 1, rotate = 0, skin = SKIN.bram, sleeve, arm = 40, pen = [PAL.blue, PAL.blueShade], tip = PAL.mist, end = PAL.slate, len = 56, hoek }: {
  x: number; y: number; scale?: number; rotate?: number; skin?: [string, string]; sleeve?: [string, string];
  /** How far the sleeve runs from the wrist. */
  arm?: number;
  /** The pen: [colour, shade], the cone at its point, its end, its length. */
  pen?: [string, string]; tip?: string; end?: string; len?: number;
  /** How the pen lies in the hand (default -44): flatter, it rests in the web between the thumb and the index finger. */
  hoek?: number;
}) {
  const [s, sh] = skin;
  const wrist: Pt = [55, 5];
  const u: Pt = [0.93, 0.37];
  const off = (d: number): Pt => [wrist[0] + u[0] * d, wrist[1] + u[1] * d];
  const potlood = (
    <g transform={`rotate(${hoek ?? -44})`}>
      <path d="M0 0L10 -3.6V3.6Z" fill={tip} />
      <path d="M0 0L3.4 -1.3V1.3Z" fill={PAL.ink} />
      <rect x="9.6" y="-3.7" width={len - 9.6} height="7.4" rx="1.6" fill={pen[0]} />
      <rect x="9.6" y=".8" width={len - 9.6} height="2.9" rx="1.2" fill={pen[1]} />
      <rect x={len - 5} y="-3.9" width="7" height="7.8" rx="1.8" fill={end} />
    </g>
  );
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
      {hoek === undefined && potlood}
      {/* The back of the hand, from the knuckles to the wrist */}
      <Shade color={sh} opacity={0.6} at={[48, 14, 26, 9]}>
        <path d="M59 16.3C49 13.6 40 12 32 6L18 -7L24 -15C29 -21.4 36 -21.4 42 -17C49 -11.6 56 -5 65 -0.6Z" fill={s} />
      </Shade>
      {hoek !== undefined && potlood}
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

/** The folded fingers of a thumb up, from the little finger to the index finger: the form and its shade underneath. */
const VINGERS = [
  ['M33.6 14.6C35.3 15.4 35.4 17.3 34.7 19C33.9 20.9 32.2 21.5 30.3 21.5C27.6 21.5 24.3 20.1 23.2 18.1C22 16.2 21.5 14.3 22.6 13.5C25.4 13.5 30.3 14 33.6 14.6Z', 'M34.7 19C33.9 20.9 32.2 21.5 30.3 21.5C27.6 21.5 24.3 20.1 23.2 18.1C22 16.2 21.5 14.3 22.6 13.5C23.2 17 27 19 30.3 19.2C32.5 19.5 33.6 19.5 34.7 19Z'],
  ['M34.2 5.5C36.4 6.3 37.2 7.9 37.1 9.9C36.9 12.4 35.3 14.3 32.8 14.4C29.2 14.6 25.4 13.5 22.9 13.3C20.9 12.9 19.7 11.3 19.6 9.3C19.6 7.7 20.9 7.4 23.2 7.7C27 7.7 31.4 4.9 34.2 5.5Z', 'M37.1 9.9C36.9 12.4 35.3 14.3 32.8 14.4C29.2 14.6 25.4 13.5 22.9 13.3C20.9 12.9 19.7 11.3 19.6 9.3C22 11.5 27 12.1 30.9 12.1C33.6 12.1 35.8 11.5 37.1 9.9Z'],
  ['M33.1 -2.8C35.6 -2.3 36.1 -0.3 36.1 1.9C36 4.4 34.7 5.7 32 6.3C28.7 6.8 24.8 7.9 22 7.5C19.8 7.1 19 4.9 19.3 2.7C19.6 0.8 21.5 -0.3 23.7 -0.5C27 -0.9 29.8 -3.4 33.1 -2.8Z', 'M36.1 1.9C36 4.4 34.7 5.7 32 6.3C28.7 6.8 24.8 7.9 22 7.5C19.8 7.1 19 4.9 19.3 2.7C20.9 5.5 25.4 5.2 29.2 4.4C32.5 3.8 34.7 3.5 36.1 1.9Z'],
  ['M30.6 -11.1C33.6 -10.8 36.7 -8.9 36.8 -6.7C36.7 -4.5 34.7 -3.1 32.5 -2.5C29.2 -1.7 25.9 -0.3 22.6 -0.3C20.4 -0.5 18.2 -1.7 17.8 -3.6C17.6 -5.6 19.8 -6.4 22.6 -6.9C25.4 -7.8 27.6 -10.8 30.6 -11.1Z', 'M36.8 -6.7C36.7 -4.5 34.7 -3.1 32.5 -2.5C29.2 -1.7 25.9 -0.3 22.6 -0.3C20.4 -0.5 18.2 -1.7 17.8 -3.6C20.9 -2.3 25.9 -3.1 29.8 -4.5C32.5 -5.3 35.3 -5.6 36.8 -6.7Z'],
];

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
  const lijn = (d: string, w = 1, o = 0.55): ReactNode => <path className="pic-fine" d={d} fill="none" stroke={huid.lijn} strokeWidth={w} strokeLinecap="round" opacity={o} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${mirror ? -scale : scale} ${scale})`}>
      {sleeve && <g transform="translate(-4 4.2) rotate(90)"><MouwIn c={sleeve} arm={arm} /></g>}
      <path d="M-7 -5.2H-12V13.6H-7Z" fill={s} />
      {/* Traced from a photograph of a thumb up, seen from the side of the palm (the owner, 25 December 2026: "kijk nog eens
          heel kritisch"): the fist is 1.5 times as high as the thumb above it is long; the thumb is broad where it leaves
          the hand and narrows only at its tip, its pad on the side of the fingers; the fingers are folded in, so only
          their middle part shows, short and of four lengths, their tips and nails turned into the palm */}
      <path d="M-8.3 -5.3C-4.4 -5 -1.9 -6.4 -0.3 -9.1C1.4 -12.2 3.3 -14.9 5.8 -17.4C8 -19.9 10.2 -22.4 12.1 -24.7C13.2 -26.8 14.3 -29.5 15.2 -32C15.5 -33.7 15.9 -34.9 16.5 -35.7C17.3 -36.6 18.2 -36.8 19 -36.3C20.9 -35.3 22 -33.4 22.3 -30.9C22.6 -28.2 22 -25.4 20.9 -23.2C19.8 -21 18.5 -19.1 17.6 -17.1C16.8 -15.2 16.4 -13.8 16.5 -12.4L24.3 -8.9L24.3 19.2C19.6 22.6 16 21.7 13.2 21.3C9.4 20.9 6.1 20.3 3.3 18.1C0.6 15.7 -3.3 13.7 -8.3 13.6Z" fill={s} />
      <path d="M-8.3 -5.3C-4.4 -5 -1.9 -6.4 -0.3 -9.1C1.4 -12.2 3.3 -14.9 5.8 -17.4C8 -19.9 9.6 -21.5 11 -23.2C9.9 -19.3 8 -16 6.9 -12.2C5.5 -7.2 4.7 -0.6 6.1 4.9C3.9 2.2 -1.1 -0 -8.3 -0.3Z" fill={sh} opacity=".32" />
      <path d="M24.3 17.3L24.3 19.2C19.6 22.6 16 21.7 13.2 21.3C9.4 20.9 6.1 20.3 3.3 18.1C0.6 15.7 -3.3 13.7 -8.3 13.6L-8.3 9.3C-2.2 9.6 1.7 12.1 5 15.1C9.4 17.9 18.2 18.7 24.3 17.3Z" fill={sh} opacity=".5" />
      <path d="M19 -36.2C20.9 -35.3 22 -33.4 22.3 -30.9C22.6 -28.2 22 -25.4 20.9 -23.2C19.8 -21 18.5 -19.1 17.6 -17.1C16.8 -15.2 16.4 -13.8 16.5 -12.4L14.6 -12.4C15.2 -16 17.1 -19.3 18.7 -22.6C20.1 -26 20.7 -30.9 19 -36.2Z" fill={sh} opacity=".45" />
      {lijn('M17.9 -22.9C16 -23.3 14.6 -24 13.5 -25.1M17.4 -18.2C15.7 -18.5 14.1 -18.4 12.7 -18.8', 0.8, 0.6)}
      {!back && (
        <>
          {lijn('M17.1 2.2C13.8 4.4 11.6 8.2 11 14.8', 0.9, 0.3)}
          {lijn('M-3.9 -4.5C-2.2 -0 -1.7 4.9 1.4 10.4', 0.9, 0.25)}
          <path d="M34.2 -9.4C32.5 -12.4 29.2 -13.3 25.9 -13.1L16.5 -12.9C16.1 -9.4 17.1 -6.7 17.9 -3.9L24.3 -6.1C27 -9.4 28.7 -10.5 30.9 -11.1Z" fill={s} />
          <path d="M24.8 -13L16.5 -12.9C16.1 -9.4 17.1 -6.7 17.9 -3.9L21.5 -5.6C20.4 -8.3 22 -11.1 24.8 -13Z" fill={sh} opacity=".55" />
          {lijn('M24 -12.4C23.4 -10.5 22.9 -8.9 21.8 -7.2M18.2 -12.4C19.3 -11.1 19.8 -9.7 20.1 -8', 0.7, 0.55)}
          {VINGERS.map(([d, schaduw]) => (
            <g key={d}>
              <path d={d} fill={s} />
              <path d={schaduw} fill={sh} opacity=".5" />
              <path d={d} fill="none" stroke={huid.lijn} strokeWidth=".7" strokeLinejoin="round" opacity=".75" />
            </g>
          ))}
          <path className="pic-fine" d="M21.2 -0.8C21.1 -2.6 19.7 -3.9 17.8 -3.7C18 -2.1 19.3 -0.9 21.2 -0.8Z" fill="#ffe6da" fillOpacity=".4" />
          {lijn('M16.5 -12.7C16.3 -9.4 17.1 -6.1 17.8 -3.4C18.5 -0.6 19.2 2.2 19.2 4.4C19 7.7 19.8 10.4 21.2 13.2', 1, 0.6)}
        </>
      )}
      {back && <>
          <path d="M24 -12.6C31 -14.4 37 -13.4 39.6 -10.6C41.4 -8.4 41 -5.6 40.2 -4.2C42 -2 42.2 2.4 40.6 4.8C42 7.4 41.4 11.4 39.4 13.2C40 16.6 38 20 34.4 21C28 22 18 22 11.6 19.2Z" fill={s} />
          {lijn('M27 -13.2C32 -14.4 37 -13.4 39.6 -10.6C41.4 -8.4 41 -5.6 40.2 -4.2C42 -2 42.2 2.4 40.6 4.8C42 7.4 41.4 11.4 39.4 13.2C40 16.6 38 20 34.4 21', 0.9, 0.6)}
          {lijn('M40.2 -4.2Q37 -4.8 34.6 -4.2M40.6 4.8Q37.4 4.4 35 4.8M39.4 13.2Q36.6 12.8 34.4 13', 0.9, 0.6)}
          {lijn('M31.4 -11Q33.6 -8.6 32 -6M32.4 -2Q34.6 .4 33 3M32 6.8Q34 9 32.4 11.4M30.4 14.8Q32 16.4 30.8 18.4', 1, .45)}
          {lijn('M27 -7.4L12 -2M28 .8L12 3M27.6 8.6L13 8', 0.8, 0.2)}
        </>}
      {sleeve && <g transform="translate(-4 4.2) rotate(90)"><MouwUit c={sleeve} /></g>}
    </g>
  );
}
