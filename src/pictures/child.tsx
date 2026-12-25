import { useId, type ReactNode } from 'react';
import type { Emotion, Expr } from '../components/Faces';
import { krul, lokken, los } from '../components/Kop';
import { Gezicht } from './leven/kop';
import { Handje } from './leven/lijf';
import { toward } from './licht';
import { dark, tube, type Profile } from './leven/vorm';
import { HangArms, shoulderClip } from './bustBody';
import { BUST, Hand, PAL, SKIN, Shade, r1, type HandPose, type Pt } from './kit';

/**
 * Children in style B (5 December 2026, docs/tekenstijl.md "Kinderen"). Children have no cast
 * member, so every child in the word pictures comes from here: one head, one bust and one whole
 * figure, drawn the way the cast is drawn (the cast's own eyes under a lid crease, a nose line, calm
 * closed mouths, one shade on the right, no outlines, no blush), on child proportions: a rounder face
 * with a bigger skull and a small chin, the features a little lower, a short thin neck, narrow
 * sloping shoulders, and a head about a quarter of the height.
 *
 * The head is drawn in the cast's character box (120 x 140, the neck base at (60, 96), the eyes at
 * y 60), so a hat, a hand or a thermometer is placed at a child's head as at a cast head.
 *  - `age`: 'child' (school age), 'toddler' (a rounder face) or 'baby' (rounder still, a wisp of hair).
 *  - `hair`: 'short', 'bob' (with a straight fringe), 'curls' (close curls), 'tails' (two pigtails),
 *    'baby' (a wisp) or 'none'; `tone`: 'dark', 'brown', 'light', 'blond' or 'red'. Dark and brown
 *    hair have a lighter rim, so the head keeps its shape on the dark card.
 *  - The face: `expr` and `emotion` as the cast's (FACES); `mouth` 'o' (a burp, a yawn) or 'open'
 *    (coughing, calling); `look` moves the eyes; `lash` gives the fine lash line (a girl).
 */

export type ChildAge = 'child' | 'toddler' | 'baby';
export type ChildHair = 'short' | 'bob' | 'curls' | 'tails' | 'baby' | 'none';
export type HairTone = 'dark' | 'brown' | 'light' | 'blond' | 'red';

/** Hair: [fill, shade, brow], and a lighter rim in its own hue for the dark hair (as Jada's curls). */
const HAIR: Record<HairTone, { fill: string; shade: string; brow: string; rim?: string }> = {
  dark: { fill: '#2e201a', shade: '#21160f', brow: '#1e1512', rim: '#7a5a48' },
  brown: { fill: PAL.brown, shade: '#55311a', brow: '#4a2a16', rim: '#94633f' },
  light: { fill: PAL.cardDark, shade: '#7f5530', brow: '#6b4a2a' },
  blond: { fill: '#d6a548', shade: '#b8872c', brow: PAL.yellowDark },
  red: { fill: PAL.clayShade, shade: '#8f4329', brow: '#8f4329' },
};

/**
 * The head per age: half the width, the top of the skull, the chin, the face. A child's face is
 * nearly as wide as it is tall: a big skull, the eyes a little below the middle, a short lower face,
 * full cheeks and a small round chin. The head sits low on a short neck (`DROP`).
 */
const HEADS: Record<ChildAge, { h: number; top: number; chin: number; face: string }> = {
  child: {
    h: 19.4, top: 33.2, chin: 81,
    face: 'M40.6 57.6C40.4 42 48.6 33.2 60 33.2C71.4 33.2 79.4 42 79.2 54.6C79 57.6 78.2 59.4 78.5 62C78.9 66 77.8 70.4 75.6 73.8C72.4 78.8 68.4 81.4 64 81.4C57 81.4 48.8 78 44.4 71.6C41.8 67.6 40.6 62.6 40.6 57.6Z',
  },
  toddler: {
    h: 20.6, top: 32.4, chin: 79.6,
    face: 'M39.4 58C39.4 41.6 48 32.4 60 32.4C72 32.4 80.6 41.6 80.6 58C80.6 63 80 67.4 78.4 71C75.6 76.8 68.6 79.6 60 79.6C51.4 79.6 44.4 76.8 41.6 71C40 67.4 39.4 63 39.4 58Z',
  },
  baby: {
    h: 21.6, top: 31.6, chin: 79,
    face: 'M38.4 58.4C38.4 41.4 47.4 31.6 60 31.6C72.6 31.6 81.6 41.4 81.6 58.4C81.6 63.6 80.8 68.4 79 72C76 77.4 69 79 60 79C51 79 44 77.4 41 72C39.2 68.4 38.4 63.6 38.4 58.4Z',
  },
};
/** How far the whole head sits lower than its drawing, so the neck is short (the neck base stays at (60, 96)). */
const DROP = 8.6;
/** The cast's features drawn a little smaller on a child's face; the mouth a little higher. */
const FEAT = 0.88;
/** The lips per skin (SKIN's own order: a light and two dark ones). */
const lipOf = (skin: string) => (skin === SKIN.jada[0] ? '#54271d' : skin === SKIN.amina[0] ? '#7c3d33' : '#a45a4c');

const ln = (d: string, stroke: string, w: number, opacity?: number) => (
  <path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={opacity} />
);

/**
 * The hair of one style on a school child's head (half the width 19.4, the skull's top at 33.2; the other ages
 * stretch it): locks with a loose edge and the strands in them (25 December 2026, the owner: not built from
 * standard shapes). `back` lies behind the head, `front` over the forehead.
 */
