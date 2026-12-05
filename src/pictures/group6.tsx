import type { JSX } from 'react';
import { Bubble, Clock, Cross, Dots, ExclaimMark, Hand, Handshake, Motion, Move, PAL, QuestionMark, SKIN, Shade, Shine, Sparkle, Tick } from './kit';
import { Bust } from './bust';

/** Word pictures, group 6 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

/** A soft grey rain cloud with drops, centred on (x, y). */
function RainCloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-14 16L-17 24M0 16L-3 24M14 16L11 24" stroke={PAL.sky} strokeWidth="3.6" strokeLinecap="round" />
      <Shade color={PAL.steel} opacity={0.7} at={[30, 6, 16, 22]}>
        <path d="M-20 12A10 10 0 0 1 -18 -6A12 12 0 0 1 2 -14A11 11 0 0 1 20 -4A9 9 0 0 1 20 12Z" fill={PAL.mist} />
      </Shade>
      <Shine d="M-16 0A8 8 0 0 1 -8 -8" width={3} opacity={0.7} />
    </g>
  );
}

/** A crescent moon (yellow), centred on (x, y), radius r. */
function Moon({ x, y, r = 20 }: { x: number; y: number; r?: number }) {
  const d =
    `M${x + r * 0.15} ${y - r}A${r} ${r} 0 1 0 ${x + r * 0.95} ${y + r * 0.35}` +
    `A${r * 0.82} ${r * 0.82} 0 0 1 ${x + r * 0.15} ${y - r}Z`;
  return (
    <g>
      <Shade color={PAL.yellowShade} opacity={0.9} at={[x + r * 0.5, y + r * 1.1, r * 0.9, r * 0.5]}>
        <path d={d} fill={PAL.yellow} />
      </Shade>
      <Shine d={`M${x - r * 0.72} ${y + r * 0.1}A${r * 0.74} ${r * 0.74} 0 0 1 ${x - r * 0.3} ${y - r * 0.6}`} color={PAL.yellowShine} width={3.6} opacity={0.9} />
    </g>
  );
}

