import type { JSX, ReactNode } from 'react';
import type { CharacterId } from '../components/Characters';
import { Bust } from './bust';
import { Arrow, BUST_SLEEVE, Ground, Hand, Move, PAL, SKIN, Shade, Shine, Sparkle, limb, r1, type Pt } from './kit';
import { Pose, PoseFrame, poseParts } from './poses';

/**
 * Word pictures, group 43 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Zorg (u.care: l.signals, l.transfer).
 *
 *  - "Zeg wat je ziet" (l.signals): four signs you see on a client, each with its own person, its
 *    own place for the hand and its own colour cue. Dizzy: Jada, her head tilted, a hand on her
 *    forehead and a big blue spiral above her head. Sick: Bram, a hand over his mouth, green
 *    cheeks and a green wavy line. Short of breath: Amina, her mouth open, a hand flat on her
 *    chest, pale-blue breath puffs. The fever: an object, a big thermometer with the red column
 *    high, and a small flushed Henk next to it. None of them is the "ziek" of group5 (Amina with a
 *    thermometer in her mouth) or the "hoofd" of group26 (Henk, red pain lines).
 *  - "Iemand helpen opstaan" (l.transfer): three aids with their own outline and colour: the
 *    hoist (a blue mast and boom, a purple sling hanging from it), the walking frame (a red frame,
 *    two small wheels, a basket; not the big wheel of "de rolstoel") and the bed (long and low, the
 *    head end raised, a green blanket). And a pair on the same chair: to get up (the figure stands
 *    in front of the chair, a green arrow up) and to sit down (the figure is on the seat, an
 *    orange arrow down): the pair differs in posture, arrow direction and arrow colour.
 */

/** Extra art in the bust's own 120 x 134 box (see Bust: the same placing). */
function OnBust({ x, y, scale, children }: { x: number; y: number; scale: number; children: ReactNode }) {
  return <g transform={`translate(${r1(x)} ${r1(y)}) scale(${scale}) translate(-60 -134)`}>{children}</g>;
}

/** A forearm from a to b in a sleeve, with a darker cuff at b (bust box units): tapered, as on the busts. */
function Forearm({ who, a, b, t = 13 }: { who: CharacterId; a: Pt; b: Pt; t?: number }) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const c: Pt = [b[0] - ((b[0] - a[0]) * 5) / len, b[1] - ((b[1] - a[1]) * 5) / len];
  const bare = who === 'jada';
  return (
    <g>
      <path d={limb(a, b, t, t * 0.82)} fill={bare ? SKIN[who][0] : BUST_SLEEVE[who][0]} />
      {!bare && <path d={limb(c, b, t * 0.85, t * 0.82)} fill={BUST_SLEEVE[who][1]} />}
    </g>
  );
}

/** A spiral (the sign of "everything turns"), centred on (cx, cy). */
function Spiral({ cx, cy, r, turns = 2.25, color = PAL.sky, width = 4.6 }: { cx: number; cy: number; r: number; turns?: number; color?: string; width?: number }) {
  const n = Math.round(turns * 24);
  const d = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const a = t * turns * 2 * Math.PI;
    const rr = r * (0.08 + 0.92 * t);
    return `${i ? 'L' : 'M'}${r1(cx + Math.cos(a) * rr)} ${r1(cy + Math.sin(a) * rr * 0.8)}`;
  }).join('');
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;
}

/** A small castor wheel. */
function Castor({ cx, cy, r = 6 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.slateDark} />
      <circle cx={cx} cy={cy} r={r * 0.42} fill={PAL.mist} />
    </g>
  );
}

