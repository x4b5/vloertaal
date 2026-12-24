import { Fingers } from './samen';
import type { JSX } from 'react';
import { Arrow, CurveArrow, Ground, Move, PAL, SKIN, Shade, Shine, Sparkle, Tick, limb } from './kit';
import { Vest } from './gear';
import { Bust } from './bust';

/**
 * Word pictures, group 18 (keyed by id): the first day (l.arrive: entrance, reception, canteen,
 * changing room, buddy, to find), instructions (l.task: the task, to finish, fast) and the temp
 * worker (l.agency). The words of one lesson are shown side by side in a choice, so each picture
 * has its own main shape and colour. See docs/tekenstijl.md and ./kit.tsx.
 */

/** A small factory: a body with a saw-tooth roof and a chimney, bottom-left (x, y), `w` wide. */
function Factory({ x, y, w, color, shade }: { x: number; y: number; w: number; color: string; shade: string }) {
  const h = w * 0.62;
  const t = w / 3;
  const roof = `M${x} ${y - h}L${x + t} ${y - h - 8}V${y - h}L${x + 2 * t} ${y - h - 8}V${y - h}L${x + w} ${y - h - 8}V${y}H${x}Z`;
  return (
    <g strokeLinejoin="round">
      <rect x={x + w - 9} y={y - h - 18} width="6" height="14" rx="1.5" fill={PAL.slate} />
      <Shade color={shade} opacity={1} at={[x + w + 4, y - h / 2, w * 0.28, h * 1.4]}>
        <path d={roof} fill={color} stroke={color} strokeWidth="1.5" />
      </Shade>
      <rect x={x + w * 0.38} y={y - h * 0.5} width={w * 0.24} height={h * 0.5} rx="1.5" fill={PAL.slateDark} />
    </g>
  );
}

/**
 * The building of "de ingang" and "de uitgang" (./group51.tsx): a clay front with a flat roof, two
 * windows and, in the middle, the open glass doors with the dark inside, an awning over them. The
 * front stands on the ground at y 98; the doorway is x 30–90, y 28–98. Both words use the same
 * building, so the only difference is which way the person goes (20 December 2026, drawing review).
 */
export function Entrance() {
  return (
    <g>
      <Ground cx={60} cy={99} rx={54} ry={4} />
      <Shade color={PAL.clayShade} opacity={1} at={[114, 56, 14, 50]}>
        <rect x="10" y="14" width="100" height="84" rx="3" fill={PAL.clay} />
      </Shade>
      <rect x="6" y="8" width="108" height="9" rx="2" fill={PAL.slate} />
      <rect x="15" y="30" width="10" height="14" rx="1.6" fill={PAL.ice} />
      <rect x="95" y="30" width="10" height="14" rx="1.6" fill={PAL.ice} />
      {/* The doorway: dark inside, the glass doors slid open */}
      <rect x="30" y="28" width="60" height="70" rx="1.6" fill={PAL.slateDark} />
      <rect x="30" y="28" width="7" height="70" rx="1.2" fill={PAL.ice} />
      <rect x="83" y="28" width="7" height="70" rx="1.2" fill={PAL.ice} />
      <rect x="26" y="21" width="68" height="8" rx="2" fill={PAL.yellow} />
      <rect x="82" y="21" width="12" height="8" rx="2" fill={PAL.yellowShade} />
      <Shine d="M13 22V56" opacity={0.45} />
    </g>
  );
}

/**
 * Bram seen from behind, as a whole figure (no face: the back of his hard hat, his neck and ears,
 * the back of his hi-vis vest with its silver braces and band), in the units of `Figure`: (x, y) is
 * the ground between his feet, about 104 tall at s = 1. `step` lifts one heel: he walks away from us.
 */