export default {
  // "het probleem": Bram is stuck — worried brows and a wavering mouth, a bead of sweat, and a
  // red "?!" badge
  'w.probleem': () => (
    <g>
      <Bust who="bram" x={52} y={124} scale={0.88} emotion="worried" tilt={-5} bold />
      <path d="M17 44Q23 54 23 58A6 6 0 0 1 11 58Q11 54 17 44Z" fill={PAL.ice} />
      <path d="M14.5 56.5A3 3 0 0 0 16 59" fill="none" stroke={PAL.white} strokeWidth="1.8" strokeLinecap="round" opacity=".8" />
      <circle cx="93" cy="30" r="18" fill={PAL.redShade} />
      <circle cx="93" cy="27" r="18" fill={PAL.red} />
      <QuestionMark x={87} y={27} size={23} color={PAL.white} />
      <ExclaimMark x={100.5} y={27} size={23} color={PAL.white} />
      <Motion x={93} y={27} dir={-90} spread={110} n={3} len={5} gap={23} color={PAL.red} width={3.4} />
    </g>
  ),

  // "praten": two co-workers face each other and talk — dots in both speech bubbles
  'w.praten': () => (
    <g>
      <Bust who="amina" x={32.7} y={118} scale={0.5} expr="pleased" />
      <Bust who="henk" x={87.2} y={118} scale={0.5} expr="neutral" flip />
      <Bubble x={10} y={12} w={46} h={28} tail="left">
        <Dots cx={33} cy={26} gap={10} r={3.6} color={PAL.skyShade} />
      </Bubble>
      <Bubble x={64} y={24} w={46} h={28} tail="right" fill="#fff3d6" depth={PAL.yellowLight}>
        <Dots cx={87} cy={38} gap={10} r={3.6} color={PAL.yellowShade} />
      </Bubble>
    </g>
  ),

  // "niet fijn": Amina feels down — sad brows, heavy eyes looking down, the head bowed; a little
  // grey rain cloud over her head
  'w.nietfijn': () => (
    <g>
      <Bust who="amina" x={54} y={120} scale={0.74} emotion="sad" tilt={7} bold />
      <RainCloud x={92} y={22} s={0.95} />
    </g>
  ),

  // "boos": Henk is angry — brows pulled down hard, narrowed eyes, a tight mouth, arms crossed;
  // a red zigzag in his bubble
  'w.boos': () => (
    <g>
      <Bust who="henk" x={43.6} y={122} scale={0.72} emotion="angry" arms="crossed" bold />
      <Bubble x={66} y={10} w={44} h={38} tail="left" fill="#ffe3e3" depth={PAL.redLight}>
        <path d="M75 35L81 21L87 35L93 21L99 35L103 26" fill="none" stroke={PAL.redShade} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </Bubble>
      <Motion x={24} y={42} dir={-130} spread={70} n={3} len={7} gap={6} color={PAL.red} width={3.6} />
    </g>
  ),

  // "samen": together — the team puts their hands in, one on top of the other: four sleeves
  // in the cast's colours, from both sides
  // On the intro card: the four hands come in from both sides onto the stack.
  // Once and slowly (the hands come together: it happens once).
  'w.samen': () => {
    // 5 December 2026: the kit's flat hand seen from the side (pose "side"), palm down, each one laid
    // on the back of the one below it; from both sides, so the four meet in the middle.
    const hand = (y: number, fromLeft: boolean, skin: [string, string], sleeve: [string, string]) => (
      <Move kind="from" dx={fromLeft ? -26 : 26} once>
        <Hand pose="side" x={fromLeft ? 32 : 88} y={y} rotate={fromLeft ? 90 : -90} scale={1.14} skin={skin} sleeve={sleeve} mirror={!fromLeft} />
      </Move>
    );
    return (
      <g>
        {hand(87, true, SKIN.jada, [PAL.yellow, PAL.yellowShade])}
        {hand(74, false, SKIN.henk, [PAL.navyLight, PAL.navyShade])}
        {hand(61, true, SKIN.amina, [PAL.green, PAL.greenShade])}
        {hand(48, false, SKIN.bram, [PAL.blue, PAL.blueShade])}
        <Sparkle x={22} y={18} r={7} />
        <Sparkle x={100} y={108} r={6} color={PAL.sky} />
      </g>
    );
  },

  // "de afspraak": the agreement — two hands shake on it (the kit's handshake, style B), a tick above
  'w.afspraak': () => (
    <g>
      <Tick x={60} y={24} r={15} />
      <Handshake x={60} y={74} s={1.06} rotate={-8} left={SKIN.henk} right={SKIN.amina} leftSleeve={[PAL.navyLight, PAL.navyShade]} rightSleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),

  // "het oneens zijn": to disagree — one says yes (tick), the other says no (cross)
  'w.oneens': () => (
    <g>
      <Bust who="bram" x={32.7} y={118} scale={0.5} expr="neutral" />
      <Bust who="jada" x={87.2} y={118} scale={0.5} expr="disappointed" flip />
      <Bubble x={10} y={14} w={42} h={34} tail="left" fill="#e8f9d9" depth={PAL.lime}>
        <Tick x={31} y={30} r={11} />
      </Bubble>
      <Bubble x={68} y={14} w={42} h={34} tail="right" fill="#ffe3e3" depth={PAL.redLight}>
        <Cross x={89} y={30} r={11} />
      </Bubble>
    </g>
  ),

  // "zaterdag": Saturday — a week planner with seven day columns: five work days (hard
  // "zaterdag": Saturday — a week calendar: seven columns, five work days in grey, the
  // weekend tinted; the sixth day is circled in red
  'w.zaterdag': () => {
    const cx = (i: number) => 19 + i * 13.6;
    return (
      <g>
        <rect x="8" y="28" width="104" height="76" rx="9" fill={PAL.paperShade} />
        <rect x="8" y="24" width="104" height="76" rx="9" fill={PAL.white} />
        <path d="M8 33A9 9 0 0 1 17 24H103A9 9 0 0 1 112 33V40H8Z" fill={PAL.red} />
        <path d="M88 24H103A9 9 0 0 1 112 33V40H88Z" fill={PAL.redShade} opacity=".6" />
        <rect x="30" y="17" width="6" height="14" rx="3" fill={PAL.slate} />
        <rect x="84" y="17" width="6" height="14" rx="3" fill={PAL.slate} />
        {/* Weekend band behind the last two columns */}
        <rect x={cx(5) - 7.5} y="44" width="28.6" height="52" rx="5" fill="#fff3d6" />
        {[0, 1, 2, 3, 4, 5, 6].flatMap((i) =>
          [52, 78].map((y) => (
            <rect key={`${i}-${y}`} x={cx(i) - 5} y={y - 8} width="10" height="16" rx="3" fill={i < 5 ? PAL.mist : PAL.yellowLight} />
          )),
        )}
        {/* Saturday: a big red ring round the sixth day */}
        <rect x={cx(5) - 5} y="44" width="10" height="16" rx="3" fill={PAL.orange} />
        <circle cx={cx(5)} cy="52" r="12.5" fill="none" stroke={PAL.red} strokeWidth="4" />
        <Shine d="M14 30Q16 27 20 27" width={2.6} opacity={0.5} />
      </g>
    );
  },


  // "overwerken": working overtime — Bram still at work, late at night (moon, clock)
  'w.overwerken': () => (
    <g>
      <Bust who="bram" x={44} y={118} scale={0.62} expr="disappointed" />
      <Moon x={92} y={30} r={17} />
      <Sparkle x={70} y={16} r={5} color={PAL.yellowLight} />
      <Clock cx={92} cy={84} r={17} hour={10} minute={0} rim={PAL.navy} rimShade={PAL.navyShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
