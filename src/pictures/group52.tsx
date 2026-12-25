import { HandRug } from './handrug';
import type { JSX } from 'react';
import { Figure } from './bust';
import { Pose } from './poses';
import { Arrow, Box, CurveArrow, Ground, Hand, Motion, Move, PAL, SKIN, Shade, Shine, Sparkle } from './kit';

/**
 * Word pictures, group 52 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The basis unit "Instructies" (u.do, 14 November 2026): what a colleague tells you to do with
 * your hands. Three of its four lessons are drawn here: l.putdown, l.onoff and l.fillempty. Every
 * verb is a hand doing it, with an arrow where the direction is the meaning. The six words of the
 * fourth lesson (l.order: nu, dan, altijd, genoeg, meer, alles) have no picture (`picture: false`,
 * like "straks", "meteen" and "even"): a picture would be a guess, and "dan" would be the list of
 * "daarna" once more. They are also short words that stand in many sentences of other lessons: as
 * pictured words they would take over those sentences' pictures (src/lib/exercises.ts
 * sentencePicture). "stoppen" has a memory picture only (`picture: 'hook'`: on its intro card,
 * never in a picture choice): the word also means to stop working or to quit ("Ik denk erover om
 * te stoppen"), where a red bar would be the wrong picture for the sentence.
 *
 * The words of one lesson stand side by side in a picture choice, so each has its own main shape
 * and colour, and the pairs differ in more than an arrow:
 *  - "Put it there" (l.putdown): to put (a blue bucket, standing, lowered by its handle onto a
 *    table), to lay (a purple book lying flat, a flat hand on it: low and wide against tall), to
 *    bring (Jada carries a box, an arrow to a spot further on; "inladen" is a box into a van), to
 *    give (a yellow roll of tape on an open palm, held out to a second open hand; "doorgeven" is
 *    a note between two people), to hold (two hands tight on the sides of a box, grip lines) and
 *    to let go (the same box, the hands open and away from it, the box drops).
 *  - "On and off, open and closed" (l.onoff): to switch on (a finger on a wall switch, the lamp
 *    lights up; "uitzetten" is a phone whose screen goes black), to open (the green door swung
 *    wide, the bright doorway free, an arrow away from the post), to close (the same door nearly
 *    shut, a flat hand pushes it, an arrow to the post), to press (a finger from above on a blue
 *    button, an arrow down; "de noodstop" is a red mushroom on a yellow box, no hand), to turn (a
 *    hand on a round knob, an arrow round it) and, as a memory picture, to stop (an arrow that
 *    ends at a red bar, a raised hand behind it; "stop" is the red sign, "de noodstop" the button).
 *  - "Push, pull, fill" (l.fillempty): to push (a flat hand against a cardboard box, the arrow
 *    away from the hands), to pull (a fist round the handle of a blue cart, the arrow towards the
 *    hand), to fill (water runs from a tap into a jug that is half full, an arrow up), full (the
 *    same jug, the water at the brim, no tap), to empty (a green bin held upside down, the
 *    rubbish falls out; "de prullenbak" stands, lid up) and to clean (a hand wipes a worktop with
 *    a yellow sponge: clean and shining where it has been, spots where it has not).
 */

type Tone = [string, string];
const NAVY: Tone = ['#3d5a80', PAL.navyShade];
const GREEN: Tone = [PAL.green, PAL.greenShade];
const BLUE: Tone = [PAL.blue, PAL.blueShade];
const ORANGE: Tone = [PAL.orange, PAL.orangeShade];

