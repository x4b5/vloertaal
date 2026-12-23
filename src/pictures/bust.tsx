import { useId, type ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';
import type { Expr } from '../components/Faces';
import { BustBody, CAST_SIZE } from './bustBody';
import { Kop, type Gevoel } from './leven/kop';
import { Arm, Been, Hoofd, Romp, SHOULDERS, SIDE_ON, Schoen, armLength, isRaised, isSide, shoulderTo } from './leven/lijf';
import { BUST, PAL, SKIN, r1, type Pt } from './kit';

export { BUST_HANG, type Reach } from './bustBody';

/**
 * A cast member as a head-and-shoulders bust, exactly the cast's own head. (x, y) is the middle
 * of the bottom edge; at scale 1 the bust is 101 wide and 111 tall (style B: broad shoulders), so use
 * scale 0.4-0.75.
 * For pictures about feelings: `emotion` gives a clear (still calm, adult) face, `tilt` tilts
 * the head (degrees, + is clockwise) and `arms` adds body language (see BustArms).
 */
export function Bust({ expr = 'neutral', emotion, talk, ...body }: Omit<Parameters<typeof BustBody>[0], 'kop'> & {
  expr?: Expr;
  /** A clear feeling instead of the calm `expr`. */
  emotion?: Gevoel;
  /** Mouth a little open, mid-word. */
  talk?: boolean;
  squint?: boolean;
  /** Features a little larger and bolder, for small pictures. */
  bold?: boolean;
}) {
  return <BustBody {...body} kop={(look) => <Kop who={body.who} expr={expr} emotion={emotion} talk={talk} collar look={look} />} />;
}

/**
 * A stranger, not one of the cast (style B, 2 December 2026): a grown man in a dark suit, a white
 * shirt and a tie, with an adult head (straight cheeks, a narrow chin, ears, short dark hair with a
 * lighter rim for the dark card) but no face: he is nobody we know (the middleman, the bailiff).
 * Drawn in the character box (120 x 140, the neck base at (60, 96)), like the cast's own head.
 */
function StrangerHead() {
  const [skin, shade] = SKIN.henk;
  return (
    <g>
      <rect x="54" y="78" width="12" height="18" fill={shade} />
      <ellipse cx="42.6" cy="62" rx="3.4" ry="5.2" fill={shade} />
      <ellipse cx="77.4" cy="62" rx="3.4" ry="5.2" fill={shade} />
      <path d="M42.6 56C42.6 41 50 34 60 34C70 34 77.4 41 77.4 56V66C77.4 76 70.4 83.6 60 86C49.6 83.6 42.6 76 42.6 66Z" fill={skin} />
      <path d="M70 37.6C74.6 41.6 77.4 47.8 77.4 56V66C77.4 76 70.4 83.6 60 86C66.6 82 70.4 75 70.4 66V56C70.4 48 70.6 42 70 37.6Z" fill={shade} opacity=".7" />
      <path d="M41.6 58C40.6 40 48 30.4 60 30.4C72 30.4 79.4 40 78.4 58L76.8 58.4C76.2 49 72.8 44 66.6 42.8Q60 41.6 53.4 42.8C47.2 44 43.8 49 43.2 58.4Z" fill="#33261f" stroke="#6b5446" strokeWidth="2.4" paintOrder="stroke" strokeLinejoin="round" />
    </g>
  );
}

/** The stranger's suit on the cast's shoulders (BUST), in the character box. */
function strangerTorso(id: string) {
  return (
    <>
      {/* The dark suit's rim, one step lighter, so it reads on the dark card (as Henk's navy) */}
      <path d={BUST} fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.6" strokeLinejoin="round" />
      <defs>
        <clipPath id={id}><path d={BUST} /></clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <path d={BUST} fill={PAL.slate} />
        <path d="M90.2 98.8Q107.1 102.9 109 116.5L110.5 134H92.4Z" fill={PAL.slateDark} />
        <path d="M49 92.8L60 114L71 92.8Z" fill={PAL.white} />
        <path d="M58 95.4H62L63.4 113L60 117.6L56.6 113Z" fill={PAL.red} />
        <path d="M48.1 92.8L58.4 116L52.6 118.4L40.6 97.6ZM71.9 92.8L61.6 116L67.4 118.4L79.4 97.6Z" fill={PAL.slateDark} />
      </g>
    </>
  );
}

/** The stranger as a bust, placed like `Bust` ((x, y) the middle of the bottom edge). */
export function StrangerBust({ x = 60, y = 110, scale = 0.7, flip = false }: { x?: number; y?: number; scale?: number; flip?: boolean }) {
  const id = `sb-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${flip ? -scale : scale} ${scale}) translate(-60 -134)`}>
      {strangerTorso(id)}
      <StrangerHead />
    </g>
  );
}

