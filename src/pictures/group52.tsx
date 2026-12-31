import { pakt } from './mens/meet';
import { Vat } from './vak/delen';
import { type Pt, r1 } from './kit';
import { Doet } from './doet';
import { Loopt } from './loopt';
import { tafelvlak } from './echt/aantafel';
import { liggendBoek } from './echt/eenendertigste';
import { drukknop, drukkop } from './echt/zesentwintigste';
import { emmertje } from './echt/vierentwintigste';
import { bakAchter, bakVoor, prulbak } from './echt/dagding';
import { Blad } from './zitten';
import { afzethek } from './echt/plaatsen';
import { draaigreep, wijzerplaat } from './echt/laatste';
import { tapStraal } from './echt/werkplaats';
import { kanHalf, kan } from './echt/werkplaats';
import { kraantje } from './echt/werkplaats';
import { kanVol } from './echt/werkplaats';
import { deurkruk, deurOp } from './echt/ruimtes';
import { deuropening } from './echt/ruimtes';
import { bolderkar } from './echt/huishoud';
import { peerAan, peerUit } from './echt/snijden';
import type { JSX } from 'react';
import { Figure } from './bust';
import { Vuist } from './vuist';
import { Arrow, CurveArrow } from './kitMeer';
import { Box, Ground, Hand, Move, PAL, SKIN } from './kit';
import { Film, Langs } from './film';
import { loop, pose, recht, zacht } from './gang';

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

