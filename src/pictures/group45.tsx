import { vaatspons, zeepbellen, zeepstuk } from './echt/huisspul';
import { doekstapel } from './echt/gerei';
import { Verfplas } from './echt/verf';
import type { JSX } from 'react';
import { Arrow } from './kitMeer';
import { Ground, Move, PAL, Shade, Shine } from './kit';
import { kantoor } from './echt/kamer';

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
 *    and the four colours of the colour code. The colours are one and the same paint splash
 *    (`Verfplas`), so only the colour differs; it is round, with lobes and loose drops, so it is neither the folded
 *    cloth nor the block of the sponge, and neither of those two has one of the four colours.
 */

/** A door in a side wall of the corridor, as a quad (the wall runs to the vanishing point). */
const DOORS_LEFT = ['18 41.4 32 45.9 32 89.9 18 101.4', '36 47.2 42 49.1 42 81.6 36 86.6'];
const DOORS_RIGHT = ['102 41.4 88 45.9 88 89.9 102 101.4', '84 47.2 78 49.1 78 81.6 84 86.6'];

export default {
  // "het kantoor": the office — a wooden desk with a screen on it and a blue office chair on wheels.
  'w.kantoor': kantoor,

  // "de verdieping": the floor, the storey — a building of three storeys, the middle one yellow, an arrow at it.
  'w.verdieping': () => (
    <g>
      <Ground cx={68} cy={106} rx={40} ry={4} />
      <rect x="36" y="20" width="66" height="85" rx="3" fill={PAL.line} />
      <rect x="36" y="20" width="56" height="85" rx="3" fill={PAL.mist} />
      <rect x="32" y="14" width="74" height="8" rx="3" fill={PAL.slate} />
      {/* Top and bottom storey: grey windows, a door */}
      <g fill={PAL.steel}>
        <rect x="44" y="28" width="12" height="14" rx="2" />
        <rect x="62" y="28" width="12" height="14" rx="2" />
        <rect x="80" y="28" width="12" height="14" rx="2" />
        <rect x="44" y="84" width="12" height="13" rx="2" />
        <rect x="80" y="84" width="12" height="13" rx="2" />
      </g>
      <rect x="62" y="84" width="12" height="21" rx="2" fill={PAL.slate} />
      {/* The middle storey, lit up */}
      <rect x="32" y="49" width="74" height="28" rx="3" fill={PAL.yellowShade} />
      <rect x="32" y="49" width="64" height="28" rx="3" fill={PAL.yellow} />
      <g fill={PAL.white}>
        <rect x="44" y="56" width="12" height="14" rx="2" />
        <rect x="62" y="56" width="12" height="14" rx="2" />
        <rect x="80" y="56" width="12" height="14" rx="2" />
      </g>
      <Arrow from={[9, 63]} to={[28, 63]} color={PAL.sky} width={7} head={11} />
    </g>
  ),

  // "de gang": the hallway, the corridor — a corridor in perspective, blue doors on both sides, a window at the end.
  'w.gang': () => (
    <g strokeLinejoin="round">
      <rect x="10" y="12" width="100" height="96" rx="4" fill={PAL.paperShade} />
      <polygon points="10 12 44 38 44 80 10 108" fill={PAL.mist} stroke={PAL.mist} strokeWidth="2" />
      <polygon points="110 12 76 38 76 80 110 108" fill="#b4c0c8" stroke="#b4c0c8" strokeWidth="2" />
      <polygon points="10 108 44 80 76 80 110 108" fill={PAL.card} stroke={PAL.card} strokeWidth="2" />
      <path d="M60 82V106" stroke="#f0c48a" strokeWidth="3" strokeLinecap="round" />
      {/* The end wall with a window */}
      <rect x="44" y="38" width="32" height="42" fill={PAL.steel} />
      <rect x="52" y="45" width="16" height="20" rx="2" fill={PAL.ice} />
      {DOORS_LEFT.map((p) => <polygon key={p} points={p} fill={PAL.blue} />)}
      {DOORS_RIGHT.map((p) => <polygon key={p} points={p} fill={PAL.blueShade} />)}
      <circle cx="29" cy="68" r="2.4" fill={PAL.yellow} />
      <circle cx="91" cy="68" r="2.4" fill={PAL.yellow} />
    </g>
  ),

  // "het toiletpapier": the toilet paper — one white roll with its cardboard core, a sheet hanging down.
  'w.toiletpapier': () => (
    <g>
      {/* The hanging sheet, with a tear line */}
      <rect x="52" y="50" width="42" height="56" rx="2" fill={PAL.mist} />
      <rect x="52" y="50" width="34" height="56" rx="2" fill={PAL.paperShade} />
      <path d="M56 88H90" stroke={PAL.steel} strokeWidth="2" strokeDasharray="3 3.6" strokeLinecap="round" />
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
      <Ground cx={66} cy={106} rx={30} ry={4} />
      {/* The stream */}
      <Move kind="show" once>
        <path d="M66 44V84" stroke={PAL.sky} strokeWidth="6" strokeLinecap="round" />
      </Move>
      {/* The refill can, tipped over */}
      <Move kind="turn" turn={-70} at={[57, 40]}>
      <g transform="translate(57 40) rotate(115)">
        <rect x="-6" y="-10" width="12" height="12" rx="2" fill={PAL.slate} />
        <rect x="-14" y="0" width="28" height="40" rx="5" fill={PAL.blue} />
        <rect x="-14" y="0" width="9" height="40" rx="4" fill={PAL.blueShade} />
        <rect x="-3" y="10" width="13" height="20" rx="2" fill={PAL.white} />
      </g>
      </Move>
      {/* The dispenser: open neck, see-through, half full */}
      <rect x="56" y="50" width="20" height="10" rx="2" fill={PAL.steel} />
      <rect x="44" y="58" width="44" height="47" rx="7" fill={PAL.ice} />
      <Move kind="sag" grow={0.5}>
        <path d="M44 80H88V98A7 7 0 0 1 81 105H51A7 7 0 0 1 44 98Z" fill={PAL.sky} />
        <path d="M78 80H88V98A7 7 0 0 1 81 105H78Z" fill={PAL.skyShade} />
      </Move>
      <Move kind="show">
        <path d="M66 62V80" stroke={PAL.sky} strokeWidth="6" />
      </Move>
      <Shine d="M50 64V76" width={3} opacity={0.8} />
      <Arrow from={[101, 100]} to={[101, 64]} color={PAL.green} width={7} head={11} />
    </g>
  ),

  // "de doek": the cloth — a grey microfibre cloth, folded: three soft layers with round folds, a stitched hem on top.
  'w.doek': () => doekstapel(),
  'w.spons': () => vaatspons(),
  'w.rood': () => <Verfplas kleur={PAL.red} />,

  // "blauw": blue — the same splash of paint, in blue.
  'w.blauw': () => <Verfplas kleur={PAL.blue} />,

  // "geel": yellow — the same splash of paint, in yellow.
  'w.geel': () => <Verfplas kleur={PAL.yellow} />,

  // "groen": green — the same splash of paint, in green.
  'w.groen': () => <Verfplas kleur={PAL.green} />,
} as Record<string, () => JSX.Element>;
