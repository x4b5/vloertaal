import type { JSX } from 'react';
import { Calendar, Cross, ExclaimMark } from '../kitMeer';
import { Ground, PAL, Shade, Shine } from '../kit';

/**
 * "Weerwaarschuwingen" (l.weatheralert, u.weather, 19 December 2026). The three that can stand in a
 * choice are told apart by their thing: a TV (het weerbericht), a phone (de weerapp, not the tiles
 * of "de app"), a warning triangle under a storm cloud (de waarschuwing, not the bare sign of "pas
 * op"). The memory pictures: code oranje is the yellow-orange-red scale with orange lit; doorgaan
 * and afgelast are one pair, the planned day on the calendar under a rain cloud with a blue "go on"
 * badge or the slate cross.
 */

/** The cloud of "het weer" (74 × 40 in its own box), placed in the box x, y, w, h. */
const CLOUD = 'M38 84Q24 84 24 72Q24 60 38 60Q40 44 58 44Q74 44 78 56Q96 54 98 70Q98 84 84 84Z';
function Cloud({ x, y, w, h, fill, shade, depth, shine = PAL.white }: {
  x: number; y: number; w: number; h: number; fill: string; shade: string; depth: string; shine?: string;
}) {
  const sx = w / 74;
  const sy = h / 40;
  return (
    <g transform={`translate(${x - 24 * sx} ${y - 44 * sy}) scale(${sx} ${sy})`}>
      <path d={CLOUD} fill={depth} transform="translate(0 3)" />
      <Shade color={shade} opacity={1} at={[104, 76, 22, 30]}>
        <path d={CLOUD} fill={fill} />
      </Shade>
      <Shine d="M32 68Q34 63 40 62" width={3} opacity={0.6} color={shine} />
    </g>
  );
}

/** A small sun with eight rays, centred on (cx, cy). */
function Sun({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <g stroke={PAL.orange} strokeWidth={Math.max(2, r * 0.28)} strokeLinecap="round">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <path key={i} d={`M${cx + Math.cos(a) * r * 1.35} ${cy + Math.sin(a) * r * 1.35}L${cx + Math.cos(a) * r * 1.7} ${cy + Math.sin(a) * r * 1.7}`} />;
        })}
      </g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
    </g>
  );
}

/** The dark rain cloud the warnings are about, with three streaks of rain under it. */
function RainCloud({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <g stroke={PAL.sky} strokeWidth="3.2" strokeLinecap="round">
        {[0.25, 0.5, 0.75].map((f, i) => (
          <path key={f} d={`M${x + w * f + 2} ${y + h + 6 + (i % 2) * 4}l-2.4 10`} />
        ))}
      </g>
      <Cloud x={x} y={y} w={w} h={h} fill="#6c7a86" shade={PAL.steelDark} depth={PAL.slate} shine={PAL.mist} />
    </g>
  );
}

/** The template of doorgaan / afgelast: the planned day on the calendar, a rain cloud over it. */
function PlannedDay({ children }: { children: JSX.Element }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Calendar x={12} y={30} w={70} h={72} mark={6} />
      <RainCloud x={64} y={6} w={46} h={24} />
      {children}
    </g>
  );
}