const KRULLEN = (() => {
  let rand = '';
  for (let i = 0; i <= 26; i++) {
    const a = Math.PI * (0.8 + (1.4 * i) / 26);
    const uit = 1 + los(i + 3) * 0.05;
    const [x, y] = [60 + Math.cos(a) * 23.4 * uit, 54 + Math.sin(a) * 25.4 * uit];
    rand += i ? `A${r1(2.4 + los(i) * 0.7)} 2.6 0 0 1 ${r1(x)} ${r1(y)}` : `M${r1(x)} ${r1(y)}`;
  }
  let ring = '';
  for (let i = 1; i < 190; i++) {
    const [r, a] = [Math.sqrt(i / 190), i * 2.39996];
    const [x, y] = [60 + Math.cos(a) * 21.4 * r + los(i), 52 + Math.sin(a) * 23.4 * r + los(i + 9)];
    if (y > 45.6 + Math.abs(x - 60) ** 2 * 0.028 && Math.abs(x - 60) < 20.4) continue;
    if (((x - 60) / 22.4) ** 2 + ((y - 53) / 24) ** 2 > 1) continue;
    ring += krul(x, y, 1.5 + los(i + 5) * 0.45, los(i + 2) * 6.3);
  }
  return [`${rand}Z`, ring];
})();
const STAART = 'M42 46.6C37 41.6 29.6 43 27.8 50C26.4 56 28.6 63.6 34 68.4C33.4 64 34.4 62.6 36.8 60.4C39.8 57.6 41.6 54.4 42.6 51Z';

/** The front hair's outline per style. */
const VOOR: Partial<Record<ChildHair, string>> = {
  short: 'M41.4 58.6C40 55 38.8 50.4 39.2 46C39.6 40.8 41.6 36.4 45 33.6L44.4 31.4C46.4 31.6 47.6 31.2 49.4 30.4C52 29 54.4 28.6 56.4 28.8L57.6 27.2C59 28 60.4 28.6 62.4 28.6C66 28.4 69.8 29.6 72.6 31.6L75 31.4C75 32.8 75.6 33.8 76.6 35C79.8 38.8 81.2 43.8 80.9 49.6C80.8 53 80.2 55.8 79.2 58.4C78.8 55 78 51.8 76.4 49.2C75.2 47.4 73.8 46 72.2 45C72.8 47 72.6 48.6 72 50.2C70 48.8 68.2 47.2 66.6 45.2C66.8 47.2 66.4 49 65.4 50.8C62.8 49.4 60.4 47.4 58.6 45C58.6 47 58 48.8 56.8 50.4C54.6 49 52.8 47.4 51.4 45.4C51 48 49.6 50.2 47.4 51.8C46 50.8 45.4 49.8 45 48.6C43.4 51.4 42.2 54.8 41.4 58.6Z',
  bob: 'M39 66C36.6 46 44.6 29.8 60 29.8C75.6 29.8 83 44 81.2 65C80.6 57 78.6 51.4 75.4 47.4C70 50 61.6 49 56.4 43.8C52.8 48.6 47.4 50.8 43.8 51C41.6 55 40.2 60.4 39 66Z',
  tails: 'M40.2 59.6C37.6 44 45 30 60 30C75 30 82.4 44 79.8 59.6C79 53.6 76.6 48.6 72.8 46C68.4 44.6 63.6 42.8 60.4 39.6C56.8 43 51.6 44.8 47.2 46C43.4 48.6 41 53.6 40.2 59.6Z',
};

function Haar({ style, kleur: { fill, shade, rim }, deel }: { style: ChildHair; kleur: { fill: string; shade: string; rim?: string }; deel: 'back' | 'front' }) {
  const licht = toward(fill, [255, 240, 210], rim ? 0.36 : 0.3);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  /** The strands stay inside the hair (its outline is VOOR[style]). */
  const voor = VOOR[style];
  const plukken = (van: number[], naar: number[], n: number) => <g className="pic-fine">{lokken(van, naar, n, [shade, licht], 0.55)}</g>;
  if (deel === 'back') {
    if (style === 'bob') {
      return (
        <>
          <path d="M37.4 58C36.4 40 46 28.8 60 28.8C74.4 28.8 83.6 40 83 57C83.2 65 85 71.6 83 78.6C78.6 82.6 73 82 69.6 79H50.6C47.4 82 41 82.6 37.2 78.8C35 72 36.8 65.4 37.4 58Z" fill={shade} />
          {plukken([38.4, 56, 37.4, 64, 35.8, 72, 38.6, 79.4], [46, 60, 45, 68, 46, 76, 49.6, 79.4], 9)}
          {plukken([81.8, 56, 82, 64, 84.6, 72, 81.4, 79.6], [75, 60, 76, 68, 74, 76, 70.6, 79.4], 9)}
        </>
      );
    }
    if (style === 'curls') return <path d={KRULLEN[0]} fill={fill} />;
    if (style === 'tails') {
      return (
        <>
          {[undefined, 'translate(120 0) scale(-1 1)'].map((t) => (
            <g key={t ?? ''} transform={t}>
              <path d={STAART} fill={fill} />
              {plukken([41.4, 47.4, 36, 43, 29.4, 46, 28.8, 53], [42, 50.6, 39, 53.6, 35.6, 57, 34, 65.6], 8)}
              <path d="M39.6 44.8C41.6 45.6 43.4 47.4 43.6 49.6C43.4 51.4 42.4 52.6 41 53C39.4 50.6 38.8 47.6 39.6 44.8Z" fill={PAL.red} />
            </g>
          ))}
        </>
      );
    }
    return null;
  }
  switch (style) {
    case 'short':
      return (
        <>
          <clipPath id={id}><path d={voor} /></clipPath>
          <path d={voor} fill={fill} />
          <g clipPath={`url(#${id})`}>
          {/* The locks fall from the crown to the points of the fringe, some in the shade */}
          <path d="M53 30.4C49 35 47.4 41 47.4 51.8C46 50.8 45.4 49.8 45 48.6C45.4 41 47.6 34.6 53 30.4ZM56.4 30C56 36 57 42 60.6 47C59.4 46.2 58.8 45.6 58.6 45C58.6 47 58 48.8 56.8 50.4C54.6 44 54 36 56.4 30ZM60 30C63.6 34 67.6 39.6 68.6 47.2L66.6 45.2C66.8 47.2 66.4 49 65.4 50.8C65.8 42 63.6 35.6 60 30ZM64 29.6C71 33 76.6 40 77.4 50.8L72.2 45C72.8 47 72.6 48.6 72 50.2C72.6 42 69.8 34.6 64 29.6Z" fill={shade} opacity=".55" />
          {plukken([41.6, 57, 39.6, 47, 43, 36, 54, 30], [56.6, 49, 53.4, 43, 53.4, 36, 57, 30], 11)}
          {plukken([58, 45, 56.6, 41, 57, 35, 58, 30], [79.8, 56, 80, 46, 75, 35, 62, 29.6], 15)}
          </g>
        </>
      );
    case 'bob':
      return (
        <>
          <clipPath id={id}><path d={voor} /></clipPath>
          <path d={voor} fill={fill} />
          <g clipPath={`url(#${id})`}>
          {plukken([39.4, 64, 37.6, 48, 43, 34, 56, 30.4], [55.6, 43.8, 54.4, 39.4, 55, 34.6, 57, 30.4], 14)}
          {plukken([57, 44, 57.6, 39, 58, 34, 58, 30.4], [80.8, 63, 82, 46, 75.6, 32.6, 61, 30], 20)}
          </g>
        </>
      );
    case 'curls':
      return (
        <>
          <path d="M41 60C38 44 46 31 60 31C74 31 82 44 79 60C77.4 54.4 75.4 51 72.4 48.8A3 3 0 0 0 67.4 47A3 3 0 0 0 62 46A3 3 0 0 0 56.4 46.2A3 3 0 0 0 50.8 47.2A3 3 0 0 0 46.4 50C43.6 52.4 42 56 41 60Z" fill={fill} />
          {ln(KRULLEN[1], toward(shade, [0, 0, 0], 0.2), 1, 0.7)}
          <g className="pic-fine" transform="translate(-.4 -.5)">{ln(KRULLEN[1], licht, 0.6, 0.75)}</g>
        </>
      );
    case 'tails':
      return (
        <>
          <clipPath id={id}><path d={voor} /></clipPath>
          <path d={voor} fill={fill} />
          <g clipPath={`url(#${id})`}>
          {plukken([40.4, 57, 39.6, 46, 45, 34, 59.6, 30.6], [60, 39.6, 60, 36, 60, 33, 60, 30.6], 14)}
          {plukken([60.6, 39.6, 60.4, 36, 60.2, 33, 60.2, 30.6], [79.6, 57, 80.4, 46, 75, 34, 60.6, 30.6], 14)}
          {ln('M60.3 39.4V30.4', shade, 0.8)}
          </g>
        </>
      );
    case 'baby':
      return (
        <>
          {ln('M58 35.6C57 31.6 59.6 29 64 29.4C61.6 30.8 61.4 33 62 35.4', fill, 1.6)}
          {ln('M55 36C53.6 33.4 54.6 31 57.4 30M65 36C66 34 66.4 32.6 65.6 31', fill, 1)}
        </>
      );
    default:
      return null;
  }
}

