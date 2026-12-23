import { useId, type ReactNode } from 'react';
import { CastHead, type CharacterId } from '../components/Characters';
import type { Emotion, Expr } from '../components/Faces';
import { BUST, BUST_SLEEVE, BUST_TORSO, BustArmsArt, Hand, Move, PAL, SKIN, limb, r1, type BustArms, type HandPose, type MoveKind, type Pt } from './kit';

// Out of the kit (./kit.tsx) since 4 November 2026: the cast's head is app code, and the kit stays
// free of it, so the kit can sit in the file that does not change with each deploy (vite.config.ts).

/**
 * A cast member as a head-and-shoulders bust, exactly the cast's own head. (x, y) is the middle
 * of the bottom edge; at scale 1 the bust is 101 wide and 111 tall (style B: broad shoulders), so use
 * scale 0.4-0.75.
 * For pictures about feelings: `emotion` gives a clear (still calm, adult) face, `tilt` tilts
 * the head (degrees, + is clockwise) and `arms` adds body language (see BustArms).
 */
export function Bust({ who, x = 60, y = 110, scale = 0.7, expr = 'neutral', emotion, squint = false, flip = false, talk = false, tilt = 0, arms, bold = false, reach = [], wear }: {
  who: CharacterId; x?: number; y?: number; scale?: number; expr?: Expr; squint?: boolean;
  /** A clear feeling instead of the calm `expr`. */
  emotion?: Emotion;
  /** Mouth a little open, mid-word. */
  talk?: boolean;
  /** Face the other way (mirror). */
  flip?: boolean;
  /** Head tilt around the neck, in degrees. */
  tilt?: number;
  /** Body language: arms and hands in front of the bust. */
  arms?: BustArms;
  /** Features a little larger and bolder, for small pictures. */
  bold?: boolean;
  /** Arms that reach out to a hand on the card, joined at the shoulder (see Reach). */
  reach?: Reach[];
  /** Something worn over the clothes (a vest), in the bust's box (120 x 140, the neck base at
   *  (60, 96)), drawn with the torso, so a reaching arm's side cuts it as well. */
  wear?: ReactNode;
}) {
  const id = `bt-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  // With the sloping shoulders, `arms="forehead"` is an arm from the shoulder like a Reach (6 December 2026).
  const arm = BUST_HANG && arms === 'forehead' ? [foreheadReach(x, y, scale, flip)] : [];
  const reaches = [...reach, ...arm];
  const parts = reaches.map((a) => reachParts(who, x, y, scale, a));
  // A side with a reaching arm loses the round shoulder that runs down to the bottom edge (it read as
  // a second arm hanging there, the owner on w.hallo, 6 December 2026): the body ends in its flank
  // under the armpit, and the upper arm (drawn before the torso) is the shoulder there. In the box,
  // the viewer's right is the box's left when the bust is flipped.
  const cutR = reaches.some((a) => a.side === (flip ? 'l' : 'r'));
  const cutL = reaches.some((a) => a.side === (flip ? 'r' : 'l'));
  // Sample sheet 6 December 2026: the bust with sloping shoulders and hanging upper arms (as the app's
  // cast), instead of the broad round shoulders that read as arms flattened against the body.
  const hang = BUST_HANG;
  const hangL = hang && !cutL;
  const hangR = hang && !cutR;
  const box = `translate(${r1(x)} ${r1(y)}) scale(${flip ? -scale : scale} ${scale}) translate(-60 -134)`;
  const shadeFlank = reaches.some((a) => a.side === 'r');
  return (
    <g>
      <g transform={box}>
        {cutR || cutL || hang ? (
          <>
            <defs>
              <clipPath id={`${id}-cut`}><path d={hang ? shoulderClip(cutL ? 'reach' : 'hang', cutR ? 'reach' : 'hang') : flankClip(cutL, cutR)} /></clipPath>
            </defs>
            <g clipPath={`url(#${id}-cut)`}>{BUST_TORSO[who](id)}{wear}</g>
            {shadeFlank && <path d={FLANK_SHADE} fill="#1b2329" opacity=".2" transform={flip ? 'translate(120 0) scale(-1 1)' : undefined} />}
            {who === 'henk' && cutR && <path d={FLANK_RIM} fill="none" stroke={PAL.navyRim} strokeWidth="1.4" />}
            {who === 'henk' && cutL && <path d={FLANK_RIM} fill="none" stroke={PAL.navyRim} strokeWidth="1.4" transform="translate(120 0) scale(-1 1)" />}
          </>
        ) : <>{BUST_TORSO[who](id)}{wear}</>}
      </g>
      {/* The upper arms over the torso, so the round of the shoulder shows and the arm grows out of it
          (behind the torso, a raised arm came out of the side of the chest: 23 December 2026) */}
      {parts.map((p, i) => <g key={i}>{p.upper}</g>)}
      <g transform={box}>
        {(hangL || hangR) && <HangArms who={who} id={id} left={hangL} right={hangR} />}
        <g transform={tilt ? `rotate(${tilt} 60 96)` : undefined}>
          <CastHead who={who} expr={expr} emotion={emotion} squint={squint} talk={talk} bold={bold} gaze={[0, 0]} collar />
        </g>
        {arms && <BustArmsArt who={who} arms={arms} hang={BUST_HANG} />}
      </g>
      {parts.map((p, i) => <g key={i}>{p.lower}</g>)}
    </g>
  );
}

