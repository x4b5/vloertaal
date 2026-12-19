import type { JSX } from 'react';
import { CastHead } from '../../components/Characters';
import { Ground, PAL, Shade, Shine, Sparkle } from '../kit';

/**
 * Word pictures of "Driving and rest times" (u.truck, l.drive): de tachograaf, de chauffeurskaart,
 * de rustplaats, overnachten and de rit ("de rijtijd" has no picture). All still. Five different
 * main shapes: the black box in the dashboard with a card in it, the blue card itself, two lorry
 * fronts under a tree, the cab at night under the moon, and the winding road to a pin.
 */

/** A wheel seen from the side (the wheel of "de vrachtwagen", ./group50.tsx). */
function Wheel({ cx, cy, r = 10 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.slateDark} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill={PAL.mist} />
      <circle cx={cx} cy={cy} r={r * 0.2} fill={PAL.steel} />
    </g>
  );
}

/** A map pin, its point at (x, y), `s` tall (the pin of "de locatie", ./group50.tsx). */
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

/** A small lorry symbol (cab right, box left) as one flat shape in `color`, its wheels cut out in `bg`; 26 x 14 at (x, y). */
function LorrySymbol({ x, y, k = 1, color, bg }: { x: number; y: number; k?: number; color: string; bg: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x="0" y="0" width="17" height="10" rx="0.8" fill={color} />
      <path d="M18.5 10V3H23L26 6.5V10Z" fill={color} />
      <circle cx="5" cy="11.5" r="2.6" fill={color} stroke={bg} strokeWidth="1.2" />
      <circle cx="21.5" cy="11.5" r="2.6" fill={color} stroke={bg} strokeWidth="1.2" />
    </g>
  );
}

/** The front of a lorry cab seen head on, the trailer's top behind it; bottom middle at (x, y), 30 wide. */
function CabFront({ x, y, body, shade }: { x: number; y: number; body: string; shade: string }) {
  const l = x - 15;
  return (
    <g>
      {/* The trailer behind, higher than the cab */}
      <rect x={l - 1} y={y - 60} width="32" height="14" rx="1.5" fill={PAL.mist} />
      <rect x={l + 23} y={y - 60} width="8" height="14" rx="1" fill={PAL.steel} opacity=".7" />
      {/* The wheels under the cab */}
      <rect x={l + 1} y={y - 8} width="7" height="10" rx="1.5" fill={PAL.tyre} />
      <rect x={l + 22} y={y - 8} width="7" height="10" rx="1.5" fill={PAL.tyre} />
      <Shade color={shade} opacity={1} at={[x + 18, y - 24, 6, 30]}>
        <path d={`M${l} ${y - 4}V${y - 46}Q${l} ${y - 50} ${l + 4} ${y - 50}H${l + 26}Q${l + 30} ${y - 50} ${l + 30} ${y - 46}V${y - 4}Z`} fill={body} />
      </Shade>
      {/* The windscreen, the grille, the lights and the bumper */}
      <rect x={l + 3} y={y - 45} width="24" height="15" rx="1.5" fill={PAL.ice} />
      <path d={`M${l + 6} ${y - 42}L${l + 12} ${y - 33}`} stroke={PAL.white} strokeWidth="2" opacity=".7" />
      <rect x={l + 8} y={y - 25} width="14" height="10" rx="1" fill={PAL.slate} />
      <path d={`M${l + 10} ${y - 22}H${l + 20}M${l + 10} ${y - 18}H${l + 20}`} stroke={PAL.steelDark} strokeWidth="1.4" />
      <rect x={l + 2} y={y - 14} width="6" height="4" rx="1" fill={PAL.yellowLight} />
      <rect x={l + 22} y={y - 14} width="6" height="4" rx="1" fill={PAL.yellowLight} />
      <rect x={l - 1} y={y - 8} width="32" height="5" rx="1.5" fill={PAL.slate} />
    </g>
  );
}

