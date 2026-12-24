import { useId, type ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';

/**
 * Building blocks for the word pictures (see docs/tekenstijl.md). Every block returns a <g>
 * for use inside a 120 x 120 <svg viewBox="0 0 120 120">, in the cast's style: flat fills,
 * no outlines, a darker tone on the right/bottom (light comes from the top left), a light
 * highlight stroke on the top left, and a soft ground shadow.
 *
 * The kit imports nothing of the app but React (types aside): the build puts it in the file that
 * stays the same from one deploy to the next, with React (vite.config.ts, STABLE_CHUNK). The cast's
 * own head in a picture is `Bust` (./bust.tsx), which needs the cast (src/components/Characters.tsx).
 */

export type Pt = [number, number];

/**
 * The palette of the word pictures and the cast (docs/tekenstijl.md). Since style B "Volwassener"
 * (2 December 2026, the owner's choice from the style study) a touch calmer than before: the same
 * families, a little less saturated. The cast (src/components/Characters.tsx) wears it too.
 */
export const PAL = {
  ink: '#2f2a28',
  white: '#fff',
  // Greys and metal (mug, clipboard clip, scanner)
  paper: '#eef2f4',
  paperShade: '#d6dee3',
  mist: '#cfd8de',
  line: '#9aa5ab',
  steel: '#8a96a0',
  steelDark: '#5d6a75',
  slate: '#3c4a56',
  slateDark: '#26313a',
  // Tyres (a little lighter than slateDark, so a wheel reads against a dark body)
  tyre: '#38444f',
  // Reflective tape on hi-vis (silver, never white: it must read on the light card)
  silver: '#d0d7db',
  silverShade: '#a6b0b7',
  // Grip coating of work gloves (nitrile grey), and knuckle pads
  coat: '#6b7884',
  coatShade: '#55616c',
  coatLight: '#8793a0',
  // Hard-hat yellow
  yellow: '#f0bb22',
  yellowShade: '#cc9914',
  yellowLight: '#f6d064',
  yellowShine: '#fbeab0',
  yellowDark: '#a87c0e',
  // Hi-vis orange
  orange: '#f2781c',
  orangeShade: '#c95f12',
  orangeLight: '#f6944a',
  // Work-shirt blue and sky blue
  blue: '#2f78b4',
  blueShade: '#245f90',
  blueLight: '#6aa8da',
  sky: '#2a8fd0',
  skyShade: '#2274aa',
  ice: '#8fdcff',
  // Supervisor navy
  navy: '#2a4466',
  navyShade: '#1d3350',
  navyLight: '#3d5a80',
  // The edge of navy that meets the background (Henk's jacket): one clear value step lighter, so
  // the silhouette also reads on the dark card (#1f2b33); on the light card it hardly shows
  navyRim: '#4a6890',
  // Fleece green and seedling green (style B: a step calmer, 2 December 2026)
  green: '#46955a',
  greenShade: '#357646',
  leaf: '#7cb342',
  leafShade: '#5e8f2c',
  lime: '#cbe38c',
  ok: '#137a55',
  okShade: '#0d5a3f',
  // Headscarf purple
  purple: '#8551b8',
  purpleShade: '#673d93',
  purpleLight: '#a98ad4',
  // Alarm red: calmer, but still clearly the red of alarm, stop and "not allowed"
  red: '#d6453a',
  redShade: '#ad3329',
  redLight: '#efbbb3',
  // Terracotta pot
  clay: '#cf6d46',
  clayShade: '#ad5434',
  clayLight: '#e08a64',
  // Cardboard (the lid lit from above, the side in shade), packing tape, pallet wood, coffee
  card: '#d9a56c',
  cardLight: '#e7c08f',
  cardShade: '#b98650',
  cardDark: '#9b6b3e',
  tape: '#eed3a6',
  wood: '#b98a57',
  woodShade: '#946a3f',
  brown: '#6b3f22',
  // Brass (buttons, Jada's earrings)
  brass: '#c9a23a',
  // Faces
  mouth: '#7a2433',
  blush: '#ff7b7b',
} as const;

/** Skin tones for hands and figures in the word pictures: [skin, shade]. Vary them across pictures. */
export const SKIN: Record<CharacterId, [string, string]> = {
  bram: ['#f0c19c', '#d8a079'],
  amina: ['#b47b55', '#976244'],
  henk: ['#ebb590', '#cf9470'],
  jada: ['#8a5739', '#6b4129'],
};

const pts = (p: Pt[]) => p.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(' ');
export const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * A tapered limb (an arm, a leg) from p to q as a path: width w1 at p, w2 at q, round ends. Style B
 * draws a figure's parts with it instead of round-capped strokes, so an upper arm can be thicker than
 * a forearm and a thigh than a shin.
 */
export function limb([x1, y1]: Pt, [x2, y2]: Pt, w1: number, w2: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  const a: Pt = [x1 + (nx * w1) / 2, y1 + (ny * w1) / 2];
  const b: Pt = [x2 + (nx * w2) / 2, y2 + (ny * w2) / 2];
  const c: Pt = [x2 - (nx * w2) / 2, y2 - (ny * w2) / 2];
  const d: Pt = [x1 - (nx * w1) / 2, y1 - (ny * w1) / 2];
  return `M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}A${r1(w2 / 2)} ${r1(w2 / 2)} 0 0 0 ${r1(c[0])} ${r1(c[1])}L${r1(d[0])} ${r1(d[1])}A${r1(w1 / 2)} ${r1(w1 / 2)} 0 0 0 ${r1(a[0])} ${r1(a[1])}Z`;
}

/** Four-pointed twinkle (a path; the cast's confetti star: Sparkle, and src/components/Celebrate.tsx). */
export const twinkle = (x: number, y: number, r: number) => {
  const k = r * 0.18;
  return (
    `M${x} ${y - r}C${x + k} ${y - k} ${x + k} ${y - k} ${x + r} ${y}` +
    `C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + r}` +
    `C${x - k} ${y + k} ${x - k} ${y + k} ${x - r} ${y}` +
    `C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - r}z`
  );
};

/** Soft shadow on the ground under an object (always the first thing drawn). */
export function Ground({ cx = 60, cy = 106, rx = 34, ry = 5 }: { cx?: number; cy?: number; rx?: number; ry?: number }) {
  return (
    <g className="pic-ground">
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#000" opacity=".14" />
    </g>
  );
}

/**
 * The shading recipe: draws `children` (the silhouette, in its base colour) and lays a darker
 * tone over its right side, clipped to the silhouette. `at` is the shade ellipse
 * [cx, cy, rx, ry]; by default it covers the right third of the 120 box.
 */
export function Shade({ children, color = '#000', opacity = 0.14, at = [104, 60, 30, 70] }: {
  children: ReactNode;
  color?: string;
  opacity?: number;
  at?: [number, number, number, number];
}) {
  const id = `pm-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g>
      <mask id={id} style={{ maskType: 'alpha' }}>
        {children}
      </mask>
      {children}
      <ellipse cx={at[0]} cy={at[1]} rx={at[2]} ry={at[3]} fill={color} opacity={opacity} mask={`url(#${id})`} />
    </g>
  );
}

/** Highlight stroke on the top left of a shape (a curved line, round caps). */
export function Shine({ d, color = PAL.white, width = 3.5, opacity = 0.6 }: { d: string; color?: string; width?: number; opacity?: number }) {
  return (
    <g className="pic-shine">
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity} />
    </g>
  );
}

/* ------------------------------------------------------------------------------------------
 * Hands
 * ---------------------------------------------------------------------------------------- */

export type HandPose = 'open' | 'point' | 'thumb' | 'fist' | 'hold' | 'side' | 'press' | 'pinch' | 'grip' | 'slaap';

/** Where the thing held by `Hand pose="pinch"` goes, and the middle of the bar of pose "grip", in the hand's own box. */
export const PINCH: Pt = [9, -37];
export const GRIP: Pt = [0, -15];

/**
 * A finger (or a thumb) as a path: base centre (x, base), tip at `top`, `w0` wide at the base and
 * `w1` at the tip, which is rounded like a real fingertip. Tapered, so it never reads as a sausage
 * (style B). The work glove of ./gear.tsx is built from the same fingers.
 */
export function fingerPath(x: number, base: number, top: number, w0: number, w1: number) {
  const t = w1 / 2;
  return `M${r1(x - w0 / 2)} ${r1(base)}L${r1(x - t)} ${r1(top + t)}A${r1(t)} ${r1(t)} 0 0 1 ${r1(x + t)} ${r1(top + t)}L${r1(x + w0 / 2)} ${r1(base)}Z`;
}

/**
 * A finger or a thumb that bends (23 December 2026): from `a` to its round tip at `b`, curving by way
 * of `c`, tapering from `w0` to `w1`, as one smooth outline without corners at the joints.
 */
export function digit(a: Pt, c: Pt, b: Pt, w0: number, w1: number): string {
  const N = 8;
  const near: string[] = [];
  const far: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0];
    const y = (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1];
    const dx = (1 - t) * (c[0] - a[0]) + t * (b[0] - c[0]);
    const dy = (1 - t) * (c[1] - a[1]) + t * (b[1] - c[1]);
    const h = (w0 + (w1 - w0) * t) / 2 / (Math.hypot(dx, dy) || 1);
    near.push(`${r1(x - dy * h)} ${r1(y + dx * h)}`);
    far.unshift(`${r1(x + dy * h)} ${r1(y - dx * h)}`);
  }
  return `M${near.join('L')}A${r1(w1 / 2)} ${r1(w1 / 2)} 0 0 0 ${far.join('L')}A${r1(w0 / 2)} ${r1(w0 / 2)} 0 0 0 ${near[0]}Z`;
}