/** A wooden chair seen from the side, its back on the left: the seat's top at y 83. */
function Chair() {
  return (
    <g>
      <rect x="23" y="84" width="5.6" height="21" rx="1.2" fill={PAL.woodShade} />
      <rect x="53" y="84" width="5.6" height="21" rx="1.2" fill={PAL.woodShade} />
      <rect x="21.4" y="38" width="7.6" height="50" rx="1.6" fill={PAL.wood} />
      <rect x="21.4" y="38" width="7.6" height="5" rx="1.6" fill={PAL.woodShade} />
      <rect x="21.4" y="83" width="39" height="6.4" rx="1.6" fill={PAL.card} />
      <rect x="21.4" y="87" width="39" height="2.4" rx="1" fill={PAL.cardDark} />
    </g>
  );
}

/*
 * Henk at the chair ("gaan zitten", "opstaan"): the posed figure of ./poses.tsx, placed in picture
 * units. Both share the foot on the floor (the ankle at FOOT), so on the intro card of "opstaan" he
 * rises from the seat: the shin turns about the ankle, the thigh about the knee, the body about the hip
 * (the chain nests, as in "tillen"), from the pose of "gaan zitten" to the still pose.
 */
const SIT_S = 1.15;
const FOOT: Pt = [67, 99.4];
/** Picture units to the posed figure's units (hip at 0, 0). */
const toFig = (hip: Pt, p: Pt): Pt => [r1((p[0] - hip[0]) / SIT_S), r1((p[1] - hip[1]) / SIT_S)];
/** Henk sitting on the seat: the thighs level, the shins straight down, the hands on the thighs. */
const SIT_HIP: Pt = [43.4, 77.2];
const SIT_KNEE: Pt = [67, 77.2];
/** Henk getting up: the hips off the seat, the knees ahead of the feet, the body forward, the hands on the knees. */
const RISE_SHIN = 22;
const RISE_THIGH = 40;
const RISE_LEAN = 30;
const rad = (d: number) => (d * Math.PI) / 180;
const RISE_KNEE: Pt = [FOOT[0] + 22.2 * Math.sin(rad(RISE_SHIN)), FOOT[1] - 22.2 * Math.cos(rad(RISE_SHIN))];
const RISE_HIP: Pt = [RISE_KNEE[0] - 24 * Math.cos(rad(RISE_THIGH)), RISE_KNEE[1] - 24 * Math.sin(rad(RISE_THIGH))];

/** Henk sitting down on the chair. */
function Sitting() {
  const h = SIT_HIP;
  return (
    <Pose who="henk" x={h[0]} y={h[1]} s={SIT_S} expr="pleased" thighFront
      near={[toFig(h, SIT_KNEE), toFig(h, FOOT)]}
      far={[toFig(h, [SIT_KNEE[0] - 2, SIT_KNEE[1] + 0.6]), toFig(h, [FOOT[0] - 2.4, FOOT[1]])]}
      nearArm={[[11.6, -12.6], [17.4, -6.2]]}
      farArm={[[-3, -14], [10, -7.6]]}
    />
  );
}

/** Henk getting up from the chair: drawn in the rising pose, with the chain that brings him up from the seat. */
function Rising() {
  const h = RISE_HIP;
  const k = toFig(h, RISE_KNEE);
  const f = toFig(h, FOOT);
  const hand = toFig(h, [RISE_KNEE[0] - 1.4, RISE_KNEE[1] - 6.8]);
  const p = poseParts({
    who: 'henk', x: h[0], y: h[1], s: SIT_S, lean: RISE_LEAN, expr: 'neutral', gaze: [1, 0.4],
    near: [k, f],
    far: [[k[0] - 1.8, k[1] + 0.6], [f[0] - 2.1, f[1]]],
    nearArm: [toFig(h, [RISE_KNEE[0] - 12, RISE_KNEE[1] - 16]), hand],
    farArm: [toFig(h, [RISE_KNEE[0] - 15, RISE_KNEE[1] - 14]), [hand[0] - 2, hand[1] + 1]],
  });
  // Seated, the shin is straight up, the thigh level and the body upright: each turns back from that.
  const shin = (c: ReactNode) => <Move kind="turn" turn={-RISE_SHIN} at={f}>{c}</Move>;
  const thigh = (c: ReactNode) => shin(<Move kind="turn" turn={RISE_SHIN - RISE_THIGH} at={k}>{c}</Move>);
  const body = (c: ReactNode) => thigh(<Move kind="turn" turn={RISE_THIGH - RISE_LEAN} at={[0, 0]}>{c}</Move>);
  return (
    <PoseFrame x={h[0]} y={h[1]} s={SIT_S}>
      {body(p.farArm)}
      {thigh(p.farThigh)}
      {shin(p.farShin)}
      {p.farShoe}
      {shin(p.nearShin)}
      {p.nearShoe}
      {body(p.body)}
      {thigh(p.nearThigh)}
      {body(p.nearArm)}
    </PoseFrame>
  );
}

