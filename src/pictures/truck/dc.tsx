import type { JSX } from 'react';
import { Clock, CurveArrow, Ground, PAL, Shade, Shine } from '../kit';
import { Bust } from '../bust';

/**
 * "Bij het distributiecentrum" (l.truckdc, u.truck, 19 December 2026). Six pictures that stand side by
 * side in a choice, each with its own main shape: a clock with one blue hour (het tijdslot), a lorry
 * waiting before a closed dock under an hourglass (de wachttijd), the whole low hall under a red pin
 * (het afleveradres), the gatehouse with a person at the window and a closed barrier (de portier),
 * one blue dock door close up with its bumpers and lamp (de dockdeur), two empty pallets with two
 * arrows going round (de palletruil).
 */

const TINT = '#e3f5ff';

/** A wheel seen from the side (the wheel of "de vrachtwagen"). */
function Wheel({ cx, cy, r = 10 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.tyre} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill={PAL.mist} />
      <circle cx={cx} cy={cy} r={r * 0.2} fill={PAL.steel} />
    </g>
  );
}

/** A dock door in a wall: the blue sectional door with grooves and a row of small windows, `w` x `h` from (x, y). */
function DockDoor({ x, y, w, h, windows = true }: { x: number; y: number; w: number; h: number; windows?: boolean }) {
  const n = 4;
  const ph = h / n;
  return (
    <g>
      <Shade color={PAL.blueShade} opacity={1} at={[x + w * 1.08, y + h / 2, w * 0.24, h]}>
        <rect x={x} y={y} width={w} height={h} fill={PAL.blue} />
      </Shade>
      <path d={Array.from({ length: n - 1 }, (_, i) => `M${x} ${y + ph * (i + 1)}H${x + w}`).join('')} stroke={PAL.blueShade} strokeWidth={Math.max(1.4, h * 0.035)} />
      {windows && Array.from({ length: 4 }, (_, i) => (
        <rect key={i} x={x + w * (0.08 + i * 0.235)} y={y + ph * 1.25} width={w * 0.16} height={ph * 0.5} rx="1" fill={PAL.ice} />
      ))}
    </g>
  );
}

/** The map pin of "de locatie" (group50), its point at (x, y), `s` tall. */
function Pin({ x, y, s }: { x: number; y: number; s: number }) {
  const d = 'M60 52C52 42 45 34 45 26A15 15 0 0 1 75 26C75 34 68 42 60 52Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 41}) translate(-60 -52)`}>
      <path d={d} fill={PAL.redShade} transform="translate(1.5 2)" />
      <path d={d} fill={PAL.red} />
      <circle cx="60" cy="26" r="6" fill={PAL.white} />
    </g>
  );
}

