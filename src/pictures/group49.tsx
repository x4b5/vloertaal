import type { JSX } from 'react';
import { Arrow, Ground, Hand, Motion, Move, PAL, SKIN, Shade, Shine, Sparkle } from './kit';

/**
 * Word pictures, group 49 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Garage (u.garage: l.carparts, l.carsafe).
 *
 * The words of one lesson stand side by side in a picture choice, so each has its own main shape
 * and colour:
 *  - "Parts of the car" (l.carparts): the engine (a grey block under a blue cover, a belt over two
 *    pulleys), the bonnet (a grey car from the side, its green bonnet standing open), the brake (a
 *    round steel disc with a red caliper: no tyre, so it is not "de band"), the light (a workshop
 *    lamp hanging from its cord, green enamel, its bulb lit; "het lampje" is a red signal light,
 *    "het licht" a bike lamp), the windscreen wiper (a pale blue windscreen in the rain, one wiper and
 *    the clean arc it wiped) and the seat (a tan car seat from the side, with a headrest).
 *  - "Petrol, gas and power" (l.carsafe): the jack (a yellow scissor jack lifts one end of a navy
 *    car, the car tilts; "de hefbrug" is a level car high on two posts), the petrol (a green petrol
 *    pump with a golden drop; "de olie" is a red oil can), the electric car (a sky-blue car on a
 *    cable to a charging post, a big lightning bolt above it), orange (the paint splash
 *    of the other colour words, in hi-vis orange), to spill (a blue can on its side, its golden contents running out into a puddle)
 *    and the rag (a crumpled red rag in a puddle of oil, a hand wiping with it).
 */

/** The rag: a red shop rag, crumpled (its fold in the red shade, a turned-over corner lighter). */
const RAG = { base: PAL.blue, shade: PAL.blueShade, light: PAL.blueLight } as const;

/**
 * A splat of paint with loose drops round it: the shape of the colour words in ./group45.tsx
 * ("rood", "blauw", "geel", "groen"), copied one to one so the colours form one family. Keep the
 * two in step.
 */
function Splash({ color, shade, shine = PAL.white }: { color: string; shade: string; shine?: string }) {
  const blobs = (
    <g>
      <circle cx="60" cy="60" r="34" />
      <circle cx="32" cy="41" r="12" />
      <circle cx="54" cy="27" r="13" />
      <circle cx="83" cy="35" r="14" />
      <circle cx="95" cy="61" r="11" />
      <circle cx="81" cy="85" r="14" />
      <circle cx="54" cy="94" r="12" />
      <circle cx="31" cy="79" r="13" />
      <circle cx="22" cy="59" r="8" />
      <circle cx="101" cy="22" r="5" />
      <circle cx="18" cy="24" r="4" />
      <circle cx="102" cy="98" r="5.5" />
      <circle cx="20" cy="102" r="4" />
    </g>
  );
  return (
    <g>
      <g fill={shade} transform="translate(1.5 3)">{blobs}</g>
      <g fill={color} transform="translate(-1.5 -2)">{blobs}</g>
      <Shine d="M36 54Q38 40 52 35" color={shine} width={5} opacity={0.6} />
    </g>
  );
}