/** `arms="forehead"` on the sloping bust: the arm from the box's left shoulder, the elbow up and out,
 *  a flat hand (pose "side") across the forehead, the back of the hand to us; placed as the bust. */
function foreheadReach(x: number, y: number, k: number, flip: boolean): Reach {
  const at = ([bx, by]: Pt): Pt => [x + (flip ? -1 : 1) * (bx - 60) * k, y + (by - 134) * k];
  const [wx, wy] = at([34, 51]);
  return { side: flip ? 'r' : 'l', pose: 'side', x: wx, y: wy, rotate: flip ? -80 : 80, mirror: flip, scale: 0.8 * k, elbow: at([8, 76]) };
}

/**
 * A reaching arm and its hand in the body's own size (6 December 2026, the owner: "de verhouding
 * tussen het lijf en de arm is wel heel verschillend": the arm took its width from the hand, and
 * the hands were drawn large, so a waving arm was nearly twice as thick as the one hanging beside
 * it). FIT_HAND is the largest hand on a bust, per unit of the bust's scale (a hand given larger is
 * drawn at this size); FIT_ARM the arm's least width at the shoulder and at the elbow, in the
 * bust's own units (the hanging arm is 15 and 13 there).
 */
const FIT_HAND = 0.84;
const FIT_ARM: [number, number] = [17, 15.5];

/** Sample sheet switch (6 December 2026): busts with sloping shoulders and hanging arms; off until the owner chooses. */
export const BUST_HANG = true;

/**
 * The torso in the box with sloping shoulders: each side either ends in a rounded shoulder that a
 * hanging arm covers ('hang'), or in the flank under a reaching arm ('reach').
 */
function shoulderClip(left: 'hang' | 'reach', right: 'hang' | 'reach') {
  const [[ax, ay], [bx, by]] = FLANK;
  const r = right === 'hang' ? 'L76 -40L76 92.6Q92 95 95 104L95 180' : `L${ax} -40L${ax} ${ay}L${bx} ${by}L${bx} 180`;
  const l = left === 'hang' ? 'L25 180L25 104Q28 95 44 92.6L44 -40' : `L${120 - bx} 180L${120 - bx} ${by}L${120 - ax} ${ay}L${120 - ax} -40`;
  return `M60 -40${r}${l}Z`;
}

/**
 * The upper arms hanging from the shoulders, cut at the bust's lower edge. The outside runs on from
 * the shoulder line in one curve, the inside is a fold from the armpit down, so the arm is part of
 * the body (as a loose rounded bar it read as a doll's arm stuck on: the owner on the proportions,
 * 23 December 2026). The shoulders are about 2.3 faces wide.
 */