/** The hourglass of "duren" (group20), standing still, its box 60 x 96 from (x, y), scaled. */
function Hourglass({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-30 -12)`}>
      <Shade color={PAL.ice} opacity={0.9} at={[84, 60, 10, 50]}>
        <path d="M38 22H82Q82 46 64 60Q82 74 82 98H38Q38 74 56 60Q38 46 38 22Z" fill={TINT} />
      </Shade>
      <path d="M50 46H70Q68 52 60 56Q52 52 50 46Z" fill={PAL.card} />
      <path d="M60 56V88" stroke={PAL.card} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M40 97Q43 76 60 74Q77 76 80 97Z" fill={PAL.card} />
      <path d="M67 78Q77 80 80 97H71Z" fill={PAL.cardShade} />
      <rect x="30" y="12" width="60" height="10" rx="2" fill={PAL.wood} />
      <rect x="30" y="98" width="60" height="10" rx="2" fill={PAL.wood} />
      <rect x="30" y="18" width="60" height="4" rx="1.5" fill={PAL.cardDark} />
      <rect x="30" y="104" width="60" height="4" rx="1.5" fill={PAL.cardDark} />
      <rect x="31" y="22" width="5" height="76" rx="2" fill={PAL.wood} />
      <rect x="84" y="22" width="5" height="76" rx="2" fill={PAL.cardDark} />
      <Shine d="M43 28Q44 40 51 47" width={3} opacity={0.8} />
    </g>
  );
}

/** The wooden pallet of "de pallet" (group4), its box 100 x 45 from (x, y), scaled by s. */
function Pallet({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-10 -46)`} strokeLinejoin="round">
      <path d="M94 60L110 46V76L94 90Z" fill={PAL.cardDark} stroke={PAL.cardDark} strokeWidth="2" />
      <path d="M10 60L26 46H110L94 60Z" fill={PAL.cardDark} stroke={PAL.cardDark} strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = 10 + i * 17.6;
        const b = a + 12;
        return <path key={i} d={`M${a} 60L${a + 16} 46H${b + 16}L${b} 60Z`} fill="#f0c48a" stroke="#f0c48a" strokeWidth="1.5" />;
      })}
      <rect x="10" y="60" width="84" height="9" rx="2" fill={PAL.card} />
      <rect x="10" y="68" width="84" height="15" fill={PAL.brown} opacity=".85" />
      {[10, 46, 82].map((bx) => <rect key={bx} x={bx} y="67" width="12" height="17" rx="1.5" fill={PAL.card} />)}
      <rect x="10" y="82" width="84" height="9" rx="2" fill={PAL.card} />
      <path d="M14 62.5H90M14 84.5H90" stroke="#f6d3a2" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** The gatehouse window with the gatekeeper in it (Henk, the cast's supervisor, in his navy jacket). */
function Gatehouse() {
  return (
    <g>
      {/* Behind the glass: the room, and Henk at the window */}
      <rect x="22" y="44" width="36" height="32" fill={TINT} />
      <Bust who="henk" x={40} y={84} scale={0.4} expr="pleased" bold />
      {/* The hut round the window (a hole in the wall), its roof and door */}
      <Shade color={PAL.paperShade} opacity={1} at={[70, 74, 10, 40]}>
        <path d="M14 104V36H66V104ZM22 44V76H58V44Z" fill={PAL.paper} fillRule="evenodd" />
      </Shade>
      <path d="M22 44H58V76H22Z" fill="none" stroke={PAL.slate} strokeWidth="2.4" />
      <rect x="18" y="76" width="44" height="4" rx="1" fill={PAL.steel} />
      <rect x="10" y="28" width="60" height="9" rx="1.5" fill={PAL.slate} />
      <rect x="10" y="34" width="60" height="3" fill={PAL.slateDark} />
      <rect x="14" y="88" width="52" height="5" fill={PAL.sky} />
    </g>
  );
}

export default {
  // "het tijdslot": the time slot — a clock with one hour (two to three) filled in blue, the hands at
  // the start of it; next to it the end of a hall with a blue dock door: your hour at the dock.
  'w.tijdslot': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={90} cy={105} rx={24} ry={3.5} />
      {/* The dock */}
      <Shade color={PAL.line} opacity={1} at={[116, 80, 8, 40]}>
        <rect x="72" y="56" width="40" height="48" rx="1" fill={PAL.mist} />
      </Shade>
      <rect x="70" y="52" width="44" height="6" rx="1" fill={PAL.slate} />
      <DockDoor x={79} y={64} w={26} h={24} windows={false} />
      <rect x="77" y="88" width="30" height="16" fill={PAL.paperShade} />
      <rect x="78" y="89" width="5" height="8" rx="1" fill={PAL.slateDark} />
      <rect x="101" y="89" width="5" height="8" rx="1" fill={PAL.slateDark} />
      {/* The clock with its hour */}
      <Clock
        cx={46}
        cy={48}
        r={36}
        hour={2}
        minute={0}
        face={<path d="M46 48L73.1 32.4A31.3 31.3 0 0 1 77.3 48Z" fill={PAL.sky} opacity=".7" />}
      />
    </g>
  ),

  // "de wachttijd": the waiting time — a lorry stands still before a closed dock door with a red
  // light over it; an hourglass above the lorry: you wait.
  'w.wachttijd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={64} cy={104} rx={50} ry={3.5} />
      {/* The end of the hall: a closed dock door, its red light on */}
      <Shade color={PAL.line} opacity={1} at={[40, 70, 4, 40]}>
        <rect x="6" y="34" width="32" height="70" rx="1" fill={PAL.mist} />
      </Shade>
      <DockDoor x={10} y={48} w={24} h={30} windows={false} />
      <rect x="8" y="78" width="28" height="26" fill={PAL.paperShade} />
      <rect x="15" y="37" width="14" height="8" rx="1.5" fill={PAL.slate} />
      <circle cx="22" cy="41" r="3" fill={PAL.red} />
      {/* The lorry, its back to the dock, waiting */}
      <g transform="translate(42 50) scale(0.66)">
        <rect x="0" y="56" width="104" height="7" rx="1.5" fill={PAL.slate} />
        <Shade color={PAL.steel} opacity={0.5} at={[34, 66, 50, 16]}>
          <rect x="0" y="0" width="70" height="58" rx="2" fill={PAL.paper} />
        </Shade>
        <rect x="0" y="32" width="70" height="8" fill={PAL.sky} />
        <rect x="0" y="37.5" width="70" height="2.5" fill={PAL.skyShade} />
        <Shade color={PAL.redShade} opacity={1} at={[108, 44, 12, 30]}>
          <path d="M74 60V20Q74 14 80 14H91Q96 14 98 19L106 36V60Z" fill={PAL.red} />
        </Shade>
        <path d="M80 20H90L97 36H80Z" fill={TINT} stroke={TINT} strokeWidth="2" />
        <rect x="100" y="45" width="6" height="7" rx="1.5" fill={PAL.yellow} />
        <Wheel cx={16} cy={66} />
        <Wheel cx={38} cy={66} />
        <Wheel cx={89} cy={66} />
      </g>
      <Hourglass x={74} y={6} s={0.42} />
    </g>
  ),

  // "het afleveradres": the delivery address — a long low distribution centre with a row of blue dock
  // doors, a big red location pin over it: this is where the load goes.
  'w.afleveradres': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={54} ry={3.5} />
      <Shade color={PAL.line} opacity={1} at={[120, 82, 14, 40]}>
        <rect x="8" y="58" width="104" height="46" rx="1" fill={PAL.mist} />
      </Shade>
      <rect x="6" y="54" width="108" height="7" rx="1" fill={PAL.slate} />
      <rect x="8" y="61" width="104" height="5" fill={PAL.sky} />
      {[14, 40, 66, 92].map((x) => (
        <g key={x}>
          <DockDoor x={x} y={71} w={16} h={18} windows={false} />
          <rect x={x - 2} y="89" width="20" height="15" fill={PAL.paperShade} />
          <rect x={x - 1.5} y="89.5" width="3.5" height="6" rx="1" fill={PAL.slateDark} />
          <rect x={x + 14} y="89.5" width="3.5" height="6" rx="1" fill={PAL.slateDark} />
        </g>
      ))}
      <Pin x={60} y={52} s={44} />
    </g>
  ),

  // "de portier": the gatekeeper — Henk at the window of a small white gatehouse, and next to it the
  // closed barrier, red and white across the way in.
  'w.portier': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={105} rx={52} ry={3.5} />
      {/* The barrier, closed */}
      <rect x="72" y="66" width="40" height="7" rx="1.5" fill={PAL.paper} />
      <path d="M80 66H87V73H80ZM94 66H101V73H94Z" fill={PAL.red} />
      <rect x="72" y="71" width="40" height="2.2" fill={PAL.paperShade} />
      <Shade color={PAL.yellowShade} opacity={1} at={[82, 86, 5, 30]}>
        <rect x="70" y="64" width="12" height="40" rx="1.5" fill={PAL.yellow} />
      </Shade>
      <circle cx="76" cy="69.5" r="3.2" fill={PAL.slateDark} />
      <Gatehouse />
    </g>
  ),

  // "de dockdeur": the dock door — close up: a big blue sectional door in the grey wall, at the
  // height of a lorry floor, the black rubber bumpers on both sides under it, the dock lamp on its arm
  // and the red-green light beside it.
  'w.dockdeur': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={54} ry={3} />
      {/* The wall with its cladding */}
      <Shade color={PAL.line} opacity={1} at={[124, 58, 14, 60]}>
        <rect x="8" y="12" width="104" height="94" rx="1" fill={PAL.mist} />
      </Shade>
      <path d="M17 12V106M103 12V106" stroke={PAL.paperShade} strokeWidth="1.6" />
      {/* The door in its frame */}
      <rect x="26" y="20" width="68" height="56" fill={PAL.steelDark} />
      <DockDoor x={29} y={22} w={62} h={54} />
      {/* The dock plate's edge and the concrete under it */}
      <rect x="26" y="76" width="68" height="5" fill={PAL.yellow} />
      <path d="M32 76L36 81M44 76L48 81M56 76L60 81M68 76L72 81M80 76L84 81" stroke={PAL.ink} strokeWidth="2.4" />
      <rect x="26" y="81" width="68" height="25" fill={PAL.paperShade} />
      {/* The bumpers */}
      <rect x="20" y="78" width="10" height="16" rx="1.5" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="1.2" />
      <rect x="90" y="78" width="10" height="16" rx="1.5" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="1.2" />
      {/* The red and green light */}
      <rect x="11" y="30" width="11" height="20" rx="1.5" fill={PAL.slate} />
      <circle cx="16.5" cy="35.5" r="3.2" fill={PAL.red} />
      <circle cx="16.5" cy="44.5" r="3.2" fill={PAL.okShade} />
      {/* The dock lamp on its arm */}
      <path d="M104 46V34L96 28" fill="none" stroke={PAL.slate} strokeWidth="3" />
      <path d="M90 22L101 26L97 34L87 29Z" fill={PAL.slate} />
      <path d="M88 29.5L96.5 34" stroke={PAL.yellowLight} strokeWidth="2.6" />
    </g>
  ),

  // "de palletruil": the pallet exchange — two empty wooden pallets, one high on the left and one low
  // on the right, two blue arrows going round between them: you give one, you get one.
  'w.palletruil': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={83} cy={105} rx={28} ry={3} />
      <Ground cx={37} cy={58} rx={28} ry={3} />
      <Pallet x={8} y={34} s={0.56} />
      <Pallet x={56} y={80} s={0.56} />
      <CurveArrow from={[74, 28]} to={[98, 70]} bend={-14} color={PAL.sky} width={7} head={12} />
      <CurveArrow from={[46, 100]} to={[20, 66]} bend={-14} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
