import { pijpmoer, pijpsleutel } from './echt/figspul2';
import { useId, type JSX } from 'react';
import type { CharacterId } from '../components/Characters';
import { Kop } from './leven/kop';
import type { Expr } from '../components/Faces';
import { Arrow, CurveArrow, Tick, Cross } from './kitMeer';
import { Box, Ground, Hand, Motion, Move, PAL, type Pt, r1, Shade, SKIN } from './kit';
import { HardHat } from './gear';
import { BUST_TORSO } from './kit';
import { Figure, Bust, type FigureArm } from './bust';
import { Vuist } from './vuist';
import { Film, Langs } from './film';
import { pose } from './gang';

/** Henk's far arm on the heavy spanner ("voordoen"), near the nut. */

/**
 * Word pictures, group 36 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * Moving pictures of abstract words, the second round (the owner's "go on" after the trial, 5
 * November 2026; docs/tekenstijl.md "Beweging") and the last one ("kiezen"). Each of these words
 * is `picture: 'motion'`: the
 * picture is on its intro card only, where it moves once; standing still it says too little, so it
 * is never in a picture choice or a match. The people in them are cast heads (no Bust), so the
 * word's voice stays the default one (pictureCast finds no bust).
 */

/** A cast member's head, centred on (x, y), `s` times its own size. */
function Head({ who, x, y, s, expr = 'pleased', collar = false }: { who: CharacterId; x: number; y: number; s: number; expr?: Expr; collar?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-60 -58)`}>
      <Kop who={who} expr={expr} gaze={[0, 0]} collar={collar} />
    </g>
  );
}

/**
 * The cast member's own shoulders and clothes (style B, the same as on a bust) under a head centred
 * on (x, y) at scale `s` (give the head `collar`). Not a `Bust`, so the word's voice stays the
 * default one (pictureCast).
 */
function Shoulders({ who, x, y, s }: { who: CharacterId; x: number; y: number; s: number }) {
  const id = `sh-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return <g transform={`translate(${x} ${y}) scale(${s}) translate(-60 -58)`}>{BUST_TORSO[who](id)}</g>;
}

/** A shift card, centred on (x, y): a day shift (a sun) or an evening shift (a moon). */
function ShiftCard({ x, y, night }: { x: number; y: number; night: boolean }) {
  return (
    <g>
      <rect x={x - 14} y={y - 12} width="28" height="26" rx="4" fill={night ? PAL.navyShade : PAL.paperShade} />
      <rect x={x - 14} y={y - 13} width="28" height="25" rx="4" fill={night ? PAL.navy : PAL.white} />
      {night ? (
        <path d={`M${x + 2} ${y - 8}A8 8 0 1 0 ${x + 6} ${y + 6}A6.5 6.5 0 1 1 ${x + 2} ${y - 8}Z`} fill={PAL.yellowLight} />
      ) : (
        <g>
          <path d={`M${x} ${y - 10}V${y - 7}M${x} ${y + 6}V${y + 9}M${x - 9.5} ${y - 0.5}H${x - 6.5}M${x + 6.5} ${y - 0.5}H${x + 9.5}`} stroke={PAL.yellowShade} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={x} cy={y - 0.5} r="5" fill={PAL.yellow} />
        </g>
      )}
    </g>
  );
}

/** A sheet of paper with rows, top-left at (x, y). */
function Sheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={PAL.paperShade} transform="translate(0 4)" />
      <rect x={x} y={y} width={w} height={h} rx="6" fill={PAL.white} />
    </g>
  );
}

/** An empty box to tick, centred on (x, y). */
function CheckBox({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 8} y={y - 8} width="16" height="16" rx="3" fill={PAL.white} />
      <rect x={x - 8} y={y - 8} width="16" height="16" rx="3" fill="none" stroke={PAL.line} strokeWidth="2.6" />
    </g>
  );
}