/** Her fist over the handle of the cart behind her: we see its back. */
const TREK = pakt('amina', 'kam', [-17, -42], 320, false, 1.3);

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
      {/* He brings the box, she puts her hand under it: the moment both have it (two flat hands, palm up) */}
      <Film ms={3000} draw={(t) => {
        const [b, a, y] = pose(t, [0, { p: [-34, 10, 16] }], [0.16, { p: [-34, 8, 14] }], [0.66, { p: [0, 1, 5] }], [0.86, { p: [0, 0, 0] }], [1, { p: [0, 0, 0] }]).p;
        return (
          <>
            <Hand pose="palm" x={r1(107 + a)} y={r1(79 + y)} rotate={-90} scale={0.9} skin={SKIN.amina} sleeve={GREEN} />
            <g transform={`translate(${r1(b)} 0)`}>
              <Hand pose="palm" x={15} y={80} rotate={90} scale={0.95} skin={SKIN.bram} sleeve={BLUE} mirror arm={90} />
              <Box x={43} y={48.500} w={26} h={24} depth={9} />
            </g>
          </>
        );
      }} />
      <CurveArrow from={[28, 34]} to={[92, 34]} bend={14} color={PAL.sky} width={8} head={13} />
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
      {/* The finger pushes the rocker in; only then the lamp burns */}
      <Film ms={2600} draw={(t) => <>{t > 0.46 && peerAan()}</>} />
      <rect x="47.4" y="60" width="38" height="50" rx="3" fill="#8f999f" />
      <rect x="46" y="58" width="38" height="50" rx="3" fill="#eef1f2" stroke="#aeb7bc" strokeWidth="1" />
      <rect x="55" y="66" width="20" height="34" rx="1.6" fill={PAL.slate} />
      <path d="M55 67.6Q55 66 56.6 66H73.4Q75 66 75 67.6V83H55Z" fill="#f7f9fa" />
      <path d="M55 83H75V98.4Q75 100 73.4 100H56.6Q55 100 55 98.4Z" fill="#c3cbd0" />
      <circle cx="65" cy="93" r="1.5" fill={PAL.leaf} />
      <Film ms={2600} draw={(t) => <path d="M55 67.6Q55 66 56.6 66H73.4Q75 66 75 67.6V83H55Z" fill="#59656d" opacity={r1((zacht(t, 0.36, 0.46) - zacht(t, 0.56, 0.7) * 0.7) * 5) / 10} />} />
      <Langs ms={2600} weg={[[0, 24, 5], [0.36, 1, 0.6], [0.46, -1.6, 0.4], [0.56, -1.6, 0.4]]}>
        {/* The index finger on the switch, seen from the side (5 December 2026, pose "press") */}
        <Hand pose="press" x={104.9} y={82.6} rotate={-84} scale={0.86} skin={SKIN.henk} sleeve={NAVY} mirror />
      </Langs>
    </g>
  ),

  // "opendoen": to open — the green door is swung wide open; Bram stands in front of it with his hand
  // on the handle, the arrow goes away from the post. On the intro card the door swings open
  // from shut (the door is mirrored about its hinge, so the hinge is the left edge that grows).
  // Once and slowly (a door opens: it happens once).
  'w.opendoen': () => (
    <g>
      {deuropening()}
      {/* He walks along with the door, his hand on its handle */}
      <Film ms={3200} draw={(t) => {
        const gaat = loop(zacht(t, 0.1, 0.94), { x: 69, s: 0.86, step: 0.3, n: 2, left: true });
        const g = 48 - 30 * ((gaat.x - 69) / 12.4);
        const [kx, ky] = [deurkruk(g)[0] - deurkruk(48)[0], deurkruk(g)[1] - deurkruk(48)[1]];
        const h: Pt = [25.5 - (kx - gaat.x + 69) / 0.86, -52.5 + (ky + (gaat.gang?.hop ?? 0)) / 0.86];
        return (
          <>
            {deurOp(2 * Math.round(g / 2))}
            <Ground cx={r1(gaat.x + 2)} cy={114} rx={16} ry={2.600} />
            <Figure who="bram" {...gaat} y={115} s={0.86} step={0.2} left expr="neutral" gaze={[1, 0.6]} near={[[r1(19 + (h[0] - 25.5) / 2), -59], [r1(h[0]), r1(h[1])]]} />
          </>
        );
      }} />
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
      {/* She walks back with it: the handle in her hand, the door goes to */}
      <Film ms={3400} draw={(t) => {
        const gaat = loop(1 - zacht(t, 0.1, 0.94), { x: 63.500, s: 0.86, step: 0.4, n: 2, left: true });
        const x = t >= 1 ? 80 : gaat.x;
        const g = 24 + 42 * ((80 - x) / 16.500);
        const [kx, ky] = [deurkruk(g)[0] - deurkruk(24)[0], deurkruk(g)[1] - deurkruk(24)[1]];
        const h: Pt = [24.5 - (kx - x + 80) / 0.86, -58 + (ky + (gaat.gang?.hop ?? 0)) / 0.86];
        return (
          <>
            {deurOp(2 * Math.round(g / 2))}
            <Ground cx={r1(x + 2)} cy={114} rx={16} ry={2.600} />
            <Figure who="amina" x={r1(x)} gang={t >= 1 ? undefined : gaat.gang} y={115} s={0.86} step={0.2} left expr="neutral" gaze={[1, 0.6]} near={[[r1(18 + (h[0] - 24.5) / 2), -61.5], [r1(h[0]), r1(h[1])]]} />
          </>
        );
      }} />
      <CurveArrow from={[26, 26]} to={[94, 22]} bend={9} color={PAL.sky} width={8} head={13} />
    </g>
  ),

  // "drukken": to press — a finger comes down on a big blue button; an arrow down. On the intro
  // card the finger comes down onto the button.
  'w.drukken': () => (
    <g>
      {drukknop()}
      {/* The knob goes down with the finger and comes up with it */}
      <Film ms={2600} draw={(t) => <g transform={`translate(0 ${r1(3.600 * (zacht(t, 0.34, 0.46) - zacht(t, 0.6, 0.74)))})`}>{drukkop()}</g>} />
      <Langs ms={2600} weg={[[0, 0, -22], [0.34, 0, 0], [0.46, 0, 3.6], [0.6, 0, 3.6], [0.74, 0, 0]]}>
        {/* The index finger on the button, seen from the side (5 December 2026, pose "press") */}
        <Hand pose="press" x={51} y={23.2} rotate={170} scale={0.84} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} />
      </Langs>
      <Arrow from={[20, 22]} to={[20, 68]} color={PAL.sky} />
      <Film ms={2600} draw={(t) => <>{t > 0.44 && <path d="M92 62L100 56M94 72H104" stroke={PAL.orange} strokeWidth="3.6" strokeLinecap="round" opacity=".85" />}</>} />
    </g>
  ),

  // "draaien": to turn — a hand on a round knob; an arrow goes round it. On the intro card the
  // knob's mark turns a quarter round to the top.
  'w.draaien': () => (
    <g>
      {wijzerplaat()}
      {/* The fist round the bar turns with the knob, twice; in between it lets go and takes hold again */}
      <Film ms={3800} draw={(t) => {
        const [knop, hand, op] = pose(t, [0, { p: [-90, -45, 0] }], [0.4, { p: [-45, 0, 0] }], [0.48, { p: [-45, -10, 3] }], [0.58, { p: [-45, -45, 0] }], [1, { p: [0, 0, 0] }]).p;
        return (
          <>
            <g transform={`rotate(${r1(knop)} 60 58)`}>{draaigreep()}</g>
            <g transform={`rotate(${r1(hand)} 60 58) translate(0 ${r1(op)})`}><Vat v="kam" op={[60, 58]} as={150} s={1.2} arm={[30, 60]} wie={{ skin: SKIN.bram, kleur: BLUE }} /></g>
          </>
        );
      }} />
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
      <Loopt n={2} ms={1800} mee={<g transform="translate(37 40) scale(.66)">{bolderkar()}</g>} who="amina" x={29} y={106} s={0.98} step={0.9} left expr="neutral" gaze={[1, 0]} hand={false} near={[[-13, -57], TREK.pols]} far={[[6, -54], [9, -42]]}>{TREK.hand}</Loopt>
    </g>
  ),

  // "vullen": to fill — water runs from a tap into a jug that is half full; an arrow up. On the
  // intro card the water rises in the jug.
  'w.vullen': () => (
    <g>
      <g transform="translate(0 8)">
        {kraantje()}
        <Film ms={4000} draw={(t) => {
          // The water rises in the jug and the stream gets shorter
          const v = t < 1 ? 4 + Math.round(38 * recht(t, 0.06, 0.94)) : 42;
          const k = 1 + ((42 - v) * 0.4964) / 43.5;
          return <>
            <g transform="translate(14 36) scale(.68)">{(v === 42 ? kanHalf : kan(`kanv${v}`, v / 100))()}</g>
            <g transform={`translate(0 39) scale(1 ${k.toFixed(3)}) translate(0 -39)`}>{tapStraal()}</g>
          </>;
        }} />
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
          {/* He tips the bin up, shakes it, and the rubbish comes out */}
          <Film ms={3200} draw={(t) => <g transform={`rotate(${r1(-62 * (1 - zacht(t, 0.08, 0.42)) + (t > 0.44 && t < 0.8 ? 4 * Math.sin((t - 0.44) * 52) : 0))} 40 48)`}><g transform="translate(51 53) rotate(125) scale(.55) translate(-60 -60)">{prulbak()}</g></g>} />
        </g>
        <Vuist arm={[[9, -56], [16.500, -49.500]]} skin={SKIN.bram[1]} />
      </Figure>
      <g transform="translate(18 16.5) scale(.85)">
        <Film ms={3200} draw={(t) => {
          const val = (a: number) => { const q = recht(t, a, a + 0.18); return { opacity: q > 0 ? 1 : 0, transform: `translate(${r1(-14 * (1 - q))} ${r1(-20 * (1 - q * q))}) rotate(${r1(-90 * (1 - q))} 64 66)` }; };
          return (
            <>
              <g {...val(0.62)}><PaperBall x={62} y={62} s={1.1} /></g>
              <g {...val(0.5)}><path d="M74 72Q78 60 90 70Q82 72 82 78Z" fill={PAL.yellow} /></g>
              <g {...val(0.38)}><rect x="56" y="70" width="12" height="8" rx="1.5" fill={PAL.card} transform="rotate(-18 62 74)" /></g>
            </>
          );
        }} />
        {/* The front of the container, over what fell in */}
        {bakVoor()}
      </g>
      <Arrow from={[98, 22]} to={[98, 60]} color={PAL.sky} width={6} head={10} />
    </g>
  ),

  // "vol": full — the jug of "vullen": the water is at the brim, the tap is gone.
  'w.vol': () => (
    <g>
      {kanVol()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
