import { useId, type CSSProperties, type ReactNode } from 'react';
import { Boot, Capsule, MascotHead, r1, type HeadId, type V } from './Mascot';
import { Hand, PAL, SKIN, type HandPose } from '../pictures/kit';
import { FlameArt } from "./StreakArt";

/**
 * Celebration scenes for the end of a lesson and the day streak. The cast's own heads sit on
 * full-body rigs here, so the colleagues look exactly like the ones the learner just practised
 * with. The tone is calm and professional (a work tool, not a game):
 *
 *  - LessonCelebration (lesson complete): Bram and Jada stand on the shop floor; Bram gives a
 *    thumb up, Jada raises an open hand.
 *  - StreakHero (day-streak milestone): Bram stands on the podium beside the streak flame, thumb up.
 *
 * Choreography (styles.css, "Celebrations"): the scene fades up once, the thumb comes up once,
 * Jada's hand just after it, then only a blink. No confetti, bursts, leaps or loops. The settled pose is the base style, so
 * with prefers-reduced-motion the still scene is complete.
 */

/* ------------------------------------------------------------------------------------------
 * Full-body action rig, built from the flat primitives in Mascot.tsx: slim capsule limbs that
 * start inside a slim, straight-shouldered torso (so shoulders and hips attach cleanly), the word
 * pictures' hands, work boots, and the cast's own head. The torso is drawn upright around the pelvis and tilted along the line of action.
 * All angles are screen angles: 0 right, 90 down.
 * ---------------------------------------------------------------------------------------- */

const RAD = Math.PI / 180;
const go = ([x, y]: V, len: number, deg: number): V => [x + len * Math.cos(deg * RAD), y + len * Math.sin(deg * RAD)];
/** A point in torso space (pelvis at 0,0, torso upright) placed in the scene. */
const place = ([x, y]: V, tilt: number, [px, py]: V): V => {
  const c = Math.cos(tilt * RAD);
  const s = Math.sin(tilt * RAD);
  return [px + x * c - y * s, py + x * s + y * c];
};
const origin = ([x, y]: V): CSSProperties => ({ transformOrigin: `${r1(x)}px ${r1(y)}px` });

interface Outfit {
  skin: string;
  shade: string;
  sleeve: string;
  /** Short sleeves: the forearm is bare. */
  bare?: boolean;
  leg: string;
  shoe: string;
  /** Upper arm, forearm, thickness. */
  arm: [number, number, number];
  /** Thigh, shin, thickness. */
  legs: [number, number, number];
  shoulder: V;
  hip: V;
  neck: number;
  headScale: number;
  torsoPath: string;
  torso: ReactNode;
}

/**
 * Slim torsos in the cast's system (the same as `Character` and `Bust`): straight, slightly
 * sloping shoulders with a small rounded corner, straight sides tapering a little to the hips,
 * cut off flat where the trousers start. Torso space: pelvis at (0, 0), up is negative.
 */
const slimTorso = (sh: number, hip: number, top: number, bottom: number) =>
  `M${-hip} ${bottom}L${-sh} ${top + 10}Q${-sh + 0.6} ${top + 1.5} ${-sh + 9} ${top}H${sh - 9}` +
  `Q${sh - 0.6} ${top + 1.5} ${sh} ${top + 10}L${hip} ${bottom}Z`;
const BRAM_TORSO = slimTorso(24, 16.5, -47, 11);
const JADA_TORSO = slimTorso(19.5, 14, -41, 10);
/** The one crisp shade on the right of the clothes (light from the top left). */
const torsoShade = (x0: number, x1: number) => <path d={`M${x0} -60H34V20H${x1}Z`} fill="#000" opacity=".13" />;

