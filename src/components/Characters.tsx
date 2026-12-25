import { useEffect, useId, useLayoutEffect, useState } from 'react';
import { stillMotion } from '../lib/calm';
import { lastSaying, onSpeech, onSpeechLength } from '../lib/audio';
import { spokenMs } from '../lib/clipTime';
import { mouthNow } from '../lib/mouthBeats';
import type { Expr, TalkFrame } from './Faces';
import { Kop } from './Kop';
import { BUST_SLEEVE, BUST_TORSO, Hand, type HandPose } from '../pictures/kit';
import { tipGender, type CultureTip } from '../content/tipTypes';
import type { Gender } from '../i18n/types';
import { learnerCharacter } from '../lib/voices';

/**
 * The Vloertaal cast: four colleagues from the work floor, drawn in style B "Volwassener" (2 December
 * 2026, docs/tekenstijl.md): adult proportions, a small head on broad shoulders, flat fills with one
 * shade on the right (light from the top left), small eyes under a lid crease and calm mouths.
 *
 *  - Bram: our mascot. Warehouse/construction worker, yellow hard hat, orange hi-vis vest.
 *  - Amina: greenhouse worker in a purple headscarf and a green fleece.
 *  - Henk: the older shift supervisor; short grey hair, grey moustache, glasses, navy jacket.
 *  - Jada: order picker in blue dungarees over a yellow T-shirt, short curly hair.
 *
 * Every character has the same moods; CSS (styles.css, "Characters") animates them:
 * idle breathing + blinking, a moving mouth while talking, a calm nod and a smile when happy, a
 * brief head tilt when sad.
 * With prefers-reduced-motion the pose is shown without motion.
 */
export type CharacterId = 'bram' | 'amina' | 'henk' | 'jada';
/**
 * Body + face state. `idle` is the character's own resting face; `thinking`, `pleased` and
 * `sad` (disappointed) change the face only; `happy` and `cheer` add one calm nod (a thumb for
 * Bram and Jada). `talking` is idle with a moving mouth (or pass `talking` to any mood).
 */
export type Mood = 'idle' | 'talking' | 'thinking' | 'pleased' | 'happy' | 'sad' | 'cheer' | 'wave' | 'tells' | 'yourTurn';

export const CAST: CharacterId[] = ['bram', 'amina', 'henk', 'jada'];