export default {
  // "de tachograaf": the tachograph — the box in the dashboard: a dark front with a small green
  // display (bars, no digits), a row of buttons, two card slots, and the driver's blue card half in
  // the right-hand slot, sticking out towards us.
  'w.tachograaf': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The dashboard round it */}
      <path d="M6 34Q60 22 114 34V98H6Z" fill={PAL.paperShade} />
      <path d="M6 88H114V98H6Z" fill={PAL.mist} />
      {/* The tachograph */}
      <rect x="14" y="40" width="92" height="40" rx="2" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="2.4" paintOrder="stroke" />
      <rect x="14" y="40" width="92" height="5" rx="2" fill={PAL.steelDark} />
      {/* The display */}
      <rect x="20" y="50" width="38" height="14" rx="1.5" fill={PAL.lime} />
      <path d="M24 55H34M38 55H46M24 59.6H30M34 59.6H52" stroke={PAL.greenShade} strokeWidth="2.2" />
      {/* The buttons */}
      {[20, 30, 40, 50].map((bx) => <rect key={bx} x={bx} y="69" width="7" height="5" rx="1" fill={PAL.steel} />)}
      {/* The two card slots */}
      <rect x="66" y="51" width="34" height="3.6" rx="1" fill={PAL.slateDark} />
      <rect x="66" y="66" width="34" height="3.6" rx="1" fill={PAL.slateDark} />
      <path d="M66 57H100M66 72H100" stroke={PAL.steelDark} strokeWidth="1.4" />
      {/* The card, half in the lower slot, coming out towards us */}
      <path d="M68 68H98L104 100H62Z" fill={PAL.blueShade} />
      <path d="M68 68H98L103 97H63Z" fill={PAL.blue} />
      <rect x="71" y="80" width="11" height="9" rx="1.5" fill={PAL.brass} />
      <path d="M71 84.5H82M76.5 80V89" stroke={PAL.yellowDark} strokeWidth="1.2" />
      <Shine d="M70 72H80" width={2.4} opacity={0.5} />
    </g>
  ),

  // "de chauffeurskaart": the driver card — a blue card the size of a bank card (EU blue, a ring of
  // yellow stars without letters), with a gold chip, a white lorry symbol and the driver's photo
  // (not the orange staff card of "het pasje").
  'w.chauffeurskaart': () => {
    const stars = Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return [29 + Math.cos(a) * 9, 41 + Math.sin(a) * 9];
    });
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <g transform="rotate(-6 60 60)">
          <rect x="10" y="32" width="100" height="62" rx="4" fill={PAL.blueShade} />
          <Shade color={PAL.blueShade} opacity={1} at={[118, 60, 14, 50]}>
            <rect x="10" y="28" width="100" height="62" rx="4" fill={PAL.blue} />
          </Shade>
          {/* The ring of stars */}
          {stars.map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r="1.9" fill={PAL.yellow} />)}
          {/* The chip */}
          <rect x="20" y="60" width="17" height="14" rx="2" fill={PAL.brass} />
          <path d="M20 67H37M28.5 60V74M24 60V64M33 70V74" stroke={PAL.yellowDark} strokeWidth="1.3" />
          {/* The lorry symbol */}
          <LorrySymbol x={44} y={48} k={1.15} color={PAL.white} bg={PAL.blue} />
          {/* The photo */}
          <rect x="78" y="40" width="24" height="30" rx="1.5" fill="#e3f5ff" />
          <g transform="translate(78 40) scale(0.226) translate(-7 2)">
            <CastHead who="jada" expr="neutral" />
          </g>
          {/* A line below the symbol (the holder's details, no letters) */}
          <path d="M44 72H70M44 78H62" stroke={PAL.blueLight} strokeWidth="2.4" />
        </g>
      </g>
    );
  },

  // "de rustplaats": the rest area — two lorries parked side by side, seen head on, on the asphalt of
  // a motorway rest stop; a tree on the left with a picnic table under it ("de parkeerplaats" is one
  // red car from behind between white lines).
  'w.rustplaats': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The asphalt */}
      <path d="M6 106L12 88H112L116 106Z" fill={PAL.steel} />
      <path d="M48 106L50 88M82 106L82 88" stroke={PAL.mist} strokeWidth="2.4" />
      {/* The tree */}
      <rect x="24" y="56" width="7" height="38" rx="1.5" fill={PAL.brown} />
      <circle cx="27" cy="40" r="18" fill={PAL.green} />
      <circle cx="38" cy="48" r="11" fill={PAL.greenShade} />
      <circle cx="18" cy="50" r="10" fill={PAL.green} />
      <Shine d="M15 34Q19 26 27 24" color={PAL.lime} width={3} opacity={0.6} />
      {/* The picnic table: top, benches, legs */}
      <path d="M14 100L18 92M40 100L36 92" stroke={PAL.woodShade} strokeWidth="2.6" />
      <rect x="10" y="94" width="36" height="3.4" rx="1" fill={PAL.woodShade} />
      <rect x="12" y="86" width="32" height="5" rx="1" fill={PAL.wood} />
      {/* Two lorries parked side by side */}
      <CabFront x={66} y={102} body={PAL.red} shade={PAL.redShade} />
      <CabFront x={99} y={102} body={PAL.blue} shade={PAL.blueShade} />
    </g>
  ),

  // "overnachten": to stay the night — a lorry cab side on at night under the moon: the curtain is
  // drawn across the door window, and through the lit window of the sleeper part the bunk shows,
  // with its pillow and blanket.
  'w.overnachten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={105} rx={52} ry={3.5} />
      {/* The moon and two stars */}
      <path d="M98 6A13 13 0 1 0 110 26A10 10 0 1 1 98 6Z" fill={PAL.yellow} />
      <Sparkle x={80} y={12} r={4.5} />
      <Sparkle x={64} y={14} r={3.2} />
      {/* The front of the trailer behind the cab */}
      <Shade color={PAL.steel} opacity={0.5} at={[40, 60, 8, 40]}>
        <rect x="6" y="22" width="40" height="60" rx="2" fill={PAL.mist} />
      </Shade>
      <path d="M22 26V76" stroke={PAL.steel} strokeWidth="1.6" opacity=".7" />
      <rect x="6" y="82" width="44" height="6" rx="1.5" fill={PAL.slate} />
      <Wheel cx={18} cy={94} r={10} />
      {/* The cab, its roof spoiler */}
      <path d="M50 36L55 26H88L93 36Z" fill={PAL.blueShade} />
      <Shade color={PAL.blueShade} opacity={1} at={[112, 76, 12, 36]}>
        <path d="M42 94V42Q42 36 48 36H92Q97 36 99 41L106 66V94Z" fill={PAL.blue} />
      </Shade>
      <rect x="42" y="86" width="64" height="8" fill={PAL.blueShade} />
      {/* The sleeper window, lit: the bunk with its pillow and blanket, the curtain pushed aside */}
      <rect x="47" y="43" width="25" height="26" rx="1.5" fill={PAL.yellowLight} />
      <rect x="47" y="61" width="25" height="8" fill={PAL.woodShade} />
      <rect x="51" y="54" width="10" height="7" rx="2" fill={PAL.white} />
      <path d="M59 61V57Q59 54 62 54H72V61Z" fill={PAL.blueLight} />
      <path d="M47 43H52V69H47Z" fill={PAL.purple} />
      <path d="M49.5 45V67" stroke={PAL.purpleShade} strokeWidth="1.3" />
      {/* The door, its window with the curtain drawn */}
      <path d="M76 40V86" stroke={PAL.blueShade} strokeWidth="1.6" />
      <path d="M79 43H95L100 63H79Z" fill={PAL.purple} />
      <path d="M84 44V62M89 44V62M94 44V62" stroke={PAL.purpleShade} strokeWidth="1.4" />
      <rect x="79" y="70" width="8" height="3" rx="1" fill={PAL.blueShade} />
      {/* The step and the headlight */}
      <rect x="78" y="88" width="10" height="3" rx="1" fill={PAL.slate} />
      <rect x="100" y="76" width="6" height="6" rx="1.5" fill={PAL.yellowLight} />
      <Wheel cx={56} cy={95} r={10} />
      <Wheel cx={94} cy={95} r={10} />
      <Shine d="M46 40H62" width={2.6} opacity={0.5} />
    </g>
  ),

  // "de rit": the trip — a winding road from the warehouse at the bottom left to a red pin at the
  // top right, a small lorry on its way along it.
  'w.rit': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The road, its edge, its centre line */}
      <path d="M30 92Q66 96 60 70Q54 48 86 48" fill="none" stroke={PAL.steel} strokeWidth="16" />
      <path d="M30 92Q66 96 60 70Q54 48 86 48" fill="none" stroke={PAL.slate} strokeWidth="12" />
      <path d="M30 92Q66 96 60 70Q54 48 86 48" fill="none" stroke={PAL.paper} strokeWidth="1.8" strokeDasharray="4 4" />
      {/* The warehouse: a low hall with a sloping roof and a dock door */}
      <path d="M8 104V74L36 66V104Z" fill={PAL.mist} />
      <path d="M6 75L37 66V71L6 79Z" fill={PAL.slate} />
      <rect x="14" y="86" width="14" height="18" rx="1" fill={PAL.steel} />
      <path d="M14 91H28M14 96H28M14 101H28" stroke={PAL.steelDark} strokeWidth="1.3" />
      <path d="M8 104H36" stroke={PAL.steelDark} strokeWidth="2" />
      {/* The destination */}
      <Pin x={92} y={48} s={40} />
      {/* The lorry on its way */}
      <g transform="translate(46 63)">
        <rect x="0" y="0" width="20" height="11" rx="1" fill={PAL.paper} />
        <rect x="0" y="8" width="20" height="3" fill={PAL.sky} />
        <path d="M21 13V3.5Q21 2 22.5 2H25.5Q27 2 27.8 3.5L30 8V13Z" fill={PAL.red} />
        <path d="M23 4H25.6L27.4 7.6H23Z" fill={PAL.ice} />
        <rect x="0" y="11" width="30" height="3" rx="1" fill={PAL.slateDark} />
        <circle cx="5" cy="15" r="3" fill={PAL.slateDark} />
        <circle cx="25" cy="15" r="3" fill={PAL.slateDark} />
      </g>
    </g>
  ),
} as Record<string, () => JSX.Element>;