/** The four fingers of 'hold' and 'thumb', folded over the front: [middle y, thickness, tip x, knuckle x]. */
const FOLDED: Record<'hold' | 'thumb', [number, number, number, number][]> = {
  hold: [[-31.4, 7.2, -4.4, 8.6], [-24.4, 7.2, -6.6, 9.8], [-17.5, 6.9, -5.4, 9.6], [-11, 6.3, -2.6, 8.2]],
  thumb: [[-21.6, 6.4, -9.4, 9], [-15.6, 6.4, -10.6, 9.8], [-9.9, 6, -9.8, 9.4], [-4.8, 5.4, -7.2, 7.8]],
};

/**
 * A big hand, wrist at (x, y), fingers pointing up; about 26 wide and 48 tall at scale 1.
 * The thumb is on the viewer's left (a right hand seen from the palm side, or a left hand
 * from the back); `mirror` puts it on the right. `sleeve` adds a cuff below the wrist.
 * Style B (2 December 2026): tapered fingers of real lengths (the middle one longest), a palm with
 * small corners and a thumb that starts low on the side of the hand.
 *
 * The hands of 5 December 2026 (docs/tekenstijl.md "Handen"): four more poses, all with four
 * fingers and a clear thumb, in the same box (wrist at 0, fingers up, about 48 long at scale 1):
 * - 'side': the flat hand seen from the side, a little from above: the four fingers together as one
 *   shape (the middle one longest), the thumb apart on the palm side. Unmirrored the palm is on the
 *   viewer's right: `rotate={90}` (fingers to the right) lays it palm down, `rotate={-90}` (fingers to
 *   the left) holds it palm up; `mirror` turns that round. For giving, receiving, laying, letting go.
 * - 'press': the index finger straight out (its pad at the tip, 0 / -47), the other fingers curled,
 *   seen from the side: a button, a mouse, a screen.
 * - 'pinch': the index finger and thumb together round something small: draw the thing first,
 *   through PINCH (9, -37 in the hand's box), and the hand over it (a pen, a card, a peeler).
 * - 'grip': a fist round a bar seen from the fingers' side: draw the bar first, along the hand's x
 *   through GRIP (0, -15), and the hand over it (a steering wheel, a rail, a tool handle).
 * The second pass (5 December 2026): 'grip', 'fist' and 'point' are one fist seen from the fingers'
 * side, the curled fingers side by side with round knuckles on top and the thumb across the front
 * (with a shadow under it); 'point' adds the index finger straight up. 'hold' has the fingers lying
 * across the front of the held thing (their knuckles as bumps on its right edge, round tips on the
 * left) and the thumb standing up apart from them on the left. A handle along the forearm (a phone
 * at the ear, a torch, a brush held up) is 'hold'; a handle across it is 'grip'.
 * - 'slaap' (24 December 2026): a hand at one's own temple, seen from its back, the fingertips to the right.
 * Fine details (nails, knuckle creases, finger gaps) have the class `pic-fine`: hidden at icon size.
 */