interface Look {
  skin: string;
  shade: string;
  /** Blink rhythm, so a group of characters doesn't blink in sync. */
  blink: number;
  /** Shoulder joints (viewer's left, viewer's right) and upper/lower arm lengths. */
  shoulders: [[number, number], [number, number]];
  arm: [number, number];
  /** Short sleeves: bare forearms. */
  bareForearm?: boolean;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * Bram's mark: a bold stencil V in a 14 x 12.5 box, two arms with a thin bridge gap at the foot
 * (as a sprayed stencil letter). On his hard hat everywhere he appears, and in the app icon
 * (src/components/Logo.tsx), so the mascot and the logo are one.
 */
export const STENCIL_V = 'M0 0H4.6L6.55 6.4V12.5H4.7ZM14 0H9.4L7.45 6.4V12.5H9.3Z';
/** The same V without the bridge gap, for the smallest icon sizes (a gap would only blur). */
export const SOLID_V = 'M0 0H4.6L7 7.6L9.4 0H14L9.3 12.5H4.7Z';

/**
 * The four as the owner approved them from the style study (style B "Volwassener", 2 December 2026):
 * adult proportions, a small head on broad shoulders (the shoulders: BUST in src/pictures/kit.tsx),
 * the colours of the word pictures' palette, and the detail that tells who it is.
 */
/**
 * The rig's body is the bust's clothes (BUST_TORSO) drawn a quarter narrower, and its shoulder joints
 * sit on the shoulder caps of that narrower body: before 2 December 2026 the joints stayed where the
 * old, narrower body had them, so the arms came out of the middle of the vest (the owner: "het hesje
 * zit vreemd").
 */
/** Sample sheet 6 December 2026: 'A' (wide, arms beside), 'B' (narrower), 'C' (narrower, the flanks cut so the arms hang over them). */
const RIG_VARIANT = 'C' as 'A' | 'B' | 'C';
const RIG_WIDTH = RIG_VARIANT === 'A' ? 0.84 : 0.76;
/**
 * 6 December 2026 (the owner: "het lichaam klopt niet altijd"): the body a little wider again (0.76 ->
 * 0.84) and the shoulder joints up into the shoulder caps (y 108.5 -> 104.5), so an arm hangs from
 * the shoulder instead of growing out of the side of the chest.
 */
const RIG_JX = RIG_VARIANT === 'A' ? 32 : RIG_VARIANT === 'B' ? 28 : 22.5;
const RIG_SHOULDERS: [[number, number], [number, number]] = [[60 - RIG_JX, 103], [60 + RIG_JX, 103]];
const ARM_W = RIG_VARIANT === 'A' ? 1 : 0.86;

const LOOKS: Record<CharacterId, Look> = {
  bram: { shoulders: RIG_SHOULDERS, arm: [17.5, 15.5], skin: '#f0c19c', shade: '#d8a079', blink: 4.2 },
  amina: { shoulders: RIG_SHOULDERS, arm: [17.5, 15.5], skin: '#b47b55', shade: '#976244', blink: 5.1 },
  henk: { shoulders: RIG_SHOULDERS, arm: [17.5, 15.5], skin: '#ebb590', shade: '#cf9470', blink: 4.7 },
  jada: { shoulders: RIG_SHOULDERS, arm: [17, 15.5], bareForearm: true, skin: '#8a5739', shade: '#6b4129', blink: 3.8 },
};

/* ------------------------------------------------------------------------------------------
 * The rig. Every arm is three joints (shoulder, elbow, wrist), each a group whose `rotate` is
 * set from a pose; CSS transitions those rotations, so a change of mood moves the arm there
 * like a puppet instead of swapping drawings. Each joint also has an empty animation layer
 * (.ch-arm / .ch-fore / .ch-hand) that the CSS reactions (fist pump, toast, shrug...) move.
 * Angles are absolute screen angles in degrees: 0 points right, 90 down, -90 up.
 * ---------------------------------------------------------------------------------------- */

export type HandKind = 'fist' | 'open' | 'point' | 'thumb' | 'grip';
type Prop = 'mug' | 'clipboard' | 'pot' | 'scanner';

interface ArmPose {
  /** Upper arm, forearm and hand directions. */
  a: number;
  e: number;
  w: number;
  hand: HandKind;
  prop?: Prop;
  /** The hand seen from its palm side, as a hand held up is: the thumb and the index finger on the side of the head. */
  m?: boolean;
  /** CSS reaction on this arm (ch-act-<name>). */
  act?: string;
  /** This arm gestures on the beat while talking. */
  beat?: boolean;
  /** Draw this arm behind the torso. */
  back?: boolean;
}

interface Pose {
  /** Whole-body lean around the feet (weight shift) and head tilt around the neck. */
  lean: number;
  tilt: number;
  /** Head turn: the face slides this far sideways (towards the bubble is +). */
  turn: number;
  l: ArmPose;
  r: ArmPose;
}

/** The pose sheet: every character's own signature stance and its own reactions. */
const POSES: Record<CharacterId, Partial<Record<Mood, Pose>> & { idle: Pose }> = {
  // Bram: eager, weight on the back foot, fist on his hip, points at what he's saying.
  bram: {
    // The word card (Exercises.tsx, Xavier, 23 December 2026): arms at rest while he says the word...
    tells: {
      lean: 0, tilt: 3, turn: 0.8,
      l: { a: 108, e: 70, w: 70, hand: 'open' },
      r: { a: 72, e: 110, w: 110, hand: 'open' },
    },
    // ...then both arms open, palms up, towards the learner: "nu jij". No pointing finger.
    yourTurn: {
      lean: 0, tilt: 5, turn: 0,
      l: { a: 104, e: 214, w: 200, hand: 'open', m: true },
      r: { a: 76, e: -34, w: -20, hand: 'open', m: true },
    },
    idle: {
      lean: 2.5, tilt: 6, turn: 1.6,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      r: { a: 58, e: -100, w: -78, hand: 'point', m: true, beat: true },
    },
    // Right: a calm thumb up, hip hand stays.
    happy: {
      lean: 2, tilt: 5, turn: 1.4,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      r: { a: 62, e: -58, w: 0, hand: 'thumb' },
    },
    // Wrong: the head tilts a little, the hands stay where they are.
    sad: {
      lean: 2, tilt: 2, turn: 0.6,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      r: { a: 58, e: -100, w: -78, hand: 'point', m: true },
    },
    pleased: {
      lean: 2, tilt: 5, turn: 1.4,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      r: { a: 62, e: -58, w: 0, hand: 'thumb' },
    },
    wave: {
      lean: 1.5, tilt: 6, turn: 1.4,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      // m: the thumb on the head side, so the palm (not the back of the hand) faces us.
      r: { a: -24, e: -78, w: -84, hand: 'open', m: true, act: 'wave' },
    },
    thinking: {
      lean: 0, tilt: -6, turn: -1.6,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      r: { a: 150, e: -110, w: -100, hand: 'fist', m: true },
    },
    cheer: {
      lean: 2, tilt: 5, turn: 1.4,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      r: { a: 62, e: -58, w: 0, hand: 'thumb' },
    },
  },
  // Amina: shy, head tilted away, cradles her seedling pot with both hands.
  amina: {
    // "Nu jij" (Xavier, 23 December 2026): the free hand opens towards the learner.
    yourTurn: {
      lean: 0, tilt: 4, turn: 1,
      l: { a: 95, e: -19, w: -20, hand: 'grip', prop: 'pot', m: true },
      r: { a: 76, e: -34, w: -20, hand: 'open', m: true },
    },
    idle: {
      lean: -2, tilt: -6, turn: 1.2,
      l: { a: 95, e: -19, w: -20, hand: 'grip', prop: 'pot', m: true },
      r: { a: 85, e: -161, w: -160, hand: 'grip', beat: true },
    },
    // Right: a calm nod and a smile, the pot in both hands.
    happy: {
      lean: -1, tilt: 6, turn: 1,
      l: { a: 95, e: -19, w: -20, hand: 'grip', prop: 'pot', m: true },
      r: { a: 85, e: -161, w: -160, hand: 'grip' },
    },
    // Wrong: the head tilts a little further.
    sad: {
      lean: -2, tilt: -9, turn: 0.6,
      l: { a: 95, e: -19, w: -20, hand: 'grip', prop: 'pot', m: true },
      r: { a: 85, e: -161, w: -160, hand: 'grip' },
    },
    pleased: {
      lean: -1, tilt: 6, turn: 1,
      l: { a: 95, e: -19, w: -20, hand: 'grip', prop: 'pot', m: true },
      r: { a: 85, e: -161, w: -160, hand: 'grip' },
    },
    thinking: {
      lean: -2, tilt: -8, turn: 2,
      l: { a: 95, e: -19, w: -20, hand: 'grip', prop: 'pot', m: true },
      r: { a: 150, e: -108, w: -100, hand: 'fist', m: true },
    },
    cheer: {
      lean: -1, tilt: 6, turn: 1,
      l: { a: 95, e: -19, w: -20, hand: 'grip', prop: 'pot', m: true },
      r: { a: 85, e: -161, w: -160, hand: 'grip' },
    },
  },
  // Henk: leans back, clipboard under one arm, his coffee mug in the other hand.
  henk: {
    // "Nu jij" (Xavier, 23 December 2026): the free hand opens towards the learner.
    yourTurn: {
      lean: 0, tilt: 3, turn: 1.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 76, e: -34, w: -20, hand: 'open', m: true },
    },
    idle: {
      lean: -2.5, tilt: -4, turn: 1.2,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 72, e: -84, w: -84, hand: 'fist', prop: 'mug', m: true, beat: true },
    },
    // Right: lifts his mug a little to you and nods.
    happy: {
      lean: -1, tilt: 3, turn: 1.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 58, e: -84, w: -84, hand: 'fist', prop: 'mug', m: true },
    },
    pleased: {
      lean: -1, tilt: 3, turn: 1.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 58, e: -84, w: -84, hand: 'fist', prop: 'mug', m: true },
    },
    // Wrong: the head tilts a little.
    sad: {
      lean: -2.5, tilt: -7, turn: 0.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 72, e: -84, w: -84, hand: 'fist', prop: 'mug', m: true },
    },
    thinking: {
      lean: -2.5, tilt: -8, turn: -2,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 72, e: -84, w: -84, hand: 'fist', prop: 'mug', m: true },
    },
    cheer: {
      lean: -1, tilt: 3, turn: 1.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 58, e: -84, w: -84, hand: 'fist', prop: 'mug', m: true },
    },
  },
  // Jada: hip out, hand on that hip, scanner propped up, side-eye and a smirk.
  jada: {
    // "Nu jij" (Xavier, 23 December 2026): the free hand opens towards the learner.
    yourTurn: {
      lean: 1, tilt: 3, turn: 1.6,
      l: { a: 100, e: -78, w: -78, hand: 'grip', prop: 'scanner', m: true },
      r: { a: 76, e: -34, w: -20, hand: 'open', m: true },
    },
    idle: {
      lean: 4, tilt: -8, turn: 2.2,
      l: { a: 100, e: -78, w: -78, hand: 'grip', prop: 'scanner', m: true, beat: true },
      r: { a: 28, e: 154, w: 146, hand: 'fist' },
    },
    // Right: a calm thumb up.
    happy: {
      lean: 4, tilt: -5, turn: 2.4,
      l: { a: 100, e: -78, w: -78, hand: 'grip', prop: 'scanner', m: true },
      r: { a: 62, e: -58, w: 0, hand: 'thumb' },
    },
    pleased: {
      lean: 4, tilt: -5, turn: 2.4,
      l: { a: 100, e: -78, w: -78, hand: 'grip', prop: 'scanner', m: true },
      r: { a: 62, e: -58, w: 0, hand: 'thumb' },
    },
    // Wrong: the head tilts a little, hand stays on the hip.
    sad: {
      lean: 4, tilt: -4, turn: 0.6,
      l: { a: 100, e: -78, w: -78, hand: 'grip', prop: 'scanner', m: true },
      r: { a: 28, e: 154, w: 146, hand: 'fist' },
    },
    thinking: {
      lean: 4, tilt: -10, turn: -2,
      l: { a: 100, e: -78, w: -78, hand: 'grip', prop: 'scanner', m: true },
      r: { a: 28, e: 154, w: 146, hand: 'fist' },
    },
    cheer: {
      lean: 4, tilt: -5, turn: 2.4,
      l: { a: 100, e: -78, w: -78, hand: 'grip', prop: 'scanner', m: true },
      r: { a: 62, e: -58, w: 0, hand: 'thumb' },
    },
  },
};