export interface ChildLook {
  /** 'child' (school age, default), 'toddler' or 'baby'. */
  age?: ChildAge;
  /** Skin [base, shade], from SKIN. */
  skin?: [string, string];
  hair?: ChildHair;
  tone?: HairTone;
  /** The fine lash line over the eyes (a girl). */
  lash?: boolean;
  expr?: Expr;
  /** A clear feeling (sick, pain, sad, worried, rest ...) instead of the calm `expr`. */
  emotion?: Emotion;
  /** 'o': a round open mouth (a burp); 'open': a mouth a little open (coughing, calling). */
  mouth?: 'o' | 'open';
  /** Move the eyes (-1..1 each way). */
  look?: Pt;
  /** Features a little larger, for small pictures. */
  bold?: boolean;
  /** The blue cap of "de pet" (the lost boy of the hotel unit). */
  cap?: boolean;
  /** Draw the neck (default true). */
  neck?: boolean;
}

/** A child's head in the character box (120 x 140, the neck base at (60, 96)). */
export function ChildHeadArt({ age = 'child', skin = SKIN.bram, hair = 'short', tone = 'brown', lash = false, expr = 'pleased', emotion, mouth, look, bold = false, cap = false, neck = true }: ChildLook) {
  const { h, top, chin, face } = HEADS[age];
  const vlak = `kh${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [sk, sh] = skin;
  const hc = HAIR[tone];
  const rek = `translate(60 ${r1(top - 33.2)}) scale(${r1((h / 19.4) * 100) / 100} 1) translate(-60 0)`;
  const own = { brow: hc.brow, bw: age === 'baby' ? 1.2 : 1.8, iris: skin === SKIN.bram || skin === SKIN.henk ? '#4f7a96' : '#4a2d1a', lip: lipOf(sk), lash, child: true };
  const L = 60 - h;
  const R = 60 + h;
  const k = bold ? FEAT * 1.12 : FEAT;
  // The head is turned a little to the right: the features sit off the middle of the round face
  const feat = `translate(63.4 62.4) scale(${r1(k * 100) / 100}) translate(-63.6 -61.4)`;
  return (
    <g>
      {neck && age !== 'baby' && (
        <>
          {/* A short, thin neck */}
          <path d={`M53.8 ${r1(chin + DROP - 8)}H66.2V96H53.8Z`} fill={sk} />
          <path d={`M53.8 ${r1(chin + DROP - 8)}H66.2V${r1(chin + DROP + 3.4)}L53.8 ${r1(chin + DROP + 0.6)}Z`} fill={sh} />
        </>
      )}
      <g transform={`translate(0 ${DROP})`}>
        <g transform={rek}><Haar style={hair} kleur={hc} deel="back" /></g>
        {/* The ear on the near side (the other one is behind the turned head) */}
        <path d={`M${r1(L + 3)} 57.4C${r1(L - 1.4)} 55 ${r1(L - 4)} 58 ${r1(L - 3.4)} 62C${r1(L - 2.8)} 66 ${r1(L - 0.4)} 69 ${r1(L + 3.4)} 68.4Z`} fill={sk} />
        {ln(`M${r1(L - 0.8)} 60.4Q${r1(L - 1)} 63.6 ${r1(L + 1.2)} 65.4`, sh, 1.3)}
        {ln(`M${r1(L - 1.6)} 59.6C${r1(L - 0.4)} 58 ${r1(L + 1.6)} 58.2 ${r1(L + 2.4)} 59.6`, sh, 0.9, 0.7)}
        {/* The face and its one shade on the right */}
        <Shade color={sh} opacity={0.7} at={[R + 2.8, 62, 8.4, 28]}>
          <path d={face} fill={sk} />
        </Shade>
        {/* The cast's own way of drawing a face, a little smaller */}
        <g transform={feat}>
          <Gezicht own={own} skin={sk} expr={expr} emotion={emotion} mouth={mouth} gaze={look} />
        </g>
        {/* The hair over the forehead, and its soft shade on the skin */}
        {VOOR[hair] && (
          <>
            <clipPath id={vlak}><path d={face} /></clipPath>
            <g clipPath={`url(#${vlak})`}><path d={VOOR[hair]} transform={`${rek} translate(.6 1.8)`} fill={sh} opacity=".5" /></g>
          </>
        )}
        <g transform={rek}><Haar style={hair} kleur={hc} deel="front" /></g>
        {cap && <Cap h={h} top={top} />}
      </g>
    </g>
  );
}

