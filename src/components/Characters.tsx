import { useEffect, useId, useLayoutEffect, useState } from 'react';
import { stillMotion } from '../lib/calm';
import { onSpeech, onSpeechLength } from '../lib/audio';
import { FACES, type Emotion, type Expr, type TalkFrame } from './Faces';
import { BUST_SLEEVE, BUST_TORSO, Hand, limb, type HandPose } from '../pictures/kit';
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
 *  - Jada: order picker in blue dungarees over a yellow T-shirt, curly hair with safety glasses on top.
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
export type Mood = 'idle' | 'talking' | 'thinking' | 'pleased' | 'happy' | 'sad' | 'cheer' | 'wave';

export const CAST: CharacterId[] = ['bram', 'amina', 'henk', 'jada'];

interface Look {
  skin: string;
  shade: string;
  brow: string;
  /** Half the face width and half the chin width (the face's shape: facePath). */
  half: number;
  chin: number;
  /** No ears (Amina's scarf covers them). */
  noEars?: boolean;
  /** No visible neck (Amina's scarf covers it). */
  noNeck?: boolean;
  /** Behind the head (hair volume, headscarf), drawn over the torso. */
  back?: React.ReactNode;
  /** The collar round the neck, in front of it (drawn with the head). */
  collar?: React.ReactNode;
  /** In front of the face (hat, hair, glasses, moustache). */
  front?: React.ReactNode;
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
 * The shared face (style B, 2 December 2026): longer than wide, with straight cheeks down to a jaw
 * corner and a narrow chin, an adult face rather than a mascot's. `h` is half the width, `c` half the
 * chin; the top is at y 31.2, the chin at 85.8 and the neck base at (60, 96).
 */
const facePath = (h: number, c: number) => {
  const l = r1(60 - h);
  const r = r1(60 + h);
  return (
    `M${l} 53.9C${l} 39.3 ${r1(l + 7.6)} 31.2 60 31.2C${r1(r - 7.6)} 31.2 ${r} 39.3 ${r} 53.9L${r1(r - 0.4)} 63.6` +
    `C${r1(r - 1.1)} 72.2 ${r1(r - 5.4)} 79.2 ${r1(60 + c)} 82.4Q60 85.8 ${r1(60 - c)} 82.4C${r1(l + 5.4)} 79.2 ${r1(l + 1.1)} 72.2 ${r1(l + 0.4)} 63.6Z`
  );
};
/** The one shade on the right of the face, following the cheek and the jaw. */
const faceShade = (h: number, c: number) => {
  const r = 60 + h;
  return (
    `M${r1(r - 7)} 34.4C${r1(r - 2.2)} 39.3 ${r1(r)} 45.8 ${r1(r)} 53.9L${r1(r - 0.4)} 63.6C${r1(r - 1.1)} 72.2 ${r1(r - 5.4)} 79.2 ${r1(60 + c)} 82.4` +
    `Q${r1(r - 8)} 72.2 ${r1(r - 6.9)} 61.4C${r1(r - 6)} 50.6 ${r1(r - 5.4)} 40.9 ${r1(r - 7)} 34.4Z`
  );
};

/** Jada's curls: a compact hair shape with a fine scalloped edge (small curls, no big puffs). */
function curls(): string {
  const pts: [number, number][] = [];
  const n = 20;
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (0.82 + (1.36 * i) / n);
    pts.push([60 + Math.cos(a) * 23.1, 51.7 + Math.sin(a) * 25.3]);
  }
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) d += `A3.2 3.2 0 0 1 ${r1(pts[i][0])} ${r1(pts[i][1])}`;
  return `${d}Z`;
}
const CURLS = curls();

/**
 * Bram's mark: a bold stencil V in a 14 x 12.5 box, two arms with a thin bridge gap at the foot
 * (as a sprayed stencil letter). On his hard hat everywhere he appears, and in the app icon
 * (src/components/Logo.tsx), so the mascot and the logo are one.
 */
export const STENCIL_V = 'M0 0H4.6L6.55 6.4V12.5H4.7ZM14 0H9.4L7.45 6.4V12.5H9.3Z';
/** The same V without the bridge gap, for the smallest icon sizes (a gap would only blur). */
export const SOLID_V = 'M0 0H4.6L7 7.6L9.4 0H14L9.3 12.5H4.7Z';