function poseFor(who: CharacterId, mood: Mood): Pose {
  const sheet = POSES[who];
  return sheet[mood] ?? (mood === 'wave' ? sheet.happy : undefined) ?? sheet.idle;
}

const rot = (deg: number, x: number, y: number): React.CSSProperties => ({ rotate: `${deg}deg`, transformOrigin: `${x}px ${y}px` });
const at = (x: number, y: number): React.CSSProperties => ({ transformOrigin: `${x}px ${y}px` });

/** The kit's poses for the rig's hands (`grip`: the hand round a handle). */
const HAND_POSE: Record<HandKind, HandPose> = { fist: 'fist', open: 'open', point: 'point', thumb: 'thumb', grip: 'hold' };

/**
 * A rig hand: the word pictures' hand (src/pictures/kit.tsx, style B: tapered fingers, no mittens),
 * small, with the wrist at (0, 0) and the hand pointing along +x, thumb towards +y. A thumb up
 * stands upright on the wrist whatever way the forearm points, and is always the viewer's right arm:
 * the character's left hand, which is the kit's hand as it is (see docs/tekenstijl.md, "Left or right hand").
 */
function RigHand({ kind, skin }: { kind: HandKind; skin: [string, string] }) {
  return <Hand pose={HAND_POSE[kind]} x={0} y={0} rotate={kind === 'thumb' ? 0 : 90} scale={0.4} skin={skin} mirror={kind !== 'thumb'} />;
}