function BramFromBehind({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const [skin, skinShade] = SKIN.bram;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {/* Legs in navy work trousers with a light rim (the doorway behind is dark); the left heel up */}
      <path d={limb([-6, -46], [-7, -8], 10, 8)} fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="2.4" paintOrder="stroke" />
      <path d={limb([6, -46], [6.5, -3], 10, 8)} fill={PAL.navyShade} stroke={PAL.navyRim} strokeWidth="2.4" paintOrder="stroke" />
      <rect x="-12" y="-9" width="10" height="6" rx="1.2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      <rect x="1.5" y="-4" width="10" height="5" rx="1.2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" paintOrder="stroke" />
      {/* Arms hanging in blue sleeves, the hands below */}
      <path d={limb([-13, -73], [-17, -48], 8, 6.4)} fill={PAL.blue} />
      <path d={limb([13, -73], [17, -48], 8, 6.4)} fill={PAL.blueShade} />
      <path d={limb([-17, -49], [-18, -40], 5.6, 4.4)} fill={skin} />
      <path d={limb([17, -49], [18, -40], 5.6, 4.4)} fill={skinShade} />
      {/* The back of the vest, the shade side on the right */}
      <path d="M-12 -78H12Q15 -77 14.6 -73L12.4 -44H-12.4L-14.6 -73Q-15 -77 -12 -78Z" fill={PAL.orange} />
      <path d="M6 -78H12Q15 -77 14.6 -73L12.4 -44H6Z" fill={PAL.orangeShade} />
      <path d="M-7 -78V-46M7 -78V-46" stroke={PAL.silver} strokeWidth="3" />
      <rect x="-13.6" y="-58" width="27.2" height="3.6" fill={PAL.silver} />
      <rect x="-13.6" y="-55.2" width="27.2" height="1" fill={PAL.silverShade} />
      {/* Neck with the blue collar, ears, the back of his head and of the hard hat */}
      <rect x="-4.6" y="-88" width="9.2" height="11" rx="2" fill={skinShade} />
      <path d="M-8 -78Q0 -81 8 -78L7 -76Q0 -79 -7 -76Z" fill={PAL.blue} />
      <circle cx="-9.2" cy="-90" r="2.8" fill={skinShade} />
      <circle cx="9.2" cy="-90" r="2.8" fill={skinShade} />
      <path d="M-8.6 -93H8.6V-90Q8.6 -86 0 -86Q-8.6 -86 -8.6 -90Z" fill={PAL.brown} />
      <path d="M-12 -92C-12 -100 -7 -105 0 -105C7 -105 12 -100 12 -92Z" fill={PAL.yellow} />
      <path d="M5 -104C9 -102 12 -98 12 -92H8C8 -97 7 -101 5 -104Z" fill={PAL.yellowShade} />
      <rect x="-14" y="-93.6" width="28" height="3.4" rx="1.2" fill={PAL.yellowShade} />
    </g>
  );
}