const OUTFITS: Record<HeadId, Outfit> = {
  // Smaller heads, broader shoulders, longer legs (28 December 2026, the owner: "de verhoudingen kloppen
  // nog niet"): the head is a good fifth of the height, not a quarter.
  bram: {
    skin: SKIN.bram[0],
    shade: SKIN.bram[1],
    sleeve: PAL.blue,
    leg: PAL.navy,
    shoe: PAL.brown,
    arm: [24, 22, 10],
    // Longer legs (12 December 2026, the owner: "verbeter de poppetjes"): with 17 + 15 the
    // trousers were a fifth of his height and he looked short and stocky; now about a third.
    legs: [33, 31, 13],
    shoulder: [20.5, -39],
    hip: [8, 4],
    neck: -46,
    headScale: 0.7,
    torsoPath: BRAM_TORSO,
    torso: (
      <>
        {/* Hi-vis vest over a blue work shirt, as on the lesson Bram: silver braces and band. */}
        <path d={BRAM_TORSO} fill={PAL.orange} />
        <path d="M-8.5 -48L0 -32.5L8.5 -48Z" fill={PAL.blue} />
        <path d="M-7.6 -47.4L0 -41.6L-3.6 -38.6ZM7.6 -47.4L0 -41.6L3.6 -38.6Z" fill={PAL.blueLight} />
        <path d="M-11 -46V-20M11 -46V-20" stroke={PAL.silver} strokeWidth="3.6" />
        <rect x="-24" y="-21" width="48" height="4.4" fill={PAL.silver} />
        <rect x="-24" y="-17.8" width="48" height="1.2" fill={PAL.silverShade} />
        <path d="M0 -32.5V-3" stroke={PAL.orangeShade} strokeWidth="1.4" />
        <rect x="4.5" y="-31" width="7" height="5.6" rx=".8" fill={PAL.orangeShade} />
        <rect x="-24" y="-3" width="48" height="16" fill={PAL.navy} />
        <rect x="-24" y="-3" width="48" height="2.2" fill={PAL.navyShade} />
      </>
    ),
  },
  jada: {
    skin: SKIN.jada[0],
    shade: SKIN.jada[1],
    sleeve: PAL.yellow,
    bare: true,
    leg: PAL.blue,
    shoe: PAL.redShade,
    // Taller (12 December 2026): longer legs and a larger head, so she stands as an adult colleague
    // beside Bram (about nine tenths of his height), not as a child.
    arm: [20, 19, 8.5],
    legs: [29, 27, 11.5],
    shoulder: [16.5, -33.5],
    hip: [6.5, 4],
    neck: -39.6,
    headScale: 0.66,
    torsoPath: JADA_TORSO,
    torso: (
      <>
        {/* Yellow tee under blue dungarees: a bib, two straps and the trousers block. */}
        <path d={JADA_TORSO} fill={PAL.yellow} />
        <path d="M-5.6 -41.6L0 -37.4L5.6 -41.6" fill="none" stroke={PAL.yellowShade} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M-12.6 -40L-9 -24M12.6 -40L9 -24" stroke={PAL.blue} strokeWidth="3.6" />
        <rect x="-10" y="-25" width="20" height="24" fill={PAL.blue} />
        <rect x="-10.6" y="-26.4" width="3.4" height="3.4" rx=".7" fill={PAL.brass} />
        <rect x="7.2" y="-26.4" width="3.4" height="3.4" rx=".7" fill={PAL.brass} />
        <rect x="-5" y="-19" width="10" height="6" rx=".8" fill={PAL.blueShade} />
        <rect x="-22" y="-4" width="44" height="16" fill={PAL.blue} />
      </>
    ),
  },
};

/**
 * A hand's size against the arm (12 December 2026): the thumb up was nearly as big as the head and
 * read as a lump, and the hanging flat hands as long leaves. About as long as the face now.
 */
const HAND_SIZE: Partial<Record<HandPose, number>> = { thumb: 0.8, side: 0.7, open: 0.88, point: 0.85, fist: 0.85, hold: 0.85, slaap: 0.85, press: 0.85, pinch: 0.85, grip: 0.85 };

/** `flip` puts the thumb on the other side of the forearm. */
type ArmSpec = { a: number; e: number; hand: HandPose; flip?: boolean };
type LegSpec = { t: number; s: number };
interface ActionPose {
  pelvis: V;
  /** Torso tilt along the line of action, and the head's extra tilt on top of it. */
  tilt: number;
  head: number;
  /** Where the small eyes look. */
  gaze?: [number, number];
  shout?: boolean;
  /** Viewer's left / right limbs. */
  armL: ArmSpec;
  armR: ArmSpec;
  legL: LegSpec;
  legR: LegSpec;
  /** Which way the toes point (-1 left, 1 right), per leg. */
  facing: [1 | -1, 1 | -1];
  /** Limbs drawn behind the torso (the far side). */
  behind: Array<'armL' | 'armR' | 'legL' | 'legR'>;
}

/**
 * One arm in two layers: the upper arm hangs from under the shoulder (drawn behind the torso, so
 * the shoulder line stays straight), the forearm and hand come in front.
 */