export function Hand({ pose = 'open', x = 60, y = 90, rotate = 0, scale = 1, skin = SKIN.bram, sleeve, arm = 44, mirror = false }: {
  pose?: HandPose;
  x?: number;
  y?: number;
  rotate?: number;
  scale?: number;
  skin?: [string, string];
  /** Sleeve colour [cloth, cuff]; omitted = bare wrist. */
  sleeve?: [string, string];
  /** How far the sleeve runs from the wrist, in the hand's units (44: about the hand's length), so it can reach the card's edge. */
  arm?: number;
  mirror?: boolean;
}) {
  const [s, sh] = skin;
  const crease = (d: string, w = 1.3, o = 0.8, fine = false) => <path className={fine ? 'pic-fine' : undefined} d={d} fill="none" stroke={sh} strokeWidth={w} strokeLinecap="round" opacity={o} />;
  const nail = (cx: number, cy: number, rx = 1.7, ry = 2.4, turn = 0) => <ellipse className="pic-fine" cx={cx} cy={cy} rx={rx} ry={ry} fill="#ffe9df" opacity=".4" transform={turn ? `rotate(${turn} ${cx} ${cy})` : undefined} />;
  // The side poses are seen from the side: a narrower wrist and sleeve, and the shade on whichever
  // side ends up below or right on the card (light from the top left), so a palm held up is lit.
  const side = pose === 'slaap' || pose === 'side' || pose === 'press' || pose === 'pinch';
  const rad = (rotate * Math.PI) / 180;
  const downX = (mirror ? -1 : 1) * (Math.cos(rad) + Math.sin(rad)) > 0;
  let shadeAt: [number, number, number, number] = [20, -18, 9, 40];
  let body: ReactNode;
  switch (pose) {
    case 'open': {
      // Slim fingers a little fanned, on knuckles in an arc; the palm narrows in a curve to the wrist.
      const fan: [Pt, Pt, Pt, number, number][] = [
        [[-8.4, -23], [-9.4, -34], [-11, -43.4], 6.8, 5.5],
        [[-2.7, -24], [-3, -37], [-3.5, -48], 7, 5.8],
        [[3.2, -23.6], [3.8, -35], [4.4, -45.6], 6.8, 5.5],
        [[8.6, -21.6], [10, -30], [11.6, -38], 6, 4.9],
      ];
      body = (
        <>
          {fan.map(([a, c, b, w0, w1]) => <path key={a[0]} d={digit(a, c, b, w0, w1)} fill={s} />)}
          <path d="M-7.2 1.2C-7.4 -2 -10.6 -5 -11.4 -10C-12 -14 -11.8 -19 -11.6 -23.4Q-11.2 -26.6 -8 -26.8L6.4 -26.2Q11.2 -25.6 11.5 -21.4C11.9 -14 11.2 -8 9 -4.4C7.8 -2.4 7.3 -0.8 7.2 1.2Z" fill={s} />
          {/* The thumb with its ball, one curve from the wrist out to the tip */}
          <path d="M-7.2 1.2C-8.4 -1.8 -12.6 -3.4 -15 -8.4C-16.8 -12.2 -18.6 -15.6 -21.8 -19.4C-24.2 -22.6 -20.2 -26 -17.4 -23.4C-14 -20.2 -12.4 -17.4 -9.6 -15.6L-2 -8L-3 1Z" fill={s} />
          {crease('M-5.5 -27.4V-25M0.2 -28V-25.4M5.9 -27V-24.4', 0.9, 0.7, true)}
          {crease('M-8.8 -17.2C-4.6 -14.6 -2.8 -9.4 -4 -3.6', 1.1, 0.7)}
          {crease('M-8.4 -20.6C-4 -18.4 1.6 -18.2 6.6 -21.4', 0.9, 0.45, true)}
        </>
      );
      break;
    }
    case 'side': {
      // The four fingers from the side and a little from above: the little finger at the back
      // (left), the index finger in front (right); each one hides part of the one behind it.
      const f: [number, number, number, number][] = [[-6.2, -38.6, 5.2, 4.4], [-3.2, -44, 5.8, 4.8], [0, -47.4, 6, 5], [3.4, -44.6, 6.2, 5.2]];
      shadeAt = downX ? [15.6, -14, 5.4, 26] : [-14.6, -22, 6, 34];
      body = (
        <>
          {f.map(([fx, top, w0, w1]) => <path key={fx} d={fingerPath(fx, -20, top, w0, w1)} fill={s} />)}
          {/* The back of the hand and the palm, in one curve from the knuckles to a narrow wrist */}
          <path d="M-6.4 1.4C-6.4 -4 -9.1 -9 -8.9 -16L-8.7 -23.4L6.5 -23.4C6.6 -18 9 -8 6.4 1.4Z" fill={s} />
          {/* The thumb with its ball, from the wrist along the palm side, with a gap at the fingers */}
          <path d="M6.4 1.4C8.6 -1.4 11.6 -4.4 12.8 -10C13.6 -14.4 13.9 -18.6 13.9 -23.4C13.8 -27 8.9 -27.2 8.6 -23.8C8.3 -20 7.6 -17.2 6.2 -14.4L0 -4Z" fill={s} />
          {crease('M7.2 -16.4C6 -12.8 4.6 -10.6 3 -8.8', 1.1, 0.8)}
          {nail(12, -23, 1.1, 1.9)}
          {/* Where each finger meets the one behind it */}
          {crease(f.slice(1).map(([fx, top, w0, w1]) => `M${r1(fx - w0 / 2 + 0.3)} -23.6L${r1(fx - w1 / 2)} ${r1(top + w1 / 2)}`).join(''), 0.9, 0.8, true)}
          {nail(3.8, -41, 1.3, 2.1)}
        </>
      );
      break;
    }
    case 'slaap': {
      // The hand at one's own temple: its back towards us, the bent fingers with their tips to the
      // right (on the head), the thumb behind them, low.
      const f: [Pt, Pt, Pt, number, number][] = [
        [[-4, -20], [-1, -42], [15.6, -41.6], 7.6, 5.4],
        [[-3.6, -17], [3, -36.6], [18.6, -34.4], 7.6, 5.6],
        [[-1.6, -13], [5, -29.4], [17.6, -27.2], 7.4, 5.4],
        [[1, -9], [6, -21], [14.6, -20.2], 6.6, 4.8],
      ];
      shadeAt = [-14, -20, 7, 34];
      body = (
        <>
          <path d={digit([2, -4], [8, -10], [16, -11.6], 7.6, 5.6)} fill={s} />
          <path d={digit([2, -3], [8, -8.6], [15, -10.4], 5, 3)} fill={sh} opacity=".5" />
          <path d="M-6.6 1.4C-6.6 -4 -9.6 -9 -9.2 -16C-8.8 -22 -7 -26 -2 -29L10 -22C9 -14 9.4 -8 6.6 1.4Z" fill={s} />
          {f.map(([a, c, b, w0, w1]) => (
            <g key={b[1]}>
              <path d={digit([a[0], a[1] + 1.4], [c[0], c[1] + 1.8], [b[0] - 0.6, b[1] + 1.4], w0, w1)} fill={sh} opacity=".7" />
              <path d={digit(a, c, b, w0, w1)} fill={s} />
              {nail(b[0] + 0.2, b[1] - 1, 2.2, 1.5, 4)}
            </g>
          ))}
          <path d="M-6.6 1.4C-6.6 -4 -9.6 -9 -9.2 -16C-8.8 -20 -7.6 -23 -5 -23C0 -22 5 -14 6 -8C7 -5 7.4 -2 6.6 1.4Z" fill={s} />
          {crease('M-4 -26.6Q-1.4 -26.6 0 -24.6M0.4 -23Q2.6 -22.6 3.6 -20.6M3.4 -18.4Q5.2 -17.8 5.8 -16', 1, 0.7, true)}
        </>
      );
      break;
    }
    case 'press':
    case 'pinch': {
      const press = pose === 'press';
      shadeAt = downX ? [16.4, -14, 5, 24] : [-14.6, -22, 6, 34];
      // The thumb from low on the palm side: along the index finger (press) or up to its tip (pinch)
      const thumb: [Pt, Pt, Pt] = press ? [[4, -5], [9, -14], [2.4, -25.6]] : [[4, -5], [9.6, -16], [9.6, -33]];
      // The other three fingers, curled into the palm: their middle joints, one under the other
      const curled: [number, number, number][] = [[-22.4, 10.2, 6.8], [-16.2, 10.8, 6.6], [-10.6, 9.6, 6]];
      body = (
        <>
          {curled.map(([cy, ex, w]) => <path key={cy} d={digit([-2, cy - 1], [ex - 4, cy - 1.6], [ex, cy + 0.8], w, w)} fill={s} />)}
          {/* The back of the hand and its heel, in one curve to a narrow wrist */}
          <path d="M-6.4 1.4C-6.4 -4 -9.4 -9 -9.1 -17L-8.9 -21L-7.4 -26L2 -25.4L7 -10.6C8.8 -7 7 -2.6 6.4 1.4Z" fill={s} />
          {crease('M6.6 -19.4Q9.4 -19.2 12 -17.8M7 -13.3Q9.4 -13.2 11.8 -12', 0.9, 0.8)}
          {press ? (
            <>
              {/* The index finger, straight out along the back of the hand */}
              <path d={digit([-5.2, -20], [-5.4, -32], [-4.6, -44.2], 7.4, 5.8)} fill={s} />
              {nail(-5.4, -43.4, 1.4, 2.2)}
              {crease('M-6.6 -32.6Q-5 -32 -3.4 -32.6', 0.9, 0.6, true)}
            </>
          ) : (
            <>
              {/* The index finger, bent forward at its middle joint down onto the thumb */}
              <path d={digit([-5.2, -21], [-6.6, -40.4], [8, -39.2], 7.6, 5.4)} fill={s} />
              {nail(7, -40.4, 2.1, 1.3, 2)}
            </>
          )}
          {/* The thumb over the curled fingers, with a thin shadow beside it */}
          <path d={digit([thumb[0][0] + 1.3, thumb[0][1] - 2], [thumb[1][0] + 1.3, thumb[1][1]], [thumb[2][0] + 1.1, thumb[2][1] + 0.5], 8, 5.6)} fill={sh} opacity={0.8} />
          <path d={digit(...thumb, 8.8, 5.8)} fill={s} />
          {nail(thumb[2][0] + (press ? 0.2 : 0.4), thumb[2][1] + 0.6, 1.4, 2, press ? -26 : 0)}
        </>
      );
      break;
    }
    case 'thumb':
    case 'hold': {
      // The four fingers folded over the front, their knuckles a row of soft bumps on the right and
      // their tips on the left; the thumb straight up ('thumb'), or standing apart on the left of the
      // held thing ('hold'), which passes behind the fingers.
      const hold = pose === 'hold';
      const f = FOLDED[pose];
      body = (
        <>
          {hold ? (
            <>
              <path d="M7.2 1.2C7.4 -2.4 10.6 -4 11 -9L10.6 -30Q9.6 -34.6 3 -34.6L3 -11Q-3 -9 -7.6 -9.6L-7.2 1.2Z" fill={s} />
              <path d="M-7.2 1.2C-7.8 -1.6 -10.8 -3.4 -11.8 -8C-13 -14 -14.6 -19.4 -16.8 -26.2C-17.8 -30.2 -12.2 -32 -10.8 -28C-8.8 -22 -7.2 -16.4 -3.6 -10.6L0 0Z" fill={s} />
            </>
          ) : (
            <>
              <path d={digit([-3.4, -14], [-2.6, -28], [-6.4, -39], 10, 7.4)} fill={s} />
              <path d="M7.2 1.2C7.4 -1.4 9.6 -2.6 10.2 -6L10.4 -21Q9 -24.8 2 -24.8L-6 -22L-6.4 -4C-7 -2 -7.2 -0.6 -7.2 1.2Z" fill={s} />
            </>
          )}
          {f.map(([yc, h, tx, kx]) => <path key={yc} d={digit([kx, yc], [2, yc - 1.2], [tx + 1, yc + 0.6], h, h * 0.86)} fill={s} />)}
          {/* A thin shadow under each finger, and under the fingertips on the palm */}
          {crease(f.slice(1).map(([yc, h, tx, kx]) => `M${r1(tx + 1.6)} ${r1(yc - h * 0.43)}Q2 ${r1(yc - h / 2 - 1.1)} ${r1(kx + 0.6)} ${r1(yc - h / 2 + 0.1)}`).join(''), 0.95, 0.85, true)}
          {hold && f.map(([yc, , tx]) => <ellipse key={yc} className="pic-fine" cx={r1(tx + 0.8)} cy={r1(yc + 0.5)} rx={1.7} ry={1.3} fill="#fff" opacity=".18" />)}
          {hold ? nail(-14, -27, 1.4, 2.1, -17) : nail(-6.6, -38.4, 1.9, 2.6, -16)}
          {!hold && crease('M-6.8 -30.6Q-4.4 -31.6 -2 -30.6', 0.9, 0.6, true)}
        </>
      );
      break;
    }
    case 'grip':
    case 'point':
    default: {
      shadeAt = [20.4, -16, 11, 60];
      // The fist seen from the fingers' side: four fingers folded down side by side, round knuckles on
      // top (the middle one highest), their tips on the palm; the thumb bends from low on the left
      // over the front of them. 'point' is the same fist with the index finger straight up.
      const point = pose === 'point';
      // [x, top, width, bottom]
      const curled: [number, number, number, number][] = [[-8.2, -24.8, 6.8, -8], [-1.8, -26.6, 6.8, -7], [4.6, -25.6, 6.6, -7.2], [10.2, -22.8, 5.8, -8.4]].slice(point ? 1 : 0) as [number, number, number, number][];
      body = (
        <>
          {/* The palm and its heel, in one curve to the wrist */}
          <path d="M-7.2 1.2C-7.4 -1.8 -11 -3.6 -11.8 -8.4L-11.2 -20H12.4C13 -14 12.6 -9 10.6 -5.4C8.8 -2.6 7.4 -1.2 7.2 1.2Z" fill={s} />
          {curled.map(([fx, top, w, low]) => <path key={fx} d={digit([fx, low - w / 2], [fx - 0.3, (top + low) / 2], [fx, top + w / 2], w, w)} fill={s} />)}
          {crease(curled.slice(-1).map(([fx, , w, low]) => `M${r1(fx - w / 2 + 0.9)} ${r1(low - 1.4)}Q${r1(fx)} ${r1(low + 0.9)} ${r1(fx + w / 2 - 0.7)} ${r1(low - 1.4)}`).join(''), 0.95, 0.85, true)}
          {crease(curled.slice(1).map(([fx, top, w, low]) => `M${r1(fx - w / 2 + 0.1)} ${r1(top + 3.6)}V${r1(low - 2.4)}`).join(''), 0.95, 0.85, true)}
          {point && <path d={digit([-8, -10], [-8.6, -30], [-8, -45.2], 7.4, 5.8)} fill={s} />}
          {point && crease('M-9.8 -34Q-8.2 -33.4 -6.6 -34M-10 -24.6Q-8.2 -24 -6.4 -24.6M-4.8 -12V-21', 0.9, 0.65, true)}
          {/* The thumb, bending over the front of the fingers, with its shadow under it */}
          <path d={digit([-6, -6.6], [-3.4, -13], [4.7, -11.6], 7.6, 6.2)} fill={sh} opacity={0.85} />
          <path d={digit([-8.2, -7.4], [-5.4, -14.4], [4.2, -12.8], 8, 6.2)} fill={s} />
          {nail(4.6, -13.2, 2.2, 1.5, 8)}
        </>
      );
      break;
    }
  }
  // The sleeve (5 December 2026): the forearm in its sleeve widens a little away from the hand, the
  // cuff has round corners, and a strip of wrist shows between the hand and the cuff.
  const cw = side ? 10.2 : 11.6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${mirror ? -scale : scale} ${scale})`}>
      {sleeve && (
        <>
          <path d={`M${-cw + 0.6} 6L${r1(-cw - 0.4 - arm / 22)} ${arm}H${r1(cw + 0.4 + arm / 22)}L${cw - 0.6} 6Z`} fill={sleeve[0]} />
          <path d={side ? 'M-6.4 0L-6.6 5H6.6L6.4 0Z' : 'M-7.2 0L-7.4 5H7.4L7.2 0Z'} fill={s} />
          <rect x={-cw} y={3} width={cw * 2} height={8.6} rx={3} fill={sleeve[1]} />
        </>
      )}
      <Shade color={sh} opacity={0.75} at={shadeAt}>
        <g>{body}</g>
      </Shade>
    </g>
  );
}

/**
 * Two hands shaking, seen from the side, centred on (x, y), about 100 wide at s = 1 (second pass,
 * 5 December 2026: two hands clasped, no bars). The left person's hand is in front: we see its back,
 * from the wrist to its knuckles. The right person's hand is behind it, palm to palm: its thumb lies
 * over the top of the front hand and its four fingers come round under the front hand and curl up
 * onto its back, each with a shadow under it, so the clasp reads at once. Forearms with a sleeve
 * and a darker cuff from both sides.
 */
export function Handshake({ x = 60, y = 70, s = 1, rotate = 0, left = SKIN.henk, right = SKIN.jada, leftSleeve, rightSleeve }: {
  x?: number; y?: number; s?: number; rotate?: number;
  /** Skin [base, shade] of the hand from the left (in front) and from the right (behind). */
  left?: [string, string]; right?: [string, string];
  /** Sleeve [cloth, cuff] of each arm; omitted = a bare forearm. */
  leftSleeve?: [string, string]; rightSleeve?: [string, string];
}) {
  const arm = (a: Pt, b: Pt, skin: [string, string], sleeve?: [string, string]) => (
    <>
      <path d={limb(a, b, 17, 14.6)} fill={sleeve ? sleeve[0] : skin[0]} />
      {sleeve && <path d={limb([b[0] + (a[0] - b[0]) * 0.18, b[1] + (a[1] - b[1]) * 0.18], b, 15.6, 15)} fill={sleeve[1]} />}
    </>
  );
  // The right hand's fingers round the front hand: [base x, tip x, tip y], from the index finger
  const fingers: [number, number, number][] = [[7, -0.6, 2.4], [1.6, -6.6, 0.4], [-3.8, -12, 1.6], [-9, -16.2, 4.4]];
  /** A finger (or the thumb) from a to its round tip at b, with a shadow on the front hand under it and a nail. */
  const curl = (a: Pt, b: Pt, w0: number, w1: number, k: string) => {
    const d = limb(a, b, w0, w1);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u: Pt = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    return (
      <g key={k}>
        <g transform="translate(-0.6 1.6)" opacity=".9">
          <path d={d} fill={left[1]} />
          <circle cx={r1(b[0])} cy={r1(b[1])} r={r1(w1 / 2)} fill={left[1]} />
        </g>
        <path d={d} fill={right[0]} />
        <circle cx={r1(b[0])} cy={r1(b[1])} r={r1(w1 / 2)} fill={right[0]} />
        {k !== 't' && <circle cx={r1(a[0])} cy={r1(a[1])} r={r1(w0 / 2)} fill={right[0]} />}
        <ellipse className="pic-fine" cx={r1(b[0] - u[0] * 1.6)} cy={r1(b[1] - u[1] * 1.6)} rx={r1(w1 * 0.26)} ry={r1(w1 * 0.36)} fill="#fff" opacity=".2" transform={`rotate(${r1((Math.atan2(u[1], u[0]) * 180) / Math.PI + 90)} ${r1(b[0] - u[0] * 1.6)} ${r1(b[1] - u[1] * 1.6)})`} />
      </g>
    );
  };
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${rotate}) scale(${s})`}>
      {/* The right arm and the heel of its hand (behind) */}
      {arm([54, 12], [22, 3], right, rightSleeve)}
      <path d="M26 -3C21 -5.4 17 -9.4 11 -9.8Q6 -10 5.4 -5L5 7.4Q5.4 12.4 10 12.6C15 12.8 19 11.6 25 11.6Z" fill={right[0]} />
      <path d="M25.4 7.6C19 7.6 15 8 10 8Q7 8.2 6.6 10.4Q7.4 12.6 10 12.6C15 12.8 19 11.6 25 11.6Z" fill={right[1]} opacity=".7" />
      {/* The left arm and the back of its hand (in front), from the wrist to the knuckles */}
      {arm([-54, 12], [-22, 3], left, leftSleeve)}
      <Shade color={left[1]} opacity={0.8} at={[4, 16, 30, 7]}>
        <path d="M-26 -3C-19 -5.4 -12 -9.8 -3 -9.8L7.6 -9.4Q11.6 -9 11.4 -5.6Q12.6 -2.6 11.4 0.6Q12.4 3.6 11 6.6Q11.8 9.6 9.2 10.6C-2 11.6 -14 11.4 -25 11.6Z" fill={left[0]} />
      </Shade>
      {/* The right hand's four fingers round under the front hand, curled up onto its back */}
      {fingers.map(([bx, tx, ty], i) => curl([bx, 11.8], [tx, ty], 6.2, 5.2, `f${i}`))}
      {/* The right hand's thumb over the top of the front hand */}
      {curl([13.6, -8.4], [-6.4, -9.8], 7.4, 6.2, 't')}
    </g>
  );
}

