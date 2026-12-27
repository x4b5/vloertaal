import { leuning, Mouwarm, tafelblad, tafelvlak } from './echt/aantafel';
import { lamp } from './echt/werkspul';
import type { JSX } from 'react';
import { Bust } from './bust';
import { CurveArrow, Dots } from './kitMeer';
import { Box, Motion, Sparkle, Ground, Hand, Move, PAL, SKIN } from './kit';
import { Bubble } from './kitMeer';

/**
 * Word pictures, group 40 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * "Feedback en overleg" (u.feedback, the owner's request, 5 November 2026):
 *  - "Feedback krijgen" (l.getfeedback): all six words are abstract ("nadenken" is drawn in group39).
 *  - "Feedback geven" (l.givefeedback): to tape shut (a box, the tape going over its top to the
 *    roll), and a pair: neat (three boxes straight on top of each other, a sparkle) and crooked
 *    (the same three boxes, leaning). The pair differs in one thing only, the stack, so a picture
 *    choice between them is decided at a glance.
 *  - "Iets zeggen in het werkoverleg" (l.meeting): the team meeting (Henk and Amina at a table, a
 *    paper on it, a bubble between them), the idea (a lamp that is lit) and raising your hand
 *    (Jada, one hand straight up). "de beurt", "de mening" and "de agenda" have no picture.
 */

/** A stack of three boxes; `lean` turns the upper two (crooked), else they stand straight. */
function Stack({ lean = false }: { lean?: boolean }) {
  return (
    <g>
      <Ground cx={58} cy={106} rx={44} ry={4} />
      <Box x={20} y={76} w={62} h={28} depth={12} />
      <g transform={lean ? 'rotate(-8 51 76) translate(8 0)' : undefined}>
        <Box x={20} y={47} w={62} h={28} depth={12} />
        <g transform={lean ? 'rotate(-8 51 47) translate(10 1)' : undefined}>
          <Box x={20} y={18} w={62} h={28} depth={12} />
        </g>
      </g>
    </g>
  );
}

export default {
  // "dichtplakken": to tape shut — a box with a strip of tape over its top, the roll at its end.
  // On the intro card the roll of tape rolls along the top of the box to its end.
  // Once and slowly (the box is shut: it happens once).
  'w.dichtplakken': () => (
    <g>
      <Ground cx={56} cy={106} rx={46} ry={4} />
      <Box x={12} y={60} w={68} h={44} depth={20} />
      {/* The roll of tape at the back end of the strip: on the intro card it rolls over the box
          along the strip to here (taping it shut) */}
      <Move kind="from" dx={-30} dy={8} once>
        <Hand pose="pinch" x={102} y={36} rotate={-96} scale={0.8} skin={SKIN.henk} sleeve={[PAL.blue, PAL.blueShade]} arm={60} />
        <circle cx="68" cy="42" r="12" fill="#f6dcae" />
        <circle cx="68" cy="42" r="11" fill="none" stroke={PAL.cardShade} strokeWidth="2.4" />
        <circle cx="68" cy="42" r="5" fill={PAL.cardDark} />
        <Hand pose="knijp" x={102} y={36} rotate={-96} scale={0.8} skin={SKIN.henk} />
      </Move>
      <CurveArrow from={[22, 40]} to={[52, 20]} bend={-8} color={PAL.green} width={6} head={11} />
    </g>
  ),

  // "netjes": neat — three boxes straight on top of each other, and a sparkle.
  'w.netjes': () => (
    <g>
      <Stack />
      <Sparkle x={98} y={22} r={8} />
      <Sparkle x={12} y={44} r={5} />
    </g>
  ),

  // "scheef": crooked — the same three boxes, but the upper two lean to one side.
  'w.scheef': () => (
    <g>
      <Stack lean />
    </g>
  ),

  // "het werkoverleg": the team meeting — 20 December 2026, drawing review: a team round one table:
  // Amina, Henk and Bram side by side behind it, each with a paper in front of them; Henk, in the
  // middle, talks (one speech bubble with dots). Before, only Henk and Amina sat at the table, and two
  // people read as "a conversation" (see "het gesprek", w.gesprek), not as the team.
  'w.werkoverleg': () => (
    <g>
      <g transform="translate(21 66) scale(0.68)">{leuning()}</g>
      <g transform="translate(60 66) scale(0.68)">{leuning()}</g>
      <g transform="translate(99 66) scale(0.68)">{leuning()}</g>
      <Bust who="amina" x={21} y={96} scale={0.46} expr="pleased" />
      <Bust who="bram" x={99} y={96} scale={0.46} expr="pleased" flip />
      <Bust who="henk" x={60} y={96} scale={0.47} expr="pleased" talk />
      {tafelvlak()}
      {[22, 60, 98].map((x) => <g key={x} transform={`translate(${x} 109) scale(.72)`}>{tafelblad()}</g>)}
      <Mouwarm from={[7.5, 84.5]} elbow={[3, 98]} to={[16, 103]} w={9} pose="side" rotate={84} scale={0.29} mirror skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      <path d="M22.500 107.500L30 96" stroke={PAL.navy} strokeWidth="1.500" strokeLinecap="round" />
      <Mouwarm from={[34.5, 84.5]} elbow={[39, 98]} to={[31, 103]} w={9} pose="pinch" rotate={-72} scale={0.29} mirror skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} />
      <Mouwarm from={[46.5, 84.5]} elbow={[42, 98]} to={[55, 102]} w={9} pose="side" rotate={84} scale={0.29} mirror skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} />
      <Mouwarm from={[73.5, 84.5]} elbow={[78, 99]} to={[71, 94]} w={9} pose="palm" rotate={-38} scale={0.29} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} />
      <Mouwarm from={[85.5, 84.5]} elbow={[80, 97]} to={[91, 101]} w={9} pose="side" rotate={84} scale={0.29} mirror skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      <Mouwarm from={[112.5, 84.5]} elbow={[118, 97]} to={[107, 102]} w={9} pose="side" rotate={-84} scale={0.29} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      <Bubble x={68} y={8} w={36} h={21} naar={[68, 60, 78]}>
        <Dots cx={86} cy={18.5} gap={8} r={2.7} />
      </Bubble>
    </g>
  ),

  // "het idee": the idea — a lamp that is lit: a yellow glass, a grey foot, short rays round it.
  // On the intro card the lamp switches on: its rays appear.
  // Once and slowly (a lamp goes on: it happens once).
  'w.idee': () => (
    <g>
      <Move kind="show" once>
        <Motion x={60} y={47} dir={-90} spread={200} n={7} len={7} gap={39} color={PAL.yellowShade} width={4} />
      </Move>
      {lamp()}
    </g>
  ),
  'w.handopsteken': () => (
    <g>
      {/* A raised arm from her shoulder, not a hand in the air (6 December 2026) */}
      <Bust who="jada" x={52} y={122} scale={0.66} expr="pleased" reach={[{ side: 'r', x: 92, y: 52, rotate: 4, scale: 0.6, elbow: [94, 84], move: { kind: 'turn', turn: 50, once: true } }]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