/** A lightning bolt, `s` tall, centred on (x, y). */
function Bolt({ x, y, s, color = PAL.yellow, shade = PAL.yellowShade }: { x: number; y: number; s: number; color?: string; shade?: string }) {
  const k = s / 104;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(-61 -60)`}>
      <Shade color={shade} opacity={1} at={[96, 60, 22, 70]}>
        <path d="M70 8L28 66H56L44 112L94 46H66L80 8Z" fill={color} stroke={color} strokeWidth="6" strokeLinejoin="round" />
      </Shade>
    </g>
  );
}

/** A drop, its point up at (x, y), `s` tall. */
function Drop({ x, y, s, color = PAL.yellowShade, shine = PAL.yellowShine }: { x: number; y: number; s: number; color?: string; shine?: string }) {
  const k = s / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M0 0Q8 12 8 16A8 8 0 0 1 -8 16Q-8 12 0 0Z" fill={color} />
      <path d="M-4 17Q-4 13 -2 10" fill="none" stroke={shine} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

/** A car wheel seen from the side. */
function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.slateDark} />
      <circle cx={cx} cy={cy} r={r * 0.52} fill={PAL.mist} />
      <circle cx={cx} cy={cy} r={r * 0.2} fill={PAL.steel} />
    </g>
  );
}

/**
 * A small car from the side, nose to the left. (0, 0) is on the sill between the wheels, at
 * the height of the wheel centres; about 90 wide and 51 tall (wheels included) at scale 1.
 */
function Car({ body, shade }: { body: string; shade: string }) {
  return (
    <g>
      <Shade color={shade} opacity={1} at={[52, -20, 22, 40]}>
        <path d="M-44 -4V-14Q-44 -21 -37 -22L-26 -24L-15 -38Q-12 -41 -7 -41H14Q19 -41 22 -37L32 -24L39 -22Q46 -20 46 -13V-4Q46 0 42 0H-40Q-44 0 -44 -4Z" fill={body} />
      </Shade>
      <path d="M-20 -24L-11 -35Q-10 -36 -7 -36H1V-24Z" fill={PAL.ice} />
      <path d="M5 -36H13Q16 -36 18 -34L25 -24H5Z" fill={PAL.ice} />
      <Wheel cx={-25} cy={0} r={10} />
      <Wheel cx={26} cy={0} r={10} />
    </g>
  );
}

export default {
  /* ---------------------------------------------------------------------------------------
   * l.carparts: parts of the car
   * ------------------------------------------------------------------------------------- */

  // "de motor": the engine — a grey engine block under a blue cover with three plug caps, an oil
  // pan under it, and a black belt over two pulleys on its front.
  'w.motor': () => (
    <g>
      <Ground cx={62} cy={105} rx={40} ry={4.5} />
      {/* Oil pan */}
      <path d="M40 88H96L90 102H46Z" fill={PAL.slate} stroke={PAL.slate} strokeWidth="2" strokeLinejoin="round" />
      {/* Plug caps */}
      <rect x="45" y="15" width="9" height="14" rx="3" fill={PAL.slate} />
      <rect x="62" y="15" width="9" height="14" rx="3" fill={PAL.slate} />
      <rect x="79" y="15" width="9" height="14" rx="3" fill={PAL.slate} />
      {/* Block */}
      <Shade color={PAL.steel} opacity={1} at={[104, 70, 14, 30]}>
        <rect x="32" y="46" width="72" height="46" rx="5" fill={PAL.mist} />
      </Shade>
      <circle cx="74" cy="70" r="4" fill={PAL.steel} />
      <circle cx="90" cy="70" r="4" fill={PAL.slate} opacity=".55" />
      {/* Valve cover */}
      <Shade color={PAL.blueShade} opacity={1} at={[104, 36, 14, 18]}>
        <rect x="36" y="25" width="64" height="25" rx="7" fill={PAL.blue} />
      </Shade>
      <path d="M46 40H90" stroke={PAL.blueShade} strokeWidth="2.4" strokeLinecap="round" />
      <Shine d="M43 33H60" opacity={0.55} />
      {/* Belt over two pulleys */}
      <path d="M32 52L44 82" stroke={PAL.slateDark} strokeWidth="31" strokeLinecap="round" />
      <path d="M32 52L44 82" stroke={PAL.steel} strokeWidth="22" strokeLinecap="round" />
      <circle cx="32" cy="52" r="9" fill={PAL.yellow} />
      <circle cx="32" cy="52" r="3.4" fill={PAL.yellowShade} />
      <circle cx="44" cy="82" r="9" fill={PAL.yellow} />
      <circle cx="44" cy="82" r="3.4" fill={PAL.yellowShade} />
    </g>
  ),

  // "de motorkap": the bonnet (round 8, 5 December 2026) — a red car seen from the front, its red
  // bonnet standing open above it on a prop rod (we see its darker underside), and under it the open
  // engine bay: the grey engine with a yellow cap, a black battery. Headlights, grille and the two
  // front tyres below. Before, a car from the side with a green rod: the bonnet read as a stick.
  // On the intro card the bonnet rises open from the car, once and slowly, then the rod appears.
  'w.motorkap': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {/* The tyres under the corners */}
      <rect x="16" y="86" width="18" height="18" rx="2" fill={PAL.slateDark} />
      <rect x="86" y="86" width="18" height="18" rx="2" fill={PAL.slateDark} />
      {/* The windscreen and roof behind the bonnet */}
      <path d="M28 52L36 30Q37 27 41 27H79Q83 27 84 30L92 52Z" fill={PAL.redShade} />
      <path d="M33 52L39 33H81L87 52Z" fill={PAL.ice} />
      {/* The body: the wings either side of the bay, the front with grille and lights */}
      <path d="M10 64Q10 54 18 53H102Q110 54 110 64V88Q110 92 106 92H14Q10 92 10 88Z" fill={PAL.red} />
      <path d="M100 53Q110 54 110 64V88Q110 92 106 92H98Z" fill={PAL.redShade} />
      <rect x="14" y="66" width="18" height="10" rx="2" fill={PAL.yellowLight} />
      <rect x="88" y="66" width="18" height="10" rx="2" fill={PAL.yellowLight} />
      <rect x="38" y="68" width="44" height="10" rx="2" fill={PAL.slateDark} />
      <path d="M42 73H78" stroke={PAL.slate} strokeWidth="2" />
      <rect x="12" y="82" width="96" height="6" rx="2" fill={PAL.steelDark} />
      {/* The open bay and the engine in it */}
      <path d="M22 54H98L94 64H26Z" fill={PAL.slateDark} />
      <rect x="40" y="52" width="40" height="11" rx="2" fill={PAL.steel} />
      <rect x="40" y="52" width="40" height="3" rx="1.4" fill={PAL.mist} />
      <circle cx="54" cy="51" r="3.4" fill={PAL.yellow} />
      <rect x="84" y="52" width="10" height="9" rx="1.4" fill={PAL.line} />
      <rect x="26" y="56" width="10" height="6" rx="1.4" fill={PAL.blueLight} />
      {/* The bonnet standing open, its underside to us, and the rod that holds it */}
      <Move kind="sag" grow={0.15} once>
        <path d="M20 54L14 12Q14 8 18 8H102Q106 8 106 12L100 54Z" fill={PAL.red} />
        <path d="M24 50L19 14H101L96 50Z" fill={PAL.redShade} />
        <path d="M34 20V44M60 18V46M86 20V44M26 32H94" stroke={PAL.red} strokeWidth="3" />
        <Shine d="M18 14L22 46" opacity={0.5} width={2.6} />
      </Move>
      <Move kind="show" once>
        <path d="M88 56L94 30" stroke={PAL.steelDark} strokeWidth="3" />
      </Move>
    </g>
  ),

  // "de rem": the brake — a round steel brake disc with holes in it and a red caliper gripping
  // its edge (no tyre: "de band" is the black tyre).
  'w.rem': () => (
    <g>
      <Shade color={PAL.steel} opacity={0.85} at={[100, 62, 26, 60]}>
        <circle cx="56" cy="62" r="42" fill={PAL.mist} />
      </Shade>
      {/* Holes in the disc */}
      <g fill={PAL.steel}>
        <circle cx="56" cy="30" r="2.8" />
        <circle cx="33.400" cy="39.400" r="2.8" />
        <circle cx="24" cy="62" r="2.8" />
        <circle cx="33.400" cy="84.600" r="2.8" />
        <circle cx="56" cy="94" r="2.8" />
        <circle cx="78.600" cy="84.600" r="2.8" />
      </g>
      {/* Hub with wheel bolts */}
      <circle cx="56" cy="62" r="20" fill={PAL.slate} />
      <g fill={PAL.mist}>
        <circle cx="56" cy="50" r="3" />
        <circle cx="67.400" cy="58.300" r="3" />
        <circle cx="63" cy="71.700" r="3" />
        <circle cx="49" cy="71.700" r="3" />
        <circle cx="44.600" cy="58.300" r="3" />
      </g>
      <circle cx="56" cy="62" r="5" fill={PAL.slateDark} />
      <Shine d="M22 48Q28 32 42 25" opacity={0.7} />
      {/* Caliper */}
      <path d="M79.100 34.400A36 36 0 0 1 91.900 65.100" fill="none" stroke={PAL.redShade} strokeWidth="26" strokeLinecap="round" />
      <path d="M77.500 36.300A33.500 33.500 0 0 1 89.400 64.900" fill="none" stroke={PAL.red} strokeWidth="19" strokeLinecap="round" />
      <circle cx="82" cy="41" r="3" fill={PAL.redLight} />
      <circle cx="89" cy="59" r="3" fill={PAL.redLight} />
    </g>
  ),

  // "de lamp": the lamp, the light (round 7, 5 December 2026) — a workshop lamp hanging from its cord:
  // a green enamel shade, white inside, a big bulb under it, lit, and the light coming down from it
  // in a pale cone with rays. Before, a dark car from the front with its headlights, which read as
  // "the car" and was lost on the dark card.
  // On the intro card: the lamp goes on, the bulb's bright centre and the rays appear.
  // On the intro card it plays once and slowly (it happens once: the light goes on).
  'w.lamp': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The light falling down from it */}
      <Move kind="show" once>
        <path d="M44 56L18 104H102L76 56Z" fill={PAL.yellowShine} opacity=".55" />
      </Move>
      {/* The cord and the fitting */}
      <path d="M60 4V24" stroke={PAL.slate} strokeWidth="2.6" />
      <rect x="55" y="20" width="10" height="10" rx="1.5" fill={PAL.steelDark} />
      {/* The enamel shade: green outside, white inside, its rim */}
      <path d="M30 56Q30 30 60 26Q90 30 90 56Z" fill={PAL.green} />
      <path d="M74 28.6Q90 33 90 56H76Q78 40 74 28.6Z" fill={PAL.greenShade} />
      <path d="M30 56Q44 50 60 50Q76 50 90 56Z" fill={PAL.paper} />
      <path d="M28 54.4H92V57.6H28Z" fill={PAL.greenShade} />
      <Shine d="M38 46Q40 36 50 31" width={3} opacity={0.5} />
      {/* The bulb */}
      <circle cx="60" cy="64" r="11" fill={PAL.yellow} />
      <Move kind="show" once>
        <circle cx="57.4" cy="61.4" r="5.4" fill={PAL.yellowShine} />
      </Move>
      <Move kind="show">
        <Motion x={60} y={64} dir={90} spread={150} n={5} len={9} gap={17} color={PAL.yellowShade} width={4} />
      </Move>
    </g>
  ),


  // "de ruitenwisser": the windscreen wiper — a windscreen with raindrops on it; one wiper has
  // wiped a clean arc.
  'w.ruitenwisser': () => (
    <g>
      <path d="M26 20H94Q102 20 104 28L110 84Q111 94 102 94H18Q9 94 10 84L16 28Q18 20 26 20Z" fill={PAL.slate} />
      <path d="M27 26H93Q97 26 98 30L104 82Q104 87 100 87H20Q16 87 16 82L22 30Q23 26 27 26Z" fill={PAL.ice} />
      {/* The wiped arc (on the intro card it appears once the wiper has swept) */}
      <Move kind="show">
        <path d="M17.500 53.500A46 46 0 0 1 87.700 59.600L59 79.100A11 11 0 0 0 42.200 78.200Z" fill="#e3f5ff" />
      </Move>
      {/* Rain on the rest of the glass */}
      <g fill={PAL.blue}>
        <Drop x={90} y={32} s={11} color={PAL.blue} shine={PAL.ice} />
        <Drop x={30} y={30} s={10} color={PAL.blue} shine={PAL.ice} />
        <Drop x={96} y={64} s={11} color={PAL.blue} shine={PAL.ice} />
        <Drop x={78} y={70} s={10} color={PAL.blue} shine={PAL.ice} />
        <Drop x={24} y={66} s={10} color={PAL.blue} shine={PAL.ice} />
      </g>
      {/* Arm and blade: on the intro card they sweep across from the left around the pivot */}
      <Move kind="turn" turn={-80} at={[50, 86]}>
        <path d="M50 86L69 63.400" stroke={PAL.steel} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M58.400 76L84.500 56.900" stroke={PAL.slateDark} strokeWidth="5.5" strokeLinecap="round" />
      </Move>
      <circle cx="50" cy="86" r="5" fill={PAL.slateDark} />
      <Shine d="M24 34L22 48" opacity={0.6} width={3} />
    </g>
  ),

  // "de stoel": the seat — a tan car seat from the side: seat, back and headrest, on its rails.
  'w.stoel': () => (
    <g>
      <Ground cx={58} cy={106} rx={40} ry={4.5} />
      <rect x="24" y="94" width="66" height="7" rx="3" fill={PAL.slate} />
      <rect x="30" y="99" width="8" height="6" rx="2" fill={PAL.slateDark} />
      <rect x="76" y="99" width="8" height="6" rx="2" fill={PAL.slateDark} />
      <Shade color={PAL.cardShade} opacity={1} at={[108, 60, 22, 60]}>
        <g fill={PAL.card}>
          <g transform="rotate(11 77 90)">
            <rect x="74.500" y="26" width="5" height="12" fill={PAL.steel} />
            <rect x="66" y="12" width="22" height="18" rx="7" />
            <rect x="65" y="34" width="24" height="58" rx="10" />
          </g>
          <path d="M22 82Q20 70 32 70H76Q84 70 84 78V88Q84 94 78 94H30Q23 94 22 86Z" />
        </g>
      </Shade>
      <path d="M32 82H68" stroke={PAL.cardShade} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M77 46L73 66" stroke={PAL.cardShade} strokeWidth="2.4" strokeLinecap="round" />
      <Shine d="M28 76Q30 73 36 73" opacity={0.6} width={3} />
      {/* Belt buckle */}
      <rect x="86" y="78" width="7" height="13" rx="2.5" fill={PAL.red} />
    </g>
  ),

  /* ---------------------------------------------------------------------------------------
   * l.carsafe: petrol, gas and power
   * ------------------------------------------------------------------------------------- */

  // "de krik": the jack — a yellow scissor jack lifts the front of a navy car: the car tilts,
  // its front wheel is off the ground, an arrow points up.
  // Once and slowly: a load is lifted once (the owner's sunrise rule; lifting it three times looks odd).
  'w.krik': () => (
    <g>
      <Ground cx={62} cy={106} rx={48} ry={4} />
      {/* On the intro card the front of the car comes up off the ground, on its rear wheel */}
      <Move kind="turn" turn={-25} at={[80, 93.5]} once>
        <g transform="translate(80 93.500) rotate(24) scale(1.05) translate(-26 0)">
          <Car body={PAL.navy} shade={PAL.navyShade} />
        </g>
      </Move>
      {/* The jack, under the sill */}
      <rect x="35" y="100" width="34" height="5" rx="2" fill={PAL.slate} />
      {/* ... while the jack opens up from low under it */}
      <Move kind="sag" grow={0.55}>
        <path d="M26 91H66" stroke={PAL.steel} strokeWidth="3" strokeLinecap="round" />
        <path d="M52 83L35 91L52 100L69 91Z" fill="none" stroke={PAL.yellow} strokeWidth="5.5" strokeLinejoin="round" />
        <path d="M52 83L69 91L52 100" fill="none" stroke={PAL.yellowShade} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="44" y="78" width="16" height="6" rx="2" fill={PAL.slate} />
        <circle cx="25" cy="91" r="3.600" fill={PAL.slate} />
      </Move>
      <Arrow from={[15, 90]} to={[15, 68]} color={PAL.sky} width={6} head={9} />
    </g>
  ),

  // "de benzine": the petrol — a green petrol pump with its hose and nozzle; a big golden drop on
  // its front.
  'w.benzine': () => (
    <g>
      <Ground cx={56} cy={106} rx={38} ry={4.5} />
      {/* Hose and nozzle */}
      <path d="M72 82Q100 88 96 52" fill="none" stroke={PAL.slateDark} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M92 36L76 30" stroke={PAL.steel} strokeWidth="5.5" strokeLinecap="round" />
      <rect x="88" y="30" width="14" height="24" rx="5" fill={PAL.slate} />
      {/* Pump */}
      <rect x="22" y="96" width="56" height="8" rx="3" fill={PAL.slate} />
      <Shade color={PAL.greenShade} opacity={1} at={[78, 60, 14, 50]}>
        <rect x="26" y="16" width="48" height="82" rx="9" fill={PAL.green} />
      </Shade>
      <rect x="33" y="24" width="34" height="18" rx="4" fill={PAL.paper} />
      <path d="M38 30H62M38 36H54" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
      <Drop x={50} y={50} s={38} color={PAL.yellow} />
      <Shine d="M31 52V70" opacity={0.45} />
    </g>
  ),

  // "de elektrische auto": the electric car — a sky-blue car on a yellow cable to a charging post,
  // and a big lightning bolt above it.
  // On the intro card: the car drives in from the left and stops at the post, then the plug is in
  // (once, slowly: it arrives to charge).
  'w.elektrischeauto': () => (
    <g>
      <Ground cx={58} cy={104} rx={50} ry={4} />
      {/* Charging post */}
      <rect x="98" y="52" width="12" height="52" rx="3.500" fill={PAL.slate} />
      <rect x="101" y="57" width="6" height="8" rx="2" fill={PAL.lime} />
      <Move kind="slow" dx={-44} once>
        <g transform="translate(52 93) scale(0.94)">
          <Car body={PAL.sky} shade={PAL.skyShade} />
        </g>
      </Move>
      {/* Cable and plug */}
      <Move kind="show">
        <path d="M100 68C100 98 87 100 87 84" fill="none" stroke={PAL.yellow} strokeWidth="4.5" strokeLinecap="round" />
        <rect x="82.500" y="74" width="9" height="10" rx="2.500" fill={PAL.slateDark} />
      </Move>
      <Bolt x={50} y={30} s={40} />
    </g>
  ),

  // "oranje": orange — a splash of paint in hi-vis orange: the same splash as "rood", "blauw",
  // "geel" and "groen" (group45), only the colour differs.
  'w.oranje': () => <Splash color={PAL.orange} shade={PAL.orangeShade} />,

  // "morsen": to spill — a blue can lies on its side; its golden contents run out into a puddle
  // that spreads over the floor.
  // On the intro card: the can tips over, then the stream, the puddle and the splashes appear.
  // On the intro card it plays once and slowly (it happens once: something spills).
  'w.morsen': () => (
    <g>
      {/* The puddle */}
      <Move kind="show" once>
      <path d="M40 90Q58 84 78 88Q104 86 109 95Q112 105 94 106Q66 110 44 106Q28 102 40 90Z" fill={PAL.yellowShade} />
      <path d="M56 100Q72 103 90 100" fill="none" stroke={PAL.yellowShine} strokeWidth="2.6" strokeLinecap="round" opacity=".8" />
      {/* The stream out of the can */}
      <path d="M60 62Q74 68 74 94H54Q60 82 54 74Z" fill={PAL.yellowShade} />
      </Move>
      {/* The can, tipped over */}
      <Move kind="turn" turn={-30} at={[10, 78]}>
      <g transform="rotate(14 38 64)">
        <Shade color={PAL.blueShade} opacity={1} at={[38, 88, 40, 12]}>
          <rect x="12" y="44" width="50" height="40" rx="5" fill={PAL.blue} />
        </Shade>
        <rect x="26" y="44" width="20" height="40" fill={PAL.paper} />
        <path d="M31 54V74M38 54V68" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="62" cy="64" rx="6" ry="20" fill={PAL.slateDark} />
        <ellipse cx="62" cy="72" rx="4" ry="11" fill={PAL.yellowShade} />
        <Shine d="M17 50H24" opacity={0.6} width={3} />
      </g>
      </Move>
      {/* Splashes */}
      <Move kind="show">
        <Drop x={96} y={64} s={13} />
        <Drop x={86} y={50} s={10} />
      </Move>
    </g>
  ),

  // "de lap": the rag (round 8, 5 December 2026) — a blue cleaning rag under a flat hand (a navy
  // sleeve from the top left) wipes along a grey worktop towards a brown dirty spot on the right;
  // behind the rag the top is clean and shines, motion lines trail behind. A clean, folded cloth is
  // "de doek"; before, a red rag with a smear on it, which read as a bag.
  'w.lap': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The worktop, seen from the front and a little above */}
      <path d="M4 62H116V92H4Z" fill={PAL.mist} />
      <rect x="4" y="92" width="112" height="10" rx="1.6" fill={PAL.steel} />
      {/* The dirty spot ahead of the rag */}
      <g fill={PAL.brown} opacity=".85">
        <path d="M84 70Q92 64 102 68Q112 72 108 80Q104 88 94 86Q82 84 84 70Z" />
        <circle cx="80" cy="84" r="2.6" />
        <circle cx="112" cy="66" r="2" />
      </g>
      {/* The clean, shining track behind it */}
      <path d="M10 70H40" stroke={PAL.white} strokeWidth="3" />
      <path d="M14 80H38" stroke={PAL.white} strokeWidth="3" />
      <Sparkle x={18} y={74} r={6} color={PAL.white} />
      <Motion x={34} y={58} dir={180} spread={40} n={3} len={10} gap={7} color={PAL.line} width={3.2} />
      {/* The rag, bunched up under the hand */}
      <path d="M40 88Q36 76 42 66Q52 58 64 62Q76 60 80 70Q84 80 76 88Q60 94 40 88Z" fill={RAG.base} />
      <path d="M64 62Q76 60 80 70Q84 80 76 88Q70 90 66 90Q74 80 70 70Z" fill={RAG.shade} />
      <path d="M46 80Q54 74 60 80M50 70Q58 66 64 70" fill="none" stroke={RAG.shade} strokeWidth="2.2" />
      <path d="M42 86L36 94L46 92Z" fill={RAG.light} />
      {/* The hand flat on it, palm down, the arm from the top left */}
      <Hand pose="side" x={40} y={44} rotate={124} scale={0.8} skin={SKIN.amina} sleeve={[PAL.navyLight, PAL.navyShade]} arm={50} />
    </g>
  ),

} as Record<string, () => JSX.Element>;
