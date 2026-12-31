import type { Gang } from './gang';
import { Helm } from '../components/Kop';
import { useId, type ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';
import type { Expr } from '../components/Faces';
import './bustArmen';
import { BustBody, breedte, CAST_SIZE, HangArms, shoulderClip } from './bustBody';
import { Kop, type Gevoel } from './leven/kop';
import { VreemdeKop } from './leven/vreemde';
import { Arm, Armsgat, Been, HOOFD, Hoofd, Romp, SIDE_ON, Schoen, Schouder, armLength, bouwVan, isRaised, isSide, kap, schouders, shoulderTo } from './leven/lijf';
import { BUST, PAL, SKIN, r1, type Pt, Move } from './kit';

export { type Reach } from './bustBody';

/**
 * A cast member as a head-and-shoulders bust, exactly the cast's own head. (x, y) is the middle
 * of the bottom edge; at scale 1 the bust is 101 wide and 111 tall (style B: broad shoulders), so use
 * scale 0.4-0.75.
 * For pictures about feelings: `emotion` gives a clear (still calm, adult) face, `tilt` tilts
 * the head (degrees, + is clockwise) and `arms` adds body language (see BustArms).
 */
export function Bust({ expr = 'neutral', emotion, talk, bare, gaze, knik, ...body }: Omit<Parameters<typeof BustBody>[0], 'kop'> & {
  expr?: Expr;
  /** A clear feeling instead of the calm `expr`. */
  emotion?: Gevoel;
  /** Mouth a little open, mid-word. */
  talk?: boolean;
  squint?: boolean;
  /** Features a little larger and bolder, for small pictures. */
  bold?: boolean;
  /** Without the hard hat or the glasses (in bed). */
  bare?: boolean;
  /** Where the eyes look (-1 to 1 each way, + is where the head is turned, and down): at the work. */
  gaze?: [number, number];
  /** The head nods on the intro card ("knikken"). */
  knik?: boolean;
}) {
  return <BustBody {...body} kop={(look) => { const kop = <Kop who={body.who} expr={expr} emotion={emotion} talk={talk} bare={bare} gaze={gaze} collar={!body.trui} look={look} />; return knik ? <Move kind="wave" turn={9} at={[60, 92]}>{kop}</Move> : kop; }} />;
}

/** The stranger's suit on the cast's shoulders (BUST), in the character box. */
function strangerTorso(id: string, trui?: [string, string]) {
  if (trui) {
    return (
      <>
        <path d={BUST} fill={trui[0]} />
        <path d="M90.2 98.8Q107.1 102.9 109 116.5L110.5 134H92.4Z" fill={trui[1]} />
        <path d="M45.6 94.6C50 104.6 70 105 74.6 94.4" fill="none" stroke={trui[1]} strokeWidth="4" />
      </>
    );
  }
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

/**
 * A stranger, not one of the cast: a grown man in a dark suit, a white shirt and a tie (the middleman,
 * the bailiff), with a face of his own (`VreemdeKop`). Placed like `Bust`: (x, y) is the middle of the
 * bottom edge, and he looks to the middle of the card unless `look` is given. `flip` mirrors the suit.
 */
export function StrangerBust({ x = 60, y = 110, scale = 0.7, flip = false, look = x > 62 ? 'l' : 'r', expr, emotion, tilt = 0, trui, head }: {
  x?: number; y?: number; scale?: number; flip?: boolean; look?: 'l' | 'r'; expr?: Expr; emotion?: Gevoel; tilt?: number;
  /** A jumper in this colour and its shade instead of the suit (TRUI, JAS): he is not at the office. */
  trui?: [string, string];
  /** Another head (a balaclava), facing right, in the character box. */
  head?: ReactNode;
}) {
  const id = `sb-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${flip ? -scale : scale} ${scale}) translate(-60 -134)`}>
      <g transform={`translate(60 0) scale(${breedte('stranger')} 1) translate(-60 0)`}>
        <clipPath id={`${id}-cut`}><path d={shoulderClip('hang', 'hang')} /></clipPath>
        <g clipPath={`url(#${id}-cut)`}>{strangerTorso(id, trui)}</g>
        <HangArms who="stranger" id={id} left right trui={trui} />
      </g>
      <g transform={tilt ? `rotate(${tilt} 60 96)` : undefined}>
        {head ?? <VreemdeKop expr={expr} emotion={emotion} look={(look === 'l') !== flip ? 'l' : 'r'} />}
      </g>
    </g>
  );
}

