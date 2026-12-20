import type { JSX, ReactNode } from 'react';
import { Bust, Figure } from './bust';
import { Entrance } from './group18';
import { Arrow, Box, Bubble, Clock, Ground, Hand, Motion, Move, PAL, QuestionMark, SKIN, Shade, Shine, limb } from './kit';

/**
 * Word pictures, group 51 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The three lessons of 14 November 2026 that bring "Hulp vragen" (u.help) to four lessons:
 * l.howto, l.mayask and l.whereis. Six of their eighteen words have no picture at all (hoe, zo,
 * weten, dat klopt, even, twijfelen: `picture: false`, a picture would be a guess), and two have
 * a memory picture only (moeilijk, makkelijk: `picture: 'hook'`, on the intro card, never in a
 * picture choice).
 *
 * The words of one lesson stand side by side in a picture choice, so each has its own main shape
 * and colour:
 *  - "How do I do this?" (l.howto), memory pictures: difficult (Bram, worried, a red tangle in
 *    his bubble) and easy (Jada, pleased, one straight green line from dot to dot in hers). The
 *    two are a pair: the same scene, a knot against a straight line.
 *  - "May I ask something?" (l.mayask): to ask (Bram asks Henk: TWO people, the question mark in
 *    the bubble of the one who talks; "een vraag stellen" is Jada alone with her hand up, "ik
 *    begrijp het niet" is Amina shrugging), who (a grey figure without a face, a question mark
 *    where the face is; "waar" is a pin with a question mark), the time (a watch on a wrist: the
 *    time you have, not a time of day; the clocks of "het uur", "op tijd" and "de werktijd" hang
 *    on a wall) and to disturb (Henk is on the phone; a finger taps his shoulder).
 *  - "Where is it?" (l.whereis): here (a big red pin on the spot at your feet), there (the spot
 *    at your feet is empty; an arrow goes to a small pin far away), lost (the dashed outline of
 *    a key and a question mark: it is not there; "zoeken" is a magnifying glass, "ontbreken" a
 *    shelf with an empty place), the exit (the building of "de ingang", the arrow coming OUT of
 *    the door; "de nooduitgang" is the green sign), to point at (a hand, its finger out, a
 *    dotted line to a box in a ring) and next to (a grey locker and a blue bin side by side, an
 *    arrow down to the bin; "boven" and "beneden" are a rack with one box).
 */

/** A map pin, its point at (x, y), `s` tall (the pin of ./group50.tsx, without its dot's hole). */
function Pin({ x, y, s }: { x: number; y: number; s: number }) {
  const d = 'M60 52C52 42 45 34 45 26A15 15 0 0 1 75 26C75 34 68 42 60 52Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 41}) translate(-60 -52)`}>
      <path d={d} fill={PAL.redShade} transform="translate(1.5 2)" />
      <path d={d} fill={PAL.red} />
      <circle cx="60" cy="26" r="6" fill={PAL.white} />
      <path d="M50 24A10.500 10.500 0 0 1 56 16.500" fill="none" stroke={PAL.redLight} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/** The spot on the floor where you stand: a sky-blue ring, seen at an angle, round (cx, cy). */
function Spot({ cx, cy, rx, filled = false }: { cx: number; cy: number; rx: number; filled?: boolean }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.3} fill="none" stroke={PAL.sky} strokeWidth={Math.max(2.4, rx * 0.16)} />
      {filled && <ellipse cx={cx} cy={cy} rx={rx * 0.42} ry={rx * 0.13} fill={PAL.sky} />}
    </g>
  );
}

/** A person and what goes through their head: a bust on the left, a bubble top right. */
function Thought({ who, children, ...face }: { who: 'bram' | 'jada'; children: ReactNode; expr?: 'pleased'; emotion?: 'worried' }) {
  return (
    <g>
      <Bust who={who} x={42} y={124} scale={0.68} bold {...face} />
      <Bubble x={60} y={8} w={52} h={42} tail="left">
        {children}
      </Bubble>
    </g>
  );
}