const capCrown = (h: number, top: number) => {
  const L = 60 - h;
  const R = 60 + h;
  return `M${r1(L - 1.4)} 51Q${r1(L - 2)} ${r1(top - 4)} 60 ${r1(top - 4.4)}Q${r1(R + 2)} ${r1(top - 4)} ${r1(R + 1.4)} 51Z`;
};

/** The blue cap of "de pet": the crown with its seams and button, the bill to the front. */
function Cap({ h, top }: { h: number; top: number }) {
  const L = 60 - h;
  const R = 60 + h;
  return (
    <g>
      <path d={capCrown(h, top)} fill={PAL.blue} />
      <path d={`M${r1(R - 6)} ${r1(top - 2.6)}Q${r1(R + 2)} ${r1(top + 4)} ${r1(R + 1.4)} 51H${r1(R - 5.6)}Q${r1(R - 4.6)} ${r1(top + 8)} ${r1(R - 6)} ${r1(top - 2.6)}Z`} fill={PAL.blueShade} />
      {ln(`M58 ${r1(top - 4)}Q51 ${r1(top + 6)} 50.6 50.4M62 ${r1(top - 4)}Q69 ${r1(top + 6)} 69.4 50.4`, PAL.blueShade, 1.3)}
      <rect x="57.6" y={r1(top - 6.6)} width="4.8" height="2.8" rx="1" fill={PAL.blueShade} />
      {/* The bill, seen from the front: a band with its dark underside */}
      <path d={`M${r1(L - 4.6)} 50.6Q60 46.4 ${r1(R + 4.6)} 50.6Q${r1(R + 6.2)} 52.8 ${r1(R + 3.6)} 54.2Q60 51 ${r1(L - 3.6)} 54.2Q${r1(L - 6.2)} 52.8 ${r1(L - 4.6)} 50.6Z`} fill={PAL.blue} />
      <path d={`M${r1(L - 3.6)} 54.2Q60 51 ${r1(R + 3.6)} 54.2L${r1(R + 2.2)} 55.4Q60 52.8 ${r1(L - 2.2)} 55.4Z`} fill={PAL.navy} />
    </g>
  );
}

/** A child's head placed in a picture: its neck base at (x, y), `s` times the character box. */
export function ChildHead({ x, y, s = 0.5, rot = 0, flip = false, ...look }: ChildLook & { x: number; y: number; s?: number; rot?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''} scale(${flip ? -s : s} ${s}) translate(-60 -96)`}>
      <ChildHeadArt {...look} />
    </g>
  );
}

/** The cast's shoulders and hanging arms, narrowed to a child's (the cast's BUST is 101 wide; this is 75). */
const SMAL = 'translate(60 134) scale(.74 .95) translate(-60 -134)';

/**
 * A child as a head-and-shoulders bust, placed like the cast's `Bust`: (x, y) is the middle of the
 * bottom edge; at scale 1 it is 72 wide and about 111 tall. `shirt` is [colour, shade]; `rim` an
 * outline one step lighter for a dark shirt (as Henk's navy jacket).
 */
export function ChildBust({ x = 60, y = 110, scale = 0.6, flip = false, turn = x > 62 ? 'l' : 'r', shirt = [PAL.sky, PAL.skyShade], rim, lap, ...look }: ChildLook & {
  x?: number; y?: number; scale?: number; flip?: boolean; shirt?: [string, string]; rim?: string;
  /** Which way the head is turned on the card (default: to the middle). */
  turn?: 'l' | 'r';
  /** Crossed legs in front, in [colour, shade]: a child sitting on the floor (the bust's bottom edge is then at y + 5 × scale). */
  lap?: [string, string];
}) {
  const [c, cs] = shirt;
  const id = `kb${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [sk, sh] = look.skin ?? SKIN.bram;
  const narrow = look.age === 'toddler' || look.age === 'baby';
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${flip ? -scale : scale} ${scale}) translate(-60 -134)`}>
      {/* A toddler or baby has narrower shoulders: the head looks bigger against them */}
      <g transform={narrow ? 'translate(60 0) scale(0.84 1) translate(-60 0)' : undefined}>
        <g transform={SMAL}>
          {rim && <path d={BUST} fill="none" stroke={rim} strokeWidth="3" strokeLinejoin="round" />}
          <clipPath id={id}><path d={shoulderClip('hang', 'hang')} /></clipPath>
          <g clipPath={`url(#${id})`}>
            <path d={BUST} fill={c} />
            <path d="M80 94C88 104 88 120 87 134.2H96V94Z" fill={cs} opacity=".7" />
            {ln('M35 124C40 121.6 44 118 47 113.6M36 130.6C42 129 47.6 126 52 122M85.4 116.6C81 117.4 77 119.8 74 123.4M85 126C81.4 126.4 78.4 127.6 76 129.6', cs, 1.5, 0.75)}
            {ln('M40 104.6C45 103.4 48.4 101.6 51 99', '#ffffff', 2.6, 0.2)}
          </g>
          <HangArms who="stranger" trui={shirt} id={`${id}a`} left right />
        </g>
      </g>
      <g transform={(turn === 'l') !== flip ? 'translate(120 0) scale(-1 1)' : undefined}>
        {/* A baby has no neck: the head sits on the shoulders, not above them */}
        <g transform={look.age === 'baby' ? 'translate(60 105) scale(.94) translate(-60 -96)' : 'translate(60 97) scale(.93) translate(-60 -97)'}><ChildHeadArt {...look} /></g>
      </g>
      {/* The round neck of the T-shirt in front of the neck */}
      {look.age !== 'baby' && (
        <>
          <path d="M52.4 96.2Q60 101.6 67.6 96.2Z" fill={sh} />
          <path d="M53.4 96.2Q60 100 66.6 96.2V95H53.4Z" fill={sk} />
          {ln('M51.4 96.2Q60 103 68.6 96.2', c, 3.4)}
          {ln('M50.6 97.6Q60 105.4 69.4 97.6M52.8 95.6Q60 101 67.2 95.6', cs, 0.9)}
        </>
      )}
      {lap && (
        <>
          {/* Crossed legs: the knees out to the sides, the shins crossing in front, the soles in the middle */}
          <path d="M18.6 122.4Q11.4 124 12 131.4Q12.8 139 21 139H99Q107.2 139 108 131.4Q108.6 124 101.4 122.4Q86 119.4 60 121.4Q34 119.4 18.6 122.4Z" fill={lap[0]} />
          <path d="M101.4 122.4Q108.6 124 108 131.4Q107.2 139 99 139H84Q96 136 98.6 128.6Q99.6 124.6 96.4 121.4Z" fill={lap[1]} />
          {ln('M24 128Q42 133.6 58 133.4M96 128Q78 133.6 62 133.4', lap[1], 2)}
          <path d="M49.4 132.4H58.6Q60 132.6 60 134.4V139H49.4Q47.6 139 47.6 136.4Q47.6 132.6 49.4 132.4ZM70.6 132.4H61.4Q60 132.6 60 134.4V139H70.6Q72.4 139 72.4 136.4Q72.4 132.6 70.6 132.4Z" fill={PAL.slate} />
        </>
      )}
    </g>
  );
}