/** Props, drawn upright around the hand's centre. */
function PropArt({ prop }: { prop: Prop }) {
  switch (prop) {
    case 'mug':
      // Henk's coffee: a big white mug with a red band and steam. It stands on the body's side of his
      // hand, and his fist closes round its handle (the owner, 23 December 2026: he held it oddly,
      // with his fingers over the mug and the handle sticking out on the other side).
      return (
        <g transform="translate(-13.5 -1)">
          <path d="M6.6 -5.4H11.4Q15 -5.4 15 -1.6V2.4Q15 6.2 11.4 6.2H6.2" fill="none" stroke="#dfe6ec" strokeWidth="2.8" />
          <path d="M-9 -9H8L7 8Q6.6 10.4 4 10.4H-5Q-7.6 10.4 -8 8Z" fill="#f4f7f9" />
          <path d="M3.6 -9H8L7 8Q6.6 10.4 4 10.4H2.6Q4.6 2 3.6 -9Z" fill="#cfd8de" />
          <path d="M-8.7 -3.6H7.7L7.5 -0.2H-8.5Z" fill="#c2412d" />
          <ellipse cx="-0.5" cy="-9" rx="8.5" ry="2.2" fill="#6b3f22" />
          <ellipse cx="-0.5" cy="-9" rx="8.5" ry="2.2" fill="none" stroke="#f4f7f9" strokeWidth="1.2" />
          <path d="M-3.4 -13.4Q-5 -16.6 -3 -19.4M2.4 -13.8Q0.8 -17.2 2.8 -20" fill="none" stroke="#c9d3da" strokeWidth="1.5" strokeLinecap="round" opacity=".8" />
        </g>
      );
    case 'clipboard':
      return (
        <g transform="rotate(-7) translate(-3 -16)">
          <rect x="0" y="0" width="19" height="25" rx="2.4" fill="#b47a45" />
          <rect x="2.4" y="3.4" width="14.2" height="19" rx="1" fill="#fff" />
          <path d="M5 9H14M5 12.6H14M5 16.2H11" stroke="#9aa5ab" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="5.6" y="-1.6" width="7.8" height="4.4" rx="1.4" fill="#8a96a0" />
        </g>
      );
    case 'pot':
      // A terracotta pot with a seedling (greenhouse).
      return (
        <g transform="translate(12 -8) scale(1.3)">
          <path d="M0 -4C-3 -9 -7 -10 -9 -9C-8 -5 -4 -4 0 -4ZM0 -6C2 -12 7 -13 9 -12C9 -7 4 -5 0 -5Z" fill="#7ac70c" />
          <path d="M0 -4V3" stroke="#58a700" strokeWidth="1.8" />
          <path d="M-9 1H9L7 14Q6.6 15.6 5 15.6H-5Q-6.6 15.6 -7 14Z" fill="#e0703f" />
          <path d="M4 1H9L7 14Q6.6 15.6 5 15.6H3.6Q5 8 4 1Z" fill="#c0552a" />
          <rect x="-10.4" y="-0.6" width="20.8" height="4.6" rx="1.6" fill="#ef8a57" />
        </g>
      );
    default:
      // Handheld barcode scanner: dark grey with an orange grip and a red window.
      return (
        <g transform="translate(-1 -5)">
          <path d="M-4 -12Q-4 -15 -1 -15H6Q9 -15 9 -12V-4Q9 -2 7 -1L4 1V8H-1V-1Q-4 -2 -4 -5Z" fill="#3c4a56" />
          <path d="M5 -15H6Q9 -15 9 -12V-4Q9 -2 7 -1L4 1V8H2.6V0L6 -2.6Z" fill="#26313a" />
          <path d="M-1 0H4V8H-1Z" fill="#ff8a1f" />
          <rect x="-2" y="-13" width="9" height="3.6" rx="1.2" fill="#c2412d" />
          <rect x="-0.6" y="-12.2" width="3" height="1.2" rx=".6" fill="#ffb3b3" />
        </g>
      );
  }
}

