import { langzaam } from './echt/eerste';
import type { JSX } from 'react';
import { Greep } from './greep';
import { CurveArrow } from './kitMeer';
import { QuestionMark, Ground, Move, PAL, Shade, Shine, SKIN } from './kit';
import { Bubble } from './kitMeer';
import { Bust } from './bust';
import { Pose } from './poses';
import { wc } from './echt/eerste';

/** Word pictures, group 2 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

export default {
  // "ik begrijp het niet": I don't understand — Amina tilts her head, one brow up, and shrugs
  // with both palms up; a question in her bubble
  'w.begrijpniet': () => (
    <g>
      <Bust who="amina" x={56} y={122} scale={0.62} emotion="confused" reach={[
        { side: 'l', pose: 'side', x: 24, y: 92, rotate: -50, scale: 0.5, mirror: true, elbow: [28, 114] },
        { side: 'r', pose: 'side', x: 89, y: 92, rotate: 50, scale: 0.5, elbow: [84, 114] },
      ]} tilt={9} bold />
      <Bubble x={68} y={5} w={44} h={36} naar={[69.7, 85, 80.8]} zak={13.5}>
        <QuestionMark x={90} y={23} size={27} color={PAL.sky} />
      </Bubble>
    </g>
  ),

  // "nog een keer": one more time — Jada cups her hand to her ear: "say it again?"
  // On the intro card the sound comes to the ear again and again.
  'w.nogeenkeer': () => (
    <g>
      {/* Hand cupped behind the ear, the elbow down and out (6 December 2026) */}
      <Bust who="jada" look="l" x={46} y={118} scale={0.72} expr="thinking" reach={[{ side: 'r', pose: 'side', mirror: true, x: 59.5, y: 88, rotate: 20, scale: 0.56, elbow: [76, 118] }]} />
      {/* Sound arriving at the ear */}
      <Move kind="pulse" dx={12}><path d="M92 54Q97 62 92 70M100 50Q108 62 100 76" fill="none" stroke={PAL.line} strokeWidth="3.6" strokeLinecap="round" /></Move>
      {/* Her question: "again?" — a bubble with a loop-back arrow */}
      <Bubble x={2} y={8} w={48} h={30} naar={[32.9, 74.3, 20]}>
        <CurveArrow from={[41, 30]} to={[14, 28]} bend={-13} color={PAL.sky} width={5} head={10} />
      </Bubble>
    </g>
  ),

  // "langzaam": slowly — a snail creeping along the floor. On the intro card (docs/tekenstijl.md
  // "Beweging") it creeps a little way in 2 s: the same slide as the shoe of "snel", four times
  // slower. (Both keep their own still picture, so the two stay apart in a picture choice.)
  'w.langzaam': langzaam,

  // "helpen": to help — someone helps someone up: Amina sits low on the floor and reaches up, Bram
  // stands over her and takes her hand; their hands meet in the middle (round 8, the owner, 20 December
  // 2026: the hand under a box with an arrow up did not read as "helpen"; a hand that pulls someone up
  // is the picture of help in most countries). On the intro card she comes up a little, once.
  'w.helpen': () => (
    <g>
      <Ground cx={60} cy={112} rx={50} />
      {/* Amina sits on the floor, as big as Bram: her leg out behind, the near knee up (23 December
          2026: she was a head and shoulders nearly twice his size) */}
      {/* Bram bends to her, so his arm keeps its own length */}
      <Pose who="bram" x={97} y={65.4} s={1.04} left lean={24} expr="pleased" gaze={[1, 0.8]}
        near={[[6.6, 21], [4.4, 40.6]]} far={[[-4, 21.4], [-9.6, 39.6]]} farFoot={4}
        hand={false} nearArm={[[27, -9], [35.4, 1]]} farArm={[[-4, -21], [-9, -9]]} />
      <Move kind="turn" turn={-3} at={[28, 108]} once>
        <Pose who="amina" x={28} y={104.6} lean={-3} tilt={4} s={1} expr="neutral" gaze={[1, -1]} thighFront
          far={[[15, 0], [30, 3.4]]} farFoot={-62} near={[[15.6, -15.4], [19.4, 3]]}
          farArm={[[-14.6, -13], [-16.4, 0.6]]} hand={false} nearArm={[[17, -20.4], [22, -28.4]]} />
        {/* Their hands hold each other, from her wrist to his */}
        <Greep from={[50.6, 76.6]} to={[60.4, 66.6]} left={SKIN.amina} right={SKIN.bram} />
      </Move>
    </g>
  ),

  // "waar": where — a location pin with a question mark inside
  'w.waar': () => (
    <g>
      <Ground cx={60} cy={104} rx={22} ry={5} />
      <Shade color={PAL.redShade} opacity={1} at={[96, 50, 22, 60]}>
        <path d="M60 104C52 92 22 68 22 46C22 24 39 10 60 10C81 10 98 24 98 46C98 68 68 92 60 104Z" fill={PAL.red} />
      </Shade>
      <circle cx="60" cy="46" r="24" fill={PAL.white} />
      <path d="M60 22a24 24 0 0 1 0 48" fill={PAL.paperShade} opacity=".7" />
      <QuestionMark x={60} y={47} size={34} color={PAL.red} />
      <Shine d="M30 36Q34 22 46 16" width={4} />
    </g>
  ),

  // "de wc": the toilet — a white toilet bowl with its cistern
  'w.wc': wc,
} as Record<string, () => JSX.Element>;