function Arm({ o, pose, side, cls, seg }: { o: Outfit; pose: ActionPose; side: 'L' | 'R'; cls: string; seg: 'upper' | 'lower' }) {
  const spec = side === 'L' ? pose.armL : pose.armR;
  const S = place([side === 'L' ? -o.shoulder[0] : o.shoulder[0], o.shoulder[1]], pose.tilt, pose.pelvis);
  const [U, F, w] = o.arm;
  const E = go(S, U, spec.a);
  const W = go(E, F, spec.e);
  if (seg === 'upper') {
    return (
      <g className={`fig-arm ${cls}`} style={origin(S)}>
        <Capsule a={S} b={E} w={w * 1.1} w2={w * 0.92} fill={o.bare ? o.skin : o.sleeve} />
        {o.bare && <Capsule a={S} b={go(S, U * 0.42, spec.a)} w={w * 1.3} w2={w * 1.2} fill={o.sleeve} />}
      </g>
    );
  }
  return (
    <g className={`fig-arm ${cls}`} style={origin(S)}>
      <Capsule a={E} b={W} w={w * 0.92} w2={w * 0.78} fill={o.bare ? o.skin : o.sleeve} />
      <g className="fig-hand" style={origin(W)}>
        <g transform={`translate(${r1(W[0])} ${r1(W[1])}) rotate(${spec.e}) scale(1 ${spec.flip ? -1 : 1})`}>
          {/* The word pictures' hand: along the forearm, thumb up for a thumb up whatever the arm does */}
          <Hand pose={spec.hand} x={0} y={0} rotate={spec.hand === 'thumb' ? -spec.e : 90} scale={r1((w / 17) * (HAND_SIZE[spec.hand] ?? 1))} skin={[o.skin, o.shade]} mirror={spec.hand !== 'thumb'} />
        </g>
      </g>
    </g>
  );
}

function Leg({ o, pose, side, cls }: { o: Outfit; pose: ActionPose; side: 'L' | 'R'; cls: string }) {
  const spec = side === 'L' ? pose.legL : pose.legR;
  const H = place([side === 'L' ? -o.hip[0] : o.hip[0], o.hip[1]], pose.tilt, pose.pelvis);
  const [T, Sh, w] = o.legs;
  const K = go(H, T, spec.t);
  const A = go(K, Sh, spec.s);
  const f = pose.facing[side === 'L' ? 0 : 1];
  return (
    <g className={`fig-leg ${cls}`} style={origin(H)}>
      <Capsule a={H} b={K} w={w * 1.08} w2={w * 0.94} fill={o.leg} />
      <Capsule a={K} b={A} w={w * 0.94} w2={w * 0.84} fill={o.leg} />
      <g transform={`translate(${r1(A[0])} ${r1(A[1])}) rotate(${r1(spec.s - 90)}) scale(${f} 1)`}>
        <Boot w={w} fill={o.shoe} />
      </g>
    </g>
  );
}

/** One cast member in an action pose. Classes let CSS move the parts. */
function Figure({ who, pose, blink }: { who: HeadId; pose: ActionPose; blink?: number }) {
  const o = OUTFITS[who];
  const clip = `figt-${who}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const N = place([0, o.neck], pose.tilt, pose.pelvis);
  const parts = {
    armL: <Arm key="armL" o={o} pose={pose} side="L" cls="fig-armL" seg="lower" />,
    armR: <Arm key="armR" o={o} pose={pose} side="R" cls="fig-armR" seg="lower" />,
    legL: <Leg key="legL" o={o} pose={pose} side="L" cls="fig-legL" />,
    legR: <Leg key="legR" o={o} pose={pose} side="R" cls="fig-legR" />,
  };
  const names = ['legL', 'legR', 'armL', 'armR'] as const;
  return (
    <g className={`fig fig-${who}`} style={origin(pose.pelvis)}>
      {names.filter((n) => pose.behind.includes(n)).map((n) => parts[n])}
      {names.filter((n) => n.startsWith('leg') && !pose.behind.includes(n)).map((n) => parts[n])}
      <Arm o={o} pose={pose} side="L" cls="fig-armL" seg="upper" />
      <Arm o={o} pose={pose} side="R" cls="fig-armR" seg="upper" />
      <g className="fig-body" style={origin(pose.pelvis)}>
        <g transform={`translate(${r1(pose.pelvis[0])} ${r1(pose.pelvis[1])}) rotate(${pose.tilt})`}>
          <defs>
            <clipPath id={clip}><path d={o.torsoPath} /></clipPath>
          </defs>
          <g clipPath={`url(#${clip})`}>
            {o.torso}
            {torsoShade(o.shoulder[0] - 6, o.shoulder[0] - 4)}
          </g>
        </g>
      </g>
      <g className="fig-head" style={origin(N)}>
        <g transform={`translate(${r1(N[0])} ${r1(N[1])}) rotate(${pose.tilt + pose.head}) scale(${o.headScale})`}>
          <MascotHead who={who} gaze={pose.gaze} blink={blink} shout={pose.shout} />
        </g>
      </g>
      {names.filter((n) => n.startsWith('arm') && !pose.behind.includes(n)).map((n) => parts[n])}
    </g>
  );
}

/**
 * Bram stands relaxed, one hand down, the other a thumb up at chest height. The hanging hand is
 * the flat hand seen from the side (palm to the thigh), as a relaxed hand looks from the front:
 * the fist of before read as a loose paw (owner, 6 December 2026).
 */
