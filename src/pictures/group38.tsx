import type { JSX } from 'react';
import { Bust } from './bust';
import { Pose } from './poses';
import { CurveArrow } from './kitMeer';
import { Box, Motion, Sparkle, Ground, Move, PAL, Shade, Shine } from './kit';

/**
 * Word pictures, group 38 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * "Weer aan het werk na ziekte" (l.backtowork, unit "Ziekte", 5 November 2026): coming back
 * calmly after an illness. Light work and heavy work are a pair (a small box held up with ease,
 * a big box that weighs down), so a picture choice between them is decided at a glance. "Welkom
 * terug" is the supervisor waving, with an arrow that turns back (not the "hallo" of Bram).
 * "Opbouwen" and "halve dagen" are memory pictures ('hook', intro card only): stacks of boxes
 * that grow, and a week of days that are each half filled. "Herstellen" has no picture.
 */

/** A rounded day cell of the week: the left half filled (worked), the right half free. */
function HalfDay({ x, y, s = 22 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx="4" fill={PAL.mist} />
      <path d={`M${x + 4} ${y}H${x + s / 2}V${y + s}H${x + 4}A4 4 0 0 1 ${x} ${y + s - 4}V${y + 4}A4 4 0 0 1 ${x + 4} ${y}Z`} fill={PAL.orange} />
    </g>
  );
}

export default {
  // "licht werk": light work — Amina, at ease, holds a small box up on one hand; short lines
  // above it say that it goes up easily. On the intro card the box goes up quickly, then the lines.
  'w.lichtwerk': () => (
    <g>
      {/* The light box lies on her hand; her arm from the shoulder lifts it with ease (6 December 2026) */}
      <Bust who="amina" x={44} y={120} scale={0.68} expr="pleased" reach={[{ side: 'r', pose: 'side', x: 78, y: 82, rotate: 62, mirror: true, scale: 0.56, elbow: [68, 108], move: { kind: 'turn', turn: 24 }, over: <Box x={78} y={54} w={26} h={20} depth={8} /> }]} />
      <Move kind="show">
      <Motion x={93} y={39} dir={-90} spread={50} n={3} len={7} gap={6} color={PAL.sky} width={3.4} />
      </Move>
    </g>
  ),

  // "zwaar werk": heavy work — Bram carries a big, heavy box in both arms: his knees bent under it, his
  // back leaning back to hold it, his face strained, drops of sweat flying from his head.
  'w.zwaarwerk': () => (
    <g>
      <Ground cx={56} cy={105} rx={34} ry={4} />
      <Pose who="bram" x={48} y={64} s={0.98} lean={-6} emotion="pain" gaze={[1, 0]}
        near={[[9, 19], [5, 40]]} far={[[-6, 19], [-9, 40]]}
        nearArm={[[4, -14], [18, -5]]} farArm={[[14, -14], [22, -4]]}
      >
        <rect x="8" y="-30" width="31" height="30" rx="1" fill={PAL.card} />
        <rect x="32" y="-30" width="7" height="30" fill={PAL.cardShade} />
        <rect x="18" y="-30" width="6" height="10" fill={PAL.tape} />
      </Pose>
      {/* The sweat */}
      <path d="M26 12Q29 17 29 19A3 3 0 0 1 23 19Q23 17 26 12ZM16 24Q19 29 19 31A3 3 0 0 1 13 31Q13 29 16 24Z" fill={PAL.sky} />
      <Motion x={60} y={104} dir={0} spread={30} n={2} len={6} gap={6} color={PAL.line} width={3} />
    </g>
  ),

  // "welkom terug": welcome back — Henk, the supervisor, waves with a big smile; next to him an
  // arrow turns round and comes back. On the intro card his hand waves to and fro (the owner, 30 November 2026).
  'w.welkomterug': () => (
    <g>
      {/* He waves, his arm raised from the shoulder (6 December 2026, as "hallo") */}
      <Bust who="henk" x={50} y={120} scale={0.7} expr="joy" squint reach={[{ side: 'r', x: 100, y: 62, rotate: 6, scale: 0.72, fore: 26, move: { kind: 'wave', turn: -14 } }]} />
      <Motion x={103} y={26} dir={-40} spread={70} len={7} gap={7} color={PAL.sky} width={3.6} />
      <CurveArrow from={[14, 14]} to={[12, 50]} bend={30} color={PAL.green} width={6} head={11} />
      <Sparkle x={76} y={16} r={6} />
    </g>
  ),

  // "opbouwen": to build up step by step — three stacks of boxes, one, two and three high, and a
  // green arrow going up over them (a memory picture: "rustig opbouwen" at work). On the intro card
  // the top box of the middle stack comes down onto it, then the top box of the high stack.
  // On the intro card it plays once and slowly (it happens once: the stacks grow).
  'w.opbouwen': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <Box x={12} y={84} w={24} h={20} depth={7} tape={false} />
      <Box x={44} y={84} w={24} h={20} depth={7} tape={false} />
      <Move kind="from" dy={-26} once>
        <Box x={44} y={63} w={24} h={20} depth={7} tape={false} />
      </Move>
      <Box x={76} y={84} w={24} h={20} depth={7} tape={false} />
      <Box x={76} y={63} w={24} h={20} depth={7} tape={false} />
      <Move kind="then" dy={-26}>
        <Box x={76} y={42} w={24} h={20} depth={7} tape={false} />
      </Move>
      <CurveArrow from={[16, 70]} to={[78, 20]} bend={-16} color={PAL.green} width={6.5} head={12} />
    </g>
  ),

  // "halve dagen": half days — a wall calendar of one week: every day is only half filled in
  // (a memory picture: you work half of each day).
  'w.halvedagen': () => (
    <g>
      <rect x="12" y="26" width="96" height="76" rx="9" fill={PAL.paperShade} />
      <Shade color={PAL.paperShade} opacity={1} at={[116, 64, 14, 50]}>
        <rect x="12" y="22" width="96" height="76" rx="9" fill={PAL.white} />
      </Shade>
      <path d="M12 31A9 9 0 0 1 21 22H99A9 9 0 0 1 108 31V40H12Z" fill={PAL.red} />
      <path d="M80 22H99A9 9 0 0 1 108 31V40H80Z" fill={PAL.redShade} opacity=".6" />
      <rect x="34" y="14" width="6" height="16" rx="3" fill={PAL.slate} />
      <rect x="80" y="14" width="6" height="16" rx="3" fill={PAL.slate} />
      <HalfDay x={22} y={48} />
      <HalfDay x={49} y={48} />
      <HalfDay x={76} y={48} />
      <HalfDay x={35} y={74} />
      <HalfDay x={63} y={74} />
      <Shine d="M20 34Q20 28 26 28" width={3.5} opacity={0.6} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