/** A part of an arm along +x, a little bow in it where the muscle is (no straight bar). */
const muscle = (x1: number, x2: number, y: number, w1: number, w2: number) => {
  const [a, b, d] = [w1 / 2, w2 / 2, x2 - x1];
  return `M${r1(x1)} ${r1(y - a)}C${r1(x1 + d * 0.35)} ${r1(y - a * 1.18)} ${r1(x1 + d * 0.7)} ${r1(y - b * 1.08)} ${r1(x2)} ${r1(y - b)}A${r1(b)} ${r1(b)} 0 0 1 ${r1(x2)} ${r1(y + b)}C${r1(x1 + d * 0.7)} ${r1(y + b * 1.1)} ${r1(x1 + d * 0.35)} ${r1(y + a * 1.2)} ${r1(x1)} ${r1(y + a)}A${r1(a)} ${r1(a)} 0 0 1 ${r1(x1)} ${r1(y - a)}Z`;
};

/** One rigged arm. `side` is the viewer's side. */
function Arm({ pose, who, side }: { pose: ArmPose; who: CharacterId; side: 'l' | 'r' }) {
  const look = LOOKS[who];
  const [sleeve, cuff] = BUST_SLEEVE[who];
  const [sx, sy] = look.shoulders[side === 'l' ? 0 : 1];
  const [U, F] = look.arm;
  const ex = sx + U;
  const wx = ex + F;
  const flip = side === 'l' ? !pose.m : !!pose.m;
  const bare = look.bareForearm;
  const fore = bare ? look.skin : sleeve;
  /** The side of the arm that lies against the chest, and the side the elbow bends to. */
  const inner = side === 'l' ? -1 : 1;
  const bend = Math.sin(((pose.a - pose.e) * Math.PI) / 180) < 0 ? -1 : 1;
  const vouw = { fill: 'none', stroke: cuff, strokeLinecap: 'round' as const };
  return (
    <g className={`ch-arm ch-arm-${side} ${pose.act ? `ch-act-${pose.act}` : ''}`} style={at(sx, sy)}>
      <g className="ch-j" style={rot(pose.a, sx, sy)}>
        {/* No rim all round (that makes a jointed doll): the shade lies on the side of the chest only */}
        {bare && <path d={muscle(sx, ex + 1, sy, 10.6 * ARM_W, 9 * ARM_W)} fill={look.skin} />}
        <path d={bare ? `M${sx - 3} ${sy - 4.8}Q${sx + 3} ${sy - 7.4} ${sx + 10.6} ${sy - 5.8}Q${sx + 12} ${sy} ${sx + 10.6} ${sy + 5.8}Q${sx + 3} ${sy + 7.4} ${sx - 3} ${sy + 4.8}Q${sx - 6} ${sy} ${sx - 3} ${sy - 4.8}Z` : muscle(sx, ex + 1, sy, 12.4 * ARM_W, 10 * ARM_W)} fill={sleeve} />
        <path d={`M${sx + 1.5} ${sy + 5.6 * inner}Q${sx + U * 0.6} ${sy + 5.9 * inner} ${bare ? sx + 10.4 : ex - 1} ${sy + (bare ? 5.6 : 4.3) * inner}${bare ? `Q${sx + 11.8} ${sy} ${sx + 10.4} ${sy - 5.6 * inner}` : ''}`} {...vouw} strokeWidth="1.2" />
        <g className={`ch-fore ${pose.beat ? 'ch-beat' : ''}`} style={at(ex, sy)}>
          <g className="ch-j" style={rot(pose.e - pose.a, ex, sy)}>
            <path d={muscle(ex, wx - 1, sy, (bare ? 9.2 : 10) * ARM_W, (bare ? 7 : 8.4) * ARM_W)} fill={fore} />
            {/* The folds in the bend, and the hem round the wrist */}
            {!bare && (
              <>
                <path d={`M${ex - 2.4} ${sy - 1.6 * bend}Q${ex + 1} ${sy - 1.8 * bend} ${ex + 2.8} ${sy - 4 * bend}M${ex + 0.4} ${sy + 0.8 * bend}Q${ex + 3.8} ${sy} ${ex + 5.4} ${sy - 2.4 * bend}`} {...vouw} strokeWidth=".9" />
                <path d={`M${wx - 4} ${sy - 3.9}H${wx - 0.4}Q${wx + 1} ${sy} ${wx - 0.4} ${sy + 3.9}H${wx - 4}Q${wx - 2.8} ${sy} ${wx - 4} ${sy - 3.9}Z`} fill={sleeve} />
                <path d={`M${wx - 4} ${sy - 3.9}Q${wx - 2.8} ${sy} ${wx - 4} ${sy + 3.9}M${wx - 0.4} ${sy - 3.9}Q${wx + 1} ${sy} ${wx - 0.4} ${sy + 3.9}`} {...vouw} strokeWidth=".9" />
              </>
            )}
            <g className="ch-j" style={rot(pose.w - pose.e, wx, sy)}>
              <g className="ch-hand" style={at(wx, sy)}>
                <g transform={`translate(${wx} ${sy})`}>
                  {pose.prop && (
                    <g className="ch-j" style={rot(-pose.w, 5.5, 0)}>
                      <g transform="translate(5.5 0) scale(.86)">
                        <PropArt prop={pose.prop} />
                      </g>
                    </g>
                  )}
                  <g transform={flip ? 'scale(1 -1)' : undefined}>
                    <RigHand kind={pose.hand} skin={[look.skin, look.shade]} />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/** Which face a mood shows. */
function exprFor(mood: Mood): Expr {
  switch (mood) {
    case 'thinking':
      return 'thinking';
    // A right answer is a calm smile: motion and faces confirm, they do not perform.
    case 'pleased':
    case 'wave':
    case 'happy':
    case 'cheer':
    case 'yourTurn':
      return 'pleased';
    case 'sad':
      return 'disappointed';
    default:
      return 'neutral';
  }
}

/** With no sound to follow (a colleague who appears with a line, "Zonder geluid"): two calm movements. */
const QUIET_TALK: TalkFrame[] = [1, 1, 1, 0, 0, 2, 2, 2, 0];
const TALK_STEP_MS = 60;

/** The mouth while talking: one opening per syllable of the line that sounds (src/lib/mouthBeats.ts). */
function useTalkFrame(on: boolean): TalkFrame | null {
  const [frame, setFrame] = useState<TalkFrame>(1);
  useEffect(() => {
    if (!on || prefersReducedMotion()) return; // a still, slightly open mouth
    let n = 0;
    const step = () => {
      const line = lastSaying();
      setFrame(line ? mouthNow(...line) : QUIET_TALK[n++] ?? 0);
    };
    step();
    const t = window.setInterval(step, TALK_STEP_MS);
    return () => window.clearInterval(t);
  }, [on]);
  return on ? frame : null;
}

export function Character({ who, mood = 'idle', talking: talkingProp, size = 120, flip = false, crop, className }: {
  who: CharacterId;
  mood?: Mood;
  /** Mouth moves (on top of any mood); mood 'talking' means the same. */
  talking?: boolean;
  /** Height in px (the width follows the drawing). */
  size?: number;
  /** Face left instead of right (for a character on the right side of a chat). */
  flip?: boolean;
  /** 'head': just the head, for small places like the top bar. */
  crop?: 'head';
  className?: string;
}) {
  const look = LOOKS[who];
  // The smile shows first and holds for 760 ms; only then may the mouth talk, so the reaction is
  // never swallowed by the spoken answer that starts at 700 ms (see LessonPlayer).
  const reacting = useOneShot(mood === 'happy', 760);
  const talking = (!!talkingProp || mood === 'talking') && !reacting;
  const frame = useTalkFrame(talking);
  const expr = exprFor(mood);
  const pose = crop === 'head' ? { ...POSES[who].idle, tilt: 0, lean: 0 } : poseFor(who, mood);
  const torsoClip = `cht-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const viewBox = crop === 'head' ? '24 18 72 72' : '6 14 108 126';
  const ratio = crop === 'head' ? 1 : 120 / 140;
  const arms = [<Arm key="l" pose={pose.l} who={who} side="l" />, <Arm key="r" pose={pose.r} who={who} side="r" />];
  const figure = (
    <>
      {/* The shadow only shows while the figure jumps (styles.css, ch-jump-shadow): a bust that is cut
          off at the chest does not stand on the ground (6 December 2026). */}
      {crop !== 'head' && <ellipse className="ch-shadow" cx="60" cy="135" rx="40" ry="3.6" fill="#000" opacity="0" />}
      {crop !== 'head' && (
        <defs>
          <linearGradient id={`${torsoClip}-g`} x1="0" y1="126" x2="0" y2="136" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`${torsoClip}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="140">
            <rect x="0" y="0" width="120" height="140" fill={`url(#${torsoClip}-g)`} />
          </mask>
        </defs>
      )}
      <g className="ch-fig">
        {/* The bust stays upright (its cut-off lower edge level with the ground); the weight shift
            (lean) goes into the head's tilt instead (6 December 2026). */}
        {/* The lower edge fades out, like a portrait, instead of a hard cut */}
        <g className="ch-j" mask={crop !== 'head' ? `url(#${torsoClip}-m)` : undefined}>
          <g className="ch-pulse">
            {crop !== 'head' && (
              <>
                {arms.filter((_, i) => (i === 0 ? pose.l : pose.r).back)}
                {/* The bust's broad clothes, a quarter narrower: the rig's arms hang from its shoulders
                    (RIG_SHOULDERS) and still fit the 120-wide box when they point or wave. */}
                <g transform={`translate(60 0) scale(${RIG_WIDTH} 1) translate(-60 0)`}>
                  {RIG_VARIANT === 'C' ? (
                    <>
                      {/* The flanks: the bust's rounded sides would read as arms glued to the body,
                          so they are cut to a chest that narrows a little to the waist; the rig's
                          own arms hang over them. */}
                      <clipPath id={`${torsoClip}-flank`}>
                        <path d="M0 0H120V92.6H76Q93 94 96.6 102.4L95.4 136H24.6L23.4 102.4Q27 94 44 92.6H0Z" />
                      </clipPath>
                      <g clipPath={`url(#${torsoClip}-flank)`}>{BUST_TORSO[who](torsoClip)}</g>
                    </>
                  ) : BUST_TORSO[who](torsoClip)}
                </g>
              </>
            )}
            <g className="ch-j" style={rot(pose.tilt + pose.lean, 60, 94)}>
              <g className="ch-head">
                <Kop who={who} expr={expr} blink={look.blink} frame={frame} shift={r1(pose.turn * 0.5)} collar />
              </g>
            </g>
            {crop !== 'head' && arms.filter((_, i) => !(i === 0 ? pose.l : pose.r).back)}
          </g>
        </g>
      </g>
    </>
  );
  return (
    <svg
      className={`ch ch-${who} ch-${mood} ch-x-${expr} ${talking ? 'ch-talking' : ''} ${crop === 'head' ? 'ch-headonly' : ''} ${className ?? ''}`}
      viewBox={viewBox}
      width={Math.round(size * ratio)}
      height={size}
      aria-hidden
      focusable="false"
    >
      {flip ? <g transform="translate(120 0) scale(-1 1)">{figure}</g> : figure}
    </svg>
  );
}

