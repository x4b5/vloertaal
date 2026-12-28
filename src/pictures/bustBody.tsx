import { useId, type ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';
import { crease, line, plooi, rand, tube, type Profile } from './leven/vorm';
import { BUST, BUST_SLEEVE, BUST_TORSO, Hand, Move, PAL, SKIN, r1, type BustArms, type HandPose, type MoveKind, type Pt } from './kit';

// Out of the kit (./kit.tsx) since 4 November 2026: the cast's head is app code, and the kit stays
// free of it, so the kit can sit in the file that does not change with each deploy (vite.config.ts).

/**
 * Which components draw a cast member, and how big they are against a bust: `pictureCast`
 * (./index.ts, on the first screen) reads it, the components put themselves in it when the word
 * pictures load.
 */
export const CAST_SIZE = new Map<unknown, (p: { scale?: number; s?: number }) => number>();

/** The drawing of `arms`, put here when the word pictures load (./bustArmen.tsx). */
export const ARMEN: { art?: (p: { who: CharacterId; arms: BustArms }) => ReactNode } = {};

/**
 * The body of a cast member as a head-and-shoulders bust, with the head it is given: `Bust` (./bust.tsx)
 * for the word pictures, and the path's banners (./units.tsx), which are on the first screen and only
 * need the calm face.
 */
export function BustBody({ who, x = 60, y = 110, scale = 0.7, flip = false, tilt = 0, look = x > 62 ? 'l' : 'r', arms, reach = [], wear, trui, kop }: {
  who: CharacterId; x?: number; y?: number; scale?: number;
  /** Face the other way (mirror). */
  flip?: boolean;
  /** Which way the head is turned on the card (default: to the middle, where the others and the thing it is about are). */
  look?: 'l' | 'r';
  /** Head tilt around the neck, in degrees. */
  tilt?: number;
  /** Body language: arms and hands in front of the bust. */
  arms?: BustArms;
  /** Arms that reach out to a hand on the card, joined at the shoulder (see Reach). */
  reach?: Reach[];
  /** Something worn over the clothes (a vest), in the bust's box (120 x 140, the neck base at
   *  (60, 96)), drawn with the torso, so a reaching arm's side cuts it as well. */
  wear?: ReactNode;
  /** Other clothes than their own: a jumper, a cardigan or pyjamas in this colour and its shade. */
  trui?: [string, string];
  /** The head, turned to that side. */
  kop: (look: 'l' | 'r') => ReactNode;
}) {
  const id = `bt-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  // With the sloping shoulders, `arms="forehead"` is an arm from the shoulder like a Reach (6 December 2026).
  const arm = arms === 'forehead' ? [foreheadReach(x, y, scale, flip)] : [];
  const reaches = [...reach, ...arm];
  const parts = reaches.map((a) => reachParts(who, x, y, scale, a, trui));
  // A side with a reaching arm loses the round shoulder that runs down to the bottom edge (it read as
  // a second arm hanging there, the owner on w.hallo, 6 December 2026): the body ends in its flank
  // under the armpit, and the upper arm (drawn before the torso) is the shoulder there. In the box,
  // the viewer's right is the box's left when the bust is flipped.
  const cutR = reaches.some((a) => a.side === (flip ? 'l' : 'r'));
  const cutL = reaches.some((a) => a.side === (flip ? 'r' : 'l'));
  // Sloping shoulders and hanging upper arms, as the app's cast
  const [hangL, hangR] = [!cutL, !cutR];
  const torso = trui ? <path d={BUST} fill={trui[0]} /> : BUST_TORSO[who](id);
  const navy = who === 'henk' && !trui;
  const box = `translate(${r1(x)} ${r1(y)}) scale(${flip ? -scale : scale} ${scale}) translate(-60 -134)`;
  // A woman's shoulders are narrower: her clothes and arms, not her head
  const smal = breedte(who);
  const slank = smal < breedte('stranger');
  const lijf = `${box} translate(${r1(60 - 60 * smal)} 0) scale(${smal} 1)`;
  const shadeFlank = reaches.some((a) => a.side === 'r');
  return (
    <g>
      <g transform={lijf}>
        <defs>
          <clipPath id={`${id}-cut`}><path d={shoulderClip(cutL ? 'reach' : 'hang', cutR ? 'reach' : 'hang')} /></clipPath>
        </defs>
        <g clipPath={`url(#${id}-cut)`}>{torso}{wear}</g>
        {shadeFlank && <path d={FLANK_SHADE} fill="#1b2329" opacity=".2" transform={flip ? 'translate(120 0) scale(-1 1)' : undefined} />}
        {navy && cutR && <path d={FLANK_RIM} fill="none" stroke={PAL.navyRim} strokeWidth="1.4" />}
        {navy && cutL && <path d={FLANK_RIM} fill="none" stroke={PAL.navyRim} strokeWidth="1.4" transform="translate(120 0) scale(-1 1)" />}
      </g>
      {/* The upper arms over the torso, so the round of the shoulder shows and the arm grows out of it
          (behind the torso, a raised arm came out of the side of the chest: 23 December 2026) */}
      {parts.map((p, i) => {
        if (!p.outward) return <g key={i}>{p.upper}</g>;
        const place = `translate(${r1(x)} ${r1(y)}) scale(${(reaches[i].side === 'r' ? scale : -scale) * smal} ${scale}) translate(-60 -134)`;
        const hole = (n: number) => <clipPath id={`${id}-hole${i}${n}`}><path d={ARMHOLE} transform={`${place} translate(${n * 1.4} 0)`} /></clipPath>;
        // The arm in the seam's shade, and over it the arm itself a line's width further out.
        return (
          <g key={i}>
            {hole(0)}
            {hole(1)}
            <path d={p.round} fill={(trui ?? BUST_SLEEVE[who])[1]} clipPath={`url(#${id}-hole${i}0)`} />
            <g clipPath={`url(#${id}-hole${i}1)`}>{p.upper}</g>
          </g>
        );
      })}
      {(hangL || hangR) && <g transform={lijf}><HangArms who={trui ? 'stranger' : who} trui={trui} id={id} left={hangL} right={hangR} slank={slank} /></g>}
      <g transform={box}>
        <g transform={tilt ? `rotate(${tilt} 60 96)` : undefined}>
          {/* The head turns by itself: `flip` mirrors the body */}
          {kop((look === 'l') !== flip ? 'l' : 'r')}
          {/* The round neck of a jumper */}
          {trui && who !== 'amina' && (
            <>
              <path className="echt" d="M48.4 91C51.4 103 68.4 103.6 71.8 90.8Z" fill={HALS[who]} />
              <path d="M45.6 92.8C49 107.2 71 107.8 74.6 92.6L71.8 90.8C68.4 102 51.4 101.4 48.4 91Z" fill={trui[0]} />
              <path d="M45.6 92.8C49 107.2 71 107.8 74.6 92.6" fill="none" stroke={trui[1]} strokeWidth="1" strokeLinecap="round" />
            </>
          )}
        </g>
        {arms && ARMEN.art && <ARMEN.art who={who} arms={arms} />}
      </g>
      {parts.map((p, i) => <g key={i}>{p.lower}</g>)}
      {parts.map((p, i) => p.duim && <g key={i}>{p.duim}</g>)}
    </g>
  );
}

/** The skin at the foot of the neck, in the head's own shade there. */
const HALS: Partial<Record<CharacterId, string>> = { bram: '#ebba95', henk: '#e5ae8a', jada: '#85543a' };
/** How wide the body is drawn against the head. 25 December 2026, the owner on Jada: "te mannelijk, ik denk door de
 *  schouders"; 28 December 2026: "de verhoudingen kloppen nog niet": all shoulders a seventh wider, or the head is too big. */
export const breedte = (who: CharacterId | 'stranger') => (who === 'jada' || who === 'amina' ? 1.05 : 1.14);

/** `arms="forehead"` on the sloping bust: the arm from the box's left shoulder, the elbow up and out,
 *  a flat hand (pose "side") across the forehead, the back of the hand to us; placed as the bust. */
function foreheadReach(x: number, y: number, k: number, flip: boolean): Reach {
  const at = ([bx, by]: Pt): Pt => [x + (flip ? -1 : 1) * (bx - 60) * k, y + (by - 134) * k];
  const [wx, wy] = at([28, 55.5]);
  return { side: flip ? 'r' : 'l', pose: 'side', x: wx, y: wy, rotate: flip ? -76 : 76, mirror: flip, scale: 0.8 * k, elbow: at([6.5, 80]) };
}

/**
 * A reaching arm and its hand in the body's own size (6 December 2026, the owner: "de verhouding
 * tussen het lijf en de arm is wel heel verschillend": the arm took its width from the hand, and
 * the hands were drawn large, so a waving arm was nearly twice as thick as the one hanging beside
 * it). FIT_HAND is the largest hand on a bust, per unit of the bust's scale (a hand given larger is
 * drawn at this size); FIT_ARM the arm's least width at the shoulder and at the elbow, in the
 * bust's own units (the hanging arm is 15 and 13 there).
 */
export const FIT_HAND = 0.84;
const FIT_ARM: [number, number] = [17, 15.5];

/**
 * The torso in the box with sloping shoulders: each side either ends in a rounded shoulder that a
 * hanging arm covers ('hang'), or in the flank under a reaching arm ('reach').
 */
export function shoulderClip(left: 'hang' | 'reach', right: 'hang' | 'reach') {
  const [[ax, ay], [bx, by]] = FLANK;
  const r = right === 'hang' ? 'L76 -40L76 92.6Q92 95 95 104L95 134.2' : `L${ax} -40L${ax} ${ay}L${bx} ${by}L${bx} 134.2`;
  const l = left === 'hang' ? 'L25 134.2L25 104Q28 95 44 92.6L44 -40' : `L${120 - bx} 134.2L${120 - bx} ${by}L${120 - ax} ${ay}L${120 - ax} -40`;
  return `M60 -40${r}${l}Z`;
}

/**
 * The upper arms hanging from the shoulders, cut at the bust's lower edge. The outside runs on from
 * the shoulder line in one curve, the inside is a fold from the armpit down, so the arm is part of
 * the body (as a loose rounded bar it read as a doll's arm stuck on: the owner on the proportions,
 * 23 December 2026). The shoulders are about 2.3 faces wide.
 */
export function HangArms({ who, id, left, right, trui, slank = false }: { who: CharacterId | 'stranger'; id: string; left: boolean; right: boolean; /** A woman's arm: it goes straight down. */ slank?: boolean; /** A stranger's jumper instead of his suit. */ trui?: [string, string] }) {
  const [sleeve, cuff] = who === 'stranger' ? trui ?? [PAL.slate, PAL.slateDark] : BUST_SLEEVE[who];
  const [skin, shade] = SKIN[who === 'stranger' ? 'henk' : who];
  const bare = who === 'jada';
  const outer = slank ? 'M36 96.8C28 98 22.6 102 21.2 109.6C20.2 116 21.2 125 20.4 142H32.4C33 132 34.2 122 33.6 113Q32.6 103 36 96.8Z' : 'M36 96.6C27 97.4 21.4 101.4 19.8 109C18.4 116 18.6 124 16.6 142H31.4C32.6 132 34.2 122 33.6 113Q32.6 103 36 96.6Z';
  /** `lit`: the arm on the light side; the other one has its shade along the outside. */
  const arm = (lit: boolean) => (
    <>
      {bare && <path d="M22 114C21.4 122 22 130 21.4 142H31.4C31.8 132 32.6 122 32.4 114Z" fill={skin} stroke={shade} strokeWidth="1.3" paintOrder="stroke" />}
      {bare && !lit && <path d="M22 114C21.4 122 22 130 21.4 142H24.4C24.8 130 24.8 122 25.8 114Z" fill={shade} opacity=".7" />}
      <path d={bare ? 'M36 96.8C28 98 22.6 102 21.2 109.6L19.8 121.4C24 123.4 29.6 123.6 33.6 122.4L33.4 113Q32.4 103 36 96.8Z' : outer} fill={sleeve} stroke={who === 'henk' ? PAL.navyRim : who === 'stranger' && !trui ? PAL.steelDark : 'none'} strokeWidth="2.4" paintOrder="stroke" />
      {!lit && <path d={bare ? 'M28.6 99.2C24.6 101.4 22 104.6 21.2 109.6L19.8 121.4L24 122.7C24 114 24.6 106 28.6 99.2Z' : slank ? 'M28.6 99.2C24.6 101.4 22 104.6 21.2 109.6C20.2 116 21.2 125 20.4 142H25C25.4 126 24 111 28.6 99.2Z' : 'M28 98.6C23.4 100.6 20.8 104 19.8 109C18.4 116 18.6 124 16.6 142H22.4C23.6 126 22.6 110 28 98.6Z'} fill={cuff} opacity=".75" />}
      {/* The fold between the arm and the body, and the creases of a sleeve at the elbow */}
      <path d={who === 'bram' ? 'M36 96.6Q32.4 103 33.6 113C34 122 32.6 132 31.4 142' : bare ? 'M33 106Q33 109 33.4 113V122' : 'M33 106C34.2 116 32.8 130 31.4 142'} fill="none" stroke={cuff} strokeWidth="1.4" strokeLinecap="round" />
      {!bare && <path className="pic-fine" d={plooi([32.8, 127.6], [21.4, 124], 2.4, 1.2) + plooi([33.4, 121], [24, 116], 2, 1) + plooi([slank ? 21.6 : 18, 130.4], [27.6, 132], 1.8, -0.8) + plooi([34, 107.6], [26.6, 103.4], 1.8, 0.8)} fill={cuff} opacity=".75" />}
    </>
  );
  return (
    <>
      <defs>
        <clipPath id={`${id}-arms`}><rect x="-20" y="60" width="160" height="74" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-arms)`}>
        {left && arm(true)}
        {right && <g transform="translate(120 0) scale(-1 1)">{arm(false)}</g>}
      </g>
    </>
  );
}

/** The body's flank under the armpit on the box's right, where a reaching arm takes the shoulder:
 *  from the shoulder line at x 91 a little outward to x 93.4 at the bottom edge. */
const FLANK: [Pt, Pt] = [[91, 98], [93.4, 134]];
/** The armhole on the box's right: where a reaching arm that goes outward or up meets the body. The arm
 *  ends in this seam, at the same place as the hanging arm's fold. With its own round end over the
 *  chest, the shoulder seemed to sit on the chest (the owner, 23 December 2026). */
const ARMHOLE = 'M160 -90L60 -90L82 94.6Q87.2 98 87.6 106Q87.6 111 86.8 116L86.2 180L160 180Z';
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
  /** Another hand than the kit's, drawn at the wrist in its place (a thumb down). */
  ownHand?: ReactNode;
  /** The held thing keeps its place and size on the card when the hand is fitted to the body (see
   *  FIT_HAND): it is sized to the scene, not to the hand (a sheet of paper, a jumper on someone). */
  keep?: boolean;
  /** Two hands ("pinch") hold one thing, the `hold` of the last of them: both thumbs come over it. */
  samen?: boolean;
  /** Drawn between the forearm and the hand, standing still when they move (a table the forearm is
   *  behind, with the hand over it). */
  front?: ReactNode;
  /** Drawn over the body but under the forearm, standing still (a table the forearm rests on). */
  under?: ReactNode;
}

/**
 * The parts of a reaching arm (6 December 2026, the owner: "zorg dat de arm niet los staat van het
 * lijf maar als een onderdeel werkt"): the upper arm starts inside the shoulder, under the clothes'
 * shoulder (drawn before the torso), the elbow sits where the forearm (straight on from the hand)
 * ends, and the forearm and the kit's hand are drawn over the body.
 */
function reachParts(who: CharacterId, bx: number, by: number, k: number, a: Reach, trui?: [string, string]) {
  const [sleeve, cuff] = trui ?? BUST_SLEEVE[who];
  const skin = SKIN[who];
  const bare = who === 'jada' && !trui;
  const S0: Pt = [bx + ((a.side === 'l' ? 26.4 : 93.6) - 60) * k * breedte(who), by + (104 - 134) * k];
  const W0: Pt = [a.x, a.y];
  const along = a.elbow ? (Math.atan2(W0[0] - a.elbow[0], a.elbow[1] - W0[1]) * 180) / Math.PI : 0;
  const rot = a.rotate ?? along;
  const hs0 = a.scale ?? 0.8;
  // The hand no larger than the body allows (FIT_HAND), its middle where it was given (so it still
  // lies on the heart, the forehead, the thing it holds): the wrist moves up along the hand. A free
  // hand (a wave) moves less, so the forearm does not grow long. What it holds shrinks with it,
  // about the wrist, unless it is to `keep` its size.
  const hs = Math.min(a.pose === 'vel' ? hs0 * 1.12 : hs0, FIT_HAND * k);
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
  const out = a.side === 'l' ? -1 : 1;
  // The arm goes away from the chest: the armhole cuts its top (see ARMHOLE). An arm that hangs down and
  // in keeps its outside on the line of the hanging arm, so the shoulder does not stand out as a ball.
  const outward = out * (E[0] - S0[0]) > -4 * k;
  const S: Pt = [S0[0] + out * down * (outward ? 1.2 * k : Math.min(1.2 * k, 6.9 * k - wS / 2)), S0[1] + down * (wS / 2 - 6.2 * k)];
  // Jada's short T-shirt sleeve over the top of the arm: cut off straight, with a hem in its shade,
  // so it reads apart from her body (not a ball on the shoulder).
  // One curved arm through the shoulder, the elbow and the wrist, thicker at the shoulder and just below
  // the elbow. The two halves overlap at the elbow, so a waving forearm stays on the arm.
  const joints: [Pt, Pt, Pt] = [S, E, into];
  const w: Profile = [[0, wS], [0.18, wS * 1.05], [0.47, wE * 0.95], [0.64, wE * 1.02], [1, wW]];
  const cloth = bare ? skin[0] : sleeve;
  const sl = Math.min(0.42, (15 * k) / (Math.hypot(E[0] - S[0], E[1] - S[1]) || 1) / 2 + 0.1);
  const wide: Profile = [[0, wS * 1.12], [0.18, wS * 1.16], [0.5, wS * 1.12], [1, wS]];
  const upper = (
    <g>
      <path d={tube(joints, w, { round: true, t1: 0.62 })} fill={cloth} className="pic-stil" />
      {rand(joints, w, bare ? skin[1] : cuff, 0.04, 0.62, 0.7)}
      {bare && <path d={tube(joints, wide, { round: true, t1: sl })} fill={sleeve} />}
      {bare && rand(joints, wide, cuff, 0, sl, 0.75)}
    </g>
  );
  const forearm = (
    <>
      <path d={tube(joints, w, { t0: 0.42 })} fill={cloth} />
      {rand(joints, w, bare ? skin[1] : cuff, 0.42, 1, 0.7)}
      {!bare && crease(joints, wE, cuff, 1.6 * k + 0.4)}
    </>
  );
  const pivot = line(joints)[5].at;
  // Held up at its lower edge: the palm towards us, the thumb on the side of the body
  const vel = a.pose === 'vel';
  const klem = (vel || a.pose === 'pinch') && a.hold;
  const mirror = vel ? a.side === 'l' : a.mirror;
  const duim = <Hand pose={vel ? 'velduim' : 'knijp'} x={W[0]} y={W[1]} rotate={rot} scale={hs} skin={skin} mirror={mirror} />;
  const hand = (
    <>
      {/* A bare wrist is round: the hand may bend on it without a gap */}
      {bare && <circle cx={W[0]} cy={W[1]} r={wW / 2} fill={skin[0]} />}
      {!klem && held(a.hold)}
      {a.ownHand ?? <Hand pose={a.pose ?? 'open'} x={W[0]} y={W[1]} rotate={rot} scale={hs} skin={skin} mirror={mirror} sleeve={bare ? undefined : [sleeve, cuff]} arm={12} mouw={Math.max(-70, Math.min(70, ((((rad * 180) / Math.PI - rot + 540) % 360) - 180)))} />}
      {/* A flat thing goes between the index finger and the thumb */}
      {klem && <>{held(a.hold)}{!a.samen && duim}</>}
      {held(a.over)}
    </>
  );
  const m = a.move;
  const moved = (part: ReactNode) => (m ? <Move kind={m.kind} turn={m.turn} dx={m.dx} dy={m.dy} once={m.once} at={pivot}>{part}</Move> : part);
  // `front` (a table edge, a counter) lies between the forearm and the hand and stands still.
  /** The arm's top as one shape, for the seam at the armhole. */
  const round = bare ? tube(joints, wide, { round: true, t1: sl }) : tube(joints, w, { round: true, t1: 0.62 });
  return { upper, outward, round, duim: a.samen && duim, lower: <>{a.under}{a.front ? <>{moved(forearm)}{a.front}{moved(hand)}</> : moved(<>{forearm}{hand}</>)}</> };
}