/** One arm of a `Child`: the elbow and the hand, in the child's own units (see Child). */
export type ChildArm = [Pt, Pt];

/** The body per age, in the figure's units (the ground at 0, up negative). */
const BODY = {
  child: { neck: -44.6, sh: -42.8, hip: -23.6, knee: -12.6, sw: 8, bw: 7.2, leg: [6.6, 5.4, 4.6], arm: [4.8, 4, 3.4], upper: 9.2, fore: 8.4 },
  toddler: { neck: -34.4, sh: -32.8, hip: -16.6, knee: -9.2, sw: 8, bw: 8.8, leg: [6.8, 5.8, 5.2], arm: [5, 4.4, 3.8], upper: 7.2, fore: 6.4 },
} as const;

/**
 * A whole child, standing, walking or sitting (style B, 5 December 2026), like the cast's `Figure`
 * on child proportions: the head above (ChildHeadArt) about a quarter of the height, a short torso,
 * tapered arms and legs (`limb`), small shoes with a sole. (x, y) is the ground between the feet; at
 * s = 1 a 'child' is about 64 tall and a 'toddler' about 54; it faces right (`left` mirrors the body,
 * the light stays on the top left). `step` is the stride (0 standing, 1 running); `sit` sits it on
 * the floor, the legs out to the right; `sit="front"` sits it on a chair, a bench or a toilet seen
 * from the front (the knees towards us, the shins hanging down, the shoes from the front; (x, y) is
 * then the floor under its feet and the seat is about 10 (a toddler) or 13 (a child) above it);
 * `sit="side"` sits it on such a seat seen from the side, facing right.
 *
 * `near` and `far` replace the hanging arms (elbow and hand, in the child's units; the shoulders are
 * at (±6.2, sh + 2.6): -40.2 for a child, -30.2 for a toddler; sitting on the floor 18 or 11
 * lower, on a seat 7.4 or 3.8 lower). `children` are
 * drawn between the body and the near arm (a ball in the arms); `wrapNear` wraps the near arm (and
 * what it holds) in a `Move` for the intro card; `lean` bends the upper body forward at the hips
 * (`children` and the arms go with it). Clothes: `top` [colour, shade] with `sleeves`
 * 'long' or 'short', `legs` [colour, shade] (trousers), `dungarees` (a bib and straps in the legs'
 * colour), `coat` (a zipped coat with pocket flaps and a band at the hem: the lost boy), `shoes`.
 */
/** A path whose numbers are rounded to a tenth. */
const at = (t: TemplateStringsArray, ...n: number[]) => t.reduce((d, x, i) => d + r1(n[i - 1]!) + x);
/** The sole of a child's trainers. */
const ZOOL = '#e8ebec';
/** The creases a sleeve or a trouser leg has at its bend: they fan out from the inside of the joint. */
const kreukels = ([a, b, c]: [Pt, Pt, Pt], w: number) => {
  const naar = (p: Pt): Pt => { const l = Math.hypot(p[0] - b[0], p[1] - b[1]) || 1; return [(p[0] - b[0]) / l, (p[1] - b[1]) / l]; };
  const [u, v] = [naar(a), naar(c)];
  const m = Math.hypot(u[0] + v[0], u[1] + v[1]);
  const n: Pt = m > 0.12 ? [(u[0] + v[0]) / m, (u[1] + v[1]) / m] : [-u[1], u[0]];
  const p = (k: number, i: number, j: number): Pt => [b[0] + (n[0] * k + u[0] * i + v[0] * j) * w, b[1] + (n[1] * k + u[1] * i + v[1] * j) * w];
  return [[0.5, 0], [0.06, 0], [0, 0.5]].map(([i, j]) => {
    const [s, q, e] = [p(0.44, i! * 0.3, j! * 0.3), p(0.16, i! * 0.7, j! * 0.7), p(-0.16, i!, j!)];
    return at`M${s[0]} ${s[1]}Q${q[0]} ${q[1]} ${e[0]} ${e[1]}`;
  }).join('');
};

