import type { JSX, ReactNode } from 'react';
import { NumberLabel } from '../group35';
import { PAL } from '../kit';
import { Clock } from '../kitMeer';
import { House } from './parts';

/** A clock with the piece of the hour that counts coloured on its dial (from the top, clockwise, in quarters). */
function Dial({ hour, minute, from, quarters }: { hour: number; minute: number; from: number; quarters: 1 | 2 }) {
  const at = (q: number) => {
    const a = (q / 4) * Math.PI * 2 - Math.PI / 2;
    return `${Math.round(60 + Math.cos(a) * 33)} ${Math.round(60 + Math.sin(a) * 33)}`;
  };
  return (
    <Clock cx={60} cy={60} r={48} hour={hour} minute={minute} rim={PAL.blue} rimShade={PAL.blueShade}
      face={<path d={`M60 60L${at(from)}A33 33 0 0 1 ${at(from + quarters)}Z`} fill={PAL.yellowLight} />} />
  );
}

/**
 * A month (memory picture): a calendar leaf with what that month looks like in the Netherlands, and
 * under it the twelve months as a row of blocks with this one red.
 */
function Month({ n, sky = '#e3f5ff', children }: { n: number; sky?: string; children: ReactNode }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="14" y="17" width="92" height="76" rx="3" fill={PAL.mist} />
      <rect x="14" y="14" width="92" height="76" rx="3" fill={PAL.white} />
      <path d="M14 26V17Q14 14 17 14H103Q106 14 106 17V26Z" fill={PAL.red} />
      <rect x="32" y="8" width="5" height="12" rx="1.6" fill={PAL.slate} /><rect x="83" y="8" width="5" height="12" rx="1.6" fill={PAL.slate} />
      <rect x="18" y="29" width="84" height="57" fill={sky} />
      {children}
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={11 + i * 8.3} y={i === n - 1 ? 98 : 100} width="6.6" height={i === n - 1 ? 12 : 8} rx="1.4" fill={i === n - 1 ? PAL.red : PAL.line} />
      ))}
    </g>
  );
}

const leaf = (x: number, y: number, rot: number, c: string) => (
  <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M0 -8Q8 -3 0 8Q-8 -3 0 -8Z" fill={c} /><path d="M0 -4V11" stroke={PAL.brown} strokeWidth="1.4" />
  </g>
);