/** A thin line in the style's way: round caps, no fill. */
const ln = (d: string, stroke: string, w: number, opacity?: number) => (
  <path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={opacity} />
);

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
  bram: {
    shoulders: RIG_SHOULDERS,
    arm: [17.5, 15.5],
    skin: '#f0c19c',
    shade: '#d8a079',
    brow: '#6b3f22',
    half: 17.7,
    chin: 7.3,
    blink: 4.2,
    // The blue work shirt in the V of the vest
    collar: (
      <>
        <path d="M48.1 92.8L60 111.1L71.9 92.8Z" fill="#2f78b4" />
        <path d="M48.6 92.1L57.6 104.6L52.9 107.9ZM71.4 92.1L62.4 104.6L67.1 107.9Z" fill="#6aa8da" />
      </>
    ),
    front: (
      <>
        {/* Short sideburns under the hat, and a little stubble along a squarer jaw */}
        <path d="M42.7 43.7H45.7V56.5L42.9 55.6Z" fill="#6b3f22" />
        <path d="M77.3 43.7H74.3V56.5L77.1 55.6Z" fill="#5a331b" />
        <path d="M44.4 66.8C45.5 74.8 50.7 81.1 60 83.7C69.3 81.1 74.5 74.8 75.6 66.8L74.3 67.3C73.2 74 68.2 79.4 60 81.3C51.8 79.4 46.8 74 45.7 67.3Z" fill="#6b3f22" opacity=".14" />
        {/* The hard hat of the work gear, worn: shell with its shade, side ribs, brim */}
        <path d="M40.1 44.2C40.1 30.8 48.1 23 60 22.8C71.9 23 79.9 30.8 79.9 44.2Z" fill="#f0bb22" />
        <path d="M71.2 25.2C77.1 29 79.9 35.5 79.9 44.2H73.4C73.6 36.6 73 30.6 71.2 25.2Z" fill="#cc9914" />
        {ln('M48.6 25.6Q44.4 33.4 44.2 43.7M71.4 25.6Q75.6 33.4 75.8 43.7', '#cc9914', 1.4)}
        {/* The V of Vloertaal on the front, a bold ink stencil V (the same V as the app icon). */}
        <path d={STENCIL_V} transform="translate(54.5 27.5) scale(.79)" fill="#1e2226" />
        <path d="M34.5 43.1Q60 40.9 85.5 43.1Q87 43.9 86.4 45.5L83.8 46.8Q60 49.6 36.2 46.8L33.6 45.5Q33 43.9 34.5 43.1Z" fill="#f0bb22" />
        <path d="M73 42.2Q79.4 42.4 85.5 43.1Q87 43.9 86.4 45.5L83.8 46.8Q78.4 47.8 73 48.3Z" fill="#cc9914" />
        <path d="M36.2 46.8Q60 49.6 83.8 46.8L82.2 48.5Q60 51.3 37.8 48.5Z" fill="#a87c0e" />
        {ln('M43.4 36.6Q44.4 30.1 49.6 26.9', '#fbeab0', 2.4, 0.9)}
      </>
    ),
  },
  amina: {
    shoulders: RIG_SHOULDERS,
    arm: [17.5, 15.5],
    skin: '#b47b55',
    shade: '#976244',
    brow: '#2b1d14',
    half: 16.2,
    chin: 5.6,
    noEars: true,
    noNeck: true,
    blink: 5.1,
    back: (
      <>
        {/* The headscarf behind the head, with its drape over the shoulders */}
        <path d="M39.3 57.1C39.3 36.6 48.1 26.9 60 26.9C71.9 26.9 80.7 36.6 80.7 57.1C80.7 67.9 79.9 75.5 77.9 82.4L88.1 93.4Q89.8 96.2 87 97.5L75.1 101.8Q60 105.3 44.9 101.8L33 97.5Q30.2 96.2 31.9 93.4L42.1 82.4C40.1 75.5 39.3 67.9 39.3 57.1Z" fill="#8551b8" />
        <path d="M71.4 29.7C77.7 34.9 80.7 44.2 80.7 57.1C80.7 67.9 79.9 75.5 77.9 82.4L88.1 93.4Q89.8 96.2 87 97.5L78.4 100.8L72.7 85.2C74.7 77.2 75.3 67.9 75.3 57.1C75.3 44.8 74 36 71.4 29.7Z" fill="#673d93" />
        {ln('M43.4 85.6Q51.4 94.5 60 95.6Q68.6 94.5 76.6 85.6', '#673d93', 1.5)}
        {ln('M36.9 94.5Q46 99.7 51.4 101M83.1 94.5Q74 99.7 68.6 101', '#673d93', 1.4)}
      </>
    ),
    // The stand collar of the fleece
    collar: (
      <>
        <path d="M43.8 93.8H76.2L74 102.5Q60 106.4 46 102.5Z" fill="#46955a" />
        {ln('M46 102.5Q60 106.4 74 102.5', '#357646', 1.4)}
      </>
    ),
    front: (
      <>
        {/* The scarf wrapped close round the face: the inner cap edge, the folds, the shade */}
        <path d="M43.4 57.1C43.4 44.2 50.5 37.2 60 37.2C69.5 37.2 76.6 44.2 76.6 57.1C76.6 52.2 75.1 47.4 72.7 45Q67.3 41.4 60 41.4Q52.7 41.4 47.3 45C44.9 47.4 43.4 52.2 43.4 57.1Z" fill="#a98ad4" />
        <path d="M42.3 59.3C42.3 44.2 49.8 35.7 60 35.7C70.2 35.7 77.7 44.2 77.7 59.3V65.8C77.7 72.9 75.8 78.7 72.3 83.3L77.9 82.4C79.9 75.5 80.7 67.9 80.7 57.1C80.7 36.6 71.9 26.9 60 26.9C48.1 26.9 39.3 36.6 39.3 57.1C39.3 67.9 40.1 75.5 42.1 82.4L47.7 83.3C44.2 78.7 42.3 72.9 42.3 65.8Z" fill="#8551b8" />
        <path d="M71.4 29.7C77.7 34.9 80.7 44.2 80.7 57.1C80.7 67.9 79.9 75.5 77.9 82.4L72.3 83.3C75.8 78.7 77.7 72.9 77.7 65.8V59.3C77.7 47.4 74.7 39.4 71.4 36Z" fill="#673d93" />
        {ln('M49.8 31.8Q54.6 29.9 60.6 30.3', '#a98ad4', 1.5, 0.9)}
      </>
    ),
  },
  henk: {
    shoulders: RIG_SHOULDERS,
    arm: [17.5, 15.5],
    skin: '#ebb590',
    shade: '#cf9470',
    brow: '#8b939a',
    half: 17.3,
    chin: 6.5,
    blink: 4.7,
    // A white shirt collar under the turned-down collar of the jacket
    collar: (
      <>
        <path d="M49.2 92.8L60 109L70.8 92.8Z" fill="#eef2f4" />
        <path d="M49.6 92.3L57.4 104.2L53.5 107.2ZM70.4 92.3L62.6 104.2L66.5 107.2Z" fill="#d6dee3" />
        <path d="M47 91.9L58.3 109L51.8 111.6L42.7 96ZM73 91.9L61.7 109L68.2 111.6L77.3 96Z" fill="#3d5a80" />
        <path d="M73 91.9L61.7 109L64.3 110L75.6 93.2Z" fill="#2a4466" opacity=".6" />
      </>
    ),
    front: (
      <>
        {/* Short grey hair, receding at the temples */}
        <path d="M42.5 58.2C41.2 44.2 44.4 34.9 50.3 31.4Q55 28.8 60 29.3Q65.8 28.8 70.2 31.6C76.2 35.5 78.8 44.2 77.5 58.2L75.8 58.6L75.1 49.6C73.4 43.5 69.7 39.4 65.4 38.3Q60 37.2 54.6 38.3C50.3 39.4 46.6 43.5 44.9 49.6L44.2 58.6Z" fill="#b9c0c6" />
        {ln('M50.9 35.1Q55.7 32.9 61.1 33.4M55.7 31.6Q61.1 30.6 66.5 32.3', '#9aa2a9', 1.4)}
        <path d="M70.8 33.4C75.6 37.7 78.4 45.2 77.5 58.2L75.8 58.6L74.9 47.4C73.8 42.4 72.7 38.1 70.8 33.4Z" fill="#9aa2a9" />
        {/* A line on the forehead, and the folds from nose to mouth: an older face */}
        {ln('M52.4 46.8Q60 45.5 67.6 46.8', '#cf9470', 1.3, 0.55)}
        {ln('M53.1 69.4Q51.1 73.8 52.7 78.3M66.9 69.4Q68.9 73.8 67.3 78.3', '#cf9470', 1.3, 0.7)}
        {/* Glasses: thin, squarish frames */}
        <g fill="#fff" fillOpacity=".14" stroke="#2f3b46" strokeWidth="1.4">
          <rect x="46.2" y="55.4" width="11.9" height="9.1" rx="1.7" />
          <rect x="61.9" y="55.4" width="11.9" height="9.1" rx="1.7" />
        </g>
        {ln('M58.1 58.8H61.9M46.2 58.6L42.7 58M73.8 58.6L77.3 58', '#2f3b46', 1.4)}
        {/* Trimmed moustache */}
        <path d="M52.9 74.4Q55.7 72.2 60 72.7Q64.3 72.2 67.1 74.4Q63.2 74.2 60 74.8Q56.8 74.2 52.9 74.4Z" fill="#9aa2a9" />
      </>
    ),
  },
  jada: {
    shoulders: RIG_SHOULDERS,
    arm: [17, 15.5],
    bareForearm: true,
    skin: '#8a5739',
    shade: '#6b4129',
    brow: '#1e1512',
    half: 16.6,
    chin: 6,
    blink: 3.8,
    back: (
      <>
        {/* Close curls with a fine scalloped edge. A lighter rim, so the dark hair keeps its shape
            on the dark card (#1f2b33) too, and a few lighter curls for texture. */}
        <path d={CURLS} fill="#2e201a" stroke="#7a5a48" strokeWidth="2.6" paintOrder="stroke" />
        {ln('M41.2 40.3a3 3 0 0 1 4.3-2.4M54.6 33.1a3 3 0 0 1 4.8 0M69.5 35.3a3 3 0 0 1 4.1 2.8M37.1 52.4a3 3 0 0 1 2.4-4.1M81 49.8a3 3 0 0 1 1.7 4.3', '#5a4236', 1.4)}
      </>
    ),
    // The neckline of the T-shirt
    collar: ln('M52 94.5Q60 101 68 94.5', '#cc9914', 1.7),
    front: (
      <>
        {/* Hairline: curls over the forehead */}
        <path d="M42.9 55C43.2 42.9 50.3 35.5 60 35.5C69.7 35.5 76.8 42.9 77.1 55C74.9 50.6 71.9 48 68 47.2A2.8 2.8 0 0 0 63.2 46.1A2.8 2.8 0 0 0 57.6 46.3A2.8 2.8 0 0 0 52.4 47C48.6 47.8 45.3 50.4 42.9 55Z" fill="#2e201a" />
        {/* Safety glasses pushed up on the hair, on their band */}
        {ln('M37.5 41.4Q60 38.1 82.5 41.4', '#2274aa', 1.9)}
        <g fill="#a9d8ef" stroke="#2274aa" strokeWidth="1.5">
          <rect x="44.9" y="37" width="13" height="6.9" rx="1.3" />
          <rect x="62.2" y="37" width="13" height="6.9" rx="1.3" />
        </g>
        {ln('M47.7 39.2H51.1', '#fff', 1.2)}
        {/* Small gold hoops */}
        <g fill="none" stroke="#c9a23a" strokeWidth="1.3">
          <circle cx="42.7" cy="69.6" r="1.9" />
          <circle cx="77.3" cy="69.6" r="1.9" />
        </g>
      </>
    ),
  },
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
  /** Mirror the hand (thumb on the other side). */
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
    idle: {
      lean: 2.5, tilt: 6, turn: 1.6,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      r: { a: 58, e: -100, w: -78, hand: 'point', beat: true },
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
      r: { a: 58, e: -100, w: -78, hand: 'point' },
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
      r: { a: 150, e: -110, w: -100, hand: 'fist' },
    },
    cheer: {
      lean: 2, tilt: 5, turn: 1.4,
      l: { a: 120, e: 10, w: 20, hand: 'fist', m: true },
      r: { a: 62, e: -58, w: 0, hand: 'thumb' },
    },
  },
  // Amina: shy, head tilted away, cradles her seedling pot with both hands.
  amina: {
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
    idle: {
      lean: -2.5, tilt: -4, turn: 1.2,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 72, e: -84, w: -84, hand: 'grip', prop: 'mug', beat: true },
    },
    // Right: lifts his mug a little to you and nods.
    happy: {
      lean: -1, tilt: 3, turn: 1.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 58, e: -84, w: -84, hand: 'grip', prop: 'mug' },
    },
    pleased: {
      lean: -1, tilt: 3, turn: 1.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 58, e: -84, w: -84, hand: 'grip', prop: 'mug' },
    },
    // Wrong: the head tilts a little.
    sad: {
      lean: -2.5, tilt: -7, turn: 0.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 72, e: -84, w: -84, hand: 'grip', prop: 'mug' },
    },
    thinking: {
      lean: -2.5, tilt: -8, turn: -2,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 72, e: -84, w: -84, hand: 'grip', prop: 'mug' },
    },
    cheer: {
      lean: -1, tilt: 3, turn: 1.4,
      l: { a: 112, e: -8, w: -8, hand: 'grip', prop: 'clipboard', m: true },
      r: { a: 58, e: -84, w: -84, hand: 'grip', prop: 'mug' },
    },
  },
  // Jada: hip out, hand on that hip, scanner propped up, side-eye and a smirk.
  jada: {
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
 * stands upright on the wrist whatever way the forearm points.
 */
function RigHand({ kind, skin }: { kind: HandKind; skin: [string, string] }) {
  return <Hand pose={HAND_POSE[kind]} x={0} y={0} rotate={kind === 'thumb' ? 0 : 90} scale={0.4} skin={skin} mirror />;
}

/** Props, drawn upright around the hand's centre. */
function PropArt({ prop }: { prop: Prop }) {
  switch (prop) {
    case 'mug':
      // Henk's coffee: a big white mug with a red band and steam, his fingers round it.
      return (
        <g transform="translate(-3 -2)">
          <path d="M-2 -9H15L14 8Q13.6 10.4 11 10.4H2Q-0.6 10.4 -1 8Z" fill="#f4f7f9" />
          <path d="M10.6 -9H15L14 8Q13.6 10.4 11 10.4H9.6Q11.6 2 10.6 -9Z" fill="#cfd8de" />
          <path d="M15 -5Q20.4 -5 20.4 0Q20.4 5 14.4 5" fill="none" stroke="#dfe6ec" strokeWidth="2.6" />
          <rect x="-1.6" y="-3.6" width="16.2" height="3.4" fill="#c2412d" />
          <ellipse cx="6.5" cy="-9" rx="8.5" ry="2.2" fill="#6b3f22" />
          <ellipse cx="6.5" cy="-9" rx="8.5" ry="2.2" fill="none" stroke="#f4f7f9" strokeWidth="1.2" />
          <path d="M3.6 -13.4Q2 -16.6 4 -19.4M9.4 -13.8Q7.8 -17.2 9.8 -20" fill="none" stroke="#c9d3da" strokeWidth="1.5" strokeLinecap="round" opacity=".8" />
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
  return (
    <g className={`ch-arm ch-arm-${side} ${pose.act ? `ch-act-${pose.act}` : ''}`} style={at(sx, sy)}>
      <g className="ch-j" style={rot(pose.a, sx, sy)}>
        {/* A thin darker rim round the upper arm, so it reads apart from the clothes behind it */}
        {bare && <path d={limb([sx, sy], [ex + 1, sy], 10.6 * ARM_W, 9 * ARM_W)} fill={look.skin} stroke={look.shade} strokeWidth="1.1" paintOrder="stroke" />}
        <path d={limb([sx, sy], [bare ? sx + U * 0.55 : ex + 1, sy], 12.4 * ARM_W, (bare ? 11 : 10) * ARM_W)} fill={sleeve} stroke={cuff} strokeWidth="1.3" paintOrder="stroke" />
        <g className={`ch-fore ${pose.beat ? 'ch-beat' : ''}`} style={at(ex, sy)}>
          <g className="ch-j" style={rot(pose.e - pose.a, ex, sy)}>
            <path d={limb([ex, sy], [wx - 1, sy], (bare ? 9.2 : 10) * ARM_W, (bare ? 7.6 : 8.6) * ARM_W)} fill={fore} />
            {!bare && <path d={limb([wx - 4.4, sy], [wx - 1, sy], 8.8, 8.6)} fill={cuff} />}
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
      return 'pleased';
    case 'sad':
      return 'disappointed';
    default:
      return 'neutral';
  }
}

/** Mouth shapes while talking, one every ~105 ms: never the same twice in a row. */
const TALK_SEQUENCE: TalkFrame[] = [1, 2, 0, 1, 3, 0, 2, 1, 0, 3, 1, 0];
const TALK_STEP_MS = 105;

function useTalkFrame(on: boolean): TalkFrame | null {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on) return;
    setI(0);
    if (prefersReducedMotion()) return; // a still, slightly open mouth
    const t = window.setInterval(() => setI((n) => (n + 1) % TALK_SEQUENCE.length), TALK_STEP_MS);
    return () => window.clearInterval(t);
  }, [on]);
  return on ? TALK_SEQUENCE[i] : null;
}