/** True for `ms` after `on` turns true (never with reduced motion: there is no jump to wait for). */
function useOneShot(on: boolean, ms: number): boolean {
  const [active, setActive] = useState(false);
  useLayoutEffect(() => {
    if (!on || prefersReducedMotion()) return;
    setActive(true);
    const t = window.setTimeout(() => setActive(false), ms);
    return () => {
      window.clearTimeout(t);
      setActive(false);
    };
  }, [on, ms]);
  return on && active;
}

function prefersReducedMotion(): boolean {
  return stillMotion();
}

/**
 * Roughly how long a line takes at `speed` (the slider: 0.55 is slower), in ms: the guess until
 * the clip's real length is known (onSpeechLength). Slower is longer in proportion, and so is the
 * 8 s cap (the owner, 12 December 2026: at 0.55× the mouth stopped long before the voice).
 */
export function talkMs(text: string, slow: boolean, speed = 1): number {
  const s = Math.max(0.25, speed);
  return Math.min(((500 + text.length * 70) * (slow ? 1.6 : 1)) / s, 8000 / s);
}

/**
 * True while a character should move its mouth: for ~1.5 s when the exercise appears
 * (`intro`; the voice takes over as soon as it starts), and while one of its `lines` is being spoken aloud.
 * Never true with reduced motion, so the static pose stays calm.
 */