export default {
  // "duizelig": dizzy — Jada, her head tilted, a hand on her forehead; a big blue spiral above her head.
  'w.duizelig': () => (
    <g>
      <Bust who="jada" x={56} y={126} scale={0.72} emotion="confused" arms="forehead" tilt={9} bold />
      <Spiral cx={66} cy={24} r={17} width={5} />
      <Sparkle x={96} y={44} r={6} />
      <Sparkle x={24} y={30} r={4.5} />
    </g>
  ),

  // "misselijk": sick, about to throw up — Bram with green cheeks, a hand over his mouth, a green wavy line.
  'w.misselijk': () => (
    <g>
      <Bust who="bram" x={54} y={128} scale={0.92} emotion="sick" tilt={-5} bold />
      <OnBust x={54} y={128} scale={0.92}>
        <ellipse cx="49" cy="70.5" rx="5.6" ry="4.6" fill={PAL.leaf} opacity=".75" />
        <ellipse cx="71" cy="68" rx="5.4" ry="4.4" fill={PAL.leaf} opacity=".75" />
        <Forearm who="bram" a={[100, 134]} b={[87, 92]} />
        {/* The hand flat over the mouth, its back to us, the fingers across it (the kit's open hand,
            5 December 2026) */}
        <Hand pose="open" x={86} y={88} rotate={-74} scale={0.84} skin={SKIN.bram} />
      </OnBust>
      <path d="M90 24Q95 18 100 24T110 24M92 36Q96 31 100 36T108 36" fill="none" stroke={PAL.leaf} strokeWidth="4" strokeLinecap="round" />
    </g>
  ),

  // "benauwd": short of breath — Amina, her mouth open, a hand flat on her chest; short breath puffs.
  'w.benauwd': () => (
    <g>
      <Bust who="amina" x={50} y={128} scale={0.84} emotion="worried" talk bold />
      <OnBust x={50} y={128} scale={0.84}>
        <Forearm who="amina" a={[100, 132]} b={[80, 114]} />
        <Hand pose="open" x={82} y={113} rotate={-80} scale={0.7} skin={SKIN.amina} />
      </OnBust>
      {/* Breath: three short puffs going out from the mouth */}
      <g fill="none" stroke={PAL.blueLight} strokeWidth="4.6" strokeLinecap="round">
        <path d="M82 79L91 73M84 89H94M82 99L91 105" />
      </g>
      <path d="M96 60a5 5 0 0 1 8 -3a5 5 0 0 1 6 6a4.5 4.5 0 0 1 -2 8.5h-10a5 5 0 0 1 -2 -11.5z" fill={PAL.ice} transform="translate(-3 19)" />
    </g>
  ),

  // "de koorts": the fever — a big thermometer, the red column high; next to it a small flushed Henk.
  'w.koorts': () => (
    <g>
      <Bust who="henk" x={84} y={114} scale={0.56} emotion="sick" bold />
      <OnBust x={84} y={114} scale={0.56}>
        <ellipse cx="42" cy="68" rx="9" ry="6" fill={PAL.red} opacity=".55" />
        <ellipse cx="78" cy="68" rx="9" ry="6" fill={PAL.red} opacity=".55" />
      </OnBust>
      <path d="M104 26Q109 34 109 38A5 5 0 0 1 99 38Q99 34 104 26Z" fill={PAL.ice} />
      {/* The thermometer */}
      <path d="M22 22A12 12 0 0 1 46 22V76A17 17 0 1 1 22 76Z" fill={PAL.mist} />
      <Shade color={PAL.paperShade} opacity={1} at={[46, 56, 8, 60]}>
        <path d="M25.5 22A8.5 8.5 0 0 1 42.5 22V78A13.5 13.5 0 1 1 25.5 78Z" fill={PAL.paper} />
      </Shade>
      <circle cx="34" cy="88" r="11.5" fill={PAL.red} />
      <rect x="29.5" y="24" width="9" height="60" rx="4.5" fill={PAL.red} />
      <path d="M38.5 30V80" stroke={PAL.redShade} strokeWidth="3" strokeLinecap="round" />
      <path d="M52 26H60M52 38H57M52 50H60M52 62H57" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
      <Shine d="M27 26V58" width={3} opacity={0.8} />
    </g>
  ),

  // "de tillift": the hoist — a wheeled base, a blue mast and boom, a purple sling hanging from the bar.
  // Once and slowly: a load is lifted once (the owner's sunrise rule; lifting it three times looks odd).
  'w.tillift': () => (
    <g>
      <Ground cx={58} cy={107} rx={46} ry={4} />
      {/* Base with castors, push handle */}
      <rect x="18" y="92" width="84" height="8" rx="4" fill={PAL.steel} />
      <Castor cx={26} cy={102} />
      <Castor cx={94} cy={102} />
      <path d="M32 54H17" stroke={PAL.steel} strokeWidth="6" strokeLinecap="round" />
      {/* Lifting strut, mast and boom */}
      <path d="M33 76L56 34" stroke={PAL.steel} strokeWidth="5" strokeLinecap="round" />
      <path d="M32 94V30" fill="none" stroke={PAL.sky} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 92V36" stroke={PAL.skyShade} strokeWidth="3" strokeLinecap="round" />
      {/* On the intro card the boom slowly lifts the sling up from low, around the top of the mast */}
      <Move kind="turn" turn={14} at={[32, 30]} once>
      <path d="M32 30L84 18" fill="none" stroke={PAL.sky} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <Shine d="M36 26L74 17" width={2.6} opacity={0.55} />
      {/* Hanger bar and sling: they turn back as much around the boom's end, so they hang straight down */}
      <Move kind="turn" turn={-14} at={[84, 18]}>
      <path d="M84 18V36" stroke={PAL.slate} strokeWidth="4" strokeLinecap="round" />
      <path d="M66 38H102" stroke={PAL.slate} strokeWidth="6" strokeLinecap="round" />
      <Shade color={PAL.purpleShade} opacity={1} at={[108, 66, 12, 30]}>
        <path d="M65 40L69 40L74 62Q84 70 94 62L99 40L103 40L106 66Q104 88 84 88Q64 88 62 66Z" fill={PAL.purple} stroke={PAL.purple} strokeWidth="2" strokeLinejoin="round" />
      </Shade>
      <Shine d="M68 70Q70 80 79 83" color={PAL.purpleLight} width={3} opacity={0.9} />
      </Move>
      </Move>
    </g>
  ),

  // "de rollator": the walking frame with wheels — a red frame, two small wheels, a seat, a basket, hand grips.
  // On the intro card the walking frame rolls in from the left and stops. Once and slowly (it rolls in and stops: it happens once).
  'w.rollator': () => (
    <g>
      <Ground cx={60} cy={107} rx={44} ry={4} />
      <Move kind="from" dx={-32} once>
        {/* Basket in front, under the seat */}
        <path d="M64 60H98L93 82H69Z" fill={PAL.mist} stroke={PAL.mist} strokeWidth="2" strokeLinejoin="round" />
        <path d="M73 62L75 82M81 62V82M90 62L87 82M66 71H96" stroke={PAL.steel} strokeWidth="1.8" strokeLinecap="round" />
        {/* Frame: two legs, and the post up to the hand grip */}
        <path d="M60 56L30 94M58 56L90 94" stroke={PAL.redShade} strokeWidth="8" strokeLinecap="round" />
        <path d="M68 58L40 18" stroke={PAL.red} strokeWidth="8" strokeLinecap="round" />
        <path d="M20 26Q28 34 38 27" fill="none" stroke={PAL.steel} strokeWidth="3" strokeLinecap="round" />
        <path d="M42 17H20" stroke={PAL.slate} strokeWidth="9" strokeLinecap="round" />
        {/* Seat */}
        <rect x="42" y="52" width="50" height="10" rx="4.5" fill={PAL.slate} />
        <path d="M47 55H86" stroke={PAL.steel} strokeWidth="2.2" strokeLinecap="round" />
        <Castor cx={30} cy={94} r={12} />
        <Castor cx={90} cy={94} r={12} />
      </Move>
    </g>
  ),

  // "het bed": the bed — a care bed from the side: the head end raised, a pillow, a green blanket, wheels.
  'w.bed': () => (
    <g>
      <Ground cx={60} cy={107} rx={50} ry={4} />
      <rect x="20" y="78" width="6" height="20" rx="2" fill={PAL.steel} />
      <rect x="94" y="78" width="6" height="20" rx="2" fill={PAL.steel} />
      <Castor cx={23} cy={101} r={5.5} />
      <Castor cx={97} cy={101} r={5.5} />
      <path d="M34 76L28 58" stroke={PAL.steel} strokeWidth="4" strokeLinecap="round" />
      {/* Head and foot board, frame */}
      <rect x="9" y="26" width="8" height="58" rx="3.5" fill={PAL.wood} />
      <rect x="103" y="50" width="8" height="34" rx="3.5" fill={PAL.cardDark} />
      <rect x="12" y="72" width="96" height="9" rx="3" fill={PAL.slate} />
      {/* Mattress: flat part and the raised head end */}
      <rect x="48" y="60" width="56" height="13" rx="4" fill={PAL.mist} />
      <path d="M52 66.5L22 40" stroke={PAL.mist} strokeWidth="13" strokeLinecap="round" />
      <path d="M40 46L26 33.5" stroke="#e3f5ff" strokeWidth="11" strokeLinecap="round" />
      <path d="M41 51L27 38.5" stroke={PAL.ice} strokeWidth="3" strokeLinecap="round" opacity=".7" />
      {/* Blanket */}
      <Shade color={PAL.greenShade} opacity={1} at={[108, 64, 14, 16]}>
        <path d="M60 55H100Q104 55 104 59V73H56V59Q56 55 60 55Z" fill={PAL.green} />
      </Shade>
      <rect x="56" y="55" width="12" height="18" rx="3" fill={PAL.lime} />
    </g>
  ),

  // "opstaan": to get up — Henk gets up from the chair: his hips off the seat, the body forward, the
  // hands pushing on the knees; a green arrow up. On the intro card he rises from the seat (the pose
  // of "gaan zitten"): the shins, the thighs and the back turn up into this pose (Rising).
  'w.opstaan': () => (
    <g>
      <Ground cx={54} cy={106} rx={42} ry={3.6} />
      <Chair />
      <Rising />
      <Arrow from={[104, 94]} to={[104, 22]} color={PAL.leafShade} width={9} head={14} />
    </g>
  ),

  // "gaan zitten": to sit down — Henk sits down on the seat of the same chair; an orange arrow down.
  // On the intro card he comes down onto the seat, once and slowly (it happens once: sitting down).
  'w.gaanzitten': () => (
    <g>
      <Ground cx={54} cy={106} rx={42} ry={3.6} />
      <Chair />
      <Move kind="from" dy={-18} once>
        <Sitting />
      </Move>
      <Arrow from={[104, 22]} to={[104, 94]} color={PAL.orange} width={9} head={14} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