/** A pen lying at an angle, its tip at (x, y). */
function Pen({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-40)`}>
      <path d="M0 0L6 -4H10V4H6Z" fill={PAL.cardShade} />
      <path d="M0 0L3 -2V2Z" fill={PAL.ink} />
      <rect x="10" y="-4.5" width="34" height="9" rx="2.5" fill={PAL.blue} />
      <rect x="10" y="0.5" width="34" height="4" rx="2" fill={PAL.blueShade} />
      <rect x="40" y="-4.5" width="6" height="9" rx="2" fill={PAL.slate} />
    </g>
  );
}

/** One turn of a part around `c` (an arc), the part itself kept upright around its centre `own`. */
function Arc({ c, own, turn, children }: { c: Pt; own: Pt; turn: number; children: JSX.Element }) {
  return (
    <Move kind="turn" turn={turn} at={c}>
      <Move kind="turn" turn={-turn} at={own}>{children}</Move>
    </Move>
  );
}

export default {
  // "ruilen": to swap (a shift) — Bram and Jada each have a shift card: Bram now the evening
  // (a moon), Jada the day (a sun); swap arrows between them. On the intro card the two cards
  // change places: one over the top, the other underneath (each turns half a circle around the
  // middle and stays upright).
  // On the intro card it plays once and slowly (it happens once: one swap).
  'w.ruilen': () => (
    <g>
      <Shoulders who="bram" x={30} y={30} s={0.32} />
      <Head who="bram" x={30} y={30} s={0.32} collar />
      <Shoulders who="jada" x={90} y={30} s={0.32} />
      <Head who="jada" x={90} y={30} s={0.32} collar />
      <Move kind="show" once>
        <CurveArrow from={[46, 98]} to={[74, 98]} bend={-8} color={PAL.sky} width={4.6} head={8} />
        <CurveArrow from={[74, 64]} to={[48, 64]} bend={-8} color={PAL.sky} width={4.6} head={8} />
      </Move>
      <Arc c={[60, 82]} own={[30, 82]} turn={180}>
        <ShiftCard x={30} y={82} night />
      </Arc>
      <Arc c={[60, 82]} own={[90, 82]} turn={180}>
        <ShiftCard x={90} y={82} night={false} />
      </Arc>
    </g>
  ),

  // "versturen": to send — a laptop, and the e-mail (an envelope) flying away from its screen to
  // the top right, motion lines behind it. On the intro card the envelope leaves the screen.
  // Standing still it would be close to "de mail" (an envelope on a laptop) of the same lesson.
  // On the intro card it plays once and slowly (it happens once: the mail is sent).
  'w.versturen': () => (
    <g>
      <Ground cy={104} rx={48} ry={4} />
      <rect x="12" y="38" width="76" height="54" rx="6" fill={PAL.slate} />
      <rect x="17" y="43" width="66" height="43" rx="3" fill="#e3f5ff" />
      <path d="M26 54H64M26 63H72M26 72H54" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
      <path d="M6 94H94L88 106Q87 108 84 108H16Q13 108 12 106Z" fill={PAL.mist} />
      <path d="M6 94H94L92.6 98H7.4Z" fill={PAL.steel} />
      <Move kind="show" once>
        <Motion x={76} y={34} dir={-140} spread={50} n={3} len={8} gap={4} color={PAL.line} width={3} />
      </Move>
      <Move kind="from" dx={-38} dy={40}>
        <g transform="rotate(-14 96 22)">
          <rect x="78" y="10" width="36" height="25" rx="3" fill={PAL.paperShade} />
          <rect x="78" y="8" width="36" height="25" rx="3" fill={PAL.white} />
          <path d="M80 10L96 22L112 10" fill="none" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Move>
    </g>
  ),

  // "doorgeven": to pass on (information) — Jada hands a note to Henk, who takes it: what she
  // knows goes on to him. On the intro card the note goes from her hand to his.
  // On the intro card it plays once and slowly (it happens once: the note is handed on).
  // Round 7 (5 December 2026): the two much bigger (the size of two busts side by side), the note big
  // between her pinching fingers and his, and a blue arrow from her to him over it.
  'w.doorgeven': () => (
    <g>
      <CurveArrow from={[42, 26]} to={[78, 26]} bend={10} color={PAL.sky} width={6} head={10} />
      {/* Both arms from the shoulders, a hand on each side of the sheet */}
      <Bust who="jada" x={25} y={120} scale={0.64} expr="pleased" bold reach={[{ side: 'r', pose: 'vel', x: 51, y: 99, rotate: 4, scale: 0.44, elbow: [50, 119] }]} />
      <Bust who="henk" x={95} y={120} scale={0.64} expr="pleased" bold reach={[{ side: 'l', pose: 'vel', mirror: true, x: 69, y: 99, rotate: -4, scale: 0.44, elbow: [70, 119], keep: true, hold: (
        <Move kind="from" dx={-10} dy={2} once>
          <rect x="45" y="51" width="30" height="38" rx="1.5" fill={PAL.paperShade} transform="translate(0 2.4)" />
          <rect x="45" y="51" width="30" height="38" rx="1.5" fill={PAL.white} />
          <path d="M50 59H70M50 66.6H70M50 74.200H63" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
        </Move>
      ) }]} />
      <Hand pose="velduim" x={51} y={99} rotate={4} scale={0.49} skin={SKIN.jada} />
    </g>
  ),


  // "automatisch": automatic, by itself — glass sliding doors with a sensor above: they open by
  // themselves for somebody whose hands are full.
  'w.automatisch': () => (
    <g>
      <rect x="28" y="30" width="64" height="76" fill="#e6f2f8" />
      <path d="M28 92H92V106H28Z" fill={PAL.mist} />
      {/* Somebody with full hands: the door opens by itself */}
      <Figure who="amina" x={60} y={104} s={0.72} step={0.5} near={[[6, -56], [17, -54]]} far={[[8, -56], [18, -53]]}>
        <Box x={8} y={-66} w={17} h={14} depth={4} />
      </Figure>
      <Ground cx={60} cy={106} rx={50} ry={3.5} />
      <Move kind="from" dx={24} once>
        <rect x="8" y="30" width="32" height="76" rx="2" fill={PAL.slate} />
        <rect x="11" y="33" width="26" height="70" rx="1.5" fill={PAL.ice} />
        <path d="M30 40L20 58" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      </Move>
      <Move kind="from" dx={-24}>
        <rect x="80" y="30" width="32" height="76" rx="2" fill={PAL.slate} />
        <rect x="83" y="33" width="26" height="70" rx="1.5" fill={PAL.ice} />
        <path d="M102 40L92 58" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      </Move>
      {/* The wall on both sides (the panels slide behind it) and the beam with the sensor */}
      <Shade color={PAL.steel} opacity={0.4} at={[30, 70, 4, 40]}>
        <rect x="2" y="22" width="26" height="86" rx="2" fill={PAL.mist} />
      </Shade>
      <Shade color={PAL.steel} opacity={0.4} at={[118, 70, 10, 40]}>
        <rect x="92" y="22" width="26" height="86" rx="2" fill={PAL.mist} />
      </Shade>
      <rect x="2" y="16" width="116" height="14" rx="3" fill={PAL.steel} />
      <rect x="50" y="18" width="20" height="9" rx="3" fill={PAL.slateDark} />
      <circle cx="60" cy="22.5" r="2.8" fill={PAL.lime} />
    </g>
  ),

  // "verbeteren": to improve, to correct — a list of three, the middle one was wrong (a red
  // cross on a red row) and is now right (a tick), the pen beside it. On the intro card the pen
  // comes to the wrong row, and the cross becomes a tick. Standing still it would look like "de
  // fout" (a list with a cross) of the same lesson.
  // On the intro card it plays once and slowly (it happens once: the mistake is put right).
  'w.verbeteren': () => (
    <g>
      <Sheet x={14} y={10} w={80} h={98} />
      <Tick x={30} y={28} r={9} />
      <path d="M46 28H82" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
      <rect x={18} y={46} width={72} height={26} rx="5" fill="#ffe1db" />
      <path d="M46 59H80" stroke={PAL.redLight} strokeWidth="4" strokeLinecap="round" />
      <Cross x={30} y={59} r={11} />
      <Move kind="show" once>
        <rect x={18} y={46} width={72} height={26} rx="5" fill="#dcf2ff" />
        <path d="M46 59H80" stroke={PAL.ice} strokeWidth="4" strokeLinecap="round" />
        <Tick x={30} y={59} r={11} />
      </Move>
      <Tick x={30} y={90} r={9} />
      <path d="M46 90H78" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
      <Move kind="from" dx={24} dy={30}>
        <Pen x={84} y={66} />
      </Move>
    </g>
  ),

  // "eerst": first — a list of two jobs; the hand points at the top one, and it gets its tick
  // (the bottom one is still open). On the intro card the hand comes to the top row, then the
  // tick comes. ("daarna" is the same list one step on.)
  // On the intro card it plays once and slowly (it happens once: a step with an end, the tick).
  'w.eerst': () => (
    <g>
      <Sheet x={10} y={14} w={84} h={90} />
      <rect x="14" y="20" width="76" height="34" rx="5" fill={PAL.yellowShine} />
      <CheckBox x={28} y={37} />
      <path d="M44 37H76" stroke={PAL.cardShade} strokeWidth="4" strokeLinecap="round" />
      <CheckBox x={28} y={80} />
      <path d="M44 80H70" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
      <Move kind="show" once>
        <Tick x={28} y={37} r={12.5} />
      </Move>
      <Move kind="from" dx={30}>
        {/* The index finger on the top row (hands of 5 December 2026, pose "press") */}
        <Hand pose="press" x={109.4} y={43.2} rotate={-90} scale={0.64} skin={SKIN.henk} sleeve={[PAL.navy, PAL.navyShade]} mirror />
      </Move>
    </g>
  ),

  // "daarna": after that — the same list as "eerst": the top job already has its tick, the hand
  // has moved on to the bottom one, and it gets its tick. On the intro card the hand goes down
  // from the top row to the bottom one, then the tick comes.
  // On the intro card it plays once and slowly (it happens once: a step with an end, the tick).
  'w.daarna': () => (
    <g>
      <Sheet x={10} y={14} w={84} h={90} />
      <rect x="14" y="63" width="76" height="34" rx="5" fill={PAL.yellowShine} />
      <Tick x={28} y={37} r={12.5} />
      <path d="M44 37H76" stroke={PAL.mist} strokeWidth="4" strokeLinecap="round" />
      <CheckBox x={28} y={80} />
      <path d="M44 80H70" stroke={PAL.cardShade} strokeWidth="4" strokeLinecap="round" />
      <Move kind="show" once>
        <Tick x={28} y={80} r={12.5} />
      </Move>
      <Move kind="from" dy={-43}>
        {/* The index finger on the bottom row (pose "press") */}
        <Hand pose="press" x={109.4} y={86.2} rotate={-90} scale={0.64} skin={SKIN.henk} sleeve={[PAL.navy, PAL.navyShade]} mirror />
      </Move>
    </g>
  ),

  // "voordoen": to show how (by doing it first) — 20 December 2026, drawing review: Henk tightens the
  // nut on a pipe with a spanner, a curved arrow shows the turn; Jada stands by with empty hands and
  // watches his hands: a dotted line goes from her eyes to the spanner on the nut. The mirror of
  // "nadoen" (groupHookB.tsx), where Bram holds the same spanner as Henk. Before (round 8), Henk put a
  // box on a stack and a dotted arc went to Jada: that read as throwing or giving.
  // On the intro card the spanner turns the nut (once and slowly: he shows it once).
  'w.voordoen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={54} ry={3.5} />
      {/* The pipe on its foot, with the nut */}
      {pijpmoer()}
      <Film ms={3400} draw={(t) => {
        // He pulls the spanner round the nut, both hands on it, takes it off, goes back and pulls again
        const [h, op] = pose(t, [0, { p: [-26, 0] }], [0.34, { p: [0, 0] }], [0.42, { p: [-4, 4] }], [0.54, { p: [-26, 4] }], [0.62, { p: [-26, 0] }], [1, { p: [0, 0] }]).p;
        const mee = ([x, y]: Pt, k = 1): Pt => {
          const [px, py, a] = [(66.5 - 33) / 0.86, (54.5 - 105) / 0.86, (h * k * Math.PI) / 180];
          return [r1(px + (x - px) * Math.cos(a) - (y - py) * Math.sin(a) - (op * k) / 0.86), r1(py + (x - px) * Math.sin(a) + (y - py) * Math.cos(a))];
        };
        const ver: FigureArm = [mee([13, -58], 0.5), mee([21, -56.5])];
        return (
      <Figure who="henk" x={33} y={105} s={0.86} step={0.25} expr="pleased" gaze={[1, 0.3]} near={[mee([0, -58], 0.4), mee([11, -54.5])]} far={ver}>
        {/* The heavy spanner in both hands (drawn in card units), its open end round the nut */}
        <g transform={`scale(${1 / 0.86}) translate(-33 -105)`}>
          <g transform={`translate(${r1(-op)} 0) rotate(${r1(h)} 66.5 54.5)`}>{pijpsleutel()}</g>
        </g>
        <Vuist arm={ver} skin={SKIN.henk[1]} />
      </Figure>
        );
      }} />
      {/* The turn */}
      <CurveArrow from={[80, 70]} to={[54, 72]} bend={10} color={PAL.orange} width={4} head={8} />
      {/* Jada watches his hands, empty-handed: a dotted line from her eyes to the spanner on the nut */}
      <Figure who="jada" x={98} y={105} s={0.8} step={0} left expr="thinking" gaze={[1, 0.6]} />
      <path d="M88 37L76 50" fill="none" stroke={PAL.navy} strokeWidth="3" strokeDasharray="1 6" />
      <path d="M81.4 49.6L75 52L76.4 45.4" fill="none" stroke={PAL.navy} strokeWidth="3" />
    </g>
  ),

  // "verlengen": to extend (make longer) — round 8 (5 December 2026): a contract (lines of text, a
  // signature at the bottom) with a row of weeks on it and the contract's time as a bar over them; a
  // dashed line where it used to end, the bar now goes on past it, an arrow over the new part. On the
  // intro card the bar grows from the old end to the new one.
  // On the intro card it plays once and slowly (it happens once: the bar grows to its new end).
  'w.verlengen': () => (
    <g strokeLinecap="round">
      <rect x="12" y="8" width="96" height="100" rx="2" fill={PAL.paperShade} transform="translate(0 3)" />
      <rect x="12" y="8" width="96" height="100" rx="2" fill={PAL.white} stroke={PAL.steel} strokeWidth="2" />
      <path d="M22 20H70M22 29H92M22 38H84" stroke={PAL.line} strokeWidth="3" />
      {/* The weeks, the bar of the contract's time, the old end */}
      <path d="M30 52V86M46 52V86M62 52V86M78 52V86M94 52V86" stroke={PAL.paperShade} strokeWidth="1.6" />
      <Move kind="grow" grow={0.62} once>
        <rect x="18" y="60" width="84" height="16" rx="2" fill={PAL.skyShade} />
        <rect x="18" y="60" width="84" height="12" rx="2" fill={PAL.sky} />
      </Move>
      <path d="M70 52V84" stroke={PAL.slate} strokeWidth="2.6" strokeDasharray="4 4" />
      <Move kind="show">
        <Arrow from={[74, 48]} to={[100, 48]} color={PAL.orange} width={5} head={9} />
      </Move>
      {/* The signature */}
      <path d="M62 98Q66 88 70 96Q74 104 78 94Q82 88 86 96L96 94" fill="none" stroke={PAL.navy} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M58 101H100" stroke={PAL.mist} strokeWidth="1.6" />
    </g>
  ),

  // "kiezen": to choose — three cards with three kinds of work (a hard hat, a tomato, a box); the
  // finger is at the middle one, which has a ring and a tick. On the intro card (the last round, 5
  // November 2026) the finger goes along from the first card and stops at the middle one, then
  // the ring and the tick come: of the three, this one.
  // On the intro card it plays once and slowly (it happens once: one thing is chosen).
  'w.kiezen': () => (
    <g>
      {[22, 60, 98].map((x) => (
        <g key={x}>
          <rect x={x - 16} y="30" width="32" height="40" rx="5" fill={PAL.paperShade} transform="translate(0 3)" />
          <rect x={x - 16} y="30" width="32" height="40" rx="5" fill={PAL.white} />
        </g>
      ))}
      {/* A hard hat, a tomato, a box */}
      <HardHat x={22} y={56.5} s={0.3} />
      <circle cx="60" cy="52" r="10" fill={PAL.red} />
      <path d="M55 43Q60 46 65 43M60 42V45" stroke={PAL.green} strokeWidth="3" strokeLinecap="round" fill="none" />
      <Box x={88} y={46} w={16} h={14} depth={5} />
      <Move kind="show" once>
        <rect x="42" y="26" width="36" height="48" rx="7" fill="none" stroke={PAL.sky} strokeWidth="4" />
        <Tick x={74} y={28} r={9} />
      </Move>
      <Move kind="from" dx={-38}>
        {/* The index finger on the chosen card (pose "press") */}
        <Hand pose="press" x={69.8} y={99.9} rotate={-12} scale={0.68} skin={SKIN.jada} sleeve={[PAL.sky, PAL.skyShade]} />
      </Move>
    </g>
  ),

  // "tellen": to count — three boxes in a row, a finger over the last one. On the intro card the
  // finger taps the boxes one by one, left to right: one, two, three (it stops at each).
  // On the intro card it plays once and slowly (it happens once: it counts to three and stops).
  'w.tellen': () => (
    <g>
      <Ground cx={60} cy={104} rx={54} ry={3.5} />
      {[8, 44, 80].map((x) => <Box key={x} x={x} y={74} w={26} h={28} depth={8} />)}
      <Langs ms={3800} weg={[[0, -72, -12], [0.14, -72, 0], [0.22, -72, 0], [0.34, -54, -10], [0.46, -36, 0], [0.54, -36, 0], [0.66, -18, -10], [0.78, 0, 0]]}>
        {/* The index finger taps the box (pose "press") */}
        <Hand pose="press" x={93.8} y={40.6} rotate={180} scale={0.64} skin={SKIN.amina} sleeve={[PAL.purple, PAL.purpleShade]} arm={82} />
      </Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