/* ------------------------------------------------------------------------------------------
 * Objects
 * ---------------------------------------------------------------------------------------- */

/**
 * A cardboard box seen a little from above and from the right. (x, y) is the top-left corner
 * of the front face; `depth` is the visible side/top. `open` folds the top flaps up.
 */
export function Box({ x = 30, y = 50, w = 52, h = 44, depth = 16, open = false, tape = true, label = false }: {
  x?: number; y?: number; w?: number; h?: number; depth?: number; open?: boolean; tape?: boolean;
  /** A small blank shipping label on the front. */
  label?: boolean;
}) {
  const dx = depth;
  const dy = -depth * 0.62;
  const top: Pt[] = [[x, y], [x + w, y], [x + w + dx, y + dy], [x + dx, y + dy]];
  const side: Pt[] = [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]];
  // Style B: crisp corners (the stroke of the same colour only softens them by about 1 unit).
  return (
    <g strokeLinejoin="round">
      <polygon points={pts(side)} fill={PAL.cardShade} stroke={PAL.cardShade} strokeWidth="1.2" />
      {open ? (
        <>
          <polygon points={pts(top)} fill={PAL.cardDark} stroke={PAL.cardDark} strokeWidth="1.2" />
          {/* Flaps: back flap up, front flap folded out towards the viewer */}
          <polygon points={pts([[x + dx, y + dy], [x + w + dx, y + dy], [x + w + dx - 4, y + dy - 16], [x + dx - 4, y + dy - 16]])} fill={PAL.cardShade} stroke={PAL.cardShade} strokeWidth="1.2" />
          <polygon points={pts([[x + w, y], [x + w + dx, y + dy], [x + w + dx + 10, y + dy - 8], [x + w + 10, y - 8]])} fill={PAL.card} stroke={PAL.card} strokeWidth="1.2" />
        </>
      ) : (
        <polygon points={pts(top)} fill={PAL.cardLight} stroke={PAL.cardLight} strokeWidth="1.2" />
      )}
      <rect x={x} y={y} width={w} height={h} rx="1" fill={PAL.card} />
      {open && (
        <polygon points={pts([[x, y], [x + w, y], [x + w - 5, y - 13], [x - 5, y - 13]])} fill={PAL.cardLight} stroke={PAL.cardLight} strokeWidth="1.2" />
      )}
      {tape && !open && (
        <>
          <polygon points={pts([[x + w / 2 - 4, y], [x + w / 2 + 4, y], [x + w / 2 + 4 + dx, y + dy], [x + w / 2 - 4 + dx, y + dy]])} fill={PAL.tape} />
          <rect x={x + w / 2 - 4} y={y} width="8" height={h * 0.34} fill={PAL.tape} />
        </>
      )}
      {label && (
        <g>
          <rect x={x + w - 22} y={y + h - 18} width="16" height="11" rx="1" fill={PAL.white} />
          <path d={`M${x + w - 19} ${y + h - 14}H${x + w - 9}M${x + w - 19} ${y + h - 10.5}H${x + w - 12}`} stroke={PAL.line} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}
      {/* Light edge along the top of the front face */}
      <path d={`M${x + 2} ${y + 1.6}H${x + w - 2}`} stroke={PAL.cardLight} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/**
 * Speech bubble: a box with small rounded corners (style B: radius 4 at most, never a pill), a tail
 * and a darker "depth" edge underneath. Put dots, a mark, a hand or an icon inside as `children`.
 */
export function Bubble({ x = 14, y = 14, w = 70, h = 46, tail = 'left', fill = '#e3f5ff', depth = PAL.ice, children }: {
  x?: number; y?: number; w?: number; h?: number;
  tail?: 'left' | 'right' | 'none';
  /** Light tint by default, so the bubble also shows on a white card. */
  fill?: string; depth?: string;
  children?: ReactNode;
}) {
  const r = Math.min(4, h / 4);
  const tx = tail === 'left' ? x + w * 0.26 : x + w * 0.74;
  const tip = tail === 'left' ? tx - 9 : tx + 9;
  const bottom = tail === 'none' ? '' : `H${r1(tx + 8)}L${r1(tip)} ${y + h + 13}L${r1(tx - 8)} ${y + h}`;
  const d = `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}` +
    `${bottom}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  return (
    <g strokeLinejoin="round">
      <path d={d} fill={depth} stroke={depth} strokeWidth="1.2" transform="translate(0 3)" />
      <path d={d} fill={fill} stroke={fill} strokeWidth="1.2" />
      {children}
    </g>
  );
}

/** Three "talking" dots for inside a bubble, centred on (cx, cy). */
export function Dots({ cx = 49, cy = 37, color = PAL.line, gap = 13, r = 4.5 }: { cx?: number; cy?: number; color?: string; gap?: number; r?: number }) {
  return (
    <g fill={color}>
      <circle cx={cx - gap} cy={cy} r={r} />
      <circle cx={cx} cy={cy} r={r} />
      <circle cx={cx + gap} cy={cy} r={r} />
    </g>
  );
}

/** A chunky straight arrow from `from` to `to` (the point of the head). */
export function Arrow({ from, to, color = PAL.sky, width = 9, head = 14 }: { from: Pt; to: Pt; color?: string; width?: number; head?: number }) {
  const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const ux = Math.cos(ang);
  const uy = Math.sin(ang);
  const base: Pt = [to[0] - ux * head, to[1] - uy * head];
  const half = head * 0.85;
  const l: Pt = [base[0] - uy * half, base[1] + ux * half];
  const r: Pt = [base[0] + uy * half, base[1] - ux * half];
  return (
    <g>
      <path d={`M${r1(from[0])} ${r1(from[1])}L${r1(base[0] + ux * 2)} ${r1(base[1] + uy * 2)}`} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={pts([to, l, r])} fill={color} stroke={color} strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}

/** A curved arrow: a quadratic curve bent `bend` units to the left of the travel direction. */
export function CurveArrow({ from, to, bend = 20, color = PAL.sky, width = 8, head = 13 }: {
  from: Pt; to: Pt; bend?: number; color?: string; width?: number; head?: number;
}) {
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const nx = (to[1] - from[1]) / len;
  const ny = -(to[0] - from[0]) / len;
  const c: Pt = [mx + nx * bend, my + ny * bend];
  const ang = Math.atan2(to[1] - c[1], to[0] - c[0]);
  const ux = Math.cos(ang);
  const uy = Math.sin(ang);
  const base: Pt = [to[0] - ux * head, to[1] - uy * head];
  const half = head * 0.85;
  return (
    <g>
      <path d={`M${r1(from[0])} ${r1(from[1])}Q${r1(c[0])} ${r1(c[1])} ${r1(base[0] + ux * 2)} ${r1(base[1] + uy * 2)}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon
        points={pts([to, [base[0] - uy * half, base[1] + ux * half], [base[0] + uy * half, base[1] - ux * half]])}
        fill={color}
        stroke={color}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Four-pointed sparkle (the cast's confetti star). */
export function Sparkle({ x, y, r = 8, color = PAL.yellow }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <path d={twinkle(x, y, r)} fill={color} />
    </g>
  );
}

/** Short motion/emphasis lines radiating from (x, y) towards `dir` degrees (0 = right, -90 = up). */
export function Motion({ x, y, dir = -90, spread = 60, n = 3, len = 9, gap = 6, color = PAL.line, width = 3.2 }: {
  x: number; y: number; dir?: number; spread?: number; n?: number; len?: number; gap?: number; color?: string; width?: number;
}) {
  const lines = Array.from({ length: n }, (_, i) => {
    const a = ((dir + (n === 1 ? 0 : -spread / 2 + (spread * i) / (n - 1))) * Math.PI) / 180;
    const x0 = x + Math.cos(a) * gap;
    const y0 = y + Math.sin(a) * gap;
    return `M${r1(x0)} ${r1(y0)}L${r1(x0 + Math.cos(a) * len)} ${r1(y0 + Math.sin(a) * len)}`;
  });
  return (
    <g>
      <path d={lines.join('')} stroke={color} strokeWidth={width} strokeLinecap="round" opacity=".75" />
    </g>
  );
}

/** How a moving part moves (styles.css "Moving word pictures"): each is one CSS animation. */
export type MoveKind = 'from' | 'slow' | 'fast' | 'drop' | 'then' | 'steps' | 'turn' | 'tip' | 'grow' | 'sag' | 'show' | 'wave' | 'rise' | 'pulse';

/**
 * A moving part of a word picture (the owner's trial, 5 November 2026; docs/tekenstijl.md
 * "Beweging"). Its children are drawn where they end: that is the picture everywhere (a choice,
 * the path, the pocket cards) and with "less motion" or "Rustig scherm". Only on the word's intro
 * card does it move into place once, by a CSS animation of this <g> (styles.css), never by script:
 *  - 'from' / 'slow' / 'fast': it slides in from (dx, dy) units away (one slide, three speeds);
 *    'drop' is quick and speeds up, as a fall (the timing of 'tip', so the two make one fall);
 *    'then' is the slide of 'from', but after it (a second step: someone does it after, the arrow
 *    goes in once the card is at the clock); 'steps' gets there in three stops (counting: one,
 *    two, three), each held about half a second;
 *  - 'turn' / 'tip': it turns `turn` degrees back into place around `at` (a joint, a clock's centre);
 *    'tip' is quick and speeds up, as a fall;
 *  - 'grow': it grows from `grow` (a fraction) of its width to its full width, from its left edge;
 *  - 'sag': it goes from `grow` times its height to its own height, on its bottom edge: above 1
 *    it sinks (a tyre going flat, the sand in the top of an hourglass), below 1 it rises (the
 *    heap of sand, an arrow going up);
 *  - 'show': it appears at the end of the motion (a tick, a mark: one fade, never a flash).
 * To and fro (the owner, 30 November 2026: a move that repeats must look like the real thing, never
 * jump back to its start), one round each:
 *  - 'wave': a hand waves, `turn` degrees to one side and the other around `at` (the wrist), and
 *    comes to rest where it is drawn;
 *  - 'rise': steam or smoke comes up from `dy` units below, out of sight, and dissolves as it rises
 *    `dy` units above; then it comes again and stays where it is drawn. `late` starts it a moment
 *    later: two wisps, one `late`, keep the steam going instead of all starting again at once;
 *  - 'pulse': a sound goes out in three pulses: each wave starts out of sight at (dx, dy), at its
 *    source, and fades as it goes out half that far the other way; the last one stays where it is drawn.
 * The <g> carries no transform attribute of its own (the animation would replace it): nest it.
 */
export function Move({ kind, dx = 0, dy = 0, turn = 0, at, grow = 0.1, once = false, late = false, children }: {
  kind: MoveKind; dx?: number; dy?: number; turn?: number; at?: Pt; grow?: number;
  /** 'rise': start a moment later than the other wisp. */
  late?: boolean;
  /**
   * Was: the whole picture plays its movement once, slowly, instead of three rounds, for an event
   * (the sun comes up, a door opens). Since 20 December 2026 every picture plays once, slowly
   * (styles.css, docs/tekenstijl.md "Eén keer of drie keer"), so this changes nothing any more; it
   * stays on the pictures as a note of what they show.
   */
  once?: boolean;
  children: ReactNode;
}) {
  const style: Record<string, string> = {};
  if (kind === 'from' || kind === 'slow' || kind === 'fast' || kind === 'drop' || kind === 'then' || kind === 'steps' || kind === 'rise' || kind === 'pulse') Object.assign(style, { '--mv-dx': `${dx}px`, '--mv-dy': `${dy}px` });
  if (kind === 'turn' || kind === 'tip' || kind === 'wave') Object.assign(style, { '--mv-turn': `${turn}deg`, transformOrigin: `${at?.[0] ?? 60}px ${at?.[1] ?? 60}px` });
  if (kind === 'grow') style['--mv-grow'] = String(grow);
  if (kind === 'sag') style['--mv-sag'] = String(grow);
  return <g className={`mv-${kind}${once ? ' mv-once' : ''}${late ? ' mv-late' : ''}`} style={style}>{children}</g>;
}

/**
 * A clock face. `hour` (0-12, fractions allowed) and `minute` set the hands; `bells` turns it
 * into an alarm clock with two bells and feet. `face` is drawn on the dial, under the hands. With
 * `ran` (minutes), the hands run on the intro card from `ran` minutes earlier to the time (Move).
 * Style B: a slim case round a big dial, twelve hour marks (only the four main ones on a small
 * clock) and tapered hands, like a real wall clock.
 */
export function Clock({ cx = 60, cy = 60, r = 36, hour = 10, minute = 10, rim = PAL.sky, rimShade = PAL.skyShade, bells = false, face, ran }: {
  cx?: number; cy?: number; r?: number; hour?: number; minute?: number; rim?: string; rimShade?: string; bells?: boolean; face?: ReactNode; ran?: number;
}) {
  /** A tapered hand from the centre, `len` long, `w` wide at the hub (a little tail behind it). */
  const hand = (turns: number, len: number, w: number) => {
    const a = turns * 2 * Math.PI - Math.PI / 2;
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    const tail = w * 1.2;
    const p = (along: number, side: number) => `${r1(cx + ux * along - uy * side)} ${r1(cy + uy * along + ux * side)}`;
    return `M${p(-tail, -w / 2)}L${p(len, -w * 0.22)}L${p(len, w * 0.22)}L${p(-tail, w / 2)}Z`;
  };
  const n = r >= 20 ? 12 : 4;
  const marks = Array.from({ length: n }, (_, i) => {
    const main = n === 4 || i % 3 === 0;
    const a = (i / n) * 2 * Math.PI;
    const r0 = r * (main ? 0.66 : 0.72);
    return { d: `M${r1(cx + Math.cos(a) * r0)} ${r1(cy + Math.sin(a) * r0)}L${r1(cx + Math.cos(a) * r * 0.78)} ${r1(cy + Math.sin(a) * r * 0.78)}`, main };
  });
  return (
    <g>
      {bells && (
        <>
          <path d={`M${cx - r * 0.55} ${cy + r * 0.8}L${cx - r * 0.8} ${cy + r * 1.08}M${cx + r * 0.55} ${cy + r * 0.8}L${cx + r * 0.8} ${cy + r * 1.08}`} stroke={rimShade} strokeWidth={r * 0.12} strokeLinecap="round" />
          <path d={`M${cx - r * 1.05} ${cy - r * 0.55}A${r * 0.42} ${r * 0.42} 0 0 1 ${cx - r * 0.5} ${cy - r * 1.02}Z`} fill={rim} transform={`rotate(-8 ${cx} ${cy})`} />
          <path d={`M${cx + r * 0.5} ${cy - r * 1.02}A${r * 0.42} ${r * 0.42} 0 0 1 ${cx + r * 1.05} ${cy - r * 0.55}Z`} fill={rimShade} transform={`rotate(8 ${cx} ${cy})`} />
          <rect x={cx - 3} y={cy - r - 7} width="6" height="8" rx="1" fill={rimShade} />
        </>
      )}
      <Shade color={rimShade} opacity={1} at={[cx + r * 1.25, cy, r * 0.6, r * 1.4]}>
        <circle cx={cx} cy={cy} r={r} fill={rim} />
      </Shade>
      <Shade color={PAL.paperShade} opacity={1} at={[cx + r * 1.12, cy, r * 0.55, r * 1.2]}>
        <circle cx={cx} cy={cy} r={r * 0.87} fill={PAL.white} />
      </Shade>
      {face}
      <path d={marks.filter((m) => m.main).map((m) => m.d).join('')} stroke={PAL.steelDark} strokeWidth={Math.max(2, r * 0.065)} strokeLinecap="round" />
      {marks.some((m) => !m.main) && <path d={marks.filter((m) => !m.main).map((m) => m.d).join('')} stroke={PAL.line} strokeWidth={Math.max(1.2, r * 0.035)} strokeLinecap="round" />}
      {[
        [((hour % 12) + minute / 60) / 12, r * 0.46, Math.max(3.2, r * 0.13), (ran ?? 0) / 2],
        [minute / 60, r * 0.68, Math.max(2.6, r * 0.09), (ran ?? 0) * 6],
      ].map(([turns, len, width, back], i) => {
        const path = <path key={i} d={hand(turns, len, width)} fill={PAL.ink} stroke={PAL.ink} strokeWidth="1" strokeLinejoin="round" />;
        return ran ? <Move key={i} kind="turn" turn={-back} at={[cx, cy]}>{path}</Move> : path;
      })}
      <circle cx={cx} cy={cy} r={Math.max(2.2, r * 0.07)} fill={PAL.red} />
      <Shine d={`M${cx - r * 0.74} ${cy - r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 1 ${cx - r * 0.3} ${cy - r * 0.74}`} width={Math.max(2.2, r * 0.07)} opacity={0.45} />
    </g>
  );
}

/** A wall-calendar page: red header with rings, a grid of days, one day ringed. */
export function Calendar({ x = 24, y = 22, w = 72, h = 76, mark = 9, header = PAL.red, headerShade = PAL.redShade }: {
  x?: number; y?: number; w?: number; h?: number;
  /** Which cell (0-11) is marked; -1 for none. */
  mark?: number;
  header?: string; headerShade?: string;
}) {
  const cw = (w - 16) / 4;
  const ch = (h - 30) / 3;
  return (
    <g>
      <rect x={x} y={y + 4} width={w} height={h} rx="2" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={PAL.white} />
      <path d={`M${x} ${y + 2}A2 2 0 0 1 ${x + 2} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + 20}H${x}Z`} fill={header} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 2}A2 2 0 0 1 ${x + w} ${y + 2}V${y + 20}H${x + w * 0.7}Z`} fill={headerShade} opacity=".6" />
      {/* The two rings it hangs by */}
      <rect x={x + w * 0.26} y={y - 6} width="5" height="13" rx="1.5" fill={PAL.slate} />
      <rect x={x + w * 0.74 - 5} y={y - 6} width="5" height="13" rx="1.5" fill={PAL.slate} />
      {Array.from({ length: 12 }, (_, i) => {
        const cx = x + 8 + (i % 4) * cw + cw / 2;
        const cy = y + 26 + Math.floor(i / 4) * ch + ch / 2;
        return i === mark ? (
          <circle key={i} cx={cx} cy={cy} r={Math.min(cw, ch) * 0.46} fill={header} />
        ) : (
          <rect key={i} x={cx - cw * 0.28} y={cy - ch * 0.22} width={cw * 0.56} height={ch * 0.44} rx="1" fill={PAL.mist} />
        );
      })}
    </g>
  );
}

/** Round badge with a tick (yes / right / done). */
// Blue, not the green of a right answer: on an answer card a green tick in a picture ("ja",
// "klaar", "op tijd") read as "this one is right" before any answer.
export function Tick({ x = 60, y = 60, r = 30, color = PAL.blue, shade = PAL.blueShade }: { x?: number; y?: number; r?: number; color?: string; shade?: string }) {
  return (
    <g>
      <circle cx={x} cy={y + r * 0.1} r={r} fill={shade} />
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - r * 0.42} ${y + r * 0.02}L${x - r * 0.1} ${y + r * 0.34}L${x + r * 0.46} ${y - r * 0.3}`} fill="none" stroke={PAL.white} strokeWidth={r * 0.24} strokeLinecap="round" strokeLinejoin="round" />
      <Shine d={`M${x - r * 0.66} ${y - r * 0.32}A${r * 0.74} ${r * 0.74} 0 0 1 ${x - r * 0.28} ${y - r * 0.68}`} width={r * 0.12} opacity={0.45} />
    </g>
  );
}

/** Round badge with a cross (no / wrong / not allowed). */
// Slate, not red: the app's own "not quite" is a red badge with a cross, so in a picture ("nee" in
// lesson 1, "gezakt", "defect") a red one read as "this answer is wrong" before any answer (UX report R3).
export function Cross({ x = 60, y = 60, r = 30, color = PAL.slate, shade = PAL.slateDark }: { x?: number; y?: number; r?: number; color?: string; shade?: string }) {
  const k = r * 0.34;
  return (
    <g>
      <circle cx={x} cy={y + r * 0.1} r={r} fill={shade} />
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - k} ${y - k}L${x + k} ${y + k}M${x + k} ${y - k}L${x - k} ${y + k}`} stroke={PAL.white} strokeWidth={r * 0.24} strokeLinecap="round" />
      <Shine d={`M${x - r * 0.66} ${y - r * 0.32}A${r * 0.74} ${r * 0.74} 0 0 1 ${x - r * 0.28} ${y - r * 0.68}`} width={r * 0.12} opacity={0.45} />
    </g>
  );
}

/** A question mark drawn as a shape (not a font glyph), centred on (x, y), `size` tall. */
export function QuestionMark({ x = 60, y = 60, size = 40, color = PAL.sky }: { x?: number; y?: number; size?: number; color?: string }) {
  const s = size / 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9 -9Q-9 -19 0 -19Q9 -19 9 -10Q9 -4 2 -1Q0 0.5 0 5" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="0" cy="15" r="4.4" fill={color} />
    </g>
  );
}

/** An exclamation mark drawn as a shape, centred on (x, y), `size` tall. */
export function ExclaimMark({ x = 60, y = 60, size = 40, color = PAL.red }: { x?: number; y?: number; size?: number; color?: string }) {
  const s = size / 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -17V4" stroke={color} strokeWidth="8" strokeLinecap="round" />
      <circle cx="0" cy="15" r="4.6" fill={color} />
    </g>
  );
}

/* ------------------------------------------------------------------------------------------
 * Hard hat (style B, the work gear of ./gear.tsx; here because a unit banner on the first screen
 * needs it)
 * ---------------------------------------------------------------------------------------- */

const HAT: Record<'yellow' | 'white', [string, string, string, string]> = {
  // [shell, shade side and ribs, centre ridge, highlight]
  yellow: [PAL.yellow, PAL.yellowShade, PAL.yellowLight, PAL.yellowShine],
  white: [PAL.paper, PAL.mist, PAL.white, PAL.white],
};

/**
 * A hard hat seen from the front and a little from below: a shell with a raised centre ridge, two
 * side ribs and vents, a brim with a rain gutter, and under it the harness with its ratchet knob
 * (what makes it a helmet and not a cap). About 94 wide at s = 1; (x, y) is the middle of the brim.
 * `strap` adds the chin strap with its buckle; `worn` leaves out harness and strap (a head is in it).
 */
export function HardHat({ x = 60, y = 78, s = 1, rotate = 0, strap = false, worn = false, color = 'yellow' }: {
  x?: number; y?: number; s?: number; rotate?: number; strap?: boolean; worn?: boolean; color?: 'yellow' | 'white';
}) {
  const [base, shade, light, shine] = HAT[color];
  const fine = s >= 0.4;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})${rotate ? ` rotate(${rotate})` : ''} scale(${s}) translate(-60 -78)`}>
      {strap && !worn && (
        <>
          <path d="M34 80Q37 99 60 99Q83 99 86 80" fill="none" stroke={PAL.steel} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="69" y="95" width="7" height="6" rx="1.2" fill={PAL.steel} />
        </>
      )}
      {!worn && (
        <>
          {/* The harness (sweatband) under the brim, and the ratchet knob at the back */}
          <path d="M29 79Q60 86 91 79L89.5 86Q60 92 30.5 86Z" fill={PAL.coatShade} />
          {fine && <circle cx="91" cy="86" r="5.6" fill={PAL.coat} />}
          {fine && <circle cx="91" cy="86" r="2.2" fill={PAL.mist} />}
        </>
      )}
      {/* Shell, shade side, raised centre ridge */}
      <path d="M22 74C22 50 31 32 60 30C89 32 98 50 98 74Z" fill={base} />
      <path d="M76 33.4C91 39 98 52 98 74H82C83 58 81 44 76 33.4Z" fill={shade} />
      <path d="M55.5 30.3Q60 29.6 64.5 30.3V74H55.5Z" fill={light} />
      {fine && (
        <g fill="none" stroke={shade} strokeLinecap="round">
          <path d="M55.5 31V74M64.5 31V74" strokeWidth="1.3" />
          <path d="M46.5 33.5Q40.5 50 40.5 74M73.5 33.5Q79.5 50 79.5 74" strokeWidth="1.4" />
        </g>
      )}
      {fine && (
        <g fill={shade}>
          {/* Vents, and the slot for ear defenders */}
          <rect x="46.5" y="41" width="4" height="10" rx="1.4" transform="rotate(14 48.5 49)" />
          <rect x="69.5" y="41" width="4" height="10" rx="1.4" transform="rotate(-14 71.5 49)" />
          <rect x="25.5" y="66" width="7" height="4.2" rx="1" />
        </g>
      )}
      <Shine d="M30 62Q31 47 42 39" color={shine} width={3.4} opacity={0.95} />
      {/* The brim, its shaded right end and its underside */}
      <path d="M14 73.5Q60 69.5 106 73.5Q108 74.5 107 76.5L102 79Q60 85.5 18 79L13 76.5Q12 74.5 14 73.5Z" fill={base} />
      <path d="M82 72.3Q95 72.8 106 73.5Q108 74.5 107 76.5L102 79Q92 81.2 82 82Z" fill={shade} />
      <path d="M18 79Q60 85.5 102 79L100 81.5Q60 88 20 81.5Z" fill={shade} />
      {fine && <path d="M16 75Q60 71.2 104 75" fill="none" stroke={light} strokeWidth="1.3" strokeLinecap="round" />}
    </g>
  );
}

