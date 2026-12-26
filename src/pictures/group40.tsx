import { lamp } from './echt/werkspul';
import { Blad, Voorkant } from './zitten';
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

/** A table seen from the front: the top and a closed front (the people sit behind it). */
function Table({ x = 10, y = 84, w = 100 }: { x?: number; y?: number; w?: number }) {
  return (
    <g>
      <Voorkant x0={x + 5} x1={x + w - 5} y={y + 8} floor={y + 19} />
      <Blad x0={x} x1={x + w} y={y + 1} h={5.2} />
    </g>
  );
}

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
      <g transform="translate(-7 -12) scale(1.12)">
        <Bust who="amina" x={23} y={101} scale={0.5} expr="pleased" />
        <Bust who="bram" x={97} y={101} scale={0.5} expr="pleased" flip />
        <Bust who="henk" x={60} y={100} scale={0.52} expr="pleased" talk />
        <Table x={4} y={90} w={112} />
        {[[16, 30], [50, 70], [86, 104]].map(([a, b]) => (
          <g key={a}>
            <path d={`M${a} 93H${b}L${b + 2} 89.4H${a + 2}Z`} fill={PAL.paper} />
            <path d={`M${a + 4} 91.2H${b - 5}`} stroke={PAL.line} strokeWidth="1.3" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <g transform="translate(10 0) scale(0.9)">
        <Bubble x={66} y={6} w={40} h={24} naar={[68.3, 72.3, 80]}>
          <Dots cx={86} cy={18} gap={9} r={3} />
        </Bubble>
      </g>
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
