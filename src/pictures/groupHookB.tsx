import { pakt } from './mens/meet';
import { handsleutel } from './echt/figspul4';
import type { JSX } from 'react';
import { Arrow, Cross, Dots } from './kitMeer';
import { Box, Ground, PAL, r1 } from './kit';
import { Bubble } from './kitMeer';
import { Bust, Figure } from './bust';
import { Film } from './film';
import { zacht } from './gang';

/**
 * Memory pictures (Word.picture 'hook'), batch B of 12 December 2026: words that were abstract
 * (picture: false) but have one plain scene from working life to hang the word on (the owner: "maak
 * zelf de afweging"). See docs/tekenstijl.md "Geheugenplaatjes" and group34.tsx.
 *
 * The talk pictures use the Gesprek template of groupAbstract.tsx (Bram left, Henk right, a bubble);
 * "de kritiek" and "het verbeterpunt" are a pair in it: the same crooked box in Henk's bubble, once
 * with a red cross (not good), once with the arrow to the straight box (it can be better).
 * Left out on purpose: "eerlijk" (fair, honest) stays without a picture (step 4 of the doc: two
 * meanings, and a fair share or an honest face would each point away from the other).
 */

/** Bram (left) and Henk (right), as in the Gesprek family; the children are the bubbles. */
function Pair({ bram = {}, henk = {}, children }: {
  bram?: Partial<Parameters<typeof Bust>[0]>;
  henk?: Partial<Parameters<typeof Bust>[0]>;
  children?: JSX.Element | JSX.Element[];
}) {
  return (
    <g>
      {/* Low enough to keep the bubble clear of the hard hat; a reaching arm counts on the shoulder at 128 */}
      <Bust who="henk" x={93} y={henk.reach ? 128 : 134} scale={0.7} flip bold {...henk} />
      <Bust who="bram" x={27} y={bram.reach ? 128 : 134} scale={0.7} bold {...bram} />
      {children}
    </g>
  );
}

