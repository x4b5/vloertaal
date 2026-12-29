import { AMINA, Vat } from './vak/delen';
import { flesBlauw, pompfles, pompglans, straal, zeep } from './echt/gieten';
import { gang } from './echt/gangen';
import { verdiepingen } from './echt/signaal';
import { vaatspons, zeepbellen, zeepstuk } from './echt/huisspul';
import { doekstapel } from './echt/gerei';
import { Verfvlak } from './echt/verf';
import type { JSX } from 'react';
import { Arrow } from './kitMeer';
import { Move, PAL, r1, Shade, Shine } from './kit';
import { kantoor } from './echt/kamer';
import { Film } from './film';
import { recht, zacht } from './gang';

/**
 * Word pictures, group 45 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Schoonmaak (u.clean: l.rounds, l.colours).
 *  - "Your round" (l.rounds): the office (a wooden desk with a screen and a blue office chair;
 *    "de computer" is the screen alone, "de receptie" has a person behind a counter), the storey
 *    (a grey building of three storeys, the middle one yellow, an arrow at it), the corridor (the
 *    only picture that fills the square: a hallway in perspective, blue doors left and right),
 *    the toilet paper (a white roll with a sheet hanging down), the soap (a purple bar with
 *    bubbles) and to refill (a blue can pouring into a see-through dispenser, a green arrow up).
 *    Six silhouettes, six main colours: wood, grey/yellow, a full square, white, purple, blue.
 *  - "Colours and cloths" (l.colours): the cloth (a folded grey cloth: low, three soft
 *    layers with round folds, a stitched hem), the sponge (a thick tan block with holes and a dark scouring pad)
 *    and the four colours of the colour code. The colours are one and the same painted
 *    board with its brush (`Verfvlak`), so only the colour differs; it is neither the folded
 *    cloth nor the block of the sponge, and neither of those two has one of the four colours.
 */

export default {
  // "het kantoor": the office — a wooden desk with a screen on it and a blue office chair on wheels.
  'w.kantoor': kantoor,

  // "de verdieping": the floor, the storey — a building of three storeys, the middle one yellow, an arrow at it.
  'w.verdieping': () => (
    <g>
      {verdiepingen()}
      <Arrow from={[5, 62]} to={[27, 62]} color={PAL.sky} width={7} head={11} />
    </g>
  ),

  // "de gang": the hallway, the corridor — a corridor in perspective, blue doors on both sides, a window at the end.
  'w.gang': () => gang(),

  // "het toiletpapier": the toilet paper — one white roll with its cardboard core, a sheet hanging down.
  'w.toiletpapier': () => (
    <g>
      {/* The hanging sheet, with a tear line */}
      <Film ms={3000} draw={(t) => {
        // The paper comes off the roll
        const y = r1(-32 * (1 - zacht(t, 0.14, 0.88)));
        return (
          <g transform={`translate(0 ${y})`}>
      <rect x="52" y="50" width="42" height="56" rx="2" fill={PAL.mist} />
      <rect x="52" y="50" width="34" height="56" rx="2" fill={PAL.paperShade} />
      <path d="M56 88H90" stroke={PAL.steel} strokeWidth="2" strokeDasharray="3 3.6" strokeLinecap="round" />
          </g>
        );
      }} />
      {/* The roll */}
      <Shade color={PAL.mist} opacity={1} at={[64, 80, 50, 18]}>
        <path d="M36 16H88A14 27 0 0 1 88 70H36Z" fill={PAL.paperShade} />
      </Shade>
      <ellipse cx="36" cy="43" rx="15" ry="27" fill={PAL.line} />
      <ellipse cx="36" cy="43" rx="12" ry="23" fill={PAL.paper} />
      <ellipse cx="36" cy="43" rx="5.5" ry="10" fill={PAL.cardShade} />
      <ellipse cx="37" cy="43" rx="3" ry="7" fill={PAL.cardDark} />
      <Shine d="M52 22H80" width={3.5} opacity={0.9} />
    </g>
  ),

  // "de zeep": the soap — a purple bar of soap on a dish, soap bubbles above it.
  // On the intro card the bubbles rise up from behind the bar of soap (three rounds).
  'w.zeep': () => (
    <g>
      {zeepstuk()}
      <Move kind="from" dy={26}>
        {zeepbellen()}
      </Move>
    </g>
  ),
  'w.bijvullen': () => (
    <g>
      {pompfles()}
      {/* The bottle tips, then it pours; the level comes up as long as it pours */}
      <Film ms={3800} draw={(t) => (
        <>
          <g transform={`translate(0 104.500) scale(1 ${r1((0.35 + 0.65 * recht(t, 0.28, 0.96)) * 100) / 100}) translate(0 -104.500)`}>{zeep()}</g>
          {t > 0.25 && straal()}
          {pompglans()}
          <g transform={`rotate(${r1(-70 * (1 - zacht(t, 0.02, 0.26)))} 57 40)`}><g transform="translate(60 39) rotate(115) translate(-60 -15)">{flesBlauw()}</g><Vat v="fles" op={[27, 25]} as={30} s={1.05} arm={[-40, 10]} wie={AMINA} /></g>
        </>
      )} />
      <Arrow from={[103, 100]} to={[103, 64]} color={PAL.green} width={7} head={11} />
    </g>
  ),

  // "de doek": the cloth — a grey microfibre cloth, folded: three soft layers with round folds, a stitched hem on top.
  'w.doek': () => doekstapel(),
  'w.spons': () => vaatspons(),
  'w.rood': () => <Verfvlak kleur={PAL.red} />,

  // "blauw": blue — the same splash of paint, in blue.
  'w.blauw': () => <Verfvlak kleur={PAL.blue} />,

  // "geel": yellow — the same splash of paint, in yellow.
  'w.geel': () => <Verfvlak kleur={PAL.yellow} />,

  // "groen": green — the same splash of paint, in green.
  'w.groen': () => <Verfvlak kleur={PAL.green} />,
} as Record<string, () => JSX.Element>;
