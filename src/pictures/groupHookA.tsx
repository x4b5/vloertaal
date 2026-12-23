import type { JSX } from 'react';
import { Box, Clock, ExclaimMark, Ground, Hand, Motion, PAL, QuestionMark, SKIN, Shade, Shine } from './kit';
import { Bust } from './bust';

/**
 * Memory pictures (Word.picture 'hook'), batch A of 12 December 2026: words that were abstract
 * (picture: false) but have one plain scene from working life to hang the word on (the owner: "maak
 * zelf de afweging"). See docs/tekenstijl.md "Geheugenplaatjes" and group34.tsx.
 */

/** A bead of sweat, its tip at (x, y). */
function Sweat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0Q6 9 6 13A6 6 0 0 1 -6 13Q-6 9 0 0Z" fill={PAL.ice} />
      <path d="M-2.5 12.5A3 3 0 0 0 -1 15" fill="none" stroke={PAL.white} strokeWidth="1.8" strokeLinecap="round" opacity=".8" />
    </g>
  );
}

/** The hourglass of "duren" (group20), standing still, its box 60 x 96 from (x, y), scaled. */
function Hourglass({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-30 -12)`}>
      <Shade color={PAL.ice} opacity={0.9} at={[84, 60, 10, 50]}>
        <path d="M38 22H82Q82 46 64 60Q82 74 82 98H38Q38 74 56 60Q38 46 38 22Z" fill="#e3f5ff" />
      </Shade>
      <path d="M50 46H70Q68 52 60 56Q52 52 50 46Z" fill={PAL.card} />
      <path d="M60 56V88" stroke={PAL.card} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M40 97Q43 76 60 74Q77 76 80 97Z" fill={PAL.card} />
      <path d="M67 78Q77 80 80 97H71Z" fill={PAL.cardShade} />
      <rect x="30" y="12" width="60" height="10" rx="3" fill={PAL.wood} />
      <rect x="30" y="98" width="60" height="10" rx="3" fill={PAL.wood} />
      <rect x="30" y="18" width="60" height="4" rx="1.5" fill={PAL.cardDark} />
      <rect x="30" y="104" width="60" height="4" rx="1.5" fill={PAL.cardDark} />
      <rect x="31" y="22" width="5" height="76" rx="2" fill={PAL.wood} />
      <rect x="84" y="22" width="5" height="76" rx="2" fill={PAL.cardDark} />
      <Shine d="M43 28Q44 40 51 47" width={3} opacity={0.8} />
    </g>
  );
}

/** A coffee mug seen from the side, the handle on the right, its bottom centred on (x, y). */
function Mug({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M9 -17Q17 -17 16 -10Q15 -4 8 -5" fill="none" stroke={PAL.redShade} strokeWidth="3.6" strokeLinecap="round" />
      <Shade color={PAL.redShade} opacity={1} at={[12, -10, 5, 22]}>
        <path d="M-10 -22H10V-3Q10 0 7 0H-7Q-10 0 -10 -3Z" fill={PAL.red} />
      </Shade>
      <ellipse cx="0" cy="-22" rx="10" ry="2.6" fill={PAL.brown} />
      {/* Steam */}
      <path d="M-4 -28Q-7 -32 -4 -36M3 -29Q0 -33 3 -37" fill="none" stroke={PAL.line} strokeWidth="2" strokeLinecap="round" opacity=".8" />
    </g>
  );
}

/** A plain flat key, its bow centred on (x, y), pointing right (turned by `rotate`). */
function Key({ x, y, rotate = 0, s = 1 }: { x: number; y: number; rotate?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <rect x="6" y="-3.5" width="26" height="7" rx="2" fill={PAL.yellowShade} />
      <rect x="6" y="-3.5" width="26" height="4.6" rx="2" fill={PAL.yellow} />
      <path d="M20 3H32V9H28V6H25V9H20Z" fill={PAL.yellowShade} />
      <circle cx="0" cy="0.6" r="9" fill={PAL.yellowShade} />
      <circle cx="0" cy="0" r="9" fill={PAL.yellow} />
      <circle cx="-2" cy="0" r="3" fill={PAL.white} />
    </g>
  );
}

export default {
  // "je zorgen maken": to worry — drawing review 20 December 2026: before, Amina with a grey cloud in a
  // thought bubble, nearly the same as "niet fijn" (Amina, sad, a rain cloud). Now she has something
  // concrete on her mind: in a light thought cloud the alarm clock with a red "!" (will I make it in
  // time?), and she rests her cheek against her hand, worried brows: brooding over it.
  'w.zorgenmaken': () => (
    <g>
      <Bust who="amina" x={46} y={126} scale={0.82} emotion="worried" tilt={-4} bold reach={[
        { side: 'l', pose: 'side', x: 31, y: 100, rotate: 16, scale: 0.56, elbow: [22, 128] },
      ]} />
      <circle cx="74" cy="50" r="2.6" fill={PAL.line} />
      <circle cx="80" cy="42" r="3.8" fill={PAL.line} />
      {/* The thought cloud, light, with the alarm clock and a red "!" in it */}
      <g>
        <path d="M82 40Q72 40 72 31Q72 22 81 21Q82 8 96 8Q108 5 112 16Q118 19 117 28Q117 40 106 40Z" fill={PAL.mist} transform="translate(0 3)" />
        <path d="M82 40Q72 40 72 31Q72 22 81 21Q82 8 96 8Q108 5 112 16Q118 19 117 28Q117 40 106 40Z" fill="#f2f6f8" />
      </g>
      <Clock cx={92} cy={26} r={10} hour={8} minute={55} bells />
      <ExclaimMark x={110} y={26} size={14} color={PAL.red} />
    </g>
  ),

  // "ineens": suddenly — a box drops from the shelf all at once: a red "!" and the lines where it was.
  'w.ineens': () => (
    <g>
      <Ground cx={60} cy={107} rx={44} ry={4} />
      {/* The shelf, high on the left, with the box that stays */}
      <rect x="4" y="36" width="62" height="5" rx="1.4" fill={PAL.steel} />
      <rect x="4" y="40" width="62" height="2.6" fill={PAL.steelDark} />
      <rect x="8" y="41" width="4" height="66" rx="1" fill={PAL.steelDark} />
      <Box x={14} y={18} w={20} h={18} depth={7} />
      {/* The box on its way down, tipping, the lines above it where it came from */}
      <path d="M64 44V54M74 42V54M84 46V56" stroke={PAL.line} strokeWidth="3.2" strokeLinecap="round" opacity=".75" />
      <g transform="rotate(24 74 74)">
        <Box x={60} y={64} w={26} h={22} depth={9} />
      </g>
      <circle cx="96" cy="34" r="17" fill={PAL.redShade} />
      <circle cx="96" cy="31" r="17" fill={PAL.red} />
      <ExclaimMark x={96} y={31} size={22} color={PAL.white} />
    </g>
  ),

  // "twijfelen": to doubt — Jada between two boxes, looking from one to the other: which one? A "?"
  // over her head.
  'w.twijfelen': () => (
    <g>
      <Bust who="jada" x={60} y={128} scale={0.66} expr="thinking" tilt={6} bold />
      <QuestionMark x={60} y={16} size={24} color={PAL.sky} />
      <Box x={2} y={78} w={24} h={24} depth={8} />
      <Box x={88} y={78} w={24} h={24} depth={8} label />
      <path d="M30 32Q16 40 16 62M90 32Q104 40 100 62" fill="none" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
    </g>
  ),

  // "vriendelijk": friendly, kind — Jada smiles and holds out a cup of coffee to Bram, who smiles back.
  'w.vriendelijk': () => (
    <g>
      <Bust who="bram" x={26} y={128} scale={0.74} expr="pleased" />
      <Bust who="jada" x={94} y={128} scale={0.76} expr="joy" flip reach={[{ side: 'l', pose: 'grip', x: 68, y: 107, rotate: -16, scale: 0.54, elbow: [64, 126], mirror: true, hold: <Mug x={62} y={100} s={0.95} /> }]} />
    </g>
  ),

  // "het geduld": the patience — Henk waits calmly, a quiet smile, next to the hourglass: it takes as
  // long as it takes.
  'w.geduld': () => (
    <g>
      <Ground cx={30} cy={106} rx={22} ry={3.6} />
      <Hourglass x={12} y={50} s={0.6} />
      <Bust who="henk" x={80} y={126} scale={0.72} expr="pleased" flip bold />
    </g>
  ),

  // "druk": busy — Amina between piles of boxes, sweating, moving lines round her head: a lot to do.
  'w.druk': () => (
    <g>
      <Ground cx={60} cy={108} rx={56} ry={4} />
      <Box x={2} y={88} w={24} h={20} depth={8} />
      <Box x={4} y={68} w={22} h={20} depth={7} />
      <Box x={2} y={48} w={22} h={20} depth={7} />
      <Bust who="amina" x={60} y={126} scale={0.62} emotion="worried" bold />
      <Box x={90} y={88} w={24} h={20} depth={6} />
      <Box x={92} y={68} w={20} h={20} depth={6} />
      <Sweat x={88} y={26} />
      <Motion x={60} y={44} dir={-90} spread={140} n={5} len={8} gap={30} width={3.2} />
    </g>
  ),

  // "proberen": to try — a hand tries one key of the bunch in the lock: does this one fit?
  'w.proberen': () => (
    <g>
      {/* The door with its lock plate, on the right */}
      <rect x="84" y="4" width="40" height="112" fill={PAL.wood} />
      <rect x="84" y="4" width="4" height="112" fill={PAL.woodShade} />
      <rect x="94" y="40" width="16" height="40" rx="4" fill={PAL.steelDark} transform="translate(1 2)" />
      <rect x="94" y="40" width="16" height="40" rx="4" fill={PAL.steel} />
      <circle cx="102" cy="56" r="3.4" fill={PAL.slateDark} />
      <path d="M100.6 57H103.4L104.4 66H99.6Z" fill={PAL.slateDark} />
      {/* The key being tried, pointing at the keyhole; the other keys of the bunch hang from its ring */}
      <circle cx="50" cy="72" r="8" fill="none" stroke={PAL.steel} strokeWidth="3" />
      <Key x={46} y={88} rotate={100} s={0.7} />
      <Key x={54} y={86} rotate={68} s={0.7} />
      <Key x={54} y={60} rotate={-2} s={0.9} />
      <Hand pose="pinch" x={28} y={67} rotate={62} scale={0.7} skin={SKIN.amina} sleeve={[PAL.orange, PAL.orangeShade]} arm={40} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