/** A small box tipped over on one corner (the work that is not right), its middle at (cx, cy). */
function CrookedBox({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(-18) scale(${s}) translate(-14 -9)`}>
      <Box x={0} y={0} w={24} h={18} depth={7} />
    </g>
  );
}

/** An open-end spanner, its grip at (x, y), standing up (head on top), turned by `rotate`. */
function Spanner({ x, y, rotate = 0, s = 1 }: { x: number; y: number; rotate?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} strokeLinecap="round">
      {handsleutel()}
    </g>
  );
}

const pictures: Record<string, () => JSX.Element> = {
  // "de oplossing": the solution — Bram and Henk talk it through, and in the bubble the knot comes
  // out as one straight line: the problem is solved (not "het idee", the lamp that lights up).
  'w.oplossing': () => (
    <Pair bram={{ talk: true, expr: 'pleased' }} henk={{ expr: 'pleased' }}>
      <g transform="translate(8 -3) scale(0.85)">
        <Bubble x={8} y={6} w={100} h={41} naar={[37.4, 111.2, 52.2]} zak={9.5}>
          <path d="M16 34C12 16 36 8 36 22C36 38 14 40 18 24C22 10 50 12 44 30C40 44 20 38 28 22C34 12 52 18 50 28C48 38 34 34 36 26C38 20 50 22 56 28" fill="none" stroke={PAL.orange} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <Arrow from={[56, 28]} to={[102, 28]} color={PAL.ok} width={5} head={10} />
        </Bubble>
      </g>
    </Pair>
  ),

  // "de kritiek": the criticism — Henk says the work is not good: in his bubble a crooked box with a
  // red cross; Bram, who did it, hears it (a little let down).
  'w.kritiek': () => (
    <Pair bram={{ expr: 'disappointed' }} henk={{ talk: true, emotion: 'worried' }}>
      <g transform="translate(13 0) scale(0.85)">
        <Bubble x={48} y={6} w={64} h={42} fill="#fdeceb" depth={PAL.redLight} naar={[79, 108.6, 64.2]} zak={18}>
          <CrookedBox cx={68} cy={30} />
          <Cross x={97} y={24} r={10} />
        </Bubble>
      </g>
    </Pair>
  ),

  // "het verbeterpunt": the point to improve — the same crooked box in Henk's bubble, now with an
  // arrow to the box standing straight: this can be better (no cross: it is a tip, not "wrong").
  'w.verbeterpunt': () => (
    <Pair bram={{ expr: 'thinking' }} henk={{ talk: true, expr: 'pleased' }}>
      <g transform="translate(10 0) scale(0.85)">
        <Bubble x={24} y={6} w={88} h={42} naar={[82.6, 108.6, 67.8]} zak={5.5}>
          <CrookedBox cx={42} cy={30} />
          <Arrow from={[58, 26]} to={[76, 26]} color={PAL.orange} width={4.4} head={8.5} />
          <Box x={80} y={20} w={22} h={17} depth={7} />
        </Bubble>
      </g>
    </Pair>
  ),

  // "de agenda": the agenda — the flip chart of the meeting with its list of points (a dot and a line
  // each, no words), and Henk, who leads the meeting, points at the one they are on.
  'w.agenda': () => (
    <g>
      <Ground cx={82} cy={106} rx={28} ry={3.5} />
      <path d="M64 96L58 106M104 96L110 106" stroke={PAL.slate} strokeWidth="3.6" strokeLinecap="round" />
      <rect x="56" y="16" width="54" height="82" rx="2" fill={PAL.slate} />
      <rect x="59" y="22" width="50" height="74" rx="1.5" fill={PAL.paperShade} />
      <rect x="58" y="20" width="48" height="74" rx="1.5" fill={PAL.white} />
      <rect x="54" y="13" width="58" height="8" rx="2" fill={PAL.steelDark} />
      <path d="M66 32H94" stroke={PAL.navy} strokeWidth="4.4" strokeLinecap="round" />
      {[48, 62, 76].map((y, i) => (
        <g key={y}>
          <circle cx="67" cy={y} r="3.6" fill={i === 1 ? PAL.orange : PAL.sky} />
          <path d={`M75 ${y}H${[98, 93, 96][i]}`} stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <Bust who="henk" x={28} y={124} scale={0.6} expr="pleased" talk reach={[{ side: 'r', pose: 'point', x: 52, y: 78, rotate: 62, scale: 0.46, elbow: [54, 104] }]} />
    </g>
  ),

  // "de beurt": the turn — Bram talks, and Henk holds out his open hand to him: go ahead, it is your
  // turn to speak.
  'w.beurt': () => (
    <g>
      <g transform="translate(-18 -34) scale(1.3)">
        <Bust who="henk" x={90} y={124} scale={0.54} flip bold expr="pleased" reach={[{ side: 'l', pose: 'palm', x: 66, y: 97, rotate: -84, scale: 0.46, elbow: [79, 110] }]} />
        <Bust who="bram" x={30} y={124} scale={0.54} bold talk />
      </g>
      <g transform="translate(3 0) scale(0.85)">
        <Bubble x={6} y={8} w={56} h={36} naar={[36.3, 99.5, 50.2]}>
          <Dots cx={34} cy={26} gap={13} r={4.2} />
        </Bubble>
      </g>
    </g>
  ),

  // "nadoen": to copy — Henk holds the spanner up just so, and Bram, next to him, does the same: the
  // same spanner in the same way (the dotted line from Henk's spanner to Bram's).
  'w.nadoen': () => (
    <Film ms={3800} draw={(t) => (
      <g>
        <Ground cx={30} cy={110} rx={20} ry={3} />
        <Ground cx={84} cy={110} rx={20} ry={3} />
        {([['henk', 28, 0.06], ['bram', 82, 0.52]] as const).map(([who, x, m]) => {
            // Henk shows it first, then Bram does the same
            const u = zacht(t, m, m + 0.34);
            const [ex, ey, hx, hy] = [12 + 2 * u, -59 + 3 * u, 13 + 11 * u, -47 - 12 * u];
            // The hand round the lower end of the spanner
            const g = pakt(who, 'reling', [hx, hy], 102 + 60 * (1 - u));
            return (
          <Figure key={who} who={who} x={x} y={110} s={0.93} step={0.12} expr={who === 'henk' ? 'pleased' : 'thinking'} hand={false} near={[[r1(ex), r1(ey)], g.pols]}>
            <g transform={`translate(${r1(hx)} ${r1(hy)}) rotate(${r1(60 * (1 - u))}) translate(-24 59)`}><Spanner x={24.500} y={-63} rotate={12} s={0.5} /></g>
            {g.hand}
          </Figure>
            );
        })}
        <path d="M38 18Q56 3 72 11" fill="none" stroke={PAL.navy} strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />
        <path d="M69 5.500L74.500 12.500L65.500 14.500" fill="none" stroke={PAL.navy} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )} />
  ),
};

export default pictures;
