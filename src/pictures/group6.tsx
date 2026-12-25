import type { JSX } from 'react';
import { Handshake } from './handen';
import { Cross, Dots, ExclaimMark, Tick } from './kitMeer';
import { Motion, QuestionMark, Sparkle, Hand, Move, PAL, SKIN, Shade, Shine } from './kit';
import { Bubble, Clock } from './kitMeer';
import { Bust } from './bust';

/** Word pictures, group 6 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx. */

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

  // "praten": two co-workers face each other and talk — dots in the bubble
  // of the one who talks, her hand open
  'w.praten': () => (
    <g>
      <Bust who="henk" x={95} y={128} scale={0.7} expr="pleased" flip />
      <Bust who="amina" x={27} y={128} scale={0.7} expr="pleased" talk
        reach={[{ side: 'r', x: 60, y: 111, rotate: 8, scale: 0.46, elbow: [57, 128] }]} />
      <Bubble x={36} y={4} w={48} h={27} naar={[39.8, 85.5, 52.4]} zak={22}>
        <Dots cx={60} cy={17.5} gap={11} r={3.9} color={PAL.skyShade} />
      </Bubble>
    </g>
  ),

  // "niet fijn": not nice — drawing review 20 December 2026: before, Amina looked sad under a grey rain
  // cloud, nearly the same picture as "je zorgen maken" (Amina, worried, a grey cloud). Now something
  // unpleasant happens TO her: harsh red noise lines come in from the left, and she flinches away from
  // them, her eyes squeezed shut, a flat hand pressed against the side of her head. No person makes the
  // noise (an angry person would be "boos" of the same lesson).
  'w.nietfijn': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="amina" x={68} y={122} scale={0.76} emotion="pain" tilt={12} bold reach={[
        { side: 'l', pose: 'side', x: 50, y: 80, rotate: 12, scale: 0.5, elbow: [32, 108] },
      ]} />
      {/* The noise, coming in from the left edge */}
      <g fill="none" stroke={PAL.red} strokeWidth="4.6">
        <path d="M4 30L12 40L18 30L26 40L32 32" />
        <path d="M2 56L10 52L14 60L22 54L30 58" />
        <path d="M4 80L12 74L18 82L26 74L32 78" />
      </g>
    </g>
  ),

  // "boos": Henk is angry — brows pulled down hard, narrowed eyes, a tight mouth, arms crossed;
  // a red zigzag in his bubble
  'w.boos': () => (
    <g>
      <Bust who="henk" x={43.6} y={122} scale={0.72} emotion="angry" arms="crossed" bold />
      <Bubble x={66} y={10} w={44} h={38} fill="#ffe3e3" depth={PAL.redLight} naar={[56.7, 79.1, 76]} zak={20}>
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
      <Bust who="bram" x={23} y={132} scale={0.68} expr="neutral" />
      <Bust who="jada" x={97} y={132} scale={0.68} expr="disappointed" flip />
      <g transform="translate(8 0) scale(0.85)">
        <Bubble x={10} y={14} w={42} h={34} fill="#e8f9d9" depth={PAL.lime} naar={[32.4, 106.7, 41]} zak={5.5}>
          <Tick x={31} y={30} r={11} />
        </Bubble>
      </g>
      <g transform="translate(10 0) scale(0.85)">
        <Bubble x={68} y={14} w={42} h={34} fill="#ffe3e3" depth={PAL.redLight} naar={[87.6, 106.7, 79]} zak={14.5}>
          <Cross x={89} y={30} r={11} />
        </Bubble>
      </g>
    </g>
  ),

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