const BRAM_STAND: ActionPose = {
  pelvis: [100, 171],
  tilt: 0,
  head: 3,
  gaze: [0.4, 0],
  armL: { a: 103, e: 96, hand: 'side' },
  armR: { a: 72, e: -28, hand: 'thumb' },
  legL: { t: 97, s: 93 },
  legR: { t: 84, s: 90 },
  facing: [-1, 1],
  behind: [],
};

/** Jada stands beside him and raises an open hand: a small, friendly wave. */
const JADA_STAND: ActionPose = {
  pelvis: [178, 180],
  tilt: 0,
  head: -4,
  gaze: [-0.6, 0],
  armL: { a: 102, e: 95, hand: 'side' },
  armR: { a: 58, e: -78, hand: 'open', flip: true },
  legL: { t: 95, s: 91 },
  legR: { t: 84, s: 88 },
  facing: [-1, 1],
  behind: [],
};

/** Lesson complete: Bram and Jada stand on the floor; Bram gives a thumb up, Jada a small wave. */
export function LessonCelebration({ className }: { className?: string }) {
  return (
    <div className={`cel-scene ${className ?? ''}`} aria-hidden>
      {/* Room above the taller figures for Bram's bubble (12 December 2026): the scene is drawn 1.1
          times smaller in the same box (the same 320 : 260 shape, the floor where it was). */}
      <svg className="cel-svg" viewBox="-16 -26 352 286" focusable="false">
        {/* Where they stand: the hall, with a rack of boxes and the roller door (22 December 2026). */}
        <g className="cel-place" fill="currentColor">
          <rect x="-12" y="78" width="344" height="172" rx="18" opacity=".2" />
          <path opacity=".2" d="M8 250V112h5v138zM74 250V112h5v138zM16 126h24v18H16zM44 120h22v24H44zM20 172h26v18H20zM50 176h18v14H50zM16 214h22v22H16zM42 208h28v28H42z" />
          <path opacity=".34" d="M8 144h71v5H8zM8 190h71v5H8zM8 236h71v5H8zM26 126h4v7h-4zM53 120h4v8h-4zM31 172h4v7h-4zM54 208h4v8h-4z" />
          <path opacity=".2" d="M236 250V118h80v132z" />
          <path opacity=".34" d="M236 118h80v6h-80zM242 138h68v3h-68zM242 154h68v3h-68zM242 170h68v3h-68zM242 186h68v3h-68zM242 202h68v3h-68zM242 218h68v3h-68zM242 234h68v3h-68z" />
        </g>
        <rect className="cel-floor" x="-12" y="246" width="344" height="7" rx="3.5" fill="var(--line)" />
        <ellipse className="lv-shadow" cx="100" cy="247" rx="28" ry="4" fill="#000" opacity=".16" />
        <ellipse className="lv-shadow" cx="178" cy="247" rx="22" ry="3.4" fill="#000" opacity=".16" />
        <g className="lv-jada">
          <Figure who="jada" pose={JADA_STAND} blink={3.7} />
        </g>
        <g className="lv-bram">
          <Figure who="bram" pose={BRAM_STAND} blink={3.2} />
        </g>
      </svg>
    </div>
  );
}

/** On the podium: the same calm stance, thumb up, turned a little towards the flame. */
const BRAM_PODIUM: ActionPose = { ...BRAM_STAND, pelvis: [158, 110], head: -3, gaze: [-0.4, 0] };

/** Day-streak milestone: Bram stands on the podium next to the streak flame, thumb up. */
export function StreakHero({ lit = false, className }: { lit?: boolean; className?: string }) {
  return (
    <div className={`streak-hero ${lit ? 'streak-hero-lit' : ''} ${className ?? ''}`} aria-hidden>
      <svg className="streak-svg" viewBox="0 0 240 220" focusable="false">
        <g className="streak-podium">
          <path d="M44 184v14c0 10 34 17 76 17s76-7 76-17v-14z" fill="#a8743e" />
          <path d="M150 198.6v14.6M90 198.6v14.6" stroke="#7e5428" strokeWidth="3" strokeLinecap="round" opacity=".5" />
          <ellipse cx="120" cy="184" rx="76" ry="17" fill="#c8955b" />
          <path d="M60 182c12-7 34-10 52-10" fill="none" stroke="#ebd6b5" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="120" cy="185" rx="44" ry="7.5" fill="#7e5428" opacity=".35" />
        </g>
        <g className="sk-flame">
          <g transform="translate(30 92) scale(1.28)">
            <FlameArt />
          </g>
        </g>
        <g className="sk-bram">
          <Figure who="bram" pose={BRAM_PODIUM} blink={3.4} />
        </g>
      </svg>
    </div>
  );
}
