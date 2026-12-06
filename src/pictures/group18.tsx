import type { JSX } from 'react';
import { Arrow, CurveArrow, Ground, Move, PAL, Shade, Shine, Sparkle, Tick } from './kit';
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

export default {
  // "de ingang": the entrance — a building with its doors open and a big arrow going in
  'w.ingang': () => (
    <g>
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* The building, flat roof */}
      <Shade color={PAL.clayShade} opacity={1} at={[112, 70, 16, 50]}>
        <rect x="14" y="30" width="92" height="74" rx="3" fill={PAL.clay} />
      </Shade>
      <rect x="10" y="24" width="100" height="10" rx="3" fill={PAL.slate} />
      <rect x="20" y="42" width="14" height="14" rx="2" fill={PAL.ice} />
      <rect x="86" y="42" width="14" height="14" rx="2" fill={PAL.ice} />
      {/* The doorway: dark inside, glass doors slid open */}
      <rect x="38" y="52" width="44" height="52" rx="2" fill={PAL.slateDark} />
      <rect x="38" y="52" width="9" height="52" rx="1.5" fill={PAL.ice} />
      <rect x="73" y="52" width="9" height="52" rx="1.5" fill={PAL.ice} />
      {/* Awning over the door */}
      <rect x="32" y="44" width="56" height="9" rx="2.5" fill={PAL.yellow} />
      <rect x="74" y="44" width="14" height="9" rx="2.5" fill={PAL.yellowShade} />
      <Arrow from={[24, 96]} to={[62, 76]} color={PAL.sky} width={9} head={14} />
      <Shine d="M18 38V64" opacity={0.45} />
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

  // "de buddy": the colleague who shows you around — Bram, the old hand, puts his hand on the shoulder of
  // Jada, the new colleague; both pleased: he is her buddy.
  'w.buddy': () => (
    <g>
      <Bust who="jada" x={35} y={124} scale={0.58} expr="pleased" />
      {/* His flat hand on her shoulder, his arm from his own shoulder (6 December 2026) */}
      <Bust who="bram" x={86} y={122} scale={0.62} expr="pleased" flip reach={[{ side: 'l', pose: 'side', x: 58, y: 106, rotate: -96, scale: 0.46, mirror: true, elbow: [62, 121] }]} />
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
      <Bust who="bram" x={84} y={126} scale={0.56} expr="thinking" flip reach={[{ side: 'l', pose: 'hold', x: 70, y: 105, rotate: -2, scale: 0.5, elbow: [62, 127], hold: <>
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
      </> }]} />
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
      <Bust who="bram" x={60} y={116} scale={0.6} expr="pleased" bold />
    </g>
  ),
} as Record<string, () => JSX.Element>;
