import type { JSX } from 'react';
import { Bust } from '../bust';
import { Dots, Tick } from '../kitMeer';
import { Bubble, Sparkle, Ground, PAL, SKIN, Shade, Shine } from '../kit';

/** A flag on its pole, the foot of the pole at (x, y); `c` is the cloth's [colour, shade]. */
const flag = (x: number, y: number, c: [string, string], s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="0" rx="6" ry="2" fill="#000" opacity=".16" />
    <path d="M0 0V-26" stroke={PAL.steelDark} strokeWidth="3" />
    <path d="M1.4 -26.4Q8 -29.4 13 -26Q17 -23.8 20 -25V-12.6Q16 -11.4 12 -13.6Q7 -16 1.4 -13Z" fill={c[0]} />
    <path d="M13 -26Q17 -23.8 20 -25V-12.6Q16 -11.4 12 -13.6Z" fill={c[1]} />
  </g>
);

/** Small ripple lines and strokes: speech without letters, `n` lines in a box from (x, y), w wide. */
const talkLines = (x: number, y: number, w: number, n: number, color: string, gap = 5.4, sw = 2.4) => (
  <path d={Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}H${x + (i === n - 1 && n > 1 ? w * 0.6 : w)}`).join('')} stroke={color} strokeWidth={sw} />
);

export default {
  // "de taalschool": the language school — a low modern school building with a flat roof, a glass door
  // and a speech bubble as its sign; two more speech bubbles rise above it. (Not "de school": the red
  // building with the pointed roof and the clock.)
  'w.taalschool': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={54} ry={3.6} />
      {/* The speech of the learners, above the roof */}
      <Bubble x={10} y={8} w={46} h={26} tail="right"><Dots cx={33} cy={21} gap={11} r={3.8} color={PAL.sky} /></Bubble>
      <Bubble x={64} y={8} w={46} h={26} tail="left" fill={PAL.yellowLight} depth={PAL.yellowShade}>{talkLines(72, 17.6, 30, 2, PAL.yellowDark, 7, 3)}</Bubble>
      {/* The two wings and the higher middle part */}
      <rect x="10" y="60" width="100" height="45" fill={PAL.green} />
      <rect x="96" y="60" width="14" height="45" fill={PAL.greenShade} />
      <rect x="7" y="56" width="106" height="6" rx="1" fill={PAL.slate} />
      <rect x="42" y="52" width="36" height="53" fill={PAL.paper} />
      <rect x="70" y="52" width="8" height="53" fill={PAL.paperShade} />
      <rect x="39" y="48" width="42" height="6" rx="1" fill={PAL.slate} />
      {/* The windows with their frames */}
      {[15, 28, 82, 95].map((x) => (
        <g key={x}>
          <rect x={x} y="68" width="10" height="20" rx="1" fill={PAL.white} />
          <rect x={x + 1.6} y="69.6" width="6.8" height="16.8" fill={PAL.ice} />
        </g>
      ))}
      {/* The sign: a speech bubble */}
      <path d="M50 59H70Q72 59 72 61V69Q72 71 70 71H60L54 75.6V71H50Q48 71 48 69V61Q48 59 50 59Z" fill={PAL.sky} />
      <Dots cx={60} cy={65} gap={6} r={1.9} color={PAL.white} />
      {/* The glass door */}
      <rect x="49" y="79" width="22" height="26" rx="1" fill={PAL.slate} />
      <rect x="51.4" y="81.4" width="7.4" height="23.6" fill={PAL.ice} />
      <rect x="61.2" y="81.4" width="7.4" height="23.6" fill={PAL.ice} />
      <Shine d="M13 66V96" width={2} opacity={0.35} />
    </g>
  ),

  // "de avondles": the evening class — a classroom with a big dark window, the moon and stars in it;
  // Jada teaches at the board, two learners from behind at the front. (Not "de cursus": no window, by day.)
  'w.avondles': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The night window */}
      <rect x="66" y="8" width="48" height="56" rx="2" fill={PAL.mist} />
      <rect x="70" y="12" width="40" height="48" fill={PAL.navyShade} />
      <path d="M92 17.6A14 14 0 1 0 104.6 37A11.4 11.4 0 0 1 92 17.6Z" fill={PAL.yellow} />
      <Sparkle x={79} y={20} r={4.6} color={PAL.yellowLight} />
      <Sparkle x={102} y={51} r={4} color={PAL.yellowLight} />
      {/* The board */}
      <rect x="6" y="10" width="40" height="42" rx="2" fill={PAL.cardDark} />
      <rect x="9.6" y="13.6" width="32.8" height="34.8" rx="1" fill={PAL.ok} />
      <path d="M15 21H33M15 29H28M15 37H24" stroke={PAL.white} strokeWidth="2.8" opacity=".9" />
      {/* Jada, pointing at the board */}
      <rect x="41" y="92" width="30" height="26" fill={PAL.blue} />
      <Bust who="jada" x={56} y={94} scale={0.52} expr="pleased" talk bold reach={[{ side: 'l', pose: 'press', x: 38, y: 60, rotate: -30, scale: 0.44, mirror: true, elbow: [35, 78] }]} />
      {/* The learners from behind */}
      <path d="M5 118L6.6 104Q8 96.6 16 95.4H38Q46 96.6 47.4 104L49 118Z" fill={PAL.green} />
      <path d="M38 95.4Q46 96.6 47.4 104L49 118H40Q42 105 38 95.4Z" fill={PAL.greenShade} />
      <path d="M15.4 84C15.4 74.6 20 69 27 69C34 69 38.6 74.6 38.6 84C38.6 91 39.4 95 41.6 98.6Q27 103 12.4 98.6C14.6 95 15.4 91 15.4 84Z" fill={PAL.purple} />
      <path d="M32 70.6C36.4 73 38.6 77.6 38.6 84C38.6 91 39.4 95 41.6 98.6Q38 99.8 34 100.4C36 95 36 77 32 70.6Z" fill={PAL.purpleShade} />
      <path d="M67 118L68.6 104Q70 96.6 78 95.4H102Q110 96.6 111.4 104L113 118Z" fill={PAL.navyLight} />
      <path d="M102 95.4Q110 96.6 111.4 104L113 118H104Q106 105 102 95.4Z" fill={PAL.navy} />
      <rect x="84" y="86" width="12" height="13" fill={SKIN.henk[1]} />
      <ellipse cx="78.4" cy="82" rx="2.6" ry="4" fill={SKIN.henk[1]} />
      <ellipse cx="101.6" cy="82" rx="2.6" ry="4" fill={SKIN.henk[1]} />
      <path d="M78.4 80C78.4 71.6 83 67 90 67C97 67 101.6 71.6 101.6 80C101.6 86 99.4 90 96.6 92H83.4C80.6 90 78.4 86 78.4 80Z" fill={PAL.line} />
      <path d="M95 68.4C99.4 70.6 101.6 74.8 101.6 80C101.6 86 99.4 90 96.6 92H92.6C97 85 97.6 75 95 68.4Z" fill={PAL.steel} />
    </g>
  ),

  // "de leerroute": the learning route — from an open book three paths lead to three flags; one path is
  // lit up blue: your route. A hook picture for the intro card. (Not "de route": the folded map.)
  'w.leerroute': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The two other paths */}
      <path d="M52 88C44 72 24 78 20 56" fill="none" stroke={PAL.steel} strokeWidth="10" />
      <path d="M52 86C44 72 24 78 20 57" fill="none" stroke={PAL.paper} strokeWidth="1.8" strokeDasharray="4 5" />
      <path d="M59 88C62 70 46 60 53 41" fill="none" stroke={PAL.steel} strokeWidth="10" />
      <path d="M59 86C62 70 46 60 53 42" fill="none" stroke={PAL.paper} strokeWidth="1.8" strokeDasharray="4 5" />
      {flag(20, 55, [PAL.line, PAL.steel])}
      {flag(53, 40, [PAL.line, PAL.steel])}
      {/* Your path */}
      <path d="M67 90C68 68 96 74 91 42" fill="none" stroke={PAL.skyShade} strokeWidth="15" transform="translate(0 1.6)" />
      <path d="M67 90C68 68 96 74 91 42" fill="none" stroke={PAL.sky} strokeWidth="14" />
      <path d="M67.4 85C69 68 96 74 91 43" fill="none" stroke={PAL.white} strokeWidth="2.6" strokeDasharray="5 6" />
      {flag(90, 41, [PAL.red, PAL.redShade], 1.15)}
      {/* The open book where they start */}
      <path d="M30 88L34 84Q48 82 60 88Q72 82 86 84L90 88V106Q74 102 60 108Q46 102 30 106Z" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="1.4" />
      <path d="M34 83Q48 80 60 86V104Q48 98 34 101Z" fill={PAL.white} />
      <path d="M86 83Q72 80 60 86V104Q72 98 86 101Z" fill={PAL.paperShade} />
      <path d="M39 87.6Q47 86.4 54 89.4M39 93.4Q47 92.2 54 95.2M81 87.6Q73 86.4 66 89.4M81 93.4Q73 92.2 66 95.2" fill="none" stroke={PAL.steel} strokeWidth="2.2" />
    </g>
  ),

  // "de leerbaarheidstoets": the learning test — Jada holds a sheet with a shapes puzzle (the next one is
  // still open); beside her a signpost with three arms, one lit up: the test shows which route fits you.
  // A hook picture for the intro card. (Not "het examen": a desk, ticks and a stopwatch.)
  'w.leerbaarheidstoets': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={92} cy={107} rx={18} ry={3} />
      {/* The signpost */}
      <rect x="89" y="14" width="6" height="93" rx="1" fill={PAL.woodShade} />
      <path d="M76 20H104L111 27L104 34H76Z" fill={PAL.steel} />
      <path d="M110 40H80L73 48L80 56H110Z" fill={PAL.orange} />
      <path d="M106 40H110V56H106Z" fill={PAL.orangeShade} />
      <path d="M76 62H104L111 69L104 76H76Z" fill={PAL.steel} />
      <Bust who="jada" x={40} y={112} scale={0.72} expr="pleased" bold reach={[
        { side: 'l', pose: 'hold', x: 13, y: 111, rotate: 10, scale: 0.5, mirror: true, elbow: [12, 122], keep: true },
        { side: 'r', pose: 'hold', x: 70, y: 111, rotate: -8, scale: 0.5, elbow: [72, 122], keep: true, under: (
          <g transform="translate(0 9) rotate(-3 40 94)">
            <rect x="15" y="76" width="52" height="38" rx="1.6" fill={PAL.line} transform="translate(1 2)" />
            <rect x="15" y="76" width="52" height="38" rx="1.6" fill={PAL.white} />
            <circle cx="28" cy="86" r="5" fill={PAL.sky} />
            <rect x="36.6" y="81.4" width="9" height="9" rx=".8" fill={PAL.red} />
            <circle cx="55" cy="86" r="5" fill={PAL.sky} />
            <rect x="23.6" y="97" width="9" height="9" rx=".8" fill={PAL.red} />
            <circle cx="41" cy="101.6" r="5" fill={PAL.sky} />
            <rect x="50.6" y="97" width="9" height="9" rx=".8" fill="none" stroke={PAL.steel} strokeWidth="1.8" strokeDasharray="2.6 2.4" />
          </g>
        ) },
      ]} />
    </g>
  ),

  // "het taalniveau": the language level — a stair of three steps; on each step a speech bubble that is
  // bigger and says more. A hook picture for the intro card. (Not "het niveau": the gauge on a tank.)
  'w.taalniveau': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={107} rx={52} ry={3.4} />
      {/* The steps, each one higher and a tone deeper */}
      <path d="M8 90H40V106H8Z" fill={PAL.blueLight} />
      <path d="M40 76H74V106H40Z" fill={PAL.sky} />
      <path d="M74 62H112V106H74Z" fill={PAL.blue} />
      <path d="M8 90H40V94H8ZM40 76H74V80H40ZM74 62H112V66H74Z" fill={PAL.ice} />
      <path d="M105 66H112V106H105Z" fill={PAL.blueShade} />
      {/* The bubbles: a dot, two lines, a full story */}
      <g transform="translate(13 60) scale(0.62)"><Bubble x={0} y={0} w={34} h={25} tail="left"><circle cx="17" cy="12.5" r="5" fill={PAL.sky} /></Bubble></g>
      <g transform="translate(39 36) scale(0.78)"><Bubble x={0} y={0} w={40} h={33} tail="left" fill={PAL.yellowLight} depth={PAL.yellowShade}>{talkLines(8, 11.6, 24, 2, PAL.yellowDark, 9.6, 4)}</Bubble></g>
      <Bubble x={74} y={8} w={38} h={38} tail="left" fill={PAL.orangeLight} depth={PAL.orangeShade}>{talkLines(80, 16.4, 26, 4, PAL.white, 7.2, 3.2)}</Bubble>
    </g>
  ),

  // "het plan": the plan — a sheet with the steps as dots on a winding line: two done (ticked),
  // the next two still open, and the flag at the end. A hook picture for the intro card.
  'w.plan': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="16" y="10" width="88" height="96" rx="3" fill={PAL.line} transform="translate(2 3)" />
      <Shade color={PAL.paperShade} opacity={1} at={[110, 60, 12, 70]}>
        <rect x="16" y="10" width="88" height="96" rx="3" fill={PAL.white} />
      </Shade>
      {/* The line through the steps: the part that is done in blue */}
      <path d="M72 88H76Q90 88 90 75.5Q90 63 76 63H42Q29 63 29 51Q29 39 42 39H68" fill="none" stroke={PAL.line} strokeWidth="4.4" />
      <path d="M34 88H72" stroke={PAL.blue} strokeWidth="5" />
      <Tick x={34} y={87} r={10.5} />
      <Tick x={72} y={87} r={10.5} />
      <circle cx="72" cy="63" r="7.6" fill={PAL.white} stroke={PAL.steel} strokeWidth="4" />
      <circle cx="42" cy="63" r="7.6" fill={PAL.white} stroke={PAL.steel} strokeWidth="4" />
      {flag(71, 42, [PAL.red, PAL.redShade], 1.05)}
    </g>
  ),
} as Record<string, () => JSX.Element>;
