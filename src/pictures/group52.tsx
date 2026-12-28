import { r1 } from './kit';
import { Strijkt } from './film';
import { Doet } from './doet';
import { Loopt } from './loopt';
import { tafelvlak } from './echt/aantafel';
import { liggendBoek } from './echt/eenendertigste';
import { drukknop } from './echt/zesentwintigste';
import { emmertje } from './echt/vierentwintigste';
import { bakAchter, bakVoor, prulbak } from './echt/dagding';
import { Blad } from './zitten';
import { afzethek } from './echt/plaatsen';
import { draaigreep, wijzerplaat } from './echt/laatste';
import { tapStraal } from './echt/werkplaats';
import { kanHalf } from './echt/werkplaats';
import { kraantje } from './echt/werkplaats';
import { kanVol } from './echt/werkplaats';
import { deurKier } from './echt/ruimtes';
import { deurOpen } from './echt/ruimtes';
import { deuropening } from './echt/ruimtes';
import { bolderkar } from './echt/huishoud';
import { peerAan, peerUit } from './echt/snijden';
import type { JSX } from 'react';
import { Figure } from './bust';
import { Vuist } from './vuist';
import { Arrow, CurveArrow } from './kitMeer';
import { Box, Sparkle, Ground, Hand, Move, PAL, SKIN } from './kit';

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
      <Blad x0={6} x1={114} y={y + 1} h={5.4} />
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
        {emmertje()}
        {/* The fist round the handle from above (5 December 2026, pose "grip"): the bar shows on both sides */}
        <Hand pose="grip" x={50} y={18.4} rotate={180} scale={0.85} skin={SKIN.bram} sleeve={ORANGE} />
      </Move>
      <Arrow from={[98, 30]} to={[98, 84]} color={PAL.sky} />
    </g>
  ),

  // "leggen": to lay (something that lies flat) — a purple book lying on the table, a flat hand
  // on it: low and wide, where "zetten" is tall. On the intro card the hand lays the book down.
  // Once and slowly (it is put down: it happens once).
  'w.leggen': () => (
    <g>
      {tafelvlak()}
      <Move kind="from" dy={-28} once>
        <g transform="translate(62 98)">{liggendBoek()}</g>
        {/* The flat hand seen from the side (5 December 2026), palm down on the book */}
        <Hand pose="side" x={12} y={82} rotate={92} scale={0.84} skin={SKIN.henk} sleeve={NAVY} />
      </Move>
    </g>
  ),

  // "brengen": to bring, to take — Jada carries a box; an arrow to the spot where it must go.
  // On the intro card she comes in from the left with the box.
  // Once and slowly (it is brought: it happens once).
  'w.brengen': () => (
    <g>
      <Ground cx={40} cy={105} rx={26} ry={3.5} />
      {/* Jada walks with the box in her arms (style B: the cast's whole figure) */}
      <Loopt n={3} who="jada" x={36} y={105} s={0.86} step={0.7} near={[[6, -59], [18, -54]]} far={[[12, -59], [22, -53]]}>
        <Box x={2} y={-71} w={23} h={18} depth={7} />
      </Loopt>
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
      <Hand pose="palm" x={112} y={90} rotate={-90} scale={0.9} skin={SKIN.amina} sleeve={GREEN} />
      <Move kind="from" dx={-22} once>
        <Hand pose="palm" x={8} y={70} rotate={90} scale={0.95} skin={SKIN.bram} sleeve={BLUE} mirror />
        <Box x={24} y={40} w={24} h={21} depth={8} />
      </Move>
      <CurveArrow from={[62, 34]} to={[92, 62]} bend={12} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "vasthouden": to hold — two hands tight on the sides of a box; short grip lines.
  'w.vasthouden': () => (
    <g>
      <Box x={36} y={42} w={44} h={44} depth={12} />
      {/* The hands round the two sides of the box (pose "rand"), the palms tight on them, the arms from below */}
      <Hand pose="rand" mirror x={33.6} y={93} rotate={10} scale={0.86} skin={SKIN.amina} sleeve={GREEN} />
      <Hand pose="rand" x={91} y={89} rotate={-10} scale={0.86} skin={SKIN.amina} sleeve={GREEN} />
      <path d="M10 60L17 64M110 54L103 58M22 34L30 26M98 34L90 26" stroke={PAL.orange} strokeWidth="3.6" strokeLinecap="round" opacity=".85" />
    </g>
  ),

  // "loslaten": to let go — the same box: the hands are open and away from it, the box drops.
  // On the intro card the box falls from between the open hands, then the fall lines.
  // Once and slowly (something falls: it happens once).
  'w.loslaten': () => (
    <g>
      <Ground cx={62} cy={110} rx={46} ry={4} />
      <Move kind="drop" dy={-34} once>
        <g transform="rotate(9 86 94)">
          <Box x={66} y={80} w={30} h={26} depth={9} />
        </g>
      </Move>
      <Move kind="show">
        <path d="M77 62V72M88 60V71M99 62V72" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" opacity=".8" />
      </Move>
      {/* She stands at the box, both elbows bent, the hands still where they held it, now open: the far palm, the back of the near hand */}
      <Figure who="jada" x={46} y={110} s={1} step={0.3} expr="thinking" gaze={[1, 1]} near={[[0, -57.500], [12, -53.500]]} far={[[9, -60], [18, -64]]} hand={false}>
        <Hand pose="palm" x={17} y={-63.600} rotate={72} mirror scale={0.27} skin={SKIN.jada} arm={0} />
      </Figure>
      <Hand pose="side" x={57} y={56.800} rotate={72} mirror scale={0.28} skin={SKIN.jada} arm={0} />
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
      {peerUit()}
      <Move kind="show" once>{peerAan()}</Move>
      <rect x="47.4" y="60" width="38" height="50" rx="3" fill="#8f999f" />
      <rect x="46" y="58" width="38" height="50" rx="3" fill="#eef1f2" stroke="#aeb7bc" strokeWidth="1" />
      <rect x="55" y="66" width="20" height="34" rx="1.6" fill={PAL.slate} />
      <path d="M55 67.6Q55 66 56.6 66H73.4Q75 66 75 67.6V83H55Z" fill="#f7f9fa" />
      <path d="M55 83H75V98.4Q75 100 73.4 100H56.6Q55 100 55 98.4Z" fill="#c3cbd0" />
      <circle cx="65" cy="93" r="1.5" fill={PAL.leaf} />
      <Move kind="from" dx={22}>
        {/* The index finger on the switch, seen from the side (5 December 2026, pose "press") */}
        <Hand pose="press" x={104.9} y={82.6} rotate={-84} scale={0.86} skin={SKIN.henk} sleeve={NAVY} mirror />
      </Move>
    </g>
  ),

  // "opendoen": to open — the green door is swung wide open; Bram stands in front of it with his hand
  // on the handle, the arrow goes away from the post. On the intro card the door swings open
  // from shut (the door is mirrored about its hinge, so the hinge is the left edge that grows).
  // Once and slowly (a door opens: it happens once).
  'w.opendoen': () => (
    <g>
      {deuropening()}
      <g transform="translate(34 0)"><Move kind="grow" grow={1.35} once><g transform="translate(-34 0)">{deurOpen()}</g></Move></g>
      <Ground cx={71} cy={114} rx={16} ry={2.600} />
      <Figure who="bram" x={69} y={115} s={0.86} step={0.2} left expr="neutral" gaze={[1, 0.6]} near={[[19, -59], [25.500, -52.500]]} />
      <CurveArrow from={[92, 24]} to={[30, 18]} bend={-9} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "dichtdoen": to close — the same door, nearly shut: only a strip of the doorway is left; Amina
  // has the handle in her hand and pulls it to, the arrow goes to the post. On the intro card the door swings shut from
  // wide open (it grows from its hinge, the left edge, out of a mirrored open door).
  // Once and slowly (a door closes: it happens once).
  'w.dichtdoen': () => (
    <g>
      {deuropening()}
      <g transform="translate(34 0)"><Move kind="grow" grow={0.4} once><g transform="translate(-34 0)">{deurKier()}</g></Move></g>
      <Ground cx={82} cy={114} rx={16} ry={2.600} />
      <Figure who="amina" x={80} y={115} s={0.86} step={0.2} left expr="neutral" gaze={[1, 0.6]} near={[[18, -61.500], [24.500, -58]]} />
      <CurveArrow from={[26, 26]} to={[94, 22]} bend={9} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "drukken": to press — a finger comes down on a big blue button; an arrow down. On the intro
  // card the finger comes down onto the button.
  'w.drukken': () => (
    <g>
      {drukknop()}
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
      {wijzerplaat()}
      <Move kind="turn" turn={-90} at={[60, 58]}>{draaigreep()}</Move>
      <Hand pose="stang" x={62} y={78} scale={0.95} skin={SKIN.bram} sleeve={BLUE} arm={67} />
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
      {afzethek()}
      <Hand pose="stop" x={92} y={92} scale={0.98} skin={SKIN.henk} sleeve={NAVY} mirror />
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
      <Doet ms={2800} loopt={2} deel={1} momenten={[[0, {}]]}
        who="bram" x={36} y={65} s={0.94} lean={30} tilt={-6} expr="neutral" gaze={[1, 0]}
        near={[[11, 17], [5, 40.6]]} far={[[-9, 20], [-25, 35]]} farFoot={36}
        hand={false} nearArm={[[21, -16], [32, -16]]} farArm={[[25, -20], [33, -21]]}
        erbij={(_, p) => (
          <g transform={`translate(${r1(p.x - 36)} 0)`}>
            <Ground cx={62} cy={108} rx={54} ry={4} />
            <Box x={69} y={42} w={36} h={65} depth={10} />
          </g>
        )}
      >
        <g transform="scale(1.064) translate(-36 -65)">
          {/* Both palms flat against the side of the box, the wrists bent back: seen from the edge, so narrow */}
          <g transform="translate(68.300 50) scale(.5 1)">
            <Hand pose="side" x={1.500} y={0} rotate={4} scale={0.27} skin={[SKIN.bram[1], SKIN.bram[1]]} />
            <Hand pose="side" x={-1} y={4} rotate={4} scale={0.27} skin={SKIN.bram} />
          </g>
        </g>
      </Doet>
      <Arrow from={[68, 16]} to={[112, 16]} color={PAL.sky} />
    </g>
  ),

  // "trekken": to pull — a fist round the handle of a blue cart; the arrow goes towards the hand.
  // On the intro card the hand pulls the cart in from the right.
  'w.trekken': () => (
    <g>
      <Arrow from={[92, 20]} to={[48, 20]} color={PAL.sky} />
      <Loopt n={2} ms={1800} mee={<g transform="translate(37 40) scale(.66)">{bolderkar()}</g>} who="amina" x={29} y={106} s={0.98} step={0.9} left expr="neutral" gaze={[1, 0]} near={[[-8, -50], [-18, -43]]} far={[[6, -54], [9, -42]]} />
    </g>
  ),

  // "vullen": to fill — water runs from a tap into a jug that is half full; an arrow up. On the
  // intro card the water rises in the jug.
  'w.vullen': () => (
    <g>
      <g transform="translate(0 8)">
        {kraantje()}
        <g transform="translate(14 36) scale(.68)">{kanHalf()}</g>
        <g transform="translate(0 0)">{tapStraal()}</g>
      </g>
      <Move kind="sag" grow={0.2}><Arrow from={[109, 98]} to={[109, 60]} color={PAL.sky} width={7} head={12} /></Move>
    </g>
  ),

  // "leegmaken": to empty — a grey waste bin held over a big green container and tipped; the rubbish
  // falls out of it into the container, a blue arrow down (round 7, 5 December 2026: before, the bin
  // alone, and you could not see what was emptied, or into what). Since 27 December 2026 Bram does it, one hand
  // under the bottom and one round the side: two loose hands only lay against it. On the intro card he tips
  // the bin over, then the rubbish is out of it (one fade).
  // Once and slowly (a bin empties: it happens once).
  'w.leegmaken': () => (
    <g strokeLinejoin="round">
      <Ground cx={26} cy={108.500} rx={20} ry={3} />
      <g transform="translate(18 16.5) scale(.85)">
        {bakAchter()}
        <PaperBall x={90} y={78} s={0.9} />
      </g>
      <Figure who="bram" x={24} y={108.500} s={0.96} step={0.4} expr="neutral" gaze={[1, 1]} near={[[2, -60], [14.500, -65]]} far={[[9, -56], [16.500, -49.500]]}>
        {/* The bin in card units */}
        <g transform="scale(1.0417) translate(-24 -108.5)">
          <Move kind="turn" turn={-80} at={[40, 48]} once>
            <g transform="translate(51 53) rotate(125) scale(.55) translate(-60 -60)">{prulbak()}</g>
          </Move>
        </g>
        <Vuist arm={[[9, -56], [16.500, -49.500]]} skin={SKIN.bram[1]} />
      </Figure>
      <g transform="translate(18 16.5) scale(.85)">
        <Move kind="show">
          <PaperBall x={62} y={62} s={1.1} />
          <path d="M74 72Q78 60 90 70Q82 72 82 78Z" fill={PAL.yellow} />
          <rect x="56" y="70" width="12" height="8" rx="1.5" fill={PAL.card} transform="rotate(-18 62 74)" />
        </Move>
        {/* The front of the container, over what fell in */}
        {bakVoor()}
      </g>
      <Arrow from={[98, 22]} to={[98, 60]} color={PAL.sky} width={6} head={10} />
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
      <path d="M84 68C86 62 94 66 99 63C106 64 104 70 108 73C106 79 98 75 94 79C88 80 90 73 84 68ZM98 86C102 82 109 84 110 89C107 95 100 95 97 91ZM80 92C84 87 90 91 94 94C94 100 86 99 82 98Z" fill="#8f7355" opacity=".85" />
      <path d="M90 70L96 68M101 89L105 88M85 94L89 95" stroke="#6d553d" strokeWidth="1.600" strokeLinecap="round" opacity=".7" />
      <Strijkt n={3} ms={3400} dx={-30} op={[0, 0]}>
        <rect x="44" y="70" width="34" height="22" rx="5" fill={PAL.yellowShade} />
        <rect x="44" y="67" width="34" height="20" rx="4" fill={PAL.yellow} />
        <rect x="44" y="84" width="34" height="7" rx="3" fill={PAL.greenShade} />
        <path d="M48 81h.1M53 78h.1M58 82h.1M64 79h.1M69 82h.1M74 78h.1M50 74h.1M73 73h.1" stroke={PAL.yellowShade} strokeWidth="2" strokeLinecap="round" />
        {/* The flat hand on the sponge, seen from the side, palm down (5 December 2026, pose "side") */}
        <Hand pose="side" x={86} y={59} rotate={-100} scale={0.92} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} mirror />
      </Strijkt>
      <Move kind="show">
        <Sparkle x={22} y={44} r={9} />
        <Sparkle x={28} y={81} r={6} color={PAL.sky} />
      </Move>
    </g>
  ),

  // "vol": full — the jug of "vullen": the water is at the brim, the tap is gone.
  'w.vol': () => (
    <g>
      {kanVol()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