export function Child({ x, y, s = 1, age = 'child', step = 0, sit = false, lean = 0, left = false, near, far, nearHand, farHand, top = [PAL.sky, PAL.skyShade], sleeves = 'long', legs = [PAL.navy, PAL.navyShade], dungarees = false, coat = false, shoes = PAL.slate, wrapNear, children, ...look }: ChildLook & {
  x: number; y: number; s?: number; age?: 'child' | 'toddler'; step?: number; sit?: boolean | 'front' | 'side';
  /** Bend the upper body forward about the hips, in degrees (over a bucket, coughing). */
  lean?: number; left?: boolean;
  near?: ChildArm; far?: ChildArm;
  /** A kit hand pose at the wrist instead of the small mitten (an open hand that waves). */
  nearHand?: HandPose; farHand?: HandPose; top?: [string, string]; sleeves?: 'long' | 'short'; legs?: [string, string];
  dungarees?: boolean; coat?: boolean; shoes?: string; wrapNear?: (arm: ReactNode) => ReactNode; children?: ReactNode;
}) {
  const B = BODY[age];
  const [sk, skShade] = look.skin ?? SKIN.bram;
  const [c, cs] = top;
  const [lc, ls] = legs;
  // Sitting on the floor: the hips on the floor. On a seat, seen from the front: the hips at the seat,
  // the knees towards us, the shins hanging down to the feet.
  const front = sit === 'front';
  // On a seat from the side: the thighs forward, the shins down.
  const side = sit === 'side';
  const shin = -3.6 - B.knee;
  const dy = front || side ? -3.6 - shin - 3.6 - B.hip : sit ? -B.hip - 5.6 : 0;
  const neckY = B.neck + dy;
  const shY = B.sh + dy;
  const hipY = B.hip + dy;
  const st = step;

  // Legs: hip, knee, ankle
  // Sitting, the legs come out in front of the body to the right, flat on the floor
  const lk = age === 'toddler' ? 0.8 : 1;
  const nearLeg: Pt[] = front
    ? [[3.4, hipY + 2.6], [3.4, hipY + 3.6], [3.6, -3.6]]
    : side
    ? [[1, hipY + 0.6], [11, hipY + 1], [11.6, -3.6]]
    : sit
    ? [[1.6, hipY + 1.4], [1.6 + 11 * lk, -4.6], [1.6 + 21 * lk, -3.6]]
    : [[2.8, hipY], [2.8 + 5 * st, B.knee + Math.abs(st) * 1.2], [2.8 + 10 * st, -3.6]];
  const farLeg: Pt[] = front
    ? [[-3.4, hipY + 2.6], [-3.4, hipY + 3.6], [-3.6, -3.6]]
    : side
    ? [[-1, hipY], [8.6, hipY + 0.6], [8.8, -4]]
    : sit
    ? [[-1.4, hipY + 0.4], [-1.4 + 11 * lk, -6.4], [-1.4 + 21 * lk, -5.8]]
    : [[-2.8, hipY], [-3.6 - 4 * st, B.knee + 0.4], [-3.8 - 9 * st, -3.6 - 1.8 * st]];
  const at3 = (p: Pt[]) => [p[0], p[1], p[2]] as [Pt, Pt, Pt];
  const legW: Profile = [[0, B.leg[0] * 1.04], [0.25, B.leg[0]], [0.5, B.leg[1]], [0.7, B.leg[1]], [1, B.leg[2] * 1.06]];
  const armW: Profile = [[0, B.arm[0]], [0.18, B.arm[0] * 1.08], [0.48, B.arm[1]], [0.64, B.arm[1] * 1.04], [1, B.arm[2]]];
  const leg = (p: Pt[], fill: string) => (
    <>
      <path d={tube(at3(p), legW, { round: true, calf: 0.4 })} fill={fill} />
      <path d={tube(at3(p), legW, { from: dark(at3(p))[0], to: dark(at3(p))[1], t0: 0.1 })} fill={ls} opacity=".6" />
      {/* Trousers have creases and a hem, bare legs do not */}
      {lc !== sk && ln(kreukels(at3(p), B.leg[1]), ls, 0.55, 0.9)}
      {lc !== sk && <path d={tube(at3(p), legW, { t0: 0.93 })} fill={ls} opacity=".55" />}
    </>
  );
  /** A small shoe, heel at the ankle, toe forward; `tip` turns it about the ankle. From the front: a round toe cap. */
  const shoe = ([ax, ay]: Pt, tip: number, fill: string) => front ? (
    <g>
      <path d={at`M${ax - 2.7} ${ay - 2}C${ax - 3.4} ${ay - 0.6} ${ax - 3.5} ${ay + 1} ${ax - 3.2} ${ay + 2.2}H${ax + 3.2}C${ax + 3.5} ${ay + 1} ${ax + 3.4} ${ay - 0.6} ${ax + 2.7} ${ay - 2}Z`} fill={fill} />
      <path d={at`M${ax - 3.3} ${ay + 1.7}Q${ax} ${ay + 0.7} ${ax + 3.3} ${ay + 1.7}Q${ax + 3.7} ${ay + 3} ${ax + 2.9} ${ay + 3.6}H${ax - 2.9}Q${ax - 3.7} ${ay + 3} ${ax - 3.3} ${ay + 1.7}Z`} fill={ZOOL} />
      {ln(at`M${ax - 1.5} ${ay - 1.2}L${ax + 1.5} ${ay - 0.6}M${ax + 1.5} ${ay - 1.2}L${ax - 1.5} ${ay - 0.6}M${ax - 1.7} ${ay + 0.2}H${ax + 1.7}`, '#ffffff', 0.5, 0.85)}
    </g>
  ) : (
    <g transform={tip ? `rotate(${r1(tip)} ${r1(ax)} ${r1(ay)})` : undefined}>
      <path d={at`M${ax - 2.7} ${ay - 2.4}C${ax - 3} ${ay - 0.6} ${ax - 3.2} ${ay + 1} ${ax - 3} ${ay + 2.4}H${ax + 6.6}C${ax + 6.9} ${ay + 0.8} ${ax + 5.6} ${ay - 0.2} ${ax + 3.8} ${ay - 0.6}C${ax + 2.6} ${ay - 0.9} ${ax + 2.1} ${ay - 1.8} ${ax + 1.8} ${ay - 2.6}Z`} fill={fill} />
      <path d={at`M${ax - 3.1} ${ay + 1.5}C${ax} ${ay + 1.9} ${ax + 4} ${ay + 1.9} ${ax + 6.6} ${ay + 1.1}Q${ax + 7.4} ${ay + 2.6} ${ax + 6.4} ${ay + 3.4}H${ax - 2.8}Q${ax - 3.6} ${ay + 2.6} ${ax - 3.1} ${ay + 1.5}Z`} fill={ZOOL} />
      {ln(at`M${ax + 1.2} ${ay - 1.1}L${ax + 2.5} ${ay - 1.7}M${ax + 2} ${ay - 0.2}L${ax + 3.4} ${ay - 0.9}`, '#ffffff', 0.6, 0.9)}
      {ln(at`M${ax + 4.9} ${ay + 1.4}Q${ax + 4.5} ${ay + 0.4} ${ax + 5.1} ${ay - 0.1}M${ax - 1.9} ${ay + 1.4}Q${ax - 1.3} ${ay - 0.4} ${ax - 1.8} ${ay - 2}`, '#0c1218', 0.45, 0.4)}
    </g>
  );

  const shoulderN: Pt = [6.2, shY + 2.6];
  const shoulderF: Pt = [-6.2, shY + 2.6];
  const hang = (side: number): ChildArm => [[side * 8 + 0.8 * st, shY + 2.6 + B.upper], [side * 8.4 + 1.6 * st, shY + 2.6 + B.upper + B.fore]];
  const nearArm = near ?? hang(1);
  const farArm = far ?? hang(-1);
  const arm = ([e, hnd]: ChildArm, back: boolean) => {
    const shoulder = back ? shoulderF : shoulderN;
    const pose = back ? farHand : nearHand;
    const cloth = back ? cs : c;
    const joints: [Pt, Pt, Pt] = [shoulder, e, hnd];
    const [d0, d1] = dark(joints);
    const short = sleeves === 'short';
    return (
      <>
        <path d={tube(joints, armW, { round: true })} fill={short ? (back ? skShade : sk) : cloth} />
        <path d={tube(joints, armW, { from: d0, to: d1, t0: 0.12 })} fill={short ? skShade : cs} opacity=".6" />
        {short && <path d={tube(joints, armW.map(([t, w]) => [t, w + 0.8]), { round: true, t1: 0.36 })} fill={cloth} />}
        {!short && ln(kreukels(joints, B.arm[1]), back ? toward(cs, [0, 0, 0], 0.2) : cs, 0.55, 0.95)}
        {!short && <path d={tube(joints, armW, { t0: 0.9 })} fill={cs} opacity={back ? 0.6 : 1} />}
        {/* The hand: a small one along the forearm, or a kit hand */}
        {pose ? (
          <Hand pose={pose} x={r1(hnd[0])} y={r1(hnd[1])} rotate={r1((Math.atan2(hnd[1] - e[1], hnd[0] - e[0]) * 180) / Math.PI + 90)} scale={age === 'toddler' ? 0.15 : 0.17} skin={back ? [skShade, skShade] : look.skin ?? SKIN.bram} />
        ) : (
          <g transform={`translate(${r1(hnd[0])} ${r1(hnd[1])}) scale(.72)`}>
            <Handje at={[0, 0]} dir={r1((Math.atan2(hnd[1] - e[1], hnd[0] - e[0]) * 180) / Math.PI - 90)} skin={back ? skShade : sk} shade={skShade} />
          </g>
        )}
      </>
    );
  };

  const sw = B.sw;
  const bw = B.bw;
  const by = coat ? hipY + 4.4 : hipY + 1.6;
  // The torso: small sloping shoulders, a little wider at the belly for a toddler, small corners
  const torso = `M-3.4 ${r1(shY - 2.2)}L${r1(-sw + 1)} ${r1(shY)}Q${r1(-sw - 0.6)} ${r1(shY + 0.6)} ${r1(-sw - 0.4)} ${r1(shY + 2.6)}Q${r1(-bw + 1)} ${r1((shY + by) / 2)} ${r1(-bw)} ${r1(by - 1.6)}Q${r1(-bw)} ${r1(by)} ${r1(-bw + 1.6)} ${r1(by)}H${r1(bw - 1.6)}Q${r1(bw)} ${r1(by)} ${r1(bw)} ${r1(by - 1.6)}Q${r1(bw - 0.4)} ${r1((shY + by) / 2)} ${r1(sw + 0.4)} ${r1(shY + 2.6)}Q${r1(sw + 0.6)} ${r1(shY + 0.6)} ${r1(sw - 1)} ${r1(shY)}L3.4 ${r1(shY - 2.2)}Z`;
  const torsoShade = `M${r1(sw - 2.6)} ${r1(shY - 0.2)}L${r1(sw - 1)} ${r1(shY)}Q${r1(sw + 0.6)} ${r1(shY + 0.6)} ${r1(sw + 0.4)} ${r1(shY + 2.6)}L${r1(bw)} ${r1(by - 1.6)}Q${r1(bw)} ${r1(by)} ${r1(bw - 1.6)} ${r1(by)}H${r1(bw - 3.4)}Z`;
  const head = (
    <g transform={`translate(0 ${r1(neckY)}) scale(${age === 'toddler' ? 0.272 : 0.255}) translate(-60 -96)`}>
      <ChildHeadArt bold {...look} age={age} />
    </g>
  );
  const nearArt = arm(nearArm, false);
  const legsArt = front ? (
    <>
      {/* The thighs towards us: a short band at the seat; the shins hang down */}
      {leg(farLeg, ls)}
      {shoe(farLeg[2], 0, shoes)}
      {leg(nearLeg, lc)}
      {shoe(nearLeg[2], 0, shoes)}
      <path d={`M${r1(-bw)} ${r1(hipY - 1)}H${r1(bw)}V${r1(hipY + 3)}Q${r1(bw)} ${r1(hipY + 5)} ${r1(bw - 2)} ${r1(hipY + 5)}H${r1(-bw + 2)}Q${r1(-bw)} ${r1(hipY + 5)} ${r1(-bw)} ${r1(hipY + 3)}Z`} fill={lc} />
      <path d={`M0 ${r1(hipY + 1)}V${r1(hipY + 5)}`} stroke={ls} strokeWidth="1.2" />
    </>
  ) : (
    <>
      {leg(farLeg, ls)}
      {shoe(farLeg[2], sit && !side ? -84 : -16 * st, shoes)}
      {leg(nearLeg, lc)}
      {shoe(nearLeg[2], sit && !side ? -80 : 0, shoes)}
    </>
  );
  // Leaning: the upper body turns about the hips (`lean` degrees forward); the legs stay
  const bend = lean ? `rotate(${lean} 0 ${r1(hipY)})` : undefined;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${left ? -s : s} ${s})`}>
      <g transform={bend}>{arm(farArm, true)}</g>
      {(!sit || front) && legsArt}
      {/* The trousers' seat over the hips */}
      <path d={`M${r1(-bw + 0.6)} ${r1(hipY - 2.6)}H${r1(bw - 0.6)}L${r1(bw - 1.4)} ${r1(hipY + 2.4)}Q${r1(bw - 2)} ${r1(hipY + 3.4)} ${r1(bw - 3.4)} ${r1(hipY + 3.4)}H${r1(-bw + 3.4)}Q${r1(-bw + 2)} ${r1(hipY + 3.4)} ${r1(-bw + 1.4)} ${r1(hipY + 2.4)}Z`} fill={lc} />
      <g transform={bend}>
        <path d={torso} fill={c} />
        <path d={torsoShade} fill={cs} opacity=".55" />
        {/* The cloth: folds from the armpits and above the hem, the ribbed hem and neck */}
        {ln(at`M${-sw + 1.4} ${shY + 6.4}Q${-sw + 3.4} ${shY + 8} ${-sw + 5.4} ${shY + 7.6}M${sw - 1.4} ${shY + 7}Q${sw - 3.6} ${shY + 9} ${sw - 6} ${shY + 8.6}M${-bw + 0.8} ${by - 6}Q${-bw + 3.6} ${by - 3.8} ${-bw + 6.6} ${by - 4.2}M${bw - 0.8} ${by - 5}Q${bw - 3.4} ${by - 3} ${bw - 6.4} ${by - 3.4}M${bw - 1} ${by - 8.6}Q${bw - 3} ${by - 7.4} ${bw - 4.6} ${by - 7.6}`, cs, 0.6, 0.9)}
        {!coat && !dungarees && ln(at`M${-bw + 0.4} ${by - 1.5}Q0 ${by - 0.5} ${bw - 0.4} ${by - 1.5}`, cs, 0.6, 0.9)}
        {!coat && ln(at`M-3.5 ${shY - 1.9}Q0 ${shY + 2} 3.5 ${shY - 1.9}`, cs, 1.3)}
      </g>
      {sit && !front && legsArt}
      <g transform={bend}>
        {dungarees && (
          <>
            {/* The bib, the straps and their buttons */}
            <path d={`M-5.2 ${r1(shY + 6.4)}H5.2V${r1(by)}H-5.2Z`} fill={lc} />
            {ln(`M-5.6 ${r1(shY + 0.4)}L-4.6 ${r1(shY + 6.8)}M5.6 ${r1(shY + 0.4)}L4.6 ${r1(shY + 6.8)}`, lc, 1.8)}
            <rect x="-5.6" y={r1(shY + 5.6)} width="2" height="2" rx=".5" fill={PAL.brass} />
            <rect x="3.6" y={r1(shY + 5.6)} width="2" height="2" rx=".5" fill={PAL.brass} />
            <path d={`M${r1(-bw)} ${r1(by - 2.6)}H${r1(bw)}V${r1(by - 1.6)}Q${r1(bw)} ${r1(by)} ${r1(bw - 1.6)} ${r1(by)}H${r1(-bw + 1.6)}Q${r1(-bw)} ${r1(by)} ${r1(-bw)} ${r1(by - 1.6)}Z`} fill={lc} />
          </>
        )}
        {coat && (
          <>
            {/* The coat: the zip, two pocket flaps, a band at the hem, a stand-up collar */}
            {ln(`M0 ${r1(shY + 1)}V${r1(by - 0.4)}`, cs, 1.2)}
            {ln(`M${r1(-bw + 1.6)} ${r1(by - 7.6)}H-2.4M2.4 ${r1(by - 7.6)}H${r1(bw - 1.6)}`, cs, 1.5)}
            <path d={`M${r1(-bw)} ${r1(by - 2.6)}H${r1(bw)}V${r1(by - 1.6)}Q${r1(bw)} ${r1(by)} ${r1(bw - 1.6)} ${r1(by)}H${r1(-bw + 1.6)}Q${r1(-bw)} ${r1(by)} ${r1(-bw)} ${r1(by - 1.6)}Z`} fill={cs} />
            <path d={`M-4.6 ${r1(shY - 0.8)}Q0 ${r1(shY + 1.8)} 4.6 ${r1(shY - 0.8)}L4 ${r1(shY - 2.6)}Q0 ${r1(shY - 0.8)} -4 ${r1(shY - 2.6)}Z`} fill={cs} />
          </>
        )}
        {head}
        {children}
        {wrapNear ? wrapNear(nearArt) : nearArt}
      </g>
    </g>
  );
}

/**
 * The lost boy of the unit "Recreatie en evenementen" (u.recreation): a school child in a red coat
 * (the coat of "de jas") and the blue cap (the cap of "de pet"), the same boy in "de meetlat",
 * "verdwaald", "omroepen" and "het ontmoetingspunt". (x, y) is the ground between his feet; at s = 1
 * he is about 66 tall. `sad` (lost), `look` turns his eyes, `reach` puts his near (right) hand there
 * (his own units; the shoulder at (7, -41.2)).
 */
export function LostBoy({ x, y, s = 1, sad = false, look, reach }: { x: number; y: number; s?: number; sad?: boolean; look?: Pt; reach?: Pt }) {
  const near: ChildArm | undefined = reach
    ? [[(7 + reach[0]) / 2 + 2, (-41.2 + reach[1]) / 2 + 2.6], reach]
    : undefined;
  return (
    <Child
      x={x} y={y} s={s} age="child" skin={SKIN.amina} hair="short" tone="dark" cap
      top={[PAL.red, PAL.redShade]} coat legs={[PAL.slate, PAL.slateDark]} shoes={PAL.slateDark}
      expr="neutral" emotion={sad ? 'worried' : undefined} look={look} near={near}
    />
  );
}
