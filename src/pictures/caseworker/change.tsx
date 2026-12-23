import type { JSX } from 'react';
import { Arrow, CurveArrow, Ground, HardHat, Hand, PAL, SKIN, Shade, Shine, limb, r1 } from '../kit';

/** The euro sign as a shape, centred on (cx, cy) (the coin of "het loon", group13). */
function EuroSign({ cx, cy, s, color }: { cx: number; cy: number; s: number; color: string }) {
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <path
      d={`M${sx} ${r1(cy - sy)}A${s} ${s} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
      fill="none" stroke={color} strokeWidth={Math.max(1.8, s * 0.32)}
    />
  );
}

/** A gold euro coin seen from the front, centred on (cx, cy). */
function Coin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.14} r={r} fill={PAL.yellowShade} />
      <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      <EuroSign cx={cx} cy={cy} s={r * 0.44} color={PAL.yellowShade} />
      <Shine d={`M${r1(cx - r * 0.62)} ${r1(cy - r * 0.18)}A${r1(r * 0.66)} ${r1(r * 0.66)} 0 0 1 ${r1(cx - r * 0.18)} ${r1(cy - r * 0.62)}`} color={PAL.yellowShine} width={2.2} opacity={0.9} />
    </g>
  );
}

const heart = (x: number, y: number, s: number) =>
  `M${x} ${r1(y - 4 * s)}C${x} ${r1(y - 12 * s)} ${r1(x - 14 * s)} ${r1(y - 12 * s)} ${r1(x - 14 * s)} ${r1(y - 2 * s)}C${r1(x - 14 * s)} ${r1(y + 6 * s)} ${x} ${r1(y + 12 * s)} ${x} ${r1(y + 14 * s)}C${x} ${r1(y + 12 * s)} ${r1(x + 14 * s)} ${r1(y + 6 * s)} ${r1(x + 14 * s)} ${r1(y - 2 * s)}C${r1(x + 14 * s)} ${r1(y - 12 * s)} ${x} ${r1(y - 12 * s)} ${x} ${r1(y - 4 * s)}Z`;

/** Dark hair and its lighter rim, so it reads on the dark card. */
const HAIR_M = '#33261f';
const RIM_M = '#6b5446';
const HAIR_W = '#6e4527';
const RIM_W = '#94643f';

/**
 * A couple seen from behind (nobody of the cast: two people, no faces), close together: his arm lies
 * round her shoulders, their heads lean towards each other. In the 120 box, cut off flat at y 112.
 */
function Couple() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Her back: a warm red jumper */}
      <path d="M52 112L53 90Q54 80 64 77L74 73H88L98 77Q107 80 108 91L109 112Z" fill={PAL.clay} />
      <path d="M97 76.6L98 77Q107 80 108 91L109 112H99Q100 90 97 76.6Z" fill={PAL.clayShade} />
      {/* His back: a blue jumper */}
      <path d="M9 112L10.4 86Q11.4 75 22 71.6L34 67H49L60 71.6Q68 74.4 69 85L70 112Z" fill={PAL.sky} />
      <path d="M59 71.2L60 71.6Q68 74.4 69 85L70 112H61Q62 88 59 71.2Z" fill={PAL.skyShade} />
      {/* His head, leaning to her */}
      <g transform="rotate(7 42 68)">
        <path d="M34.4 54H49.6V69Q42 74 34.4 69Z" fill={SKIN.bram[1]} />
        <ellipse cx="25.6" cy="46" rx="3.4" ry="5.2" fill={SKIN.bram[0]} />
        <ellipse cx="58.4" cy="46" rx="3.4" ry="5.2" fill={SKIN.bram[1]} />
        <path d="M26.4 44C26 28 33 21.6 42 21.6C51 21.6 58 28 57.6 44C57.4 52 54 58 51 61.4Q42 64.4 33 61.4C30 58 26.6 52 26.4 44Z" fill={HAIR_M} stroke={RIM_M} strokeWidth="2.4" paintOrder="stroke" />
        <path d="M32 36Q34 28.4 41 27" fill="none" stroke={RIM_M} strokeWidth="2.4" />
      </g>
      <path d="M33 70.6Q42 75 51.6 71" fill="none" stroke={PAL.skyShade} strokeWidth="3" />
      {/* His arm round her shoulders, the hand on her far shoulder */}
      <path d={limb([62, 80.4], [87, 85], 14.6, 11.6)} fill={PAL.skyShade} />
      <path d={limb([62, 79], [87, 83.4], 13.4, 10.6)} fill={PAL.sky} />
      <Hand pose="side" x={88} y={83.4} rotate={100} scale={0.42} skin={SKIN.bram} />
      {/* Her head, leaning to him, with long hair */}
      <g transform="rotate(-9 80 74)">
        <path d="M64 50C63 34 71 27 80 27C89 27 97 34 96 50C95.6 62 99 70 96 79Q88 84 80 84Q72 84 64 79C61 70 64.4 62 64 50Z" fill={HAIR_W} stroke={RIM_W} strokeWidth="2.2" paintOrder="stroke" />
        <path d="M71 40Q74 33.6 80 32.6M73 60Q72 70 73.4 78M87 58Q88.6 70 87 78" fill="none" stroke={RIM_W} strokeWidth="2.2" />
      </g>
    </g>
  );
}

export default {
  // "de inkomsten": the earnings (all the money that comes in) — an open wallet, and money going in
  // from two sides: from work (the hard hat) and from the town hall, each with its own green arrow.
  // A memory picture ('hook'). Not "het inkomen" (one hat, one coin) or "het loon" (the pay envelope).
  'w.inkomsten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <HardHat x={23} y={29} s={0.44} />
      {/* The town hall, small: the clock tower, the roof, the arched door */}
      <g>
        <path d="M89 12L97 4L105 12Z" fill={PAL.clayShade} stroke={PAL.clayShade} strokeWidth="2.4" />
        <rect x="90.4" y="12" width="13.2" height="12" fill={PAL.cardShade} />
        <circle cx="97" cy="17" r="3.4" fill={PAL.white} />
        <path d="M79 25L82 20.4H112L115 25Z" fill={PAL.clay} stroke={PAL.clay} strokeWidth="2.4" />
        <rect x="80.6" y="24.6" width="32.8" height="17.4" rx=".6" fill={PAL.card} />
        <path d="M93.4 42V33.6A3.6 3.6 0 0 1 100.6 33.6V42Z" fill={PAL.brown} />
        <path d="M85.6 30.6V35M89 30.6V35M105 30.6V35M108.4 30.6V35" stroke={PAL.skyShade} strokeWidth="2.2" strokeLinecap="butt" />
      </g>
      <CurveArrow from={[20, 42]} to={[37, 61]} bend={-8} color={PAL.green} width={5.6} head={10} />
      <CurveArrow from={[100, 48]} to={[83, 63]} bend={6} color={PAL.green} width={5.6} head={10} />
      {/* The wallet of "de portemonnee", open: the back half, the coins going in, the front half */}
      <path d="M19 74Q19 70 23 70H97Q101 70 101 74V84H19Z" fill={PAL.brown} />
      <Coin cx={51} cy={60} r={11} />
      <Coin cx={69} cy={62} r={11} />
      <path d="M17 81Q17 77 21 77H99Q103 77 103 81V108Q103 112 99 112H21Q17 112 17 108Z" fill={PAL.cardShade} />
      <Shade color={PAL.brown} opacity={0.45} at={[110, 104, 28, 18]}>
        <path d="M17 78Q17 74 21 74H99Q103 74 103 78V105Q103 109 99 109H21Q17 109 17 105Z" fill={PAL.cardDark} />
      </Shade>
      <path d="M21 79H99" stroke={PAL.card} strokeWidth="1.8" opacity=".8" />
      <path d="M79 74H103V96H86Q79 96 79 89Z" fill={PAL.brown} />
      <circle cx="88" cy="85" r="3.4" fill={PAL.brass} />
    </g>
  ),

  // "het spaargeld": the savings — a metal money box, its lid open, with banknotes and a row of coins in it,
  // with its lock on the front: money you have put aside. Not "sparen" (a coin dropping into a glass jar)
  // or "de kluis".
  'w.spaargeld': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={107} rx={46} ry={4} />
      {/* The open lid, seen from the inside, with its handle on top */}
      <path d="M48 18V13Q48 11 50 11H70Q72 11 72 13V18" fill="none" stroke={PAL.steel} strokeWidth="4" />
      <path d="M20 17H100L104 56H16Z" fill={PAL.blueShade} stroke={PAL.blue} strokeWidth="4" />
      {/* The notes standing at the back */}
      <g transform="rotate(-5 46 46)">
        <rect x="24" y="31" width="42" height="32" rx="1.6" fill={PAL.greenShade} />
        <rect x="24" y="29" width="42" height="32" rx="1.6" fill={PAL.green} />
        <circle cx="45" cy="43" r="8" fill={PAL.white} opacity=".92" />
        <EuroSign cx={45} cy={43} s={4.2} color={PAL.greenShade} />
      </g>
      {/* The heap of coins */}
      <g transform="rotate(6 84 48)">
        <rect x="68" y="36" width="30" height="28" rx="1.6" fill={PAL.orangeShade} />
        <rect x="68" y="34" width="30" height="28" rx="1.6" fill={PAL.orangeLight} />
        <circle cx="83" cy="46" r="7" fill={PAL.white} opacity=".92" />
        <EuroSign cx={83} cy={46} s={3.7} color={PAL.orangeShade} />
      </g>
      <Coin cx={27} cy={60} r={9} />
      <Coin cx={92} cy={61} r={9} />
      <Coin cx={43} cy={60} r={10} />
      <Coin cx={59} cy={60} r={10} />
      <Coin cx={76} cy={61} r={10} />
      {/* The box itself, with its lock */}
      <Shade color={PAL.blueShade} opacity={1} at={[112, 86, 16, 34]}>
        <rect x="13" y="63" width="94" height="42" rx="2.4" fill={PAL.blue} />
      </Shade>
      <rect x="13" y="63" width="94" height="5" rx="1.6" fill={PAL.blueLight} opacity=".55" />
      <rect x="51" y="74" width="18" height="20" rx="2" fill={PAL.silver} />
      <circle cx="60" cy="81.6" r="3" fill={PAL.slateDark} />
      <path d="M60 82V88.6" stroke={PAL.slateDark} strokeWidth="2.6" />
    </g>
  ),

  // "de partner": the partner — a couple seen from behind, close together: his arm round her
  // shoulders, their heads towards each other, a red heart above them. No cast faces: at work these
  // four are colleagues ("de collega", "de huisgenoot").
  'w.partner': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={heart(65, 11, 0.7)} fill={PAL.red} />
      <Couple />
    </g>
  ),

  // "samenwonen": to live together — the same couple in front of their house: one roof over both, one
  // front door, and one key that she puts in the lock. A memory picture ('hook'). Not "de
  // huisgenoot" (two colleagues under one roof).
  'w.samenwonen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="82" y="12" width="9" height="20" rx="1.4" fill={PAL.slate} />
      <Shade color={PAL.paperShade} opacity={1} at={[108, 80, 14, 40]}>
        <rect x="16" y="44" width="88" height="66" rx="1.6" fill={PAL.paper} />
      </Shade>
      <path d="M8 46L60 8L112 46Z" fill={PAL.clay} stroke={PAL.clay} strokeWidth="4" />
      <path d="M60 8L112 46H60Z" fill={PAL.clayShade} stroke={PAL.clayShade} strokeWidth="4" />
      {/* The one front door, with its lock */}
      <rect x="69" y="51" width="30" height="59" rx="1.4" fill={PAL.greenShade} />
      <rect x="72" y="54" width="24" height="56" rx="1" fill={PAL.green} />
      <rect x="77" y="59" width="14" height="13" rx="1" fill={PAL.ice} />
      <rect x="86" y="79" width="7" height="13" rx="1.4" fill={PAL.silver} />
      {/* The couple; her hand puts the key in the lock */}
      <g transform="translate(-1 40.4) scale(0.64)"><Couple /></g>
      <path d={limb([62, 95], [69, 100], 8.4, 7.4)} fill={PAL.clayShade} />
      <path d={limb([69, 100], [73, 91], 7.4, 6)} fill={PAL.clayShade} />
      <path d="M76 85.4H90" stroke={PAL.yellow} strokeWidth="3.4" />
      <circle cx="75" cy="85.4" r="5" fill="none" stroke={PAL.yellow} strokeWidth="3.4" />
      <Hand pose="grip" x={74} y={93} rotate={8} scale={0.3} skin={SKIN.henk} />
    </g>
  ),

  // "de termijn": the time limit — a calendar page: an arrow runs over the days to the last day, ringed in
  // red, and an hourglass in front of it, the sand running out. A memory picture ('hook'). Not "de
  // verloopdatum" (a card with a date) or "duren" (the hourglass alone).
  'w.termijn': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="24" y="17" width="88" height="82" rx="2" fill={PAL.paperShade} />
      <rect x="24" y="13" width="88" height="82" rx="2" fill={PAL.white} />
      <path d="M24 15A2 2 0 0 1 26 13H110A2 2 0 0 1 112 15V33H24Z" fill={PAL.sky} />
      <path d="M86 13H110A2 2 0 0 1 112 15V33H86Z" fill={PAL.skyShade} opacity=".7" />
      <rect x="42" y="7" width="5" height="13" rx="1.5" fill={PAL.slate} />
      <rect x="89" y="7" width="5" height="13" rx="1.5" fill={PAL.slate} />
      {[0, 1, 2].flatMap((row) => [0, 1, 2, 3].map((c) => (row === 2 && c > 0 ? null : (
        <rect key={`${row}${c}`} x={32 + c * 20} y={41 + row * 18} width="12" height="9" rx="1" fill={PAL.mist} />
      ))))}
      {/* The way to the last day */}
      <Arrow from={[62, 81]} to={[82, 81]} color={PAL.slate} width={5} head={9} />
      <circle cx="98" cy="81" r="9" fill={PAL.red} />
      {/* The hourglass, most of the sand has run down */}
      <g transform="translate(6 53) scale(0.62)">
        <path d="M10 10H58Q56 36 40 48Q56 60 58 86H10Q12 60 28 48Q12 36 10 10Z" fill="#c9ecfb" />
        <path d="M24 34H44Q40 43 34 46Q28 43 24 34Z" fill={PAL.orangeLight} />
        <path d="M34 46V66" stroke={PAL.orangeLight} strokeWidth="3" />
        <path d="M12 86Q14 66 34 60Q54 66 56 86Z" fill={PAL.orangeLight} />
        <rect x="2" y="0" width="64" height="11" rx="2" fill={PAL.cardDark} />
        <rect x="2" y="85" width="64" height="11" rx="2" fill={PAL.cardDark} />
        <rect x="3" y="10" width="5.6" height="76" fill={PAL.wood} />
        <rect x="59.4" y="10" width="5.6" height="76" fill={PAL.woodShade} />
      </g>
    </g>
  ),

  // "opsturen": to send in — a hand puts a big closed envelope into the slot of an orange postbox. Close
  // by, with the hand: not "de post" (letters at the postbox), "de brievenbus" (the green one at home)
  // or "versturen" (an e-mail). No form or tick boxes on the envelope: with those it read as voting.
  'w.opsturen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={56} cy={112} rx={30} ry={3.4} />
      {/* The postbox, close by: its post, the round top, the slot */}
      <rect x="47" y="98" width="18" height="14" rx="1" fill={PAL.slate} />
      <Shade color={PAL.orangeShade} opacity={1} at={[102, 76, 14, 50]}>
        <path d="M10 102V62Q10 38 56 38Q102 38 102 62V102Z" fill={PAL.orange} />
      </Shade>
      <Shine d="M16 74V64Q16.6 55 24 51" width={3} opacity={0.55} />
      <rect x="17" y="64" width="78" height="12" rx="3" fill={PAL.slateDark} />
      <rect x="34" y="83" width="44" height="12" rx="1.6" fill={PAL.orangeLight} />
      <path d="M42 89H70" stroke={PAL.orangeShade} strokeWidth="3" />
      {/* The envelope, its lower edge in the slot */}
      <path d="M22 25.6L86 20.6L90 71H25.4Z" fill={PAL.line} />
      <path d="M22 23L84.6 18L88.6 71H25.4Z" fill={PAL.white} />
      <path d="M24.6 26L55.6 48L82.4 21.6" fill="none" stroke={PAL.line} strokeWidth="3.4" />
      <path d="M21 70.6H91V73Q91 76 88 76H24Q21 76 21 73Z" fill={PAL.slateDark} />
      <Hand pose="pinch" x={105} y={9} rotate={-134} mirror scale={0.86} skin={SKIN.jada} sleeve={[PAL.purple, PAL.purpleShade]} arm={24} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