/** A table top seen from the side, its upper edge at `y`. */
function Table({ y = 94 }: { y?: number }) {
  return (
    <g>
      <rect x="6" y={y + 6} width="108" height="5" rx="1.2" fill={PAL.cardDark} />
      <rect x="6" y={y} width="108" height="8" rx="1.4" fill={PAL.wood} />
      <path d={`M10 ${y + 2.4}H70`} stroke={PAL.card} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** A clear jug standing on the floor (x 30-86, y 46-104), water up to `level` (a y). */
function Jug({ level, rise }: { level: number; rise?: boolean }) {
  return (
    <g>
      <Ground cx={58} cy={105} rx={34} ry={4} />
      {/* The ear */}
      <path d="M84 60H96Q102 60 102 66V82Q102 88 96 88H84" fill="none" stroke={PAL.steel} strokeWidth="6" strokeLinecap="round" />
      <Shade color={PAL.steel} opacity={0.5} at={[90, 76, 10, 40]}>
        <path d="M28 46H88L84 99Q84 104 78 104H38Q32 104 32 99Z" fill={PAL.mist} />
      </Shade>
      <path d={`M33.6 52H82.4L79.4 97Q79.2 99.500 77 99.500H39Q36.800 99.500 36.600 97Z`} fill={PAL.white} />
      {(() => {
        const water = (
          <g>
            <path d={`M${33.6 + (level - 52) * 0.067} ${level}H${82.4 - (level - 52) * 0.067}L79.400 97Q79.200 99.500 77 99.500H39Q36.800 99.500 36.600 97Z`} fill={PAL.sky} />
            <rect x={35 + (level - 52) * 0.067} y={level} width={46 - (level - 52) * 0.134} height="4" rx="2" fill={PAL.ice} />
          </g>
        );
        return rise ? <Move kind="sag" grow={0.25}>{water}</Move> : water;
      })()}
      <Shine d="M40 60V90" width={3} opacity={0.6} />
    </g>
  );
}

/** A door post with a bright doorway (x 44-102, y 34-106), for the door of "opendoen" and "dichtdoen". */
function Doorway() {
  return (
    <g>
      <Ground cx={66} cy={106} rx={46} ry={3.5} />
      <rect x="44" y="34" width="58" height="72" rx="3" fill={PAL.slate} />
      <rect x="50" y="40" width="46" height="66" fill={PAL.yellowShine} />
    </g>
  );
}

/** A crumpled ball of paper. */
function PaperBall({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-8 1L-4 -7L4 -8L9 -2L7 6L-2 8Z" fill={PAL.mist} stroke={PAL.mist} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M-4 -7L0 0L-8 1M0 0L9 -2M0 0L-2 8" fill="none" stroke={PAL.steel} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export default {
  /* ---------------------------------------------------------------------------------------
   * l.putdown: put it there
   * ------------------------------------------------------------------------------------- */

  // "zetten": to put (something that stands) — a blue bucket, held by its handle, is lowered onto
  // a table: it stands. On the intro card the hand lowers the bucket onto the table.
  // Once and slowly (it is put down: it happens once).
  'w.zetten': () => (
    <g>
      <Table />
      <Move kind="from" dy={-26} once>
        <path d="M30 56V40Q30 30 40 30H60Q70 30 70 40V56" fill="none" stroke={PAL.steel} strokeWidth="4" strokeLinecap="round" />
        {/* The fist round the handle from above (5 December 2026, pose "grip"): the bar shows on both sides */}
        <Hand pose="grip" x={50} y={17.2} rotate={180} scale={0.85} skin={SKIN.bram} sleeve={ORANGE} />
        <Shade color={PAL.skyShade} opacity={1} at={[78, 74, 12, 30]}>
          <path d="M24 52H76L70 90Q69.500 94 65 94H35Q30.500 94 30 90Z" fill={PAL.sky} />
        </Shade>
        <rect x="22" y="48" width="56" height="8" rx="1.6" fill={PAL.skyShade} />
        <Shine d="M33 62L36 86" width={3.4} opacity={0.5} />
      </Move>
      <Arrow from={[98, 30]} to={[98, 84]} color={PAL.sky} />
    </g>
  ),

  // "leggen": to lay (something that lies flat) — a purple book lying on the table, a flat hand
  // on it: low and wide, where "zetten" is tall. On the intro card the hand lays the book down.
  // Once and slowly (it is put down: it happens once).
  'w.leggen': () => (
    <g>
      <Table />
      <Move kind="from" dy={-28} once>
        <rect x="20" y="78" width="66" height="16" rx="3" fill={PAL.purple} />
        <rect x="24" y="82" width="62" height="8" fill={PAL.paper} />
        <path d="M26 86H84" stroke={PAL.line} strokeWidth="1.4" strokeLinecap="round" />
        <rect x="20" y="90" width="66" height="4" rx="2" fill={PAL.purpleShade} />
        {/* The flat hand seen from the side (5 December 2026), palm down on the book */}
        <Hand pose="side" x={20} y={69.8} rotate={90} scale={1.1} skin={SKIN.henk} sleeve={NAVY} />
      </Move>
      <Arrow from={[100, 26]} to={[100, 82]} color={PAL.sky} />
    </g>
  ),

  // "brengen": to bring, to take — Jada carries a box; an arrow to the spot where it must go.
  // On the intro card she comes in from the left with the box.
  // Once and slowly (it is brought: it happens once).
  'w.brengen': () => (
    <g>
      <Ground cx={40} cy={105} rx={26} ry={3.5} />
      <Move kind="from" dx={-26} once>
        {/* Jada walks with the box in her arms (style B: the cast's whole figure) */}
        <Figure who="jada" x={36} y={105} s={0.86} step={0.7} near={[[6, -59], [18, -54]]} far={[[12, -59], [22, -53]]}>
          <Box x={2} y={-71} w={23} h={18} depth={7} />
        </Figure>
      </Move>
      <ellipse cx="96" cy="100" rx="15" ry="4.6" fill="none" stroke={PAL.sky} strokeWidth="3.4" />
      <ellipse cx="96" cy="100" rx="6" ry="2" fill={PAL.sky} />
      <CurveArrow from={[70, 40]} to={[97, 88]} bend={16} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "geven": to give — a yellow roll of tape on an open palm, held out to a second open hand.
  // On the intro card the hand with the tape reaches out to the other hand.
  // Once and slowly (it is handed over: it happens once).
  'w.geven': () => (
    <g>
      {/* Two flat hands seen from the side, palm up (5 December 2026, pose "side") */}
      <Hand pose="side" x={112} y={90} rotate={-90} scale={0.9} skin={SKIN.amina} sleeve={GREEN} />
      <Move kind="from" dx={-22} once>
        <Hand pose="side" x={8} y={70} rotate={90} scale={0.95} skin={SKIN.bram} sleeve={BLUE} mirror />
        <Shade color={PAL.yellowShade} opacity={1} at={[50, 49, 8, 20]}>
          <circle cx="38" cy="49" r="15" fill={PAL.yellow} />
        </Shade>
        <circle cx="38" cy="49" r="6" fill={PAL.card} />
        <Shine d="M27 45A12 12 0 0 1 34 38" color={PAL.yellowShine} width={3} opacity={1} />
      </Move>
      <CurveArrow from={[62, 34]} to={[92, 62]} bend={12} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "vasthouden": to hold — two hands tight on the sides of a box; short grip lines.
  'w.vasthouden': () => (
    <g>
      <Box x={36} y={42} w={44} h={44} depth={12} />
      {/* Two flat hands seen from the side (5 December 2026, pose "side"), the palms tight on the
          sides of the box, the arms from below */}
      <Hand pose="side" x={31} y={90} rotate={6} scale={0.86} skin={SKIN.amina} sleeve={GREEN} />
      <Hand pose="side" x={97} y={84} rotate={-6} scale={0.86} skin={SKIN.amina} sleeve={GREEN} mirror />
      <path d="M10 60L17 64M110 54L103 58M22 34L30 26M98 34L90 26" stroke={PAL.orange} strokeWidth="3.6" strokeLinecap="round" opacity=".85" />
    </g>
  ),

  // "loslaten": to let go — the same box: the hands are open and away from it, the box drops.
  // On the intro card the box falls from between the open hands, then the fall lines.
  // Once and slowly (something falls: it happens once).
  'w.loslaten': () => (
    <g>
      <Move kind="drop" dy={-34} once>
        <g transform="rotate(9 58 84)">
          <Box x={38} y={64} w={40} h={38} depth={11} />
        </g>
      </Move>
      <Move kind="show">
        <path d="M46 34V48M60 28V46M74 34V48" stroke={PAL.line} strokeWidth="3.4" strokeLinecap="round" opacity=".8" />
      </Move>
      {/* The two flat hands seen from the side (5 December 2026), palms towards the box, opened
          outwards: they have just let it go */}
      <Hand pose="side" x={34} y={12} rotate={214} scale={0.88} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} mirror />
      <Hand pose="side" x={86} y={12} rotate={146} scale={0.88} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} />
    </g>
  ),

  /* ---------------------------------------------------------------------------------------
   * l.onoff: on and off, open and closed
   * ------------------------------------------------------------------------------------- */

  // "aanzetten": to switch on — a finger on a wall switch; the lamp is on. On the intro card the
  // finger comes to the switch, then the grey lamp lights up (one fade).
  // Once and slowly (a lamp goes on: it happens once).
  'w.aanzetten': () => (
    <g>
      <path d="M36 4V16" stroke={PAL.slate} strokeWidth="4" strokeLinecap="round" />
      <rect x="27" y="14" width="18" height="12" rx="1.6" fill={PAL.slate} />
      <circle cx="36" cy="44" r="21" fill={PAL.mist} />
      <Move kind="show" once>
        <Shade color={PAL.yellowShade} opacity={0.8} at={[56, 46, 10, 26]}>
          <circle cx="36" cy="44" r="21" fill={PAL.yellow} />
        </Shade>
        <Shine d="M22 44A14 14 0 0 1 30 31" color={PAL.yellowShine} width={4} opacity={1} />
        <Motion x={36} y={44} dir={90} spread={200} n={5} len={9} gap={27} color={PAL.yellowShade} width={4} />
      </Move>
      <rect x="46" y="62" width="38" height="50" rx="2" fill={PAL.steel} />
      <rect x="46" y="58" width="38" height="50" rx="2" fill={PAL.mist} />
      <rect x="55" y="66" width="20" height="34" rx="1.6" fill={PAL.slate} />
      <rect x="55" y="66" width="20" height="17" rx="1.6" fill={PAL.leaf} />
      <Move kind="from" dx={22}>
        {/* The index finger on the switch, seen from the side (5 December 2026, pose "press") */}
        <Hand pose="press" x={104.9} y={82.6} rotate={-84} scale={0.86} skin={SKIN.henk} sleeve={NAVY} mirror />
      </Move>
    </g>
  ),

  // "opendoen": to open — the green door is swung wide open, the bright doorway is free; a hand
  // on the handle, the arrow goes away from the post. On the intro card the door swings open
  // from shut (the door is mirrored about its hinge, so the hinge is the left edge that grows).
  // Once and slowly (a door opens: it happens once).
  'w.opendoen': () => (
    <g>
      <Doorway />
      <g transform="translate(100 0) scale(-1 1)">
        <Move kind="grow" grow={-1.25} once>
          <g transform="translate(100 0) scale(-1 1)">
            <path d="M50 40L20 30V114L50 106Z" fill={PAL.green} stroke={PAL.green} strokeWidth="2" strokeLinejoin="round" />
            <path d="M26 32L20 30V114L26 112.400Z" fill={PAL.greenShade} />
            <rect x="24" y="68" width="22" height="6" rx="1.2" fill={PAL.yellow} />
          </g>
        </Move>
      </g>
      {/* The fist round the handle (5 December 2026, pose "grip"), the arm from below */}
      <Hand pose="grip" x={35} y={81.8} scale={0.72} skin={SKIN.bram} sleeve={ORANGE} arm={52} />
      <CurveArrow from={[92, 24]} to={[30, 18]} bend={-9} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "dichtdoen": to close — the same door, nearly shut: only a strip of the doorway is left; a
  // flat hand pushes it, the arrow goes to the post. On the intro card the door swings shut from
  // wide open (it grows from its hinge, the left edge, out of a mirrored open door).
  // Once and slowly (a door closes: it happens once).
  'w.dichtdoen': () => (
    <g>
      <Doorway />
      <Move kind="grow" grow={-0.8} once>
        <path d="M50 40L88 36V110L50 106Z" fill={PAL.green} stroke={PAL.green} strokeWidth="2" strokeLinejoin="round" />
        <path d="M80 36.800L88 36V110L80 109.200Z" fill={PAL.greenShade} />
        <rect x="68" y="66" width="12" height="6" rx="1.2" fill={PAL.yellow} />
      </Move>
      {/* The flat hand on the door, seen from the back (5 December 2026), the arm from below */}
      <HandRug x={62} y={110} rotate={-6} scale={0.76} skin={SKIN.amina} sleeve={GREEN} />
      <CurveArrow from={[26, 26]} to={[94, 22]} bend={9} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "drukken": to press — a finger comes down on a big blue button; an arrow down. On the intro
  // card the finger comes down onto the button.
  'w.drukken': () => (
    <g>
      <Ground cx={62} cy={106} rx={40} ry={4} />
      <Shade color={PAL.slateDark} opacity={1} at={[100, 94, 14, 20]}>
        <rect x="26" y="84" width="72" height="21" rx="2" fill={PAL.slate} />
      </Shade>
      <rect x="38" y="78" width="48" height="9" rx="1.6" fill={PAL.steel} />
      <Shade color={PAL.blueShade} opacity={1} at={[84, 70, 12, 20]}>
        <path d="M42 80Q42 60 62 60Q82 60 82 80Z" fill={PAL.blue} />
      </Shade>
      <Shine d="M49 72Q51 66 58 64.500" width={3} opacity={0.6} />
      <Move kind="from" dy={-22}>
        {/* The index finger on the button, seen from the side (5 December 2026, pose "press") */}
        <Hand pose="press" x={51} y={23.2} rotate={170} scale={0.84} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} />
      </Move>
      <Arrow from={[20, 22]} to={[20, 68]} color={PAL.sky} />
      <Move kind="show">
        <path d="M92 62L100 56M94 72H104" stroke={PAL.orange} strokeWidth="3.6" strokeLinecap="round" opacity=".85" />
      </Move>
    </g>
  ),

  // "draaien": to turn — a hand on a round knob; an arrow goes round it. On the intro card the
  // knob's mark turns a quarter round to the top.
  'w.draaien': () => (
    <g>
      <rect x="22" y="22" width="76" height="76" rx="3" fill={PAL.mist} />
      <path d="M84 22H95Q98 22 98 25V95Q98 98 95 98H84Z" fill={PAL.paperShade} />
      <Shade color={PAL.slateDark} opacity={1} at={[86, 60, 14, 34]}>
        <circle cx="60" cy="58" r="27" fill={PAL.slate} />
      </Shade>
      <Move kind="turn" turn={-90} at={[60, 58]}>
        <path d="M60 36V44" stroke={PAL.white} strokeWidth="5" strokeLinecap="round" />
      </Move>
      <Shine d="M40 52A21 21 0 0 1 50 39" opacity={0.35} />
      {/* The grip bar across the knob, and the fist round it (5 December 2026, pose "grip") */}
      <rect x="39" y="52.5" width="42" height="11" rx="2" fill={PAL.steelDark} />
      <rect x="39" y="52.5" width="42" height="4" rx="1.6" fill={PAL.steel} />
      <Hand pose="grip" x={60} y={72.5} scale={0.9} skin={SKIN.bram} sleeve={BLUE} arm={67} />
      <CurveArrow from={[18, 40]} to={[100, 36]} bend={30} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "stoppen": to stop — an arrow that ends at a red bar; behind it a raised hand: no further.
  // A memory picture (`picture: 'hook'`). On the intro card the arrow comes fast and stops at the bar.
  // Once and slowly (it stops: it happens once).
  'w.stoppen': () => (
    <g>
      <Move kind="fast" dx={-30} once>
        <Arrow from={[10, 56]} to={[48, 56]} color={PAL.sky} width={10} head={15} />
      </Move>
      <rect x="56" y="22" width="12" height="76" rx="2" fill={PAL.redShade} />
      <rect x="54" y="20" width="12" height="76" rx="2" fill={PAL.red} />
      <Hand pose="open" x={92} y={92} scale={0.98} skin={SKIN.henk} sleeve={NAVY} mirror />
    </g>
  ),

  /* ---------------------------------------------------------------------------------------
   * l.fillempty: push, pull, fill
   * ------------------------------------------------------------------------------------- */

  // "duwen": to push — Bram leans into a big box with both arms and walks it forward; the arrow goes his way
  // (25 December 2026: a loose hand against a box had its wrist beside its sleeve).
  // On the intro card he pushes the box to the right.
  'w.duwen': () => (
    <g>
      <Move kind="slow" dx={-14}>
        <Ground cx={62} cy={108} rx={54} ry={4} />
        <Box x={69} y={42} w={36} h={65} depth={10} />
        <Pose who="bram" x={36} y={65} s={0.94} lean={30} tilt={-6} expr="neutral" gaze={[1, 0]}
          near={[[11, 17], [5, 40.6]]} far={[[-9, 20], [-25, 35]]} farFoot={36}
          hand={false} nearArm={[[21, -16], [32, -16]]} farArm={[[25, -20], [33, -21]]} />
        <Hand pose="side" x={65.4} y={51.6} rotate={6} scale={0.3} skin={SKIN.bram} />
      </Move>
      <Arrow from={[68, 16]} to={[112, 16]} color={PAL.sky} />
    </g>
  ),

  // "trekken": to pull — a fist round the handle of a blue cart; the arrow goes towards the hand.
  // On the intro card the hand pulls the cart in from the right.
  'w.trekken': () => (
    <g>
      <Move kind="slow" dx={24}>
      <Ground cx={84} cy={106} rx={30} ry={3.5} />
      <path d="M66 70H38" stroke={PAL.steel} strokeWidth="5" strokeLinecap="round" />
      <path d="M38 50V90" stroke={PAL.steel} strokeWidth="7" strokeLinecap="round" />
      {/* The fist round the handle (5 December 2026, pose "grip"), the thumb over it */}
      <Hand pose="grip" x={24.5} y={70} rotate={90} scale={0.9} skin={SKIN.amina} sleeve={GREEN} />
      <circle cx="74" cy="99" r="7.500" fill={PAL.slate} />
      <circle cx="100" cy="99" r="7.500" fill={PAL.slate} />
      <circle cx="74" cy="99" r="2.600" fill={PAL.mist} />
      <circle cx="100" cy="99" r="2.600" fill={PAL.mist} />
      <Shade color={PAL.blueShade} opacity={1} at={[110, 74, 12, 30]}>
        <rect x="62" y="52" width="48" height="42" rx="2" fill={PAL.blue} />
      </Shade>
      <rect x="62" y="52" width="48" height="6" rx="1.4" fill={PAL.blueLight} />
      </Move>
      <Arrow from={[84, 26]} to={[16, 26]} color={PAL.sky} />
    </g>
  ),

  // "vullen": to fill — water runs from a tap into a jug that is half full; an arrow up. On the
  // intro card the water rises in the jug.
  'w.vullen': () => (
    <g>
      <Jug level={76} rise />
      <rect x="54" y="30" width="8" height="48" rx="4" fill={PAL.ice} />
      <path d="M8 18H50Q58 18 58 26V30" fill="none" stroke={PAL.steel} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="24" y="4" width="20" height="7" rx="3.500" fill={PAL.red} />
      <rect x="31" y="9" width="6" height="7" fill={PAL.slate} />
      <Arrow from={[110, 98]} to={[110, 60]} color={PAL.sky} width={7} head={12} />
    </g>
  ),

  // "leegmaken": to empty — a grey waste bin held over a big green container and tipped; the rubbish
  // falls out of it into the container, a blue arrow down (round 7, 5 December 2026: before, the bin
  // alone, and you could not see what was emptied, or into what). On the intro card the hand tips
  // the bin over, then the rubbish is out of it (one fade).
  // Once and slowly (a bin empties: it happens once).
  'w.leegmaken': () => (
    <g strokeLinejoin="round">
      <Ground cx={78} cy={106} rx={34} ry={4} />
      {/* The container: its dark inside behind the rim, the rubbish already in it */}
      <path d="M48 76H112L110 82H50Z" fill={PAL.okShade} />
      <PaperBall x={90} y={78} s={0.9} />
      <Move kind="turn" turn={-80} at={[40, 36]} once>
      <g transform="translate(40 36) rotate(140) scale(0.8)">
        <Shade color={PAL.steelDark} opacity={1} at={[-22, 0, 12, 40]}>
          <path d="M-26 -30H26L20 30H-20Z" fill={PAL.steel} stroke={PAL.steel} strokeWidth="3" strokeLinejoin="round" />
        </Shade>
        <rect x="-29" y="-35" width="58" height="9" rx="2" fill={PAL.steelDark} />
      </g>
      {/* The fist round the bottom edge of the bin (5 December 2026, pose "grip") */}
      <Hand pose="grip" x={18.4} y={8.6} rotate={140} scale={0.72} skin={SKIN.bram} sleeve={ORANGE} />
      </Move>
      <Move kind="show">
        <PaperBall x={66} y={62} s={1.1} />
        <path d="M74 72Q78 60 90 70Q82 72 82 78Z" fill={PAL.yellow} />
        <rect x="56" y="70" width="12" height="8" rx="1.5" fill={PAL.card} transform="rotate(-18 62 74)" />
      </Move>
      {/* The front of the container, over what fell in */}
      <Shade color={PAL.greenShade} opacity={1} at={[116, 92, 12, 30]}>
        <path d="M46 80H114L108 104H52Z" fill={PAL.green} />
      </Shade>
      <rect x="44" y="76" width="72" height="7" rx="1.5" fill={PAL.greenShade} />
      <path d="M68 88V100M82 88V100M96 88V100" stroke={PAL.greenShade} strokeWidth="2.4" strokeLinecap="round" />
      <Arrow from={[102, 22]} to={[102, 60]} color={PAL.sky} width={6} head={10} />
    </g>
  ),


  // "schoonmaken": to clean — a hand wipes a worktop with a yellow sponge: clean and shining
  // where it has been, spots where it has not. On the intro card the sponge wipes from the left
  // to where it is drawn, the clean strip growing behind it, then the sparkles.
  'w.schoonmaken': () => (
    <g>
      <rect x="6" y="62" width="108" height="46" rx="6" fill={PAL.steel} />
      <rect x="6" y="58" width="108" height="46" rx="6" fill={PAL.mist} />
      <Move kind="grow" grow={0.3}>
        <rect x="10" y="68" width="52" height="26" rx="13" fill={PAL.white} />
      </Move>
      <circle cx="96" cy="70" r="5" fill={PAL.wood} />
      <circle cx="104" cy="88" r="4" fill={PAL.wood} />
      <circle cx="88" cy="92" r="5.500" fill={PAL.wood} />
      <Move kind="from" dx={-30}>
        <rect x="44" y="70" width="34" height="22" rx="5" fill={PAL.yellowShade} />
        <rect x="44" y="67" width="34" height="20" rx="5" fill={PAL.yellow} />
        {/* The flat hand on the sponge, seen from the side, palm down (5 December 2026, pose "side") */}
        <Hand pose="side" x={86} y={59} rotate={-100} scale={0.92} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} mirror />
      </Move>
      <Move kind="show">
        <Sparkle x={22} y={44} r={9} />
        <Sparkle x={28} y={81} r={6} color={PAL.sky} />
      </Move>
    </g>
  ),

  // "vol": full — the jug of "vullen": the water is at the brim, the tap is gone.
  'w.vol': () => (
    <g>
      <Jug level={54} />
      <path d="M22 40L28 46M58 30V38M94 40L88 46" stroke={PAL.sky} strokeWidth="3.6" strokeLinecap="round" opacity=".85" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