export function useTalking(lines: string[], intro = true): boolean {
  const key = lines.join('\n');
  const [talking, setTalking] = useState(() => intro && !prefersReducedMotion());
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mine = new Set(key.split('\n'));
    let introEnd = intro ? Date.now() + 1500 : 0;
    let until = introEnd;
    let timer: number | undefined;
    const update = () => {
      window.clearTimeout(timer);
      const left = until - Date.now();
      setTalking(left > 0);
      if (left > 0) timer = window.setTimeout(update, left);
    };
    update();
    const off = onSpeech((text, on, slow, speed, loading) => {
      if (!mine.has(text)) return;
      const now = Date.now();
      if (on) {
        // Roughly how long the line takes at its speed; the end event cuts it short when it arrives.
        // A recording that still loads starts when it sounds (below): no moving mouth before the voice.
        introEnd = 0;
        until = loading ? 0 : now + talkMs(text, slow, speed);
      } else {
        // The line ended (or failed to play): stop. An intro that no voice took over goes on.
        until = Math.max(introEnd, Math.min(until, now));
      }
      update();
    });
    // A recorded clip has started: its spoken length at the speed it plays (not its silent end).
    const offLength = onSpeechLength((text, clipSeconds, rate) => {
      if (!mine.has(text)) return;
      until = Date.now() + spokenMs(clipSeconds, rate);
      update();
    });
    return () => {
      off();
      offLength();
      window.clearTimeout(timer);
    };
  }, [key, intro]);
  return talking;
}

/** A stable pick from the cast for a piece of content, so lessons show different colleagues. */
export function castFor(seed: string, from: CharacterId[] = CAST): CharacterId {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return from[h % from.length];
}

/** The first names people in the lessons call themselves, with who can say so: a woman or a man. */
const SELF_NAMES: Record<string, 'f' | 'm'> = { sara: 'f', dewi: 'f', ali: 'm', mark: 'm', jayden: 'm' };
const SELF_NAMED = new RegExp(`\\b(?:ik ben|ik heet|mijn naam is)\\s+(${Object.keys(SELF_NAMES).join('|')})\\b`, 'i');
const WOMEN: CharacterId[] = ['amina', 'jada'];

/**
 * Who says a whole sentence: a colleague fixed per sentence (castFor), but a sentence in which the
 * speaker says their own name ("Ik ben Sara. Wie ben jij?") is said by a woman or a man as the
 * name is (the owner, 6 December 2026: Henk said he was Sara). The pick stays as it was when it
 * already fits. A new name in such a sentence goes in SELF_NAMES. A line with a colleague's own name
 * ("Goedemorgen, ik ben Amina.") is that colleague's, whoever they are (namedSpeaker; the owner,
 * 6 December 2026: "Gebruik de naam van het personage zelf").
 */