export default {
  // "het weerbericht": the weather forecast — a TV on its foot showing the weather map: green land
  // by a blue sea, a sun on one part and a rain cloud on the other.
  'w.weerbericht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={106} rx={30} ry={3.5} />
      <path d="M50 88H70L76 104H44Z" fill={PAL.steelDark} />
      <rect x="10.5" y="19" width="104" height="72" rx="3" fill={PAL.slateDark} />
      <rect x="8" y="16" width="104" height="72" rx="3" fill={PAL.slate} stroke={PAL.steel} strokeWidth="2.4" paintOrder="stroke" />
      {/* The map: sea, land and the weather on it */}
      <rect x="14" y="22" width="92" height="60" rx="1.5" fill={PAL.blueLight} />
      <path d="M40 82L44 70Q36 62 42 54Q44 44 54 40Q58 30 70 28Q78 22 88 22H106V82Z" fill={PAL.leaf} />
      <path d="M90 22H106V82H74Q86 70 88 56Q92 40 90 22Z" fill={PAL.leafShade} opacity=".35" />
      <Sun cx={86} cy={40} r={8} />
      <g stroke={PAL.sky} strokeWidth="2.8">
        <path d="M54 68l-2 6M62 70l-2 6M70 68l-2 6" />
      </g>
      <Cloud x={44} y={48} w={34} h={18} fill={PAL.white} shade={PAL.paperShade} depth={PAL.mist} shine={PAL.ice} />
      <Shine d="M18 30V44" width={2.4} opacity={0.5} />
    </g>
  ),

  // "de weerapp": the weather app — a phone with the weather on its screen: a big sun half behind a
  // cloud, and under it the forecast as three rows, each a small weather icon and a bar (no numbers).
  'w.weerapp': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="32.5" y="9" width="60" height="104" rx="8" fill={PAL.slateDark} />
      <rect x="30" y="6" width="60" height="104" rx="8" fill={PAL.slate} stroke={PAL.steel} strokeWidth="2.4" paintOrder="stroke" />
      <rect x="34" y="13" width="52" height="90" rx="4" fill={PAL.sky} />
      <rect x="54" y="8.4" width="12" height="2.4" rx="1" fill={PAL.slateDark} />
      {/* Now: the sun behind a cloud */}
      <Sun cx={52} cy={32} r={9} />
      <Cloud x={48} y={30} w={32} h={17} fill={PAL.white} shade={PAL.paperShade} depth={PAL.mist} shine={PAL.ice} />
      {/* The forecast: three rows */}
      {[0, 1, 2].map((i) => {
        const y = 58 + i * 15;
        return (
          <g key={i}>
            <rect x="38" y={y} width="44" height="12" rx="2" fill={PAL.white} opacity=".22" />
            <path d={`M56 ${y + 6}H${[76, 70, 74][i]}`} stroke={PAL.white} strokeWidth="3" opacity=".85" />
          </g>
        );
      })}
      <circle cx="46" cy="64" r="4" fill={PAL.yellow} />
      <path d="M41.5 83Q41.5 79.5 45 79.5Q46 76.5 49 76.5Q52.5 76.5 52.5 80.5Q52.5 83 50 83Z" fill={PAL.white} />
      <path d="M46 89Q49.5 93 49.5 95.2A3.5 3.5 0 0 1 42.5 95.2Q42.5 93 46 89Z" fill={PAL.ice} />
    </g>
  ),

  // "de waarschuwing": the warning — the yellow warning triangle with its exclamation mark (as "pas
  // op"), and behind it, top right, the dark rain cloud the warning is about.
  'w.waarschuwing': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <RainCloud x={62} y={8} w={50} h={26} />
      <g transform="translate(-2 30) scale(0.86)">
        <path d="M60 17L105 97H15Z" fill={PAL.yellowDark} stroke={PAL.yellowDark} strokeWidth="16" transform="translate(0 3.5)" />
        <path d="M60 17L105 97H15Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="16" />
        <path d="M60 17L105 97H15Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="9" />
        <path d="M60 30L94 91H26Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="4" />
        <path d="M77 60L94 91H60Z" fill={PAL.yellowShade} opacity=".55" />
        <path d="M56 50H64L62 74H58Z" fill={PAL.ink} stroke={PAL.ink} strokeWidth="2" />
        <circle cx="60" cy="82" r="4.4" fill={PAL.ink} />
        <Shine d="M46 42L36 60" color={PAL.yellowShine} width={4} opacity={0.9} />
      </g>
    </g>
  ),

  // "code oranje": code orange (a warning for dangerous weather) — the warning scale of the weather
  // service, yellow, orange and red, with a pointer on orange; above it a big orange badge with a
  // white exclamation mark, glowing, and a dark rain cloud behind it.
  'w.codeoranje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <RainCloud x={74} y={6} w={38} h={20} />
      <circle cx="56" cy="48" r="36" fill={PAL.orange} opacity=".2" />
      <circle cx="56" cy="51" r="28" fill={PAL.orangeShade} />
      <circle cx="56" cy="48" r="28" fill={PAL.orange} />
      <ExclaimMark x={56} y={48} size={38} color={PAL.white} />
      <Shine d="M36 40A21 21 0 0 1 46 28" width={3} opacity={0.5} />
      {/* The scale */}
      <path d="M56 92L49 84H63Z" fill={PAL.slate} stroke={PAL.steel} strokeWidth="2.6" paintOrder="stroke" />
      <rect x="12" y="98" width="32" height="10" rx="1.5" fill={PAL.yellow} />
      <rect x="44" y="96" width="32" height="14" rx="1.5" fill={PAL.orange} />
      <rect x="76" y="98" width="32" height="10" rx="1.5" fill={PAL.red} />
    </g>
  ),

  // "doorgaan": to go ahead (it still happens) — the planned day on the calendar under a rain cloud,
  // with a blue badge and a white "play" triangle: it goes on all the same. (A pair with "afgelast".)
  'w.doorgaan': () => (
    <PlannedDay>
      <g>
        <circle cx="88" cy="88" r="20" fill={PAL.blueShade} />
        <circle cx="88" cy="86" r="20" fill={PAL.blue} />
        <path d="M82 76L98 86L82 96Z" fill={PAL.white} stroke={PAL.white} strokeWidth="3" />
        <Shine d="M74.8 79.6A14.8 14.8 0 0 1 82.4 71.2" width={2.4} opacity={0.45} />
      </g>
    </PlannedDay>
  ),

  // "afgelast": cancelled (it does not happen) — the same planned day under the rain cloud, with the
  // slate cross badge: it does not happen. (A pair with "doorgaan".)
  'w.afgelast': () => (
    <PlannedDay>
      <Cross x={88} y={86} r={20} />
    </PlannedDay>
  ),
} as Record<string, () => JSX.Element>;