type Joint = [number, number];
/** One arm of a `Figure`: the elbow and the hand, in the figure's own units (see Figure). */
export type FigureArm = [Joint, Joint];

/** The clothes of the cast on a whole figure, as on their bust: [top, top shade, sleeve, back sleeve, trousers, trousers shade]. */
export type FigureClothes = [string, string, string, string, string, string];
const FIG_CLOTHES: Record<CharacterId | 'stranger', FigureClothes> = {
  bram: [PAL.orange, PAL.orangeShade, PAL.blue, PAL.blueShade, PAL.navy, PAL.navyShade],
  amina: [PAL.green, PAL.greenShade, PAL.green, PAL.greenShade, PAL.navyLight, PAL.navy],
  henk: [PAL.navy, PAL.navyShade, PAL.navyLight, PAL.navyShade, PAL.steelDark, PAL.slate],
  jada: [PAL.yellow, PAL.yellowShade, PAL.yellow, PAL.yellowShade, PAL.blue, PAL.blueShade],
  stranger: [PAL.slate, PAL.slateDark, PAL.slate, PAL.slateDark, PAL.slateDark, '#1b2329'],
};

/**
 * A cast member as a whole figure, standing or walking (style B, 2 December 2026): adult
 * proportions (the head about a sixth of the height), the cast's own head, tapered limbs
 * (`limb`) and their own clothes (Bram's hi-vis vest over the blue shirt, Amina's fleece, Henk's
 * navy jacket with its silver band and its lighter rim, Jada's T-shirt and dungarees), work shoes
 * with a sole. No pill shapes: the torso has small corners, an arm or a leg is thicker at the top.
 *
 * (x, y) is the ground between the feet; at s = 1 the figure is about 98 tall and faces right
 * (`left` mirrors it). `step` is the stride (0 standing, 1 a full step). `near` and `far` replace
 * the hanging arms (elbow and hand, in the figure's units: the ground at 0, up negative, forward
 * positive; the shoulders are at (±10, -73)). `children` are drawn in the same units between the
 * body and the near arm, so a carried box sits in the hands.
 */