/* ------------------------------------------------------------------------------------------
 * People
 * ---------------------------------------------------------------------------------------- */

/**
 * The cast's shoulders (style B, 2 December 2026): one broad, adult shape for all four, cut off flat
 * at the bottom (y 134) of the 120 x 140 character box, the neck base at (60, 96). The clothes make
 * the person. Used by the rigged `Character` and by `Bust`, so there is one body.
 */
export const BUST = 'M9.5 134L11 116.5Q12.9 102.9 27.6 99.2L48.1 92.8H71.9L92.4 99.2Q107.1 102.9 109 116.5L110.5 134Z';
/** The one shade on the right of the clothes (light from the top left). */
const bustShade = (fill: string) => <path d="M90.2 98.8Q107.1 102.9 109 116.5L110.5 134H92.4Z" fill={fill} />;
/** The side seams from the shoulder down. */
const seams = (color: string) => <path d="M28.7 99.9Q31.9 115.4 30.8 134M91.3 99.9Q88.1 115.4 89.2 134" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" />;
/** A silver reflective band across the body at y (its lower edge in silverShade). */
const band = (y: number) => (
  <>
    <rect x="8" y={y} width="104" height="5.9" fill={PAL.silver} />
    <rect x="8" y={y + 4.3} width="104" height="1.6" fill={PAL.silverShade} />
  </>
);
const bustClip = (id: string, art: ReactNode) => (
  <>
    <defs>
      <clipPath id={id}><path d={BUST} /></clipPath>
    </defs>
    <g clipPath={`url(#${id})`}>{art}</g>
  </>
);