function HangArms({ who, id, left, right }: { who: CharacterId; id: string; left: boolean; right: boolean }) {
  const [sleeve, cuff] = BUST_SLEEVE[who];
  const [skin, shade] = SKIN[who];
  const bare = who === 'jada';
  const arm = (
    <>
      {bare && <path d="M20.4 114L17.2 142H31L33 114Z" fill={skin} stroke={shade} strokeWidth="1.3" paintOrder="stroke" />}
      <path d={bare ? 'M36 96.6Q22.4 98.8 20 109L18.4 121.6L33.4 123.4L33.4 113Q32.4 103 36 96.6Z' : 'M36 96.6Q22.4 98.8 20 109L17 142H31L33.4 113Q32.4 103 36 96.6Z'} fill={sleeve} stroke={who === 'henk' ? PAL.navyRim : 'none'} strokeWidth="2.4" paintOrder="stroke" />
      {bare && <path d="M18.7 119.2L18.4 121.6L33.4 123.4L33.4 121Z" fill={cuff} />}
      {/* The fold between the arm and the body; Bram's runs up along the armhole of his vest */}
      <path d={who === 'bram' ? 'M36 96.6Q32.4 103 33.4 113L31 142' : bare ? 'M33 106Q33 109 33.4 113V122' : 'M33 106Q33 109 33.4 113L31 142'} fill="none" stroke={cuff} strokeWidth="1.3" strokeLinecap="round" />
    </>
  );
  return (
    <>
      <defs>
        <clipPath id={`${id}-arms`}><rect x="-20" y="60" width="160" height="74" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-arms)`}>
        {left && arm}
        {right && <g transform="translate(120 0) scale(-1 1)">{arm}</g>}
      </g>
    </>
  );
}

/** The body's flank under the armpit on the box's right, where a reaching arm takes the shoulder:
 *  from the shoulder line at x 91 a little outward to x 93.4 at the bottom edge. */
const FLANK: [Pt, Pt] = [[91, 98], [93.4, 134]];
/** The torso in the box without the round shoulder on the side(s) that reach (see Bust). */
function flankClip(left: boolean, right: boolean) {
  const [[ax, ay], [bx, by]] = FLANK;
  const r = right ? `L${ax} -40L${ax} ${ay}L${bx} ${by}L${bx} 180` : 'L160 -40L160 180';
  const l = left ? `L${120 - bx} 180L${120 - bx} ${by}L${120 - ax} ${ay}L${120 - ax} -40` : 'L-40 180L-40 -40';
  return `M60 -40${r}${l}Z`;
}
/** The shade along the flank on the right (light from the top left), over the clothes' own detail. */
const FLANK_SHADE = 'M87 98.6L91 98L93.4 134H88.2Q88.8 114 87 98.6Z';
/** Henk's navy rim along a cut flank (his jacket's rim, so the flank reads on the dark card). */
const FLANK_RIM = 'M91.7 98.2L94.1 134';

/** One arm of a bust that reaches out to a hand (see Bust's `reach`). */
export interface Reach {
  /** The bust's shoulder on the viewer's left ('l') or right ('r'). */
  side: 'l' | 'r';
  /** The hand as the kit's Hand draws it: the wrist at (x, y), fingers up turned by `rotate`. */
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  pose?: HandPose;
  mirror?: boolean;
  /** Forearm length on the card, from the wrist back to the elbow (straight on from the hand). */
  fore?: number;
  /** Or the elbow itself, on the card: the forearm runs from it to the wrist, and the hand turns
   *  along it unless `rotate` is given (then the wrist bends a little). */
  elbow?: Pt;
  /** The forearm and hand wave or turn about the elbow. */
  move?: { kind: MoveKind; turn?: number; once?: boolean; dx?: number; dy?: number };
  /** Drawn just before the hand (a held thing). */
  hold?: ReactNode;
  /** Drawn just after the hand (a thing that lies on the fingers). */
  over?: ReactNode;
  /** The held thing keeps its place and size on the card when the hand is fitted to the body (see
   *  FIT_HAND): it is sized to the scene, not to the hand (a sheet of paper, a jumper on someone). */
  keep?: boolean;
  /** Drawn between the forearm and the hand, standing still when they move (a table the forearm is
   *  behind, with the hand over it). */
  front?: ReactNode;
  /** Drawn over the body but under the forearm, standing still (a table the forearm rests on). */
  under?: ReactNode;
}

/** Like `limb`, but cut off straight at q (a sleeve's hem); `round` false cuts p straight as well. */
function stub([x1, y1]: Pt, [x2, y2]: Pt, w1: number, w2: number, round = true): string {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const nx = -(y2 - y1) / len;
  const ny = (x2 - x1) / len;
  const p = (x: number, y: number, s: number, w: number) => `${r1(x + (s * nx * w) / 2)} ${r1(y + (s * ny * w) / 2)}`;
  return `M${p(x1, y1, 1, w1)}L${p(x2, y2, 1, w2)}L${p(x2, y2, -1, w2)}L${p(x1, y1, -1, w1)}${round ? `A${r1(w1 / 2)} ${r1(w1 / 2)} 0 0 0 ${p(x1, y1, 1, w1)}` : ''}Z`;
}

/** The point a fraction t of the way from p to q. */
const at = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

/**
 * The parts of a reaching arm (6 December 2026, the owner: "zorg dat de arm niet los staat van het
 * lijf maar als een onderdeel werkt"): the upper arm starts inside the shoulder, under the clothes'
 * shoulder (drawn before the torso), the elbow sits where the forearm (straight on from the hand)
 * ends, and the forearm and the kit's hand are drawn over the body.
 */
function reachParts(who: CharacterId, bx: number, by: number, k: number, a: Reach) {
  const [sleeve, cuff] = BUST_SLEEVE[who];
  const skin = SKIN[who];
  const bare = who === 'jada';
  const S0: Pt = [bx + ((a.side === 'l' ? 26.4 : 93.6) - 60) * k, by + (104 - 134) * k];
  const W0: Pt = [a.x, a.y];
  const along = a.elbow ? (Math.atan2(W0[0] - a.elbow[0], a.elbow[1] - W0[1]) * 180) / Math.PI : 0;
  const rot = a.rotate ?? along;
  const hs0 = a.scale ?? 0.8;
  // The hand no larger than the body allows (FIT_HAND), its middle where it was given (so it still
  // lies on the heart, the forehead, the thing it holds): the wrist moves up along the hand. A free
  // hand (a wave) moves less, so the forearm does not grow long. What it holds shrinks with it,
  // about the wrist, unless it is to `keep` its size.
  const hs = Math.min(hs0, FIT_HAND * k);
  const hr = (rot * Math.PI) / 180;
  const up = (a.elbow || a.hold || a.over ? 26 : 8) * (hs0 - hs);
  const W: Pt = [W0[0] + Math.sin(hr) * up, W0[1] - Math.cos(hr) * up];
  const held = (part: ReactNode) => (part && hs !== hs0 && !a.keep ? <g transform={`translate(${r1(W[0])} ${r1(W[1])}) scale(${r1((hs / hs0) * 100) / 100}) translate(${r1(-W0[0])} ${r1(-W0[1])})`}>{part}</g> : part);
  const fore = a.fore ?? 28;
  const rad = ((a.elbow ? along : rot) * Math.PI) / 180;
  const E: Pt = a.elbow ?? [W[0] - Math.sin(rad) * fore, W[1] + Math.cos(rad) * fore];
  // A sleeve ends under the hand's own cuff; a bare forearm (Jada's T-shirt) tapers to the wrist.
  const back = bare ? 1.5 * hs : 6 * hs;
  const into: Pt = [W[0] - Math.sin(rad) * back, W[1] + Math.cos(rad) * back];
  const wW = (bare ? 14.4 : 21) * hs;
  const wE = Math.max(wW * (bare ? 1.2 : 1.04), (bare ? FIT_ARM[1] - 1 : FIT_ARM[1]) * k);
  const wS = Math.max(wE * 1.08, (bare ? FIT_ARM[0] - 1 : FIT_ARM[0]) * k);
  // An arm that hangs down starts a little lower, so its round top is the shoulder itself and does
  // not stand up above the shoulder line (a raised or a level arm keeps the shoulder point).
  const d0 = Math.hypot(E[0] - S0[0], E[1] - S0[1]) || 1;
  const down = Math.max(0, (E[1] - S0[1]) / d0);
  const S: Pt = [S0[0] + (a.side === 'l' ? -1 : 1) * down * 1.2 * k, S0[1] + down * (wS / 2 - 6.2 * k)];
  // Jada's short T-shirt sleeve over the top of the arm: cut off straight, with a hem in its shade,
  // so it reads apart from her body (not a ball on the shoulder).
  const upperLen = Math.hypot(E[0] - S[0], E[1] - S[1]);
  const sl = Math.min(0.5, (13 * k) / 0.72 / upperLen);
  const hem = (2.4 * k) / 0.72 / upperLen;
  const upper = (
    <g>
      <path d={limb(S, E, wS, wE)} fill={bare ? skin[0] : sleeve} />
      {/* The shade on the underside of the upper arm */}
      <path d={limb([S[0] + (E[0] - S[0]) * 0.25, S[1] + (E[1] - S[1]) * 0.25], E, wS * 0.34, wE * 0.3)} fill={bare ? skin[1] : cuff} opacity=".45" transform={`translate(0 ${r1(wE * 0.3)})`} />
      {bare && <path d={stub(S, at(S, E, sl), wS * 1.16, wS * 1.12)} fill={sleeve} />}
      {bare && <path d={stub(at(S, E, sl - hem), at(S, E, sl), wS * 1.13, wS * 1.12, false)} fill={cuff} />}
    </g>
  );
  const forearm = (
    <>
      <circle cx={r1(E[0])} cy={r1(E[1])} r={r1(wE / 2)} fill={bare ? skin[0] : sleeve} />
      <path d={limb(E, into, wE, wW)} fill={bare ? skin[0] : sleeve} />
    </>
  );
  const hand = (
    <>
      {held(a.hold)}
      <Hand pose={a.pose ?? 'open'} x={W[0]} y={W[1]} rotate={rot} scale={hs} skin={skin} mirror={a.mirror} sleeve={bare ? undefined : [sleeve, cuff]} arm={12} />
      {held(a.over)}
    </>
  );
  const m = a.move;
  const moved = (part: ReactNode) => (m ? <Move kind={m.kind} turn={m.turn} dx={m.dx} dy={m.dy} once={m.once} at={E}>{part}</Move> : part);
  // `front` (a table edge, a counter) lies between the forearm and the hand and stands still.
  return { upper, lower: <>{a.under}{a.front ? <>{moved(forearm)}{a.front}{moved(hand)}</> : moved(<>{forearm}{hand}</>)}</> };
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
export function Figure({ who, x, y, s = 1, step = 0.7, left = false, near, far, expr = 'pleased', gaze = [1, 0], clothes, wear, head, headSize = 0.32, children }: {
  /** A cast member, or 'stranger' (the man in the suit of StrangerBust, without a face). */
  who: CharacterId | 'stranger'; x: number; y: number; s?: number; step?: number; left?: boolean;
  near?: FigureArm; far?: FigureArm; expr?: Expr; gaze?: [number, number]; children?: ReactNode;
  /** Other clothes than their own (a uniform, a tunic), as a row of FIG_CLOTHES, with `wear` drawn on the torso. */
  clothes?: FigureClothes; wear?: ReactNode;
  /** Another head than the cast's (a cap on it, eyes closed), in the character box (neck base at (60, 96)); `headSize` is its scale. */
  head?: ReactNode; headSize?: number;
}) {
  const [skin, skinShade] = SKIN[who === 'stranger' ? 'henk' : who];
  const [top, topShade, sleeve, backSleeve, legs, legsShade] = clothes ?? FIG_CLOTHES[who];
  // Whose own clothes these are: nobody's when others are given
  const own = clothes ? undefined : who;
  const st = step;
  // Legs: hip, knee, ankle. The near leg forward, the far leg back with the heel up.
  const nearLeg: Joint[] = [[3, -45], [3 + 6.5 * st, -24], [3 + 12 * st, -4.5]];
  const farLeg: Joint[] = [[-3, -45], [-3 - 5 * st, -24.5], [-3 - 12 * st, -4.5 - 2 * st]];
  const nearArm: FigureArm = near ?? [[12.4 + 2 * st, -59], [12.6 + 4.5 * st, -46.5]];
  const farArm: FigureArm = far ?? [[-12.4 + st, -59], [-12.6 - 2 * st, -46.5]];
  const leg = (p: Joint[], fill: string) => (
    <>
      <path d={limb(p[0], p[1], 10.6, 8.2)} fill={fill} />
      <path d={limb(p[1], p[2], 8.2, 6.2)} fill={fill} />
    </>
  );
  /** A work shoe, heel at the ankle, toe forward; `tip` turns it about the toe (the back foot). */
  const shoe = ([ax, ay]: Joint, tip: number) => (
    <g transform={`rotate(${r1(tip)} ${r1(ax + 9)} ${r1(ay + 4.5)})`}>
      <path d={`M${r1(ax - 4.2)} ${r1(ay - 2.2)}H${r1(ax + 3)}Q${r1(ax + 10.6)} ${r1(ay - 1.4)} ${r1(ax + 11)} ${r1(ay + 2.6)}V${r1(ay + 3.4)}H${r1(ax - 4.2)}Z`} fill={PAL.slate} />
      <rect x={r1(ax - 4.4)} y={r1(ay + 2.8)} width="15.6" height="2" rx=".6" fill={PAL.slateDark} />
    </g>
  );
  const arm = ([e, h]: FigureArm, back: boolean) => {
    const shoulder: Joint = back ? [-9.4, -71.6] : [9.4, -71.6];
    const bare = own === 'jada';
    const cloth = back ? backSleeve : sleeve;
    const k = 0.42;
    return (
      <>
        <path d={limb(shoulder, e, 8.2, 6.4)} fill={cloth} />
        <circle cx={r1(e[0])} cy={r1(e[1])} r="3.2" fill={cloth} />
        <path d={limb(e, h, 6.4, 5)} fill={bare ? (back ? skinShade : skin) : cloth} />
        {!bare && <path d={limb([h[0] - (h[0] - e[0]) * 0.16, h[1] - (h[1] - e[1]) * 0.16], h, 5.6, 5.2)} fill={back ? PAL.slate : (own === 'henk' ? PAL.navy : topShade)} opacity={back ? 0.35 : 0.5} />}
        {/* The hand: a tapered mitten along the forearm */}
        <path d={limb(h, [h[0] + (h[0] - e[0]) * k, h[1] + (h[1] - e[1]) * k], 5.2, 3.8)} fill={back ? skinShade : skin} />
      </>
    );
  };
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${left ? -s : s} ${s})`}>
      {arm(farArm, true)}
      {leg(farLeg, legsShade)}
      {shoe(farLeg[2], -18 * st)}
      {leg(nearLeg, legs)}
      {shoe(nearLeg[2], 0)}
      {/* The torso: square shoulders, a little narrower at the waist, small corners */}
      <path d="M-4.6 -77.4L-11 -75.2Q-13 -74.4 -12.8 -72.2L-10.4 -46.6Q-10.2 -44.4 -8 -44.4H8Q10.2 -44.4 10.4 -46.6L12.8 -72.2Q13 -74.4 11 -75.2L4.6 -77.4Z" fill={top} stroke={own === 'henk' ? PAL.navyRim : own === 'stranger' ? PAL.steelDark : 'none'} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M6.4 -76.4L11 -75.2Q13 -74.4 12.8 -72.2L10.4 -46.6Q10.2 -44.4 8 -44.4H6.2Z" fill={topShade} />
      {own === 'bram' && (
        <>
          {/* The blue shirt in the open front of the vest, the braces and the silver band */}
          <path d="M-4.4 -77.2L0 -63L4.4 -77.2Z" fill={PAL.blue} />
          <path d="M-7.4 -76.2L-6.6 -44.6M7.4 -76.2L6.6 -44.6" stroke={PAL.silver} strokeWidth="2.4" />
          <rect x="-11.8" y="-55" width="23.6" height="3" fill={PAL.silver} />
          <rect x="-11.8" y="-52.8" width="23.6" height=".9" fill={PAL.silverShade} />
        </>
      )}
      {own === 'henk' && (
        <>
          <path d="M0 -68V-44.6" stroke={PAL.navyShade} strokeWidth="1.3" />
          <rect x="-11.8" y="-54" width="23.6" height="3" fill={PAL.silver} />
          <rect x="-11.8" y="-51.8" width="23.6" height=".9" fill={PAL.silverShade} />
        </>
      )}
      {own === 'amina' && <path d="M0 -71V-44.6" stroke={PAL.greenShade} strokeWidth="1.3" />}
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
      {own === 'jada' && (
        <>
          {/* Dungarees: the bib, the straps and their brass buttons */}
          <path d="M-8 -61H8V-44.4H-8Z" fill={PAL.blue} />
          <path d="M-8.4 -76.4L-7 -61M8.4 -76.4L7 -61" stroke={PAL.blue} strokeWidth="2.6" />
          <rect x="-8.6" y="-62.6" width="2.4" height="2.4" rx=".5" fill={PAL.brass} />
          <rect x="6.2" y="-62.6" width="2.4" height="2.4" rx=".5" fill={PAL.brass} />
          <path d="M-10.4 -47.4H10.4V-44.4H-10.4Z" fill={PAL.blue} />
        </>
      )}
      {wear}
      {/* The cast's own head, its neck base on the shoulders */}
      <g transform={`translate(0 -76.4) scale(${headSize}) translate(-60 -96)`}>
        {head ?? (who === 'stranger' ? <StrangerHead /> : <CastHead who={who} expr={expr} gaze={gaze} bold collar={!clothes} />)}
      </g>
      {children}
      {arm(nearArm, false)}
      {/* The vest over the top of an arm beside the body: the sleeve comes out of its armhole */}
      {own === 'bram' && nearArm[0][0] > 9 && (
        <>
          <path d="M4.8 -77.3L10.8 -75.3Q8.7 -70 8.9 -60H5.6Z" fill={PAL.orangeShade} />
          <path d="M7.4 -76.2L7 -60" stroke={PAL.silver} strokeWidth="2.4" />
        </>
      )}
    </g>
  );
}