export function sentenceCast(sentence: { id: string; nl: string }, from: CharacterId[] = CAST): CharacterId {
  const named = namedSpeaker(sentence.nl);
  if (named) return named;
  const who = castFor(sentence.id, from);
  const name = SELF_NAMED.exec(sentence.nl)?.[1].toLowerCase();
  if (!name) return who;
  const fits = (c: CharacterId) => WOMEN.includes(c) === (SELF_NAMES[name] === 'f');
  const pool = from.filter(fits);
  return fits(who) || !pool.length ? who : castFor(sentence.id, pool);
}

/**
 * Who says a single word in a quiz (meaning, picture, matching): one of the four colleagues, fixed
 * per word and kind of question. Over the lessons a word is heard in several voices, as at work,
 * where no colleague sounds the same (more speakers, better word learning: Barcroft & Sommers
 * 2005; reports/Leerwetenschap en tweede taal.md, voorstel 1). The introduction of a new word
 * stays Bram's. A word one voice lacks is played by a recorded voice of the same gender (clipFor
 * in src/lib/audio.ts), so the face and the voice keep matching.
 */
export function wordCast(seed: string, kind: string): CharacterId {
  return castFor(`${kind}:${seed}`);
}

/**
 * The colleague of a workplace tip and its situation: a woman when the text says "she", a man
 * when it says "he" (see tipGender), any colleague otherwise. The learner's own character ("you"
 * voice in the chats: Amina's, or Bram's for a man; see learnerCharacter) never plays the other person.
 */
export function tipCast(tip: CultureTip, gender?: Gender | null): CharacterId {
  // A phrase that gives a colleague's name ("Hoi, ik ben Henk.") is theirs (the owner, 12 December 2026).
  const named = namedSpeaker(tip.phrase.nl);
  if (named) return named;
  const me = learnerCharacter(gender);
  const notMe = (ids: CharacterId[]) => ids.filter((c) => c !== me);
  const g = tipGender(tip);
  if (g === 'f') return 'jada';
  if (g === 'm') return castFor(tip.id, notMe(['bram', 'henk']));
  return castFor(tip.id, notMe(['bram', 'henk', 'jada']));
}

/** The colleagues "you" talk to in a chat: everyone but your own character. With Amina as you
 *  (the default) that is Bram, Henk and Jada, as before. */
export function colleaguesOf(gender?: Gender | null): CharacterId[] {
  const me = learnerCharacter(gender);
  return me === 'amina' ? ['bram', 'henk', 'jada'] : CAST.filter((c) => c !== me);
}

/** The four colleagues by the name they say themselves. */
const CAST_NAMES: Record<string, CharacterId> = { Bram: 'bram', Amina: 'amina', Henk: 'henk', Jada: 'jada' };

/**
 * The colleague who gives their own name in a line ("Goedemorgen, ik ben Amina.", "Mijn naam is
 * Henk.", "Ik heet Jada.", "Hallo, met Bram." on the phone): that line is always theirs, so nobody says another colleague's name as
 * their own (the owner's request of 6 December 2026: "Gebruik de naam van het personage zelf").
 * "Ik werk met Henk." names Henk but is not his: only "ik ben", "ik heet", "mijn naam is" and a greeting's "met" count.
 */
export function namedSpeaker(nl: string): CharacterId | undefined {
  const m = /\b(?:[Ii]k ben|[Ii]k heet|[Mm]ijn naam is) (Bram|Amina|Henk|Jada)\b/.exec(nl) ?? /^\p{L}+, met (Bram|Amina|Henk|Jada)\b/u.exec(nl);
  return m ? CAST_NAMES[m[1]] : undefined;
}

/**
 * Who says the sentence of "Snap je het?" (Exercises.tsx SnapExercise): Henk or Jada, fixed per
 * sentence (sentenceCast: the colleague a line names, else the one of them who can bear the name
 * the speaker says). Never the learner's own character, whatever the gender question says, so the
 * step builder and the lesson's sound know the voice without it (lessonLines.ts heardVoice).
 */
export function snapColleague(sentence: { id: string; nl: string }): CharacterId {
  return sentenceCast(sentence, ['henk', 'jada']);
}

/**
 * "You" in the chats: no cast member (no hijab, no narrator's face, nobody's religion or role),
 * just the person icon of the speaking screen's "Me", kraft on kraft, in a character's box so it
 * sits where a character would. The voice still follows the gender question (learnerVoice).
 */
export function MeAvatar({ className }: { className?: string }) {
  const clip = `chme-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <svg className={`ch ch-me ${className ?? ''}`} viewBox="6 14 108 126" aria-hidden focusable="false">
      <ellipse className="ch-shadow" cx="60" cy="135" rx="29" ry="3.6" fill="#000" opacity=".16" />
      <circle cx="60" cy="92" r="40" fill="var(--kraft-light)" stroke="var(--kraft-dark)" strokeWidth="2.5" />
      <clipPath id={clip}><circle cx="60" cy="92" r="38.75" /></clipPath>
      <g clipPath={`url(#${clip})`} fill="var(--kraft-dark)">
        <circle cx="60" cy="79" r="15.5" />
        <path d="M27 136a33 33 0 0 1 66 0z" />
      </g>
    </svg>
  );
}