/**
 * Bust clothes per cast member, in the character box (`id`: a unique id for the clip path). The
 * collars are drawn with the head (src/components/Characters.tsx), in front of the neck.
 *  - Bram: an orange hi-vis vest with silver braces and band, its bound edges, a pocket with a pen,
 *    over a blue work shirt.
 *  - Amina: a green fleece with a zip and a name badge with a seedling.
 *  - Henk: a navy work jacket with seams, a silver band and a chest pocket with a red pen.
 *  - Jada: a yellow T-shirt under blue dungarees: straps, brass buttons and a bib pocket.
 */
export const BUST_TORSO: Record<CharacterId, (id: string) => ReactNode> = {
  bram: (id) => bustClip(id, (
    <>
      <path d={BUST} fill={PAL.blue} />
      <path d="M9.5 134L11 116.5Q12.9 102.9 27.6 99.2L46 93.4L57.8 134ZM110.5 134L109 116.5Q107.1 102.9 92.4 99.2L74 93.4L62.2 134Z" fill={PAL.orange} />
      {bustShade(PAL.orangeShade)}
      <path d="M46.4 94.5L57.4 134M73.6 94.5L62.6 134M28.5 100.3Q30.8 115.4 29.8 134" fill="none" stroke={PAL.orangeShade} strokeWidth="1.5" strokeLinecap="round" />
      {/* Reflective braces and band: silver, like all reflective tape (never white) */}
      <path d="M36.9 97.5L33.6 134M83.1 97.5L86.4 134" stroke={PAL.silver} strokeWidth="5.4" />
      <path d="M39.3 97.9L36 134M85.5 97.9L88.7 134" stroke={PAL.silverShade} strokeWidth="1.3" />
      {band(121.9)}
      <rect x="66.5" y="107.9" width="11.9" height="9.7" rx="1.1" fill={PAL.orangeShade} />
      <rect x="69.7" y="104.6" width="1.9" height="5.4" rx=".6" fill={PAL.slate} />
    </>
  )),
  amina: (id) => bustClip(id, (
    <>
      <path d={BUST} fill={PAL.green} />
      {bustShade(PAL.greenShade)}
      {seams(PAL.greenShade)}
      <path d="M60 106.8V134" stroke={PAL.greenShade} strokeWidth="1.9" />
      <rect x="58.5" y="109" width="3" height="5.4" rx=".9" fill={PAL.steel} />
      <rect x="66.5" y="114.4" width="14" height="9.7" rx="1.1" fill={PAL.white} />
      <rect x="68.2" y="116.1" width="3.9" height="6.3" rx=".6" fill={PAL.green} />
      <path d="M74 118H78.4M74 121.3H77.3" stroke={PAL.line} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M42.7 127.3V119.8M42.7 121.9L39.3 119.1M42.7 121.1L46.2 118" fill="none" stroke={PAL.lime} strokeWidth="1.7" strokeLinecap="round" />
    </>
  )),
  henk: (id) => (
    <>
      {/* The navy jacket's rim: a stroke under the fill, half of it outside the edge (as Jada's curls) */}
      <path d={BUST} fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.6" strokeLinejoin="round" />
      {bustClip(id, (
    <>
      <path d={BUST} fill={PAL.navy} />
      {bustShade(PAL.navyShade)}
      {seams(PAL.navyShade)}
      <path d="M60 111.1V134" stroke={PAL.navyShade} strokeWidth="1.7" />
      {band(123)}
      <rect x="68.6" y="106.8" width="15.1" height="14" rx="1.1" fill={PAL.navyShade} />
      <rect x="68.6" y="106.8" width="15.1" height="4.3" rx="1.1" fill={PAL.navyLight} />
      <rect x="71.9" y="102.9" width="2.2" height="7.1" rx=".9" fill="#c2412d" />
    </>
      ))}
    </>
  ),
  jada: (id) => bustClip(id, (
    <>
      <path d={BUST} fill={PAL.yellow} />
      {bustShade(PAL.yellowShade)}
      <path d="M28.2 100.3Q30.8 113.3 30.2 124.1M91.8 100.3Q89.2 113.3 89.8 124.1" fill="none" stroke={PAL.yellowShade} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M40.6 119.8H79.4V134H40.6ZM6 127.3H114V134H6Z" fill={PAL.blue} />
      <path d="M38 96.6L42.7 119.8M82 96.6L77.3 119.8" stroke={PAL.blue} strokeWidth="5.4" />
      <rect x="40.6" y="117" width="4.3" height="4.3" rx=".9" fill={PAL.brass} />
      <rect x="75.1" y="117" width="4.3" height="4.3" rx=".9" fill={PAL.brass} />
      <rect x="52.4" y="123" width="15.1" height="8.6" rx="1.1" fill={PAL.blueShade} />
      <path d="M40.6 119.8H79.4" stroke={PAL.blueShade} strokeWidth="1.4" />
      <path d="M92.4 127.3H114V134H94.6Z" fill={PAL.blueShade} />
    </>
  )),
};