export default {
  /* ---------------------------------------------------------------------------------------
   * l.howto: how do I do this? (memory pictures: `picture: 'hook'`)
   * ------------------------------------------------------------------------------------- */

  // "moeilijk": difficult — Bram, worried; in his bubble a red line in a knot.
  'w.moeilijk': () => (
    <Thought who="bram" emotion="worried">
      <path
        d="M70 34C66 16 90 12 91 27C92 42 72 44 76 29C79 16 104 18 102 32C100 44 82 42 85 30"
        fill="none"
        stroke={PAL.red}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Thought>
  ),

  // "makkelijk": easy (round 7, 5 December 2026) — Jada, pleased, holds a box up high on one flat
  // hand, as if it weighs nothing: no effort at all. Before, a green line in a bubble, which said
  // nothing. ("moeilijk" is Bram with the knot in his bubble.)
  'w.makkelijk': () => {
    const [skin, skinShade] = SKIN.jada;
    return (
      <g>
        <Bust who="jada" x={40} y={124} scale={0.7} expr="pleased" bold />
        {/* Her arm: the yellow sleeve to the elbow, the bare forearm up to the flat hand */}
        <path d={limb([64, 104], [94, 100], 11, 9)} fill={PAL.yellowShade} />
        <path d={limb([94, 100], [94, 66], 9, 7)} fill={skin} />
        <path d="M97.4 98L97 70" stroke={skinShade} strokeWidth="2.4" strokeLinecap="round" />
        <Box x={64} y={40} w={28} h={22} depth={9} />
        <Hand pose="side" x={95} y={66} rotate={-90} scale={0.62} skin={SKIN.jada} />
      </g>
    );
  },


  /* ---------------------------------------------------------------------------------------
   * l.mayask: may I ask something?
   * ------------------------------------------------------------------------------------- */

  // "vragen": to ask — Bram asks Henk something: a question mark in the bubble above Bram, Henk
  // turned to him.
  'w.vragen': () => (
    <g>
      <Bust who="henk" x={85.6} y={124} scale={0.54} flip bold />
      <Bust who="bram" x={34.4} y={124} scale={0.54} talk bold />
      <Bubble x={34} y={6} w={46} h={40} tail="left">
        <QuestionMark x={57} y={26} size={30} color={PAL.sky} />
      </Bubble>
    </g>
  ),

  // "wie": who — a grey figure without a face: a question mark where the face is.
  'w.wie': () => (
    <g>
      <Shade color={PAL.slate} opacity={0.55} at={[104, 70, 30, 60]}>
        <g fill={PAL.steel}>
          <circle cx="60" cy="42" r="27" />
          <path d="M16 110Q16 80 42 75H78Q104 80 104 110Z" />
        </g>
      </Shade>
      <QuestionMark x={60} y={43} size={36} color={PAL.white} />
      <Shine d="M38 36A24 24 0 0 1 50 21" opacity={0.4} />
    </g>
  ),

  // "de tijd": the time — a watch on a wrist (the time you have; no wall clock, no time of day).
  'w.tijd': () => (
    <g>
      <Shade color={SKIN.amina[1]} opacity={1} at={[60, 96, 80, 16]}>
        <rect x="-6" y="46" width="132" height="40" fill={SKIN.amina[0]} />
      </Shade>
      <rect x="-6" y="42" width="30" height="48" rx="3" fill={PAL.blue} />
      <rect x="18" y="41" width="8" height="50" rx="2" fill={PAL.blueShade} />
      <rect x="48" y="40" width="30" height="52" rx="4" fill={PAL.slate} />
      <rect x="68" y="40" width="10" height="52" rx="4" fill={PAL.slateDark} />
      <rect x="86" y="62" width="7" height="8" rx="2" fill={PAL.yellowShade} />
      <Clock cx={63} cy={66} r={27} hour={10} minute={10} rim={PAL.yellow} rimShade={PAL.yellowShade} />
    </g>
  ),

  // "storen": to disturb — 20 December 2026, drawing review: Henk is busy, on the phone; Bram, next
  // to him, lightly taps his shoulder with a flat hand, and Henk looks up, not pleased. Before, a
  // finger poked at Henk's face: pointing a finger at someone is rude in many cultures, and the
  // lesson is about asking politely.
  // On the intro card Bram's hand comes to the shoulder, then the tap lines.
  'w.storen': () => (
    <g>
      {/* The phone at his ear, his fingers round its back (pose "hold"), his arm from the shoulder (6 December 2026) */}
      <Bust who="henk" x={78} y={124} scale={0.64} expr="disappointed" bold reach={[{ side: 'r', pose: 'hold', x: 100, y: 86, rotate: 4, scale: 0.6, elbow: [110, 114], hold: (
        <g transform="rotate(4 101 74)">
          <rect x="95" y="54" width="13" height="38" rx="4" fill={PAL.slate} />
          <rect x="95" y="54" width="4" height="38" rx="2" fill={PAL.steel} />
        </g>
      ) }]} />
      {/* Bram's flat hand on Henk's shoulder, palm down, his arm from his own shoulder */}
      <Bust who="bram" x={24} y={124} scale={0.52} expr="neutral" bold reach={[{ side: 'r', pose: 'side', x: 44, y: 101, rotate: 76, scale: 0.44, elbow: [40, 120], move: { kind: 'from', dx: -8, dy: 6 } }]} />
      <Move kind="show">
        <Motion x={60} y={92} dir={-90} spread={70} n={3} len={7} gap={6} color={PAL.orange} width={3.4} />
      </Move>
    </g>
  ),

  /* ---------------------------------------------------------------------------------------
   * l.whereis: where is it?
   * ------------------------------------------------------------------------------------- */

  // "hier": here — a big red pin on the spot at your feet.
  'w.hier': () => (
    <g>
      <Ground cx={60} cy={99} rx={20} ry={4} />
      <Spot cx={60} cy={98} rx={40} filled />
      <Pin x={60} y={98} s={78} />
    </g>
  ),

  // "daar": there — the spot at your feet is empty; an arrow goes to a small pin far away.
  'w.daar': () => (
    <g>
      <Spot cx={32} cy={98} rx={22} />
      <Spot cx={92} cy={46} rx={13} filled />
      <Arrow from={[40, 88]} to={[76, 58]} color={PAL.sky} width={8} head={13} />
      <Pin x={92} y={46} s={34} />
    </g>
  ),

  // "kwijt": lost — the dashed outline of a key (it is not there) and a question mark.
  'w.kwijt': () => (
    <g>
      <g fill="none" stroke={PAL.steel} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="7 7">
        <circle cx="38" cy="50" r="19" />
        <path d="M52 64L88 100M74 86L82 78M84 96L91 89" />
      </g>
      <circle cx="38" cy="50" r="6" fill={PAL.mist} />
      <QuestionMark x={88} y={38} size={46} color={PAL.sky} />
    </g>
  ),

  // "de uitgang": the exit — 20 December 2026, drawing review: the building of "de ingang"
  // (./group18.tsx), but now Bram comes OUT of the open doors, his face to us, one step over the
  // threshold; the big arrow comes out of the dark towards us. "de ingang" has him from behind,
  // walking in, the arrow going into the dark. Before, both were a door with an arrow to the right.
  'w.uitgang': () => (
    <g>
      <Entrance />
      <Figure who="bram" x={50} y={106} s={0.72} step={0.45} expr="pleased" />
      {/* The arrow comes out of the dark, down past him to the front: out */}
      <Arrow from={[72, 56]} to={[100, 110]} color={PAL.sky} width={9} head={16} />
    </g>
  ),

  // "aanwijzen": to point at — a hand with its finger out, a dotted line to the box in a ring:
  // "that one". On the intro card the hand comes in and points, then the ring.
  // On the intro card it plays once and slowly (it happens once: one thing is pointed out).
  'w.aanwijzen': () => (
    <g>
      <Ground cx={86} cy={98} rx={24} ry={4} />
      <Move kind="show" once>
        <circle cx="84" cy="74" r="29" fill="none" stroke={PAL.sky} strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
      </Move>
      <Box x={68} y={62} w={28} h={28} depth={9} />
      <Move kind="from" dx={-20}>
        {/* The pointing hand seen from the side (5 December 2026, pose "press") */}
        <Hand pose="press" x={5} y={80} rotate={86} scale={0.98} skin={SKIN.henk} sleeve={['#3d5a80', PAL.navyShade]} />
      </Move>
    </g>
  ),

  // "naast": next to — 20 December 2026, drawing review: a wooden shelf with two things side by side
  // on it, touching: a cardboard box on the left and, right next to it, a blue crate; a blue bracket
  // over them joins the two. No arrow any more: the big arrow down onto the crate (round 8)
  // read as "put down" or "downstairs" ("beneden"); a ring would be "aanwijzen", an arrow "daar".
  'w.naast': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The shelf: two uprights and the board */}
      <rect x="6" y="20" width="5" height="86" rx="1" fill={PAL.steelDark} />
      <rect x="109" y="20" width="5" height="86" rx="1" fill={PAL.steelDark} />
      <rect x="4" y="88" width="112" height="7" rx="1.6" fill={PAL.wood} />
      <rect x="4" y="93" width="112" height="2.4" fill={PAL.woodShade} />
      {/* The box on the left */}
      <Box x={14} y={46} w={44} h={42} depth={12} />
      {/* The blue crate right next to it, against the box */}
      <Shade color={PAL.blueShade} opacity={1} at={[100, 70, 10, 40]}>
        <rect x="60" y="54" width="42" height="34" rx="2" fill={PAL.blue} />
      </Shade>
      <rect x="60" y="54" width="42" height="5" rx="1.6" fill={PAL.blueLight} />
      <rect x="72" y="65" width="18" height="6" rx="2" fill={PAL.blueShade} />
      {/* The bracket over the two: these two belong side by side */}
      <path d="M34 30V22H81V46" fill="none" stroke={PAL.sky} strokeWidth="5" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