export function Figure({ who, x, y, s = 1, step = 0.7, left = false, near, far, expr = 'pleased', gaze = [1, 0], clothes, wear, head, headSize = 0.32, hand = true, children }: {
  /** A cast member, or 'stranger' (the man in the suit of StrangerBust, without a face). */
  who: CharacterId | 'stranger'; x: number; y: number; s?: number; step?: number; left?: boolean;
  near?: FigureArm; far?: FigureArm; expr?: Expr; gaze?: [number, number]; children?: ReactNode;
  /** Other clothes than their own (a uniform, a tunic), as a row of FIG_CLOTHES, with `wear` drawn on the torso. */
  clothes?: FigureClothes; wear?: ReactNode;
  /** Another head than the cast's (a cap on it, eyes closed), in the character box (neck base at (60, 96)); `headSize` is its scale. */
  head?: ReactNode; headSize?: number;
  /** Off: the near arm ends at the cuff, for a hand of the kit drawn there. */
  hand?: boolean;
}) {
  const skin = SKIN[who === 'stranger' ? 'henk' : who];
  const [top, topShade, sleeve, backSleeve, legs, legsShade] = clothes ?? FIG_CLOTHES[who];
  // Whose own clothes these are: nobody's when others are given
  const own = clothes ? undefined : who;
  const st = step;
  // Standing (a small step), the weight is on the front leg: the hips go over it, the shoulders tilt the
  // other way and the back knee is loose. Walking, the arms swing against the legs.
  const rest = Math.max(0, 1 - st / 0.6);
  const hx = 1.6 * rest;
  const nearLeg: [Pt, Pt, Pt] = [[-2 + 3.4 * rest + hx, -46], [3.4 + 5.8 * st, -24.4], [3 + 12 * st, -4.6]];
  const farLeg: [Pt, Pt, Pt] = [[1.6 - 5.2 * rest + hx, -46], [-1.6 - 3 * st - 1.4 * rest, -25], [-3 - 12 * st - 2.6 * rest, -4.6 - 2.4 * st]];
  const side = isSide(near, far);
  const [nearX, farX] = side ? SHOULDERS.side : SHOULDERS.front;
  const nearS = shoulderTo([nearX, -71], near?.[1] ?? [nearX, -47]);
  const farS = shoulderTo([farX, -71.6], far?.[1] ?? [farX, -47]);
  const nearArm = armLength(nearS, near ?? [[12.8 + 1.4 * st, -59.4], [12 + 6 * st, -47.6]]);
  const farArm = armLength(farS, far ?? [[-13.4 - 1 * st, -59.8], [-11.4 - 4.6 * st, -48]]);
  const nearUp = !side && isRaised(nearS, nearArm);
  const farUp = !side && isRaised(farS, farArm);
  const nearArt = <Arm joints={[nearS, ...nearArm]} cloth={sleeve} shade={own === 'bram' ? PAL.blueShade : topShade} skin={skin} bare={own === 'jada'} grip={!!near} hand={hand} />;
  const farArt = <Arm joints={[farS, ...farArm]} cloth={sleeve} shade={own === 'bram' ? PAL.blueShade : topShade} skin={skin} bare={own === 'jada'} grip={!!far} />;
  const lean = 2.5 * Math.min(st, 1) - 1.4 * rest;
  const bare = own === 'jada';
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${left ? -s : s} ${s})`}>
      {side && <Arm joints={[farS, ...farArm]} cloth={backSleeve} shade={backSleeve} skin={[skin[1], skin[1]]} bare={bare} grip />}
      <Schoen at={farLeg[2]} turn={20 * st} short={rest > 0} />
      <Been joints={farLeg} cloth={legsShade} shade={legsShade} />
      <Schoen at={nearLeg[2]} turn={-4 * st} />
      <Been joints={nearLeg} cloth={legs} shade={legsShade} />
      {farUp && farArt}
      {nearUp && nearArt}
      <g transform={`rotate(${r1(lean)} 0 -50)`}>
        <g transform={side ? `scale(${SIDE_ON} 1)` : hx ? `translate(${r1(hx * 0.6)} 0)` : undefined}>
          <Romp who={who} own={!!own} top={top} shade={topShade} sway={0.8 * rest + 0.3} side={side} />
      {own === 'stranger' && (
        <>
          {/* A long coat over the suit: the white shirt, the tie, the lapels */}
          <path d="M-4.4 -77.2L0 -64L4.4 -77.2Z" fill={PAL.white} />
          <path d="M-0.9 -75.6H0.9L1.4 -65L0 -63L-1.4 -65Z" fill={PAL.red} />
          <path d="M-4.8 -77.2L-0.6 -62.6L-3.6 -61.6L-8.6 -74.6ZM4.8 -77.2L0.6 -62.6L3.6 -61.6L8.6 -74.6Z" fill={PAL.slateDark} />
          <path d="M0 -62V-38" stroke={PAL.slateDark} strokeWidth="1.3" />
          <path d="M-10.6 -46H10.6L11.6 -36H-11.6Z" fill={PAL.slate} />
          <path d="M6.2 -46H10.6L11.6 -36H6.4Z" fill={PAL.slateDark} />
        </>
      )}
        {wear}
        </g>
        <Hoofd size={headSize} tilt={-lean * 0.6}>
          {head ?? (who === 'stranger' ? <StrangerHead /> : <Kop who={who} expr={expr} gaze={gaze[0] || gaze[1] ? [gaze[0] * 0.6, gaze[1] * 0.8] : undefined} collar={!clothes} />)}
        </Hoofd>
      </g>
      {!side && !farUp && farArt}
      {children}
      {!nearUp && nearArt}
      {/* The sleeve comes out of the armhole of the vest */}
      {own === 'bram' && !side && !nearUp && nearArm[0][0] > 8 && (
        <g transform={`translate(${r1(hx * 0.6)} 0) rotate(${r1(lean)} 0 -50)`}>
          <path d="M4.6 -77.4C6.4 -75.8 8.4 -75.2 10.2 -74.4C8.6 -71 8.2 -66 8.8 -60H5.4Z" fill={PAL.orangeShade} />
          <path d="M7.7 -75.2C7.4 -70 7.3 -65 7.3 -60" stroke={PAL.silver} strokeWidth="2.3" />
        </g>
      )}
    </g>
  );
}

CAST_SIZE.set(Bust, (p) => p.scale ?? 0.7);
// A whole figure counts as a bust of about half its scale: the same person.
CAST_SIZE.set(Figure, (p) => (p.s ?? 1) / 2);