/** Sleeve colour and its darker cuff per cast member (Bram's blue shirt under the vest; a step
 *  lighter or darker than the clothes behind it, so an arm reads in front of the body). */
export const BUST_SLEEVE: Record<CharacterId, [string, string]> = {
  bram: [PAL.blue, PAL.blueShade],
  amina: [PAL.greenShade, '#2a5e38'],
  henk: [PAL.navyLight, PAL.navyShade],
  jada: [PAL.yellow, PAL.yellowShade],
};

/**
 * Body language for a bust, in the bust's own 120 x 140 box (the broad shoulders at y 93-117, cut
 * off at y 134). Tapered forearms (`limb`) in the sleeve colour with a darker cuff, the kit's hands.
 *
 * Second pass (5 December 2026): the hands at about the size of the face (scale 0.64-0.8 here).
 *  - crossed: arms folded on the chest, one hand tucked under the other arm, the other a fist
 *    (pose "grip") round the upper arm at the side (angry, closed off).
 *  - shrug: both forearms out from the elbows, open flat hands (pose "side") palm up beside the
 *    shoulders ("I don't know / I don't understand").
 *  - forehead: a flat hand (pose "side") across the forehead, the back of the hand to us (sick, feverish).
 *  - clutch: one hand (pose "hold") round the other upper arm, the fingers round its outside and
 *    the thumb in front (pain there).
 *  - raised: both hands up in front of the chest, palms out (afraid, "stop").
 */