/** Closed, content eyes (two soft upward arcs), for `squint`. */
const SQUINT = 'M49.6 61.2Q52.2 58.8 54.8 61.2M65.2 61.2Q67.8 58.8 70.4 61.2';

/**
 * The head of a cast member in the 120 x 140 box, neck base at (60, 96): neck and collar, ears, the
 * face with its one shade on the right, the features and the headwear. Shared by the rigged
 * Character and by CastHead (word pictures, celebrations), so there is only one head.
 */
function HeadArt({ who, expr, emotion, eyes, mouth, turn = 0, blink, neck = true, collar = false, bold = false }: {
  who: CharacterId;
  expr: Expr;
  /** A clear feeling instead of the calm expression (word pictures). */
  emotion?: Emotion;
  eyes?: React.ReactNode;
  mouth?: React.ReactNode;
  turn?: number;
  blink?: number;
  /** The neck (off when the body brings its own). */
  neck?: boolean;
  /** The collar in front of the neck (on the cast's own shoulders: Character and Bust). */
  collar?: boolean;
  bold?: boolean;
}) {
  const look = LOOKS[who];
  const f = FACES[who];
  const h = look.half;
  const feel = emotion ? f.emote(emotion, look.brow, look.shade) : null;
  const blinkVar = { '--blink': `${blink ?? look.blink}s` } as React.CSSProperties;
  return (
    <>
      {look.back}
      {neck && !look.noNeck && (
        <>
          <path d="M50.9 74.4H69.1V96H50.9Z" fill={look.skin} />
          <path d="M50.9 74.4H69.1V88.4L50.9 83Z" fill={look.shade} />
        </>
      )}
      {collar && look.collar}
      {!look.noEars && (
        <>
          <rect x={r1(60 - h - 3.5)} y="55" width="5.4" height="12.4" rx="2.2" fill={look.skin} />
          <rect x={r1(60 + h - 1.9)} y="55" width="5.4" height="12.4" rx="2.2" fill={look.shade} />
          {ln(`M${r1(60 - h - 1.1)} 58.6Q${r1(60 - h + 0.2)} 61 ${r1(60 - h - 0.9)} 63.6`, look.shade, 1.3)}
        </>
      )}
      <path d={facePath(h, look.chin)} fill={look.skin} />
      <path d={faceShade(h, look.chin)} fill={look.shade} opacity=".7" />
      <g className="ch-j ch-turn" style={{ translate: `${turn}px 0` }}>
        <g className="ch-look" style={bold ? { transform: 'scale(1.25)', transformOrigin: '60px 66px' } : undefined}>
          {feel ? (
            <g className={feel.open ? 'ch-eyes' : undefined} style={blinkVar}>
              {feel.eyes}
            </g>
          ) : eyes ?? (
            <g className="ch-eyes" style={blinkVar}>
              {f.eyes(expr, look.shade)}
            </g>
          )}
          <g className="ch-brows">{feel ? feel.brows : f.brows(expr, look.brow)}</g>
          {f.nose(look.shade)}
          {!feel && f.lines(expr, look.shade)}
          {/* The bold face grows about (60, 66), which would push the mouth towards the chin; lift it
              back so it stays about a third of the way from the nose to the chin. */}
          <g transform={bold ? 'translate(0 -1.6)' : undefined}>
            <g className="ch-mouth">{mouth ?? (feel ? feel.mouth : f.mouth(expr))}</g>
          </g>
        </g>
      </g>
      {look.front}
    </>
  );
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
  const face = FACES[who];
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
                <HeadArt
                  who={who}
                  expr={expr}
                  turn={pose.turn}
                  collar
                  eyes={
                    <g className="ch-eyes" style={{ '--blink': `${look.blink}s` } as React.CSSProperties}>
                      {face.eyes(talking && expr === 'thinking' ? 'neutral' : expr, look.shade)}
                    </g>
                  }
                  mouth={frame !== null ? face.talk(frame) : undefined}
                />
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

/**
 * Just the head of a cast member (hair, hat, face and features, with the neck), in the
 * 120 x 140 character box with the neck base at (60, 96). Word pictures and the celebration rigs
 * put it on their own bodies, so the faces stay exactly those of the cast. `squint` closes the eyes
 * in two soft arcs (content) instead of the expression's own eyes.
 */
export function CastHead({ who, expr = 'joy', emotion, squint = false, blink, bold = false, gaze = [0, -1], neck = true, collar = false, talk = false }: {
  who: CharacterId;
  expr?: Expr;
  /**
   * A clear feeling (angry, afraid, pain, sick, worried, sad, confused, rest, proud) for word
   * pictures about feelings. Replaces `expr` and `squint`; still calm and adult in style.
   */
  emotion?: Emotion;
  squint?: boolean;
  /** Blink rhythm in seconds (defaults to the character's own). */
  blink?: number;
  /** For very small sizes: the same calm face with the features a little larger and bolder. */
  bold?: boolean;
  /** Where the eyes look (-1..1 each way), bold mode only. */
  gaze?: [number, number];
  /** Draw the neck (off when the body brings its own). */
  neck?: boolean;
  /** Draw the collar of the cast member's clothes in front of the neck (Bust). */
  collar?: boolean;
  /** Mouth a little open, mid-word (for pictures about speaking). */
  talk?: boolean;
}) {
  const look = LOOKS[who];
  const eyes = squint ? (
    ln(SQUINT, '#2f2a28', 1.4)
  ) : bold ? (
    <g className="ch-eyes" style={{ '--blink': `${blink ?? look.blink}s` } as React.CSSProperties}>
      <g transform={`translate(${r1(gaze[0] * 0.6)} ${r1(gaze[1] * 0.4)})`}>{FACES[who].eyes(expr, look.shade)}</g>
    </g>
  ) : undefined;
  return (
    <g className="cast-head">
      <HeadArt who={who} expr={expr} emotion={emotion} eyes={eyes} blink={blink} neck={neck} collar={collar} bold={bold} mouth={talk ? FACES[who].talk(2) : undefined} />
    </g>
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
 * (`intro`), and while one of its `lines` is being spoken aloud.
 * Never true with reduced motion, so the static pose stays calm.
 */
export function useTalking(lines: string[], intro = true): boolean {
  const key = lines.join('\n');
  const [talking, setTalking] = useState(() => intro && !prefersReducedMotion());
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mine = new Set(key.split('\n'));
    const introEnd = intro ? Date.now() + 1500 : 0;
    let until = introEnd;
    let timer: number | undefined;
    const update = () => {
      window.clearTimeout(timer);
      const left = until - Date.now();
      setTalking(left > 0);
      if (left > 0) timer = window.setTimeout(update, left);
    };
    update();
    const off = onSpeech((text, on, slow, speed) => {
      if (!mine.has(text)) return;
      const now = Date.now();
      if (on) {
        // Roughly how long the line takes at its speed; the end event cuts it short when it arrives.
        until = Math.max(until, now + talkMs(text, slow, speed));
      } else {
        // The line ended (or failed to play): stop soon, but always finish the intro line.
        until = Math.max(introEnd, Math.min(until, now + 150));
      }
      update();
    });
    // A recorded clip has started: its real length at the speed it plays replaces the guess.
    const offLength = onSpeechLength((text, clipSeconds, rate) => {
      if (!mine.has(text)) return;
      until = Math.max(introEnd, Date.now() + (clipSeconds / (rate || 1)) * 1000);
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