export default {
  // "de klok": the clock — a round wooden wall clock with a pendulum.
  'w.klok': () => (
    <g strokeLinejoin="round">
      <path d="M44 74H76V104Q60 112 44 104Z" fill={PAL.woodShade} />
      <rect x="48" y="76" width="24" height="26" fill={PAL.ice} />
      <path d="M60 76V92" stroke={PAL.yellowDark} strokeWidth="2.6" /><circle cx="60" cy="94" r="6" fill={PAL.yellow} />
      <Clock cx={60} cy={46} r={36} hour={10} minute={10} rim={PAL.wood} rimShade={PAL.woodShade} />
    </g>
  ),
  // "kwart over acht" and "kwart voor negen": the quarter after or before the hour is yellow.
  'w.kwartover': () => <Dial hour={8} minute={15} from={0} quarters={1} />,
  'w.kwartvoor': () => <Dial hour={8} minute={45} from={3} quarters={1} />,
  // "half acht": 7:30, the half hour that is still to go to eight is yellow.
  'w.halfacht': () => <Dial hour={7} minute={30} from={2} quarters={2} />,

  // "de ochtend": the morning — the sun comes up behind the houses in a pink sky, a bird sings.
  'w.ochtend': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="12" width="100" height="94" rx="4" fill={PAL.yellowShine} />
      <rect x="10" y="12" width="100" height="26" rx="4" fill={PAL.ice} />
      <circle cx="60" cy="66" r="24" fill={PAL.yellow} />
      {[-75, -50, -25, 0, 25, 50, 75].map((a) => <path key={a} d="M60 35V24" stroke={PAL.orangeLight} strokeWidth="4.6" transform={`rotate(${a} 60 66)`} />)}
      <path d="M10 86H110V102Q110 106 106 106H14Q10 106 10 102Z" fill={PAL.leaf} />
      <House x={32} y={96} w={34} />
      <House x={88} y={96} w={34} wall={PAL.paper} wallShade={PAL.paperShade} door={PAL.red} />
    </g>
  ),

  // "de avond": the evening — a dark blue sky with the moon, the windows and the street lamp lit.
  'w.avond': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="12" width="100" height="94" rx="4" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="1.6" />
      <path d="M10 66H110V90H10Z" fill={PAL.purpleShade} opacity=".65" />
      <path d="M86 20A15 15 0 1 0 99 41A13 13 0 0 1 86 20Z" fill={PAL.yellowShine} />
      <circle cx="26" cy="26" r="1.8" fill={PAL.yellowShine} /><circle cx="46" cy="20" r="1.8" fill={PAL.yellowShine} /><circle cx="60" cy="34" r="1.8" fill={PAL.yellowShine} />
      <path d="M10 92H110V102Q110 106 106 106H14Q10 106 10 102Z" fill={PAL.slateDark} />
      <House x={40} y={96} w={56} lit wall={PAL.clayShade} wallShade="#8f4329" door={PAL.greenShade} />
      <circle cx="90" cy="62" r="13" fill={PAL.yellowLight} opacity=".35" />
      <path d="M90 98V66" stroke={PAL.steel} strokeWidth="3.6" /><path d="M84 66L87 56H93L96 66Z" fill={PAL.yellow} />
    </g>
  ),

  // The months: snowman, skate, first crocuses, tulips, a tree in blossom, the high sun; the beach,
  // the sunflower, falling leaves, the pumpkin, rain, the Christmas tree.
  'w.januari': () => (
    <Month n={1} sky={PAL.blueLight}>
      <path d="M18 76H102V86H18Z" fill={PAL.white} />
      <circle cx="60" cy="69" r="13" fill={PAL.white} /><circle cx="60" cy="49" r="9.4" fill={PAL.white} />
      <path d="M52 40H68M55 40V32H65V40Z" stroke={PAL.slate} strokeWidth="3" fill={PAL.slate} />
      <path d="M60 50L70 52L60 53Z" fill={PAL.orange} /><circle cx="56.6" cy="47" r="1.5" fill={PAL.ink} /><circle cx="63.4" cy="47" r="1.5" fill={PAL.ink} />
      <path d="M52 57Q60 61 68 57" stroke={PAL.red} strokeWidth="4" fill="none" />
      {[[28, 38], [36, 56], [84, 40], [92, 60], [26, 68], [78, 32]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.4" fill={PAL.white} />)}
    </Month>
  ),
  'w.februari': () => (
    <Month n={2}>
      <path d="M18 72H102V86H18Z" fill={PAL.blueLight} /><path d="M24 80H46M62 77H94" stroke={PAL.white} strokeWidth="2.4" />
      <path d="M42 34H58L60 48Q74 50 82 58V64H40Z" fill={PAL.red} /><path d="M40 60H82V64H40Z" fill={PAL.redShade} />
      <path d="M56 40L62 42M57 47L64 47" stroke={PAL.white} strokeWidth="2.4" />
      <path d="M46 64V71M76 64V71M36 72H86Q92 72 92 67" stroke={PAL.steelDark} strokeWidth="3.6" fill="none" />
    </Month>
  ),
  'w.maart': () => (
    <Month n={3}>
      <path d="M18 74H102V86H18Z" fill={PAL.leaf} /><ellipse cx="86" cy="76" rx="13" ry="4" fill={PAL.white} />
      {[[36, 74, PAL.purple], [56, 78, PAL.yellow], [74, 74, PAL.purpleLight]].map(([x, y, c]) => (
        <g key={x as number} transform={`translate(${x} ${y})`}>
          <path d="M0 0V-14M-2 2Q-10 -6 -9 -16M2 2Q10 -6 9 -16" stroke={PAL.leafShade} strokeWidth="2.6" fill="none" />
          <path d="M0 -12Q-9 -16 -7 -31L-2 -25L0 -33L2 -25L7 -31Q9 -16 0 -12Z" fill={c as string} />
        </g>
      ))}
      <path d="M26 40Q28 34 34 36Q38 30 44 36Q50 36 48 42H28Z" fill={PAL.white} />
    </Month>
  ),
  'w.april': () => (
    <Month n={4}>
      <path d="M18 76H102V86H18Z" fill={PAL.leaf} />
      {[[34, PAL.red], [60, PAL.yellow], [86, PAL.purple]].map(([x, c]) => (
        <g key={x as number} transform={`translate(${x} 80)`}>
          <path d="M0 0V-26" stroke={PAL.leafShade} strokeWidth="3.4" /><path d="M-1 0Q-14 -8 -11 -24Q-3 -14 -1 0ZM1 0Q14 -8 11 -24Q3 -14 1 0Z" fill={PAL.green} />
          <path d="M-9.4 -46L-4.6 -40L0 -47L4.6 -40L9.4 -46Q11.6 -25 0 -25T-9.4 -46Z" fill={c as string} />
        </g>
      ))}
    </Month>
  ),
  'w.mei': () => (
    <Month n={5}>
      <path d="M18 76H102V86H18Z" fill={PAL.leaf} />
      <path d="M57 80V56L48 48M61 62L72 52" stroke={PAL.woodShade} strokeWidth="6" fill="none" />
      <g fill={PAL.redLight}><circle cx="44" cy="48" r="12" /><circle cx="60" cy="42" r="12" /><circle cx="76" cy="49" r="11" /><circle cx="54" cy="56" r="9" /></g>
      {[[40, 44], [50, 52], [58, 37], [66, 46], [76, 44], [80, 54], [32, 72], [88, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" fill={PAL.white} />)}
    </Month>
  ),
  'w.juni': () => (
    <Month n={6} sky={PAL.ice}>
      <path d="M18 76H102V86H18Z" fill={PAL.leaf} />
      <circle cx="60" cy="52" r="13" fill={PAL.yellow} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d="M60 34V30" stroke={PAL.orange} strokeWidth="4" transform={`rotate(${i * 36} 60 52)`} />)}
      {[[28, 78], [44, 82], [78, 82], [92, 78]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="3.6" fill={PAL.white} /><circle cx={x} cy={y} r="1.6" fill={PAL.yellowShade} /></g>)}
    </Month>
  ),
  'w.juli': () => (
    <Month n={7} sky={PAL.ice}>
      <path d="M18 58H102V72H18Z" fill={PAL.sky} /><path d="M18 70Q40 64 60 70T102 70V86H18Z" fill={PAL.tape} />
      <circle cx="30" cy="42" r="8" fill={PAL.yellow} />
      <path d="M66 80L74 38" stroke={PAL.woodShade} strokeWidth="3.4" />
      <path d="M46 48Q54 30 76 34Q96 38 98 58Z" fill={PAL.red} /><path d="M60 51Q66 36 75 34Q82 40 84 55Z" fill={PAL.white} />
      <path d="M30 80H52L58 74" stroke={PAL.blue} strokeWidth="5" fill="none" />
    </Month>
  ),
  'w.augustus': () => (
    <Month n={8} sky={PAL.ice}>
      <path d="M18 78H102V86H18Z" fill={PAL.leaf} />
      <path d="M60 82V54" stroke={PAL.leafShade} strokeWidth="4.4" /><path d="M60 76Q46 76 42 66Q56 64 60 76ZM60 72Q74 72 78 62Q64 60 60 72Z" fill={PAL.green} />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="60" cy="34.6" rx="3.8" ry="6.6" transform={`rotate(${i * 30} 60 48)`} fill={PAL.yellow} />)}
      <circle cx="60" cy="48" r="9.4" fill={PAL.brown} /><circle cx="57" cy="45" r="1.6" fill={PAL.cardShade} /><circle cx="63" cy="47" r="1.6" fill={PAL.cardShade} /><circle cx="59" cy="52" r="1.6" fill={PAL.cardShade} />
    </Month>
  ),
  'w.september': () => (
    <Month n={9}>
      <path d="M18 78H102V86H18Z" fill={PAL.leafShade} />
      <path d="M36 80V54" stroke={PAL.woodShade} strokeWidth="6" />
      <g fill={PAL.orangeLight}><circle cx="30" cy="46" r="11" /><circle cx="44" cy="44" r="12" /></g><circle cx="37" cy="40" r="9" fill={PAL.yellow} />
      {leaf(66, 44, 40, PAL.orange)}{leaf(82, 58, -30, PAL.clayShade)}{leaf(62, 66, 80, PAL.yellowShade)}{leaf(92, 40, 10, PAL.yellow)}{leaf(78, 78, 70, PAL.orange)}
    </Month>
  ),
  'w.oktober': () => (
    <Month n={10} sky={PAL.yellowShine}>
      <path d="M18 78H102V86H18Z" fill={PAL.woodShade} />
      <path d="M60 42Q58 34 66 32" stroke={PAL.leafShade} strokeWidth="5" fill="none" />
      <ellipse cx="42" cy="61" rx="15" ry="19" fill={PAL.orangeShade} /><ellipse cx="78" cy="61" rx="15" ry="19" fill={PAL.orangeShade} />
      <ellipse cx="51" cy="61" rx="13" ry="20" fill={PAL.orange} /><ellipse cx="69" cy="61" rx="13" ry="20" fill={PAL.orange} /><ellipse cx="60" cy="61" rx="8" ry="20" fill={PAL.orangeLight} />
    </Month>
  ),
  'w.november': () => (
    <Month n={11} sky={PAL.mist}>
      <path d="M30 34Q32 28 40 30Q48 24 56 30Q64 26 70 32Q82 28 86 36Q90 42 82 43H34Q26 42 30 34Z" fill={PAL.steel} />
      <path d="M28 50L25 57M40 50L37 57M90 48L87 55M96 60L93 67M24 66L21 73M100 74L97 81" stroke={PAL.sky} strokeWidth="3" />
      <path d="M60 52V78Q60 84 66 83Q69 82 69 78" stroke={PAL.slate} strokeWidth="3" fill="none" />
      <path d="M36 66Q38 47 60 47T84 66Q78 61 72 66Q66 61 60 66Q54 61 48 66Q42 61 36 66Z" fill={PAL.red} />
    </Month>
  ),
  'w.december': () => (
    <Month n={12} sky={PAL.navy}>
      <path d="M18 78H102V86H18Z" fill={PAL.white} />
      <rect x="56" y="72" width="8" height="10" fill={PAL.woodShade} />
      <path d="M60 36L70 50H65L76 62H69L82 75H38L51 62H44L55 50H50Z" fill={PAL.green} />
      <path d="M60 30L62 34.6L67 35L63.4 38.4L64.6 43L60 40.4L55.4 43L56.6 38.4L53 35L58 34.6Z" fill={PAL.yellow} />
      {[[56, 56, PAL.red], [65, 58, PAL.yellow], [50, 70, PAL.yellow], [61, 69, PAL.red], [72, 71, PAL.ice]].map(([x, y, c]) => <circle key={x as number} cx={x} cy={y} r="2.8" fill={c as string} />)}
      <circle cx="28" cy="42" r="1.8" fill={PAL.white} /><circle cx="90" cy="38" r="1.8" fill={PAL.white} /><circle cx="94" cy="58" r="1.8" fill={PAL.white} /><circle cx="30" cy="62" r="1.8" fill={PAL.white} />
    </Month>
  ),

  // The big numbers, on the same yellow label as the numbers up to twenty.
  'w.veertig': () => <NumberLabel digits="40" />,
  'w.vijftig': () => <NumberLabel digits="50" />,
  'w.zestig': () => <NumberLabel digits="60" />,
  'w.negentig': () => <NumberLabel digits="90" />,
  'w.honderd': () => <NumberLabel digits="100" />,
  'w.duizend': () => <NumberLabel digits="1000" />,
} as Record<string, () => JSX.Element>;