export type BustArms = 'crossed' | 'shrug' | 'forehead' | 'clutch' | 'raised';

export function BustArmsArt({ who, arms, hang = false }: { who: CharacterId; arms: BustArms; hang?: boolean }) {
  const skin = SKIN[who];
  const [s] = skin;
  const [cloth, cuff] = BUST_SLEEVE[who];
  const bare = who === 'jada';
  /** A forearm from a to b, `w` wide at a: sleeve (or bare skin) with a darker cuff at b. */
  const fore = (a: Pt, b: Pt, w = 13) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const c: Pt = [b[0] - ((b[0] - a[0]) * 4) / len, b[1] - ((b[1] - a[1]) * 4) / len];
    return (
      <>
        <path d={limb(a, b, w, w * 0.8)} fill={bare ? s : cloth} />
        {!bare && <path d={limb(c, b, w * 0.84, w * 0.8)} fill={cuff} />}
      </>
    );
  };
  /** The near arm across the chest, its fingers round the other upper arm. */
  const over = () => (
    <>
      <path d={limb([28.6, 107], [23.4, 126], 15.6, 14)} fill={bare ? s : cloth} />
      {bare && <path d={limb([28.8, 106], [25.6, 116], 16, 15.4)} fill={cloth} />}
      <path d="M36.4 107Q35.4 114 33 119" fill="none" stroke={bare ? skin[1] : cuff} strokeWidth="1.6" strokeLinecap="round" />
      <path d={limb([24, 126], [81, 113.6], 16.6, 13.6)} fill={bare ? skin[1] : cuff} />
      {fore([24, 126.4], [81, 114], 15)}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={digit([84, 109.6 + i * 3.2], [92, 107.4 + i * 3.3], [97.6 - i * 0.7, 110 + i * 3.4], 5, 4.2)} fill={s} stroke={skin[1]} strokeWidth="1" paintOrder="stroke" />
      ))}
      <path d="M79 108.4Q84 105.4 88.4 107V121.6Q84 121.6 80.4 119.6Z" fill={s} />
    </>
  );
  switch (arms) {
    case 'crossed':
      // One forearm goes behind the other and under the far upper arm; the front one's fingers lie round
      // the near upper arm (the owner, 24 December 2026: no loose flat hand, no stump).
      return (
        <g>
          <path d={limb([97, 126], [42, 110], 14, 12)} fill={bare ? skin[1] : cuff} />
          {over()}
        </g>
      );
    case 'shrug':
      return (
        <g>
          {/* Both forearms out from the elbows, the open hands palm up beside the shoulders */}
          {fore([hang ? 27 : 24, 134], [18, 108], 13)}
          <Hand pose="side" x={18} y={108} rotate={-60} scale={0.64} skin={skin} />
          {fore([hang ? 93 : 96, 134], [102, 108], 13)}
          <Hand pose="side" x={102} y={108} rotate={60} scale={0.64} skin={skin} mirror />
        </g>
      );
    case 'forehead':
      // With the sloping shoulders this arm is a Reach from the shoulder (see Bust).
      if (hang) return null;
      return (
        <g>
          {fore([22, 116], [10, 84], 14)}
          {fore([10, 84], [33, 52], 12)}
          {/* A flat hand across the forehead, fingers together, the back of the hand to us */}
          <Hand pose="side" x={34} y={51} rotate={80} scale={0.8} skin={skin} />
        </g>
      );
    case 'clutch':
      // The hand round the other upper arm, as the front arm of 'crossed'
      return over();
    case 'raised':
    default:
      return (
        <g>
          {fore([hang ? 25 : 16, 136], [hang ? 21 : 23, 104], 13)}
          {fore([hang ? 95 : 104, 136], [hang ? 99 : 97, 104], 13)}
          <Hand pose="open" x={hang ? 21 : 23} y={106} rotate={-6} scale={0.62} skin={skin} mirror />
          <Hand pose="open" x={hang ? 99 : 97} y={106} rotate={6} scale={0.62} skin={skin} />
        </g>
      );
  }
}

/** A plain round halo behind a picture, for use on coloured backgrounds (unit banners). */
export function Halo({ cx = 60, cy = 60, r = 52, color = PAL.white, opacity = 0.22 }: { cx?: number; cy?: number; r?: number; color?: string; opacity?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={color} opacity={opacity} />
    </g>
  );
}

/** A wall-calendar page with a 4 x 3 grid of days; `cell(i, cx, cy, r)` may draw a cell itself.
 *  The one of "morgen", "vandaag" and "tot morgen": the same calendar wherever a day is meant. */
export function CalPage({ x = 14, y = 22, w = 92, h = 80, cell }: {
  x?: number; y?: number; w?: number; h?: number;
  cell?: (i: number, cx: number, cy: number, r: number) => ReactNode | null;
}) {
  const cw = (w - 14) / 4;
  const ch = (h - 32) / 3;
  const r = Math.min(cw, ch) * 0.5;
  return (
    <g>
      <rect x={x} y={y + 5} width={w} height={h} rx="10" fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height={h} rx="10" fill={PAL.white} />
      <path d={`M${x} ${y + 10}A10 10 0 0 1 ${x + 10} ${y}H${x + w - 10}A10 10 0 0 1 ${x + w} ${y + 10}V${y + 22}H${x}Z`} fill={PAL.red} />
      <path d={`M${x + w * 0.7} ${y}H${x + w - 10}A10 10 0 0 1 ${x + w} ${y + 10}V${y + 22}H${x + w * 0.7}Z`} fill={PAL.redShade} opacity=".6" />
      <rect x={x + w * 0.24} y={y - 7} width="7" height="15" rx="3.5" fill={PAL.slate} />
      <rect x={x + w * 0.76 - 7} y={y - 7} width="7" height="15" rx="3.5" fill={PAL.slate} />
      {Array.from({ length: 12 }, (_, i) => {
        const cx = x + 7 + (i % 4) * cw + cw / 2;
        const cy = y + 27 + Math.floor(i / 4) * ch + ch / 2;
        const own = cell?.(i, cx, cy, r);
        return own ? <g key={i}>{own}</g> : <rect key={i} x={cx - cw * 0.3} y={cy - ch * 0.24} width={cw * 0.6} height={ch * 0.48} rx="2.5" fill={PAL.mist} />;
      })}
    </g>
  );
}