/** A yellow or a white hard hat on the head of a `Bust` (its own x, y and scale), turned with the head; `ruim` for a headscarf under it. */
export function HelmOp({ x, y, scale, wit, ruim }: { x: number; y: number; scale: number; wit?: boolean; ruim?: boolean }) {
  const hat = wit ? [PAL.white, PAL.silver, PAL.steel, PAL.white] : [PAL.yellow, PAL.yellowShade, PAL.yellowDark, PAL.yellowShine];
  return <g transform={`translate(${x} ${y}) scale(${scale}) translate(${ruim ? '-63 -135.8) scale(1.05 1.04' : '-60 -134'})`}><Helm hat={hat} /></g>;
}

type Joint = [number, number];
/** One arm of a `Figure`: the elbow and the hand, in the figure's own units (see Figure). */
export type FigureArm = [Joint, Joint];

/** The clothes of the cast on a whole figure, as on their bust: [top, top shade, sleeve, back sleeve, trousers, trousers shade]. */
export type FigureClothes = [string, string, string, string, string, string];
const FIG_CLOTHES: Record<CharacterId | 'stranger', FigureClothes> = {
  bram: [PAL.orange, PAL.orangeShade, PAL.blue, PAL.blueShade, PAL.navy, PAL.navyShade],
  amina: [PAL.green, PAL.greenShade, PAL.green, PAL.greenShade, PAL.navyLight, PAL.navy],
  henk: [PAL.navy, PAL.navyShade, PAL.navyLight, PAL.navyShade, '#5d6a76', PAL.slate],
  jada: [PAL.yellow, PAL.yellowShade, PAL.yellow, PAL.yellowShade, PAL.blue, PAL.blueShade],
  stranger: [PAL.slate, PAL.slateDark, PAL.slate, PAL.slateDark, PAL.slateDark, '#1b2329'],
};
/** A colleague's work clothes: the orange vest over a grey shirt. */
const WERK: FigureClothes = [PAL.orange, PAL.orangeShade, '#5d6a76', PAL.slate, PAL.slate, PAL.slateDark];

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
export function Figure({ who, x, y, s = 1, step = 0.7, left = false, near, far, expr = who === 'stranger' ? 'neutral' : 'pleased', emotion, gaze = [1, 0], clothes, wear, head, headSize = HOOFD, hand = true, werk = false, trui, open = false, gang, children }: {
  /** A cast member, or 'stranger' (the man in the suit of StrangerBust). */
  who: CharacterId | 'stranger'; x: number; y: number; s?: number; step?: number; left?: boolean;
  near?: FigureArm; far?: FigureArm; expr?: Expr;
  /** A clear feeling instead of the calm `expr` (a stranger only). */
  emotion?: Gevoel; gaze?: [number, number]; children?: ReactNode;
  /** Other clothes than their own (a uniform, a tunic), as a row of FIG_CLOTHES, with `wear` drawn on the torso. */
  clothes?: FigureClothes; wear?: ReactNode;
  /** Another head than the cast's (a cap on it, eyes closed), in the character box (neck base at (60, 96)); `headSize` is its scale. */
  head?: ReactNode; headSize?: number;
  /** Off: the near arm ends at the cuff, for a hand of the kit drawn there. */
  hand?: boolean;
  /** A colleague at work who is not one of the cast (a stranger only): a hi-vis vest and a hard hat instead of the suit. */
  werk?: boolean;
  /** A stranger's jumper (colour, shade) instead of the suit: a customer, a passer-by. */
  trui?: [string, string];
  /** The hands of `near` and `far` open (waving) instead of closed round something. */
  open?: boolean;
  /** Walking, at one moment of it (./gang.ts `loop`): the legs, the swing of the arms, the body up and down. */
  gang?: Gang;
}) {
  const skin = SKIN[who === 'stranger' ? 'henk' : who];
  const [top, topShade, sleeve, backSleeve, legs, legsShade] = clothes ?? (werk ? WERK : trui ? [...trui, ...trui, PAL.navyLight, PAL.navy] : FIG_CLOTHES[who]);
  // Whose own clothes these are: nobody's when others are given
  const own = clothes || werk || trui ? undefined : who;
  const strap = own === 'bram' || werk ? PAL.silver : undefined;
  const st = step;
  // Standing (a small step), the weight is on the front leg: the hips go over it, the shoulders tilt the
  // other way and the back knee is loose. Walking, the arms swing against the legs.
  const rest = Math.max(0, 1 - st / 0.6);
  const hx = 1.6 * rest;
  const nearLeg: [Pt, Pt, Pt] = [[-2 + 3.4 * rest + hx, -46], [3.4 + 5.8 * st, -24.4], [3 + 12 * st, -4.6]];
  if (gang) nearLeg.splice(1, 2, ...gang.near);
  const farLeg: [Pt, Pt, Pt] = [[1.6 - 5.2 * rest + hx, -46], [-1.6 - 3 * st - 1.4 * rest, -25], [-3 - 12 * st - 2.6 * rest, -4.6 - 2.4 * st]];
  if (gang) farLeg.splice(1, 2, ...gang.far);
  const zw = gang?.arm ?? st;
  // The hands keep beside the hips when they swing back: they never meet in front of the body
  const zi = zw < 0 ? zw * 0.35 : zw;
  const side = isSide(near, far);
  const { breed, arm: dik } = bouwVan(werk ? 'stranger' : who);
  const [nearX, farX, topY] = schouders(werk ? 'stranger' : who, side);
  const nearS = shoulderTo([nearX, topY], near?.[1] ?? [nearX, -47]);
  const farS = shoulderTo([farX, topY - 0.5], far?.[1] ?? [farX, -47]);
  const nearArm = armLength(nearS, near ?? [[12.8 * breed + 1.4 * zw, -58.6], [12 * breed + 6 * zi, -46.6]]);
  const farArm = armLength(farS, far ?? [[-13.4 * breed - 1 * zw, -59], [-11.6 * breed - 4.6 * zi, -47]]);
  const nearUp = !side && isRaised(nearS, nearArm);
  const farUp = !side && isRaised(farS, farArm);
  const op = (S: Pt, [e]: [Pt, Pt], k: 1 | -1) => (!side && k * e[0] >= 9.4 * breed && e[1] > S[1] + 7 ? kap(S, k, breed, dik) : '');
  const nearArt = <Arm joints={[nearS, ...nearArm]} cloth={sleeve} shade={own === 'bram' ? PAL.blueShade : werk ? backSleeve : topShade} skin={skin} bare={own === 'jada'} grip={!!near && !open} hand={hand} flip={!near} scale={dik} top={op(nearS, nearArm, 1)} />;
  const farArt = <Arm joints={[farS, ...farArm]} cloth={sleeve} shade={own === 'bram' ? PAL.blueShade : werk ? backSleeve : topShade} skin={skin} bare={own === 'jada'} grip={!!far && !open} scale={dik} top={op(farS, farArm, -1)} />;
  // An arm beside the body comes out of a seam in the clothes, as on a bust: its round top does not lie on the chest
  const naad = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const inNaad = (kant: 1 | -1, [e]: [Pt, Pt], art: ReactNode) =>
    side || kant * e[0] < 9.4 * breed ? art : (
      <>
        <clipPath id={`${naad}${kant}`}><path d="M5.6 -90L6.4 -75C7.6 -71 7.4 -66 8.4 -61.4L6 -57L-14 -40V10H60V-90Z" transform={`scale(${kant * breed} 1)`} /></clipPath>
        <g clipPath={`url(#${naad}${kant})`}>{art}</g>
        <path className="pic-fine" d="M7.1 -73.2C7.6 -71 7.4 -66 8.3 -61.6" transform={`scale(${kant * breed} 1)`} fill="none" stroke={own === 'bram' || werk ? backSleeve : topShade} strokeWidth=".9" strokeLinecap="round" opacity=".8" />
      </>
    );
  const lean = 2.5 * Math.min(st, 1) - 1.4 * rest + (gang?.wieg ?? 0);
  const buig = `rotate(${r1(lean)} 0 -50)`;
  const bare = own === 'jada';
  return (
    <g transform={`translate(${r1(x)} ${r1(y - (gang?.hop ?? 0))}) scale(${left ? -s : s} ${s})`}>
      {side && <Arm joints={[farS, ...farArm]} cloth={backSleeve} shade={backSleeve} skin={[skin[1], skin[1]]} bare={bare} grip scale={dik} />}
      <Schoen at={farLeg[2]} turn={gang?.farTurn ?? 20 * st} short={rest > 0} far />
      <Been joints={farLeg} cloth={legsShade} shade={legsShade} />
      <Schoen at={nearLeg[2]} turn={gang?.nearTurn ?? -4 * st} />
      <Been joints={nearLeg} cloth={legs} shade={legsShade} />
      {farUp && farArt}
      {nearUp && nearArt}
      <g transform={buig}>
        <g transform={`translate(${side ? 0 : r1(hx * 0.6)} 0) scale(${(side ? SIDE_ON : 1) * breed} 1)`}>
          <Romp who={werk ? 'bram' : who} own={!!own || werk} top={top} shade={topShade} sway={0.8 * rest + 0.3} side={side} shirt={werk ? sleeve : undefined} />
      {own === 'stranger' && (
        <>
          {/* A long coat over the suit: the white shirt, the tie, the lapels */}
          <path d="M-4.4 -77.2L0 -64L4.4 -77.2Z" fill={PAL.white} />
          <path d="M-0.9 -75.6H0.9L1.4 -65L0 -63L-1.4 -65Z" fill={PAL.red} />
          <path d="M-4.8 -77.2L-0.6 -62.6L-3.6 -61.6L-8.6 -74.6ZM4.8 -77.2L0.6 -62.6L3.6 -61.6L8.6 -74.6Z" fill={PAL.slateDark} />
          <path d="M0 -62V-38" stroke={PAL.slateDark} strokeWidth="1.3" />
          <path className="echt" d="M-10.6 -47H10.6L11.6 -36H-11.6Z" fill={PAL.slateDark} />
        </>
      )}
        {trui && <path d="M-4.6 -76.8C-3 -73.4 3 -73.2 4.8 -76.8" fill="none" stroke={topShade} strokeWidth="1.5" />}
        {wear}
        </g>
        <Hoofd size={headSize} tilt={-lean * 0.6}>
          {head ?? (who === 'stranger' ? <VreemdeKop expr={expr} emotion={emotion} gaze={gaze} helm={werk} /> : <Kop who={who} expr={expr} gaze={gaze[0] || gaze[1] ? [gaze[0] * 0.6, gaze[1] * 0.8] : undefined} collar={!clothes} />)}
        </Hoofd>
      </g>
      {!side && !farUp && inNaad(-1, farArm, farArt)}
      {children}
      {!nearUp && inNaad(1, nearArm, nearArt)}
      {side && near && !strap && <g transform={buig}><g transform={`translate(0 ${breed < 1 ? 1 : 0}) scale(${breed} 1)`}><Schouder shade={topShade} /></g></g>}
      {strap && !side && !wear && (
        <g transform={`${buig}${hx ? ` translate(${r1(hx * 0.6)} 0)` : ''}`}>
          <Armsgat near={!nearUp && nearArm[0][0] > 8} far={!farUp && farArm[0][0] < -8} top={top} shade={topShade} strap={strap} />
        </g>
      )}
    </g>
  );
}

CAST_SIZE.set(Bust, (p) => p.scale ?? 0.7);
// A whole figure counts as a bust of about half its scale: the same person.
CAST_SIZE.set(Figure, (p) => (p.s ?? 1) / 2);
