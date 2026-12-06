import type { JSX } from 'react';
import { Arrow, Box, Bubble, CurveArrow, Ground, Hand, Move, PAL, QuestionMark, Shade, Shine, SKIN } from './kit';
import { Bust } from './bust';

/** Word pictures, group 2 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

export default {
  // "ik begrijp het niet": I don't understand — Amina tilts her head, one brow up, and shrugs
  // with both palms up; a question in her bubble
  'w.begrijpniet': () => (
    <g>
      <Bust who="amina" x={42} y={116} scale={0.62} emotion="confused" arms="shrug" tilt={9} bold />
      <Bubble x={62} y={8} w={48} h={40} tail="left">
        <QuestionMark x={86} y={28} size={30} color={PAL.sky} />
      </Bubble>
    </g>
  ),

  // "nog een keer": one more time — Jada cups her hand to her ear: "say it again?"
  'w.nogeenkeer': () => (
    <g>
      {/* Hand cupped behind the ear, the elbow down and out (6 December 2026) */}
      <Bust who="jada" x={46} y={118} scale={0.72} expr="thinking" reach={[{ side: 'r', x: 67, y: 90, rotate: -12, scale: 0.62, mirror: true, elbow: [86, 112] }]} />
      {/* Sound arriving at the ear */}
      <path d="M92 54Q97 62 92 70M100 50Q108 62 100 76" fill="none" stroke={PAL.line} strokeWidth="3.6" strokeLinecap="round" />
      {/* Her question: "again?" — a bubble with a loop-back arrow */}
      <Bubble x={64} y={8} w={48} h={30} tail="left">
        <CurveArrow from={[103, 30]} to={[76, 28]} bend={-13} color={PAL.sky} width={5} head={10} />
      </Bubble>
    </g>
  ),

  // "langzaam": slowly — a snail creeping along the floor. On the intro card (docs/tekenstijl.md
  // "Beweging") it creeps a little way in 2 s: the same slide as the shoe of "snel", four times
  // slower. (Both keep their own still picture, so the two stay apart in a picture choice.)
  'w.langzaam': () => (
    <g>
      <Ground cx={58} cy={100} rx={44} ry={4.5} />
      <Move kind="slow" dx={-20}>
        {/* Body with two eye stalks */}
        <path d="M12 100Q12 90 24 90H84Q94 90 98 80L102 66Q104 60 109 62Q113 64 111 70L106 92Q104 100 94 100Z" fill={PAL.lime} />
        <path d="M100 66L94 48M106 64L108 46" stroke={PAL.lime} strokeWidth="4" strokeLinecap="round" />
        <circle cx="94" cy="47" r="5.4" fill={PAL.lime} />
        <circle cx="108" cy="45" r="5.4" fill={PAL.lime} />
        <circle cx="95" cy="47" r="3" fill={PAL.ink} />
        <circle cx="109" cy="45" r="3" fill={PAL.ink} />
        <path d="M18 99H100" stroke={PAL.leaf} strokeWidth="2.4" strokeLinecap="round" />
        {/* Shell */}
        <Shade color={PAL.cardDark} opacity={1} at={[90, 72, 18, 36]}>
          <circle cx="58" cy="62" r="30" fill={PAL.card} />
        </Shade>
        <path d="M58 62m0 -5a5 5 0 1 1 -5 5a11 11 0 0 1 11 -11a17 17 0 0 1 17 17a23 23 0 0 1 -23 23" fill="none" stroke={PAL.cardShade} strokeWidth="4.5" strokeLinecap="round" />
        <Shine d="M36 52Q40 40 52 35" width={4} />
      </Move>
    </g>
  ),

  // "helpen": to help — Amina sweats under a heavy box; Bram's hand comes in from the right and lifts
  // it from below. Round 7 (5 December 2026): Amina's face is free above the box, and one helping
  // hand (palm up, Bram's blue sleeve off the right edge) under her box, so it is not "geholpen"
  // (two whole figures carrying a box together). On the intro card the box goes up.
  // On the intro card it plays once and slowly (it happens once: the box is lifted up once).
  'w.helpen': () => (
    <g>
      {/* Her hand on the side of the box, her arm from the shoulder (6 December 2026) */}
      <Bust who="amina" x={36} y={114} scale={0.6} expr="disappointed" reach={[{ side: 'r', pose: 'side', x: 40, y: 110, rotate: 12, scale: 0.5, elbow: [50, 130], hold: (
        <Move kind="from" dy={18} once><Box x={44} y={86} w={44} h={22} depth={11} /></Move>
      ) }]} />
      {/* Amina is straining: sweat drops */}
      <path d="M12 40Q8 46 12 48Q16 46 12 40ZM58 36Q54 42 58 44Q62 42 58 36Z" fill={PAL.sky} />
      <Move kind="from" dy={18} once>
        {/* The helping hand: flat, palm up, under the box */}
        <Hand pose="side" x={116} y={112} rotate={-92} scale={0.66} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={30} />
      </Move>
      <Arrow from={[100, 70]} to={[100, 24]} color={PAL.sky} width={7} head={11} />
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
  'w.wc': () => (
    <g>
      <Ground cx={58} cy={106} rx={34} ry={5} />
      {/* Cistern */}
      <rect x="30" y="12" width="56" height="34" rx="6" fill={PAL.paperShade} />
      <rect x="30" y="12" width="46" height="34" rx="6" fill={PAL.paper} />
      <rect x="62" y="8" width="14" height="7" rx="3" fill={PAL.steel} />
      {/* Pedestal */}
      <path d="M42 70H78L74 100Q74 104 70 104H50Q46 104 46 100Z" fill={PAL.paperShade} />
      <path d="M42 70H66L64 104H50Q46 104 46 100Z" fill={PAL.paper} />
      {/* Bowl and seat */}
      <path d="M20 58H98Q98 80 74 84H44Q20 80 20 58Z" fill={PAL.mist} />
      <path d="M20 58H86Q84 78 64 84H44Q20 80 20 58Z" fill={PAL.paper} />
      <rect x="16" y="48" width="86" height="12" rx="6" fill={PAL.sky} />
      <rect x="16" y="54" width="86" height="6" rx="3" fill={PAL.skyShade} />
      <Shine d="M26 66Q30 76 40 79" width={3.5} color={PAL.mist} opacity={1} />
      <Shine d="M36 18H54" width={3.5} color={PAL.white} opacity={1} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