export default {
  // "de ingang": the entrance — 20 December 2026, drawing review: Bram, seen from behind, walks in
  // through the open doors, into the dark; a big arrow at his side points into the building. "de
  // uitgang" (./group51.tsx) is the same building with Bram coming out, his face to us. Before,
  // both were a door with an arrow to the right and read alike.
  'w.ingang': () => (
    <g>
      <Entrance />
      <BramFromBehind x={52} y={96} s={0.62} />
      {/* The arrow goes up from in front of the door into the dark: in */}
      <Arrow from={[96, 112]} to={[72, 60]} color={PAL.sky} width={9} head={16} />
    </g>
  ),

  // "de receptie": the reception desk — a smiling receptionist behind a counter with a desk bell
  'w.receptie': () => (
    <g>
      <Bust who="amina" x={50} y={96} scale={0.66} expr="pleased" bold />
      {/* The counter: light top, wooden front */}
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <Shade color={PAL.cardShade} opacity={1} at={[116, 92, 16, 26]}>
        <rect x="8" y="80" width="104" height="25" rx="3" fill={PAL.card} />
      </Shade>
      <rect x="6" y="74" width="108" height="9" rx="3" fill={PAL.paperShade} />
      <rect x="6" y="72" width="108" height="8" rx="3" fill={PAL.white} />
      <path d="M20 90H52M20 97H44" stroke={PAL.cardShade} strokeWidth="2" strokeLinecap="round" />
      {/* Desk bell */}
      <rect x="78" y="67" width="28" height="6" rx="3" fill={PAL.slate} />
      <path d="M80 67A12 12 0 0 1 104 67Z" fill={PAL.yellow} />
      <path d="M96 56.4A12 12 0 0 1 104 67H96Z" fill={PAL.yellowShade} />
      <rect x="90" y="50" width="4" height="6" rx="1.5" fill={PAL.slate} />
      <Shine d="M85 63Q86 59.5 89.5 58" color={PAL.yellowShine} width={2.6} opacity={0.8} />
    </g>
  ),

  // "de kantine": the canteen — a table with a tray: a sandwich, an apple and a carton of milk
  'w.kantine': () => (
    <g>
      <Ground cx={60} cy={106} rx={48} ry={4} />
      {/* Table legs and top */}
      <rect x="20" y="76" width="7" height="30" rx="2" fill={PAL.slate} />
      <rect x="93" y="76" width="7" height="30" rx="2" fill={PAL.slateDark} />
      <rect x="8" y="72" width="104" height="9" rx="3" fill={PAL.wood} />
      <rect x="8" y="70" width="104" height="6" rx="3" fill={PAL.card} />
      {/* The tray */}
      <rect x="16" y="64" width="88" height="8" rx="3" fill={PAL.skyShade} />
      <rect x="16" y="62" width="88" height="7" rx="3" fill={PAL.sky} />
      {/* Sandwich: two slices with lettuce and cheese, standing on its side */}
      <path d="M22 62L42 32L60 62Z" fill={PAL.card} stroke={PAL.card} strokeWidth="4" strokeLinejoin="round" />
      <path d="M27 59L42 37L55 59Z" fill="#f6dcae" />
      <path d="M42 32L60 62H54L42 40Z" fill={PAL.cardShade} opacity=".7" />
      <path d="M30 56L44 36" stroke={PAL.leaf} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M34 59L47 40" stroke={PAL.red} strokeWidth="3.5" strokeLinecap="round" />
      {/* Apple */}
      <Shade color={PAL.redShade} opacity={1} at={[82, 54, 7, 12]}>
        <circle cx="72" cy="53" r="9.5" fill={PAL.red} />
      </Shade>
      <path d="M72 44Q73 40 76 38" fill="none" stroke={PAL.brown} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M74 41Q80 36 84 40Q79 44 74 41Z" fill={PAL.leaf} />
      <Shine d="M66 50Q67 47 69.5 46" width={2.4} opacity={0.7} />
      {/* Milk carton */}
      <path d="M86 40L90 33H100L104 40Z" fill={PAL.paperShade} />
      <Shade color={PAL.paperShade} opacity={1} at={[104, 50, 5, 20]}>
        <rect x="86" y="40" width="18" height="22" rx="1.5" fill={PAL.white} />
      </Shade>
      <rect x="86" y="46" width="18" height="7" fill={PAL.blueLight} />
    </g>
  ),

  // "de kleedkamer": the changing room — a coat and a hi-vis vest on hooks, a bench under them
  'w.kleedkamer': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      {/* Hook rail */}
      <rect x="10" y="16" width="100" height="8" rx="3" fill={PAL.wood} />
      <rect x="10" y="21" width="100" height="3" rx="1.5" fill={PAL.cardDark} />
      <path d="M38 22V30M84 22V30" stroke={PAL.steel} strokeWidth="3.4" strokeLinecap="round" />
      {/* Green fleece jacket: body, sleeves, collar, zip */}
      <path d="M22 34Q24 29 32 28H44Q52 29 54 34L58 70H50L49 48V78H27V48L26 70H18Z" fill={PAL.green} stroke={PAL.green} strokeWidth="2" strokeLinejoin="round" />
      <path d="M49 48V78H44V30Q52 31 54 34L58 70H50Z" fill={PAL.greenShade} opacity=".6" />
      <path d="M32 28L38 36L44 28" fill="none" stroke={PAL.greenShade} strokeWidth="3" strokeLinejoin="round" />
      <path d="M38 36V76" stroke={PAL.lime} strokeWidth="2" />
      {/* Hi-vis vest */}
      <Vest x={84} y={30} s={0.5} />
      {/* Bench */}
      <rect x="14" y="94" width="6" height="12" rx="2" fill={PAL.cardDark} />
      <rect x="100" y="94" width="6" height="12" rx="2" fill={PAL.cardDark} />
      <rect x="8" y="88" width="104" height="8" rx="3" fill={PAL.card} />
      <rect x="8" y="93" width="104" height="3" rx="1.5" fill={PAL.cardShade} />
    </g>
  ),

  // "de buddy": the colleague who shows you around — 20 December 2026, drawing review: Amina, the old
  // hand, rests her flat hand on the shoulder of Jada, the new colleague; both pleased, close together:
  // the two of them belong together. Two women: before, Bram laid his hand across Jada's chest, which
  // is improper for many learners (a man's hand on a woman's chest) and was no real gesture either.
  'w.buddy': () => (
    <g>
      {/* Her arm round Jada: behind her back, the fingers on the far shoulder */}
      <Bust who="amina" x={84} y={122} scale={0.72} expr="pleased" flip reach={[{ side: 'l', pose: 'side', x: 24, y: 106, scale: 0.4, mirror: true, elbow: [44, 107] }]} />
      <Bust who="jada" x={33} y={122} scale={0.66} expr="pleased" />
      <Fingers x={12.6} y={102} turn={-24} skin={SKIN.amina} />
    </g>
  ),

  // "vinden": to find — Bram holds up the key he was looking for, glad (joy), with sparkles round it.
  // On the intro card his hand comes up with the key, then the sparkles show (once: it is found once).
  'w.vinden': () => (
    <g>
      {/* The key, between finger and thumb; his arm from the shoulder brings it up (6 December 2026) */}
      <Bust who="bram" x={40} y={124} scale={0.66} expr="joy" reach={[{ side: 'r', pose: 'pinch', x: 88, y: 94, rotate: -8, scale: 0.62, elbow: [86, 120], move: { kind: 'turn', turn: 30, once: true }, hold: (
        <g transform="translate(90 68) rotate(28)">
          <circle cx="0" cy="0" r="8" fill="none" stroke={PAL.brass} strokeWidth="5" />
          <path d="M0 -9V-36M0 -30H7M0 -24H5" stroke={PAL.brass} strokeWidth="5" strokeLinecap="round" />
        </g>
      ) }]} />
      <Move kind="show">
        <Sparkle x={70} y={26} r={7} />
        <Sparkle x={110} y={22} r={6} />
        <Sparkle x={112} y={56} r={5} />
      </Move>
    </g>
  ),

  // "de taak": the task — Bram holds up a clipboard with one job on it: this box onto the shelf (a box,
  // an arrow, a shelf), with an empty box to tick when it is done.
  'w.taak': () => (
    <g>
      {/* The clipboard and its one job, his hand round its corner, the arm from the shoulder (6 December 2026) */}
      <Bust who="bram" x={90} y={124} scale={0.6} expr="thinking" flip reach={[{ side: 'l', mirror: true, pose: 'pinch', x: 64, y: 108, rotate: -14, scale: 0.5, elbow: [62, 128], keep: true, hold: <g transform="translate(-4 4)">
        <rect x="10" y="12" width="64" height="82" rx="2" fill={PAL.woodShade} transform="translate(2 3)" />
        <rect x="10" y="12" width="64" height="82" rx="2" fill={PAL.wood} />
        <rect x="14" y="18" width="56" height="72" rx="1" fill={PAL.paper} />
        <rect x="32" y="7" width="20" height="9" rx="1.5" fill={PAL.steel} />
        <rect x="18" y="34" width="16" height="14" rx="1" fill={PAL.card} />
        <rect x="18" y="34" width="16" height="4" fill={PAL.cardShade} />
        <Arrow from={[37, 41]} to={[50, 41]} color={PAL.sky} width={4} head={7} />
        <path d="M54 30V52M54 40H67M54 51H67M67 30V52" stroke={PAL.steelDark} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="22" y="64" width="14" height="14" rx="1.5" fill={PAL.white} stroke={PAL.line} strokeWidth="2.4" />
        <path d="M42 71H62" stroke={PAL.line} strokeWidth="3" strokeLinecap="round" />
      </g> }]} />
    </g>
  ),

  // "afmaken": to finish — a progress bar filled to the end, with a big tick
  'w.afmaken': () => (
    <g>
      <rect x="10" y="50" width="88" height="24" rx="12" fill={PAL.mist} transform="translate(0 3.5)" />
      <rect x="10" y="50" width="88" height="24" rx="12" fill={PAL.paperShade} />
      <rect x="14" y="54" width="80" height="16" rx="8" fill={PAL.orange} />
      <rect x="14" y="62" width="80" height="8" rx="4" fill={PAL.orangeShade} opacity=".7" />
      <path d="M20 58H50" stroke={PAL.orangeLight} strokeWidth="3" strokeLinecap="round" />
      <Tick x={92} y={62} r={20} />
      <Sparkle x={86} y={28} r={7} />
      <Sparkle x={104} y={38} r={4.5} />
    </g>
  ),

  // "bijna": almost — the bar of "afmaken", filled nearly to the end: a piece is still empty, and
  // there is no tick. A moving picture (`picture: 'motion'`, docs/tekenstijl.md "Beweging"): on
  // the intro card the bar fills, slows down and stops just before the end. Standing still it
  // could pass for "afmaken", so it is only on the intro card.
  // On the intro card it plays once and slowly (it happens once: the bar fills and stops).
  'w.bijna': () => (
    <g>
      <rect x="10" y="48" width="100" height="24" rx="12" fill={PAL.mist} transform="translate(0 3.5)" />
      <rect x="10" y="48" width="100" height="24" rx="12" fill={PAL.paperShade} />
      <Move kind="grow" grow={0.12} once>
        <rect x="14" y="52" width="78" height="16" rx="8" fill={PAL.orange} />
        <rect x="14" y="60" width="78" height="8" rx="4" fill={PAL.orangeShade} opacity=".7" />
        <path d="M20 56H50" stroke={PAL.orangeLight} strokeWidth="3" strokeLinecap="round" />
      </Move>
    </g>
  ),

  // "snel": fast — a running shoe with speed lines behind it. On the intro card (docs/tekenstijl.md
  // "Beweging") it shoots in from the left in half a second: the same slide as the snail of
  // "langzaam", four times faster.
  'w.snel': () => (
    <g>
      <Ground cx={66} cy={98} rx={36} ry={4} />
      <Move kind="fast" dx={-40}>
        <path d="M10 52H34M6 66H30M14 80H36" stroke={PAL.line} strokeWidth="5" strokeLinecap="round" />
        {/* Sole */}
        <path d="M38 82H102Q110 82 108 88Q106 94 98 94H44Q36 94 36 88Z" fill={PAL.paperShade} />
        <path d="M38 82H102Q110 82 108 86H37Z" fill={PAL.white} />
        {/* Upper */}
        <Shade color={PAL.skyShade} opacity={1} at={[110, 70, 16, 30]}>
          <path d="M38 82V52Q38 46 44 46H56Q62 46 64 52L70 62Q86 66 98 70Q106 74 104 82Z" fill={PAL.sky} />
        </Shade>
        <path d="M38 50H52Q56 50 56 46" fill="none" stroke={PAL.skyShade} strokeWidth="3" strokeLinecap="round" />
        <path d="M62 58L70 54M67 64L75 60M72 68L80 64" stroke={PAL.white} strokeWidth="3" strokeLinecap="round" />
        <path d="M86 74Q96 74 103 80" fill="none" stroke={PAL.ice} strokeWidth="3" strokeLinecap="round" />
        <path d="M42 58V76" stroke={PAL.yellow} strokeWidth="4" strokeLinecap="round" />
        <Shine d="M44 52Q46 50 50 50" width={3} opacity={0.7} />
      </Move>
    </g>
  ),

  // "de uitzendkracht": the temp worker — a worker under an arrow from one company to the next
  'w.uitzendkracht': () => (
    <g>
      <Factory x={8} y={46} w={30} color={PAL.blue} shade={PAL.blueShade} />
      <Factory x={82} y={46} w={30} color={PAL.green} shade={PAL.greenShade} />
      <CurveArrow from={[30, 22]} to={[90, 22]} bend={12} color={PAL.orange} width={6} head={11} />
      <Bust who="bram" x={60} y={122} scale={0.78} expr="pleased" bold />
    </g>
  ),
} as Record<string, () => JSX.Element>;
