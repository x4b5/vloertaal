import type { JSX } from 'react';
import { Tick } from '../kitMeer';
import { Sparkle, Ground, PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

/** A balloon on a string; (x, y) is the middle of the balloon. */
function Balloon({ x, y, color, shade, string }: { x: number; y: number; color: string; shade: string; string: string }) {
  return (
    <g>
      <path d={string} fill="none" stroke={PAL.line} strokeWidth="1.4" />
      <path d={`M${x - 2} ${y + 13.4}L${x + 2} ${y + 13.4}L${x} ${y + 10}Z`} fill={shade} />
      <Shade color={shade} opacity={1} at={[x + 11, y + 2, 5, 14]}>
        <ellipse cx={x} cy={y} rx="9.6" ry="11.6" fill={color} />
      </Shade>
      <Shine d={`M${x - 5.4} ${y - 3}Q${x - 5} ${y - 7.4} ${x - 1.6} ${y - 8.4}`} width={2.4} opacity={0.6} />
    </g>
  );
}

/** A strawberry seen from the side, (x, y) the middle of its top; `r` its half width. */
function Strawberry({ x, y, r = 4.6 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <path d={`M${x - r} ${y + r * 0.3}Q${x - r} ${y - r * 0.2} ${x} ${y - r * 0.2}Q${x + r} ${y - r * 0.2} ${x + r} ${y + r * 0.3}Q${x + r * 0.6} ${y + r * 1.6} ${x} ${y + r * 1.9}Q${x - r * 0.6} ${y + r * 1.6} ${x - r} ${y + r * 0.3}Z`} fill={PAL.red} />
      <path d={`M${x + r * 0.4} ${y}Q${x + r} ${y} ${x + r} ${y + r * 0.3}Q${x + r * 0.6} ${y + r * 1.6} ${x} ${y + r * 1.9}Q${x + r * 0.5} ${y + r} ${x + r * 0.4} ${y}Z`} fill={PAL.redShade} />
      <path d={`M${x - r * 0.8} ${y - r * 0.1}L${x} ${y - r * 0.8}L${x + r * 0.8} ${y - r * 0.1}L${x} ${y + r * 0.25}Z`} fill={PAL.leaf} />
    </g>
  );
}

/** A small hanging balloon icon on the calendar (no string clutter). */
function MiniBalloon({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <path d={`M${x} ${y + 4}Q${x - 1.6} ${y + 6.4} ${x} ${y + 8}`} fill="none" stroke={PAL.line} strokeWidth="1.2" />
      <ellipse cx={x} cy={y} rx="3.6" ry="4.4" fill={color} />
    </g>
  );
}

export default {
  // "jarig": having your birthday — Henk, beaming, in a striped party hat, with two balloons behind him.
  'w.jarig': () => (
    <g>
      <Balloon x={22} y={30} color={PAL.red} shade={PAL.redShade} string="M22 43.4Q26 56 20 70Q16 80 24 92" />
      <Balloon x={98} y={24} color={PAL.sky} shade={PAL.skyShade} string="M98 37.4Q94 50 100 64Q104 76 96 90" />
      <Bust who="henk" x={60} y={124} scale={0.76} expr="joy" squint bold />
      {/* The party hat on his head, in the bust's own box */}
      <g transform="translate(60 124) scale(0.76) translate(-60 -134)">
        <g transform="rotate(10 60 36)">
          <path d="M43 38L60 2L77 38Q60 42 43 38Z" fill={PAL.purple} />
          <path d="M60 2L77 38Q70 39.6 64 40Z" fill={PAL.purpleShade} />
          <path d="M53.6 16L66.6 16.4M49 26.4L71.4 26.8" stroke={PAL.yellow} strokeWidth="4.2" />
          <circle cx="60" cy="3" r="5.4" fill={PAL.yellow} />
        </g>
      </g>
      <Sparkle x={36} y={14} r={5.5} />
    </g>
  ),

  // "de taart": the cake — a round cream cake with strawberries on top, one slice cut out, on a plate.
  'w.taart': () => (
    <g>
      <Ground cx={60} cy={102} rx={50} ry={4.5} />
      {/* Plate */}
      <ellipse cx="60" cy="96" rx="52" ry="11" fill={PAL.steel} />
      <ellipse cx="60" cy="93.6" rx="52" ry="11" fill={PAL.mist} />
      <ellipse cx="60" cy="93.6" rx="40" ry="7.6" fill={PAL.paperShade} />
      {/* The cake, with the slice at the front cut out (a mask) */}
      <defs>
        <mask id="taart-cut">
          <rect x="0" y="0" width="120" height="120" fill="#fff" />
          <path d="M60 50L88.3 59.9L88.3 120L49.6 120L49.6 63.5Z" fill="#000" />
        </mask>
      </defs>
      <g mask="url(#taart-cut)">
        <path d="M20 50V82Q20 94 60 94Q100 94 100 82V50Z" fill={PAL.paper} />
        <path d="M84 50H100V82Q100 90 84 92.6Z" fill={PAL.paperShade} />
        <path d="M20 82Q20 94 60 94Q100 94 100 82" fill="none" stroke={PAL.mist} strokeWidth="2" />
        <ellipse cx="60" cy="50" rx="40" ry="14" fill={PAL.white} />
        <ellipse cx="60" cy="50" rx="40" ry="14" fill="none" stroke={PAL.paperShade} strokeWidth="1.6" />
      </g>
      {/* The two cut faces: sponge, cream and jam in layers */}
      <path d="M60 50L49.6 63.5V95.5L60 82Z" fill={PAL.cardShade} />
      <path d="M60 50L88.3 59.9V91.9L60 82Z" fill={PAL.card} />
      <path d="M60 50L88.3 59.9V64L60 54Z M60 50L49.6 63.5V67.5L60 54Z" fill={PAL.white} />
      <path d="M60 65L88.3 74.9M60 65L49.6 78.5" stroke={PAL.white} strokeWidth="3" strokeLinecap="butt" />
      <path d="M60 69L88.3 78.9M60 69L49.6 82.5" stroke={PAL.red} strokeWidth="2.2" strokeLinecap="butt" />
      {/* Strawberries round the back of the top */}
      <Strawberry x={30} y={44} />
      <Strawberry x={44} y={39.6} />
      <Strawberry x={62} y={38} />
      <Strawberry x={80} y={40} />
      <Strawberry x={92} y={46} />
      <Strawberry x={36} y={54} />
    </g>
  ),

  // "de borrel": drinks after work — Bram (a beer) and Jada (orange juice) raise their glasses at a
  // standing table with a bowl of bitterballen.
  'w.borrel': () => (
    <g transform="translate(-9 -16) scale(1.15)">
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={23} y={106} scale={0.6} expr="joy" squint bold reach={[{ side: 'r', pose: 'hold', x: 51.6, y: 66, rotate: 6, scale: 0.5, elbow: [53, 90], keep: true, hold: (
        <g transform="translate(0 8) rotate(8 52 40)">
          {/* A glass of beer with its head of foam */}
          <path d="M45 28H59L57.6 52H46.4Z" fill={PAL.yellow} />
          <path d="M54.4 28H59L57.6 52H53.6Z" fill={PAL.yellowShade} />
          <path d="M44 28.6Q44 23.4 52 23.4Q60 23.4 60 28.6V31.4H44Z" fill={PAL.white} stroke={PAL.paperShade} strokeWidth="1.2" />
        </g>
      ) }]} />
      <Bust who="jada" x={97} y={106} scale={0.6} expr="joy" squint bold reach={[{ side: 'l', pose: 'hold', x: 68.4, y: 66, rotate: -6, scale: 0.5, mirror: true, elbow: [67, 90], keep: true, hold: (
        <g transform="translate(0 8) rotate(-8 68 40)">
          {/* A glass of orange juice */}
          <path d="M61 24H75L73.6 52H62.4Z" fill={PAL.ice} opacity=".75" />
          <path d="M61.6 31H74.4L73.6 52H62.4Z" fill={PAL.orange} />
          <path d="M70.4 31H74.4L73.6 52H69.6Z" fill={PAL.orangeShade} />
        </g>
      ) }]} />
      {/* Standing table */}
      <Ground cx={60} cy={107} rx={20} ry={3} />
      <rect x="57" y="96" width="6" height="10" fill={PAL.slate} />
      <ellipse cx="60" cy="106" rx="14" ry="3" fill={PAL.slate} />
      <ellipse cx="60" cy="96" rx="48" ry="6" fill={PAL.slateDark} />
      <ellipse cx="60" cy="93.6" rx="48" ry="6" fill={PAL.wood} />
      {/* Bowl of bitterballen */}
      {[[51, 83], [57.4, 81], [64, 81.4], [69.6, 83.4], [54.4, 85.6], [61, 85], [67, 86]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="4.4" fill={PAL.brown} />
          <circle cx={x - 1.2} cy={y - 1.2} r="1.6" fill={PAL.clayLight} opacity=".7" />
        </g>
      ))}
      <path d="M45 86H75Q74 95 60 95Q46 95 45 86Z" fill={PAL.sky} />
      <path d="M67 86H75Q74 94 65 94.8Z" fill={PAL.skyShade} />
    </g>
  ),

  // "het kerstpakket": the Christmas hamper — a big open box with a red ribbon, full of food: a bottle,
  // a jar of jam, a packet of biscuits and a fir twig.
  'w.kerstpakket': () => (
    <g>
      <Ground cx={60} cy={105} rx={46} ry={4.5} />
      {/* The opening */}
      <path d="M16 64L32 52H104L88 64Z" fill={PAL.slateDark} />
      {/* Fir twig at the back left */}
      <g stroke={PAL.greenShade} strokeWidth="2.4" strokeLinecap="round">
        <path d="M26 62L16 30" />
        <path d="M23 52L14 48M22 46L13 41M20 40L12 35M24 52L31 46M22 45L29 39M20 38L26 32" stroke={PAL.green} strokeWidth="3" />
      </g>
      <circle cx="28" cy="44" r="3" fill={PAL.red} />
      {/* Bottle */}
      <path d="M40 64V36Q40 30 45 28V16H51V28Q56 30 56 36V64Z" fill={PAL.okShade} />
      <path d="M51 28Q56 30 56 36V64H51.6Z" fill="#0a4430" />
      <rect x="44.4" y="12" width="7.2" height="7" rx="1" fill={PAL.red} />
      <rect x="40" y="40" width="16" height="12" fill={PAL.paper} />
      <Shine d="M42.6 36Q42.6 32 45 30.6" width={2.4} opacity={0.5} />
      {/* Jar of jam */}
      <rect x="59" y="38" width="17" height="24" rx="2" fill={PAL.red} />
      <rect x="70" y="38" width="6" height="24" rx="1" fill={PAL.redShade} />
      <rect x="58" y="32" width="19" height="7" rx="1" fill={PAL.brass} />
      <rect x="61" y="46" width="13" height="8" fill={PAL.paper} />
      {/* Packet of biscuits, leaning */}
      <g transform="rotate(16 90 50)">
        <rect x="80" y="30" width="18" height="34" rx="1.5" fill={PAL.blue} />
        <circle cx="89" cy="42" r="6" fill={PAL.card} />
        <circle cx="89" cy="42" r="3.6" fill="none" stroke={PAL.cardShade} strokeWidth="1.2" />
        <rect x="80" y="30" width="18" height="4" fill={PAL.blueShade} />
      </g>
      {/* Side and front of the box */}
      <path d="M88 64L104 52V92L88 104Z" fill={PAL.greenShade} />
      <rect x="16" y="64" width="72" height="40" rx="1" fill={PAL.green} />
      {/* Red ribbon round the box */}
      <rect x="46" y="64" width="10" height="40" fill={PAL.red} />
      <rect x="16" y="79" width="72" height="9" fill={PAL.red} />
      <path d="M88 79L104 67V76L88 88Z" fill={PAL.redShade} />
      <path d="M53 64V104" stroke={PAL.redShade} strokeWidth="2" opacity=".6" />
      {/* The bow on the front */}
      <path d="M51 82Q38 72 36 78Q34 86 51 84Z" fill={PAL.red} />
      <path d="M51 82Q64 72 66 78Q68 86 51 84Z" fill={PAL.redShade} />
      <path d="M50 84L44 96M52 84L58 96" stroke={PAL.redShade} strokeWidth="3.4" />
      <circle cx="51" cy="83" r="3.6" fill={PAL.redShade} />
    </g>
  ),

  // "de verjaardagskalender": the birthday calendar — a long calendar hanging on a door, with small
  // balloons and a cake drawn on some of its rows (no names or numbers).
  'w.verjaardagskalender': () => (
    <g>
      {/* The door with its frame and handle */}
      <rect x="18" y="8" width="84" height="100" fill={PAL.woodShade} />
      <rect x="23" y="12" width="74" height="96" fill={PAL.wood} />
      <rect x="84" y="58" width="10" height="4" rx="1.5" fill={PAL.steelDark} />
      <circle cx="86" cy="60" r="3.4" fill={PAL.steel} />
      {/* The calendar on its nail */}
      <path d="M44 24L60 14L76 24" fill="none" stroke={PAL.slate} strokeWidth="1.6" />
      <circle cx="60" cy="14" r="2.4" fill={PAL.steelDark} />
      <rect x="40" y="25" width="40" height="80" rx="1.5" fill={PAL.paperShade} />
      <rect x="38" y="22" width="40" height="80" rx="1.5" fill={PAL.white} />
      <rect x="38" y="22" width="40" height="8" rx="1.5" fill={PAL.red} />
      {[44, 58, 72, 86].map((y) => <path key={y} d={`M40 ${y}H76`} stroke={PAL.paperShade} strokeWidth="1.4" />)}
      {/* Rows with a birthday on them: balloons and a cake */}
      <MiniBalloon x={46} y={35} color={PAL.sky} />
      <MiniBalloon x={53} y={36} color={PAL.yellow} />
      <g>
        <rect x="43" y="64" width="13" height="6" rx="1" fill={PAL.card} />
        <rect x="43" y="62.6" width="13" height="3" rx="1" fill={PAL.redLight} />
        <path d="M49.5 62.6V58.6" stroke={PAL.sky} strokeWidth="1.8" />
        <path d="M49.5 55.4Q51 57.4 49.5 58.4Q48 57.4 49.5 55.4Z" fill={PAL.orange} />
      </g>
      <MiniBalloon x={46} y={91} color={PAL.red} />
      {/* Written names, as grey lines */}
      {[37, 51, 66, 79, 93].map((y) => <path key={y} d={`M${y === 51 || y === 79 ? 44 : 60} ${y}H${y === 51 || y === 79 ? 66 : 72}`} stroke={PAL.line} strokeWidth="1.6" strokeLinecap="round" />)}
    </g>
  ),

  // "alcoholvrij": alcohol-free — a glass of beer and a green bottle, with a green tick and a
  // drop that is crossed out (no alcohol in it).
  'w.alcoholvrij': () => (
    <g>
      <Ground cx={52} cy={105} rx={40} ry={4.5} />
      {/* Bottle */}
      <Shade color={PAL.okShade} opacity={1} at={[80, 70, 6, 50]}>
        <path d="M60 104V54Q60 44 66 40V18H74V40Q80 44 80 54V104Z" fill={PAL.ok} />
      </Shade>
      <rect x="64.6" y="13" width="10.8" height="7" rx="1.5" fill={PAL.steel} />
      <rect x="60" y="64" width="20" height="22" fill={PAL.paper} />
      <rect x="74" y="64" width="6" height="22" fill={PAL.paperShade} />
      <Shine d="M63.4 56Q63.4 48 67 44.4" width={2.6} opacity={0.5} />
      {/* Glass of beer */}
      <path d="M20 46H52L48.6 104H23.4Z" fill={PAL.yellow} />
      <path d="M43 46H52L48.6 104H41Z" fill={PAL.yellowShade} />
      <path d="M18.6 46Q18.6 36 28 37Q32 32 38 34Q46 32 50 37Q54.4 38 53.4 46Z" fill={PAL.white} stroke={PAL.paperShade} strokeWidth="1.6" />
      <Shine d="M25 54V76" color={PAL.yellowShine} width={3} opacity={0.7} />
      {/* The crossed-out drop */}
      <circle cx="96" cy="26" r="14" fill={PAL.white} stroke={PAL.red} strokeWidth="3.4" />
      <path d="M96 16Q103 25 103 30Q103 36 96 36Q89 36 89 30Q89 25 96 16Z" fill={PAL.yellowShade} />
      <path d="M86.4 16.4L105.6 35.6" stroke={PAL.red} strokeWidth="3.4" />
      {/* The green tick */}
      <Tick x={96} y={88} r={13} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
