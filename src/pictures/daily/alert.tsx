import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { Arrow, Ground, Motion, PAL } from '../kit';
import { House, Phone } from './parts';

/** Rows of waves over the bottom of the card, from y down. */
const Water = ({ y }: { y: number }) => (
  <g strokeLinecap="round">
    <path d={`M8 ${y}Q15 ${y - 6} 22 ${y}T36 ${y}T50 ${y}T64 ${y}T78 ${y}T92 ${y}T106 ${y}L112 ${y - 2}V110H8Z`} fill={PAL.sky} />
    <path d={`M14 ${y + 13}Q20 ${y + 8} 26 ${y + 13}T38 ${y + 13}M56 ${y + 16}Q62 ${y + 11} 68 ${y + 16}T80 ${y + 16}M88 ${y + 10}Q94 ${y + 5} 100 ${y + 10}`} fill="none" stroke={PAL.ice} strokeWidth="3" />
  </g>
);
/** A tin with a band. */
const Tin = ({ x, y, c, sh }: { x: number; y: number; c: string; sh: string }) => (
  <g><path d={`M${x} ${y - 28}H${x + 24}V${y}Q${x + 12} ${y + 5} ${x} ${y}Z`} fill={PAL.silver} /><path d={`M${x} ${y - 22}H${x + 24}V${y - 5}Q${x + 12} ${y} ${x} ${y - 5}Z`} fill={c} /><path d={`M${x + 18} ${y - 22}H${x + 24}V${y - 5}L${x + 18} ${y - 3.4}Z`} fill={sh} /><ellipse cx={x + 12} cy={y - 28} rx="12" ry="4" fill={PAL.mist} stroke={PAL.steel} strokeWidth="1.4" /></g>
);
const Torch = ({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round"><rect x="-6" y="0" width="12" height="32" rx="2" fill={PAL.red} /><rect x="2" y="0" width="4" height="32" fill={PAL.redShade} /><path d="M-6 0L-10 -11H10L6 0Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1" /><ellipse cx="0" cy="-11" rx="10" ry="3" fill={PAL.yellowLight} /></g>
);

export default {
  // "de NL-Alert": the government's warning on your phone — the phone shakes, a yellow triangle with a
  // black mark fills the screen.
  'w.nlalert': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 34Q14 50 24 66M12 28Q-1 50 12 72" transform="translate(3 8)" fill="none" stroke={PAL.red} strokeWidth="5" />
      <path d="M96 34Q106 50 96 66M108 28Q121 50 108 72" transform="translate(-3 8)" fill="none" stroke={PAL.red} strokeWidth="5" />
      <Phone x={33} y={10} w={54} h={98}>
        <path d="M60 28L80 62H40Z" fill={PAL.yellow} stroke={PAL.ink} strokeWidth="3.4" /><path d="M60 40V50" stroke={PAL.ink} strokeWidth="4.6" /><circle cx="60" cy="56.6" r="2.5" fill={PAL.ink} />
        <path d="M43 74H77M43 83H77M43 92H66" stroke={PAL.steel} strokeWidth="3.4" />
      </Phone>
    </g>
  ),

  // "binnenblijven": to stay inside (memory picture) — a cut-open house with the door shut and Amina on
  // the inside; the grey cloud stays outside.
  'w.binnenblijven': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={50} ry={3.5} />
      <path d="M8 46Q4 34 16 32Q18 20 30 24Q40 18 46 28Q54 30 50 38Q48 46 38 46Z" fill={PAL.steel} opacity=".85" /><path d="M10 58Q18 52 26 58M6 70Q14 64 22 70" stroke={PAL.steel} strokeWidth="4" fill="none" />
      <path d="M36 54V106H106V54L71 26Z" fill={PAL.yellowShine} /><path d="M28 56L71 21L114 56" fill="none" stroke={PAL.clayShade} strokeWidth="8" /><path d="M36 54V106H106V54" fill="none" stroke={PAL.clayShade} strokeWidth="5" />
      <rect x="33" y="66" width="7" height="40" rx="1" fill={PAL.green} /><circle cx="43" cy="86" r="2" fill={PAL.brass} />
      <Bust who="amina" x={76} y={106} scale={0.68} expr="neutral" bold />
    </g>
  ),

  // "het nieuws": the news — a newsreader on the television and a folded newspaper in front.
  'w.nieuws': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={107} rx={46} ry={3.5} />
      <rect x="10" y="12" width="100" height="66" rx="4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" /><rect x="15" y="17" width="90" height="56" fill={PAL.blueLight} />
      <circle cx="86" cy="36" r="13" fill={PAL.sky} /><path d="M77 32Q82 24 88 30Q92 36 84 40Q78 40 77 32ZM90 42Q96 38 98 42Q94 48 90 42Z" fill={PAL.leaf} />
      <Bust who="jada" x={48} y={74} scale={0.5} expr="neutral" talk bold />
      <rect x="15" y="64" width="90" height="9" fill={PAL.red} /><path d="M22 68.6H66" stroke={PAL.white} strokeWidth="3" />
      <path d="M34 80L92 74L98 104L40 110Z" fill={PAL.mist} transform="translate(0 2)" /><path d="M34 78L92 72L98 100L40 107Z" fill={PAL.white} /><path d="M41 85L88 80" stroke={PAL.ink} strokeWidth="5" />
      <path d="M66 89L90 86.6L92 97L68 99.6Z" fill={PAL.steel} /><path d="M43 93L60 91M45 100L61 98.4" stroke={PAL.line} strokeWidth="2.6" />
    </g>
  ),

  // "evacueren": to evacuate (memory picture) — two people with a bag walk away from a house with smoke, along the arrow.
  'w.evacueren': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={52} ry={3.5} />
      <path d="M20 40Q8 32 16 22Q20 10 32 16Q44 10 46 22Q54 32 42 40Z" fill={PAL.steelDark} />
      <House x={28} y={106} w={42} /><path d="M20 78C12 74 16 62 22 58C23 63 26 60 27 54C36 62 35 76 20 78Z" fill={PAL.orange} />
      <Figure who="jada" x={66} y={107} s={0.74} step={1} expr="neutral" />
      <Figure who="bram" x={94} y={107} s={0.76} step={1} expr="neutral"><path d="M-22 -47H-8V-32H-22Z" fill={PAL.woodShade} /><path d="M-19 -47Q-15 -54 -11 -47" fill="none" stroke={PAL.brown} strokeWidth="2" /></Figure>
      <Arrow from={[58, 13]} to={[108, 13]} color={PAL.ok} width={6} head={11} />
    </g>
  ),

  // "de ramp": the disaster (memory picture) — a whirlwind takes a street: one house leans, one has lost its roof.
  'w.ramp': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={52} ry={3.5} />
      {/* The whirlwind: one funnel, with the wind round it */}
      <path d="M54 12Q82 4 112 12Q113 28 100 44Q96 58 92 70Q92 84 84 100Q80 104 79 98Q82 84 77 70Q76 56 64 42Q52 28 54 12Z" fill={PAL.steel} />
      <path d="M112 12Q113 28 100 44Q96 58 92 70Q92 84 84 100Q88 80 86 66Q90 46 100 28Q104 20 112 12Z" fill={PAL.steelDark} />
      <path d="M57 22Q78 31 102 23M66 38Q80 45 94 39M74 54Q83 59 91 54M78 69Q84 73 89 70M81 83H86" fill="none" stroke={PAL.mist} strokeWidth="3.6" />
      <g transform="rotate(-15 26 106)"><House x={34} y={106} w={44} /></g>
      <path d="M92 106V88L98 92L104 84L112 90V106Z" fill={PAL.clay} />
      <path d="M44 26L62 12L70 30Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" /><rect x="96" y="66" width="12" height="6" rx="1" transform="rotate(28 102 69)" fill={PAL.woodShade} /><rect x="52" y="60" width="13" height="5" rx="1" transform="rotate(-30 58 62)" fill={PAL.wood} />
    </g>
  ),

  // "de overstroming": the flood — brown-blue water up to the window of a house, a car half under, rain.
  'w.overstroming': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 12L8 22M34 10L30 20M88 12L84 22M108 16L104 26M100 36L96 46" stroke={PAL.blueLight} strokeWidth="3.6" />
      <House x={46} y={104} w={68} />
      <path d="M82 76Q84 62 92 62H102Q110 64 112 76V90H78V80Z" fill={PAL.red} /><path d="M88 75L91 66H98V75ZM101 66Q106 67 108 75H101Z" fill={PAL.ice} />
      <Water y={80} />
    </g>
  ),

  // "het noodpakket": the emergency kit — a red rucksack with water, a torch, tins and a first-aid pouch in front.
  'w.noodpakket': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={50} ry={3.5} />
      <path d="M44 24Q44 10 56 10T68 24" fill="none" stroke={PAL.slate} strokeWidth="5" />
      <path d="M28 38Q28 20 46 20H66Q84 20 84 38V100H28Z" fill={PAL.orange} /><path d="M74 21.6Q84 25 84 38V100H72Z" fill={PAL.orangeShade} /><path d="M28 44H84" stroke={PAL.orangeShade} strokeWidth="3" />
      <rect x="38" y="52" width="36" height="28" rx="3" fill={PAL.orangeShade} /><rect x="47" y="56" width="18" height="18" rx="2" fill={PAL.white} /><path d="M56 59V71M50 65H62" stroke={PAL.ok} strokeWidth="4.6" />
      <path d="M11 72Q11 66 15 64V56H25V64Q29 66 29 72V106H11Z" fill={PAL.ice} stroke={PAL.blueLight} strokeWidth="1.6" /><path d="M11 78H29V96H11Z" fill={PAL.sky} /><rect x="13" y="51" width="14" height="6" rx="1.4" fill={PAL.blue} />
      <Tin x={42} y={105} c={PAL.green} sh={PAL.greenShade} />
      <Torch x={94} y={74} s={1} />
    </g>
  ),

  // "de stroomuitval": the power cut — a dark room, the lamp is off, a candle gives the only light.
  'w.stroomuitval': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="10" width="100" height="98" rx="4" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="2" />
      <path d="M36 10V26" stroke={PAL.steel} strokeWidth="3" /><path d="M20 46Q22 26 36 26T52 46Z" fill={PAL.steelDark} /><path d="M29 47A7 7 0 0 0 43 47Z" fill={PAL.steel} />
      <path d="M22 56L50 20" stroke={PAL.red} strokeWidth="5" />
      <circle cx="78" cy="56" r="26" fill={PAL.yellow} opacity=".22" /><circle cx="78" cy="56" r="16" fill={PAL.yellowLight} opacity=".35" />
      <path d="M78 66C68 63 71 53 78 42C86 53 88 63 78 66Z" fill={PAL.orange} /><path d="M78 65C73 63 75 57 78 52C82 57 83 63 78 65Z" fill={PAL.yellowShine} />
      <path d="M70 70H86V94H70Z" fill={PAL.paper} /><path d="M81 70H86V94H81Z" fill={PAL.paperShade} /><path d="M78 70V65" stroke={PAL.ink} strokeWidth="1.8" /><path d="M60 94H96L92 100H64Z" fill={PAL.brass} />
      <path d="M12 100H108V104Q108 106 106 106H14Q12 106 12 104Z" fill={PAL.brown} />
    </g>
  ),

  // "de radio": the radio — a portable set with a long aerial, a round speaker and a dial; music and talk come out.
  'w.radio': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={48} ry={4} />
      <path d="M86 46L106 12" stroke={PAL.steelDark} strokeWidth="3.4" /><circle cx="106" cy="12" r="3" fill={PAL.steel} />
      <path d="M32 46V36H78V46" fill="none" stroke={PAL.brown} strokeWidth="6" />
      <rect x="10" y="46" width="100" height="58" rx="6" fill={PAL.redShade} /><rect x="10" y="44" width="100" height="56" rx="6" fill={PAL.red} />
      <circle cx="37" cy="72" r="20" fill={PAL.slate} /><path d="M24 64H50M20 72H54M24 80H50" stroke={PAL.steel} strokeWidth="3" />
      <rect x="64" y="53" width="38" height="16" rx="2" fill={PAL.yellowShine} /><path d="M69 65V60M76 65V62M83 65V60M90 65V62M97 65V60" stroke={PAL.ink} strokeWidth="1.8" /><path d="M80 55V67" stroke={PAL.red} strokeWidth="2.4" />
      <circle cx="74" cy="84" r="8" fill={PAL.paper} /><path d="M74 84L78 79" stroke={PAL.slate} strokeWidth="2.6" /><circle cx="94" cy="84" r="8" fill={PAL.paper} /><path d="M94 84V77" stroke={PAL.slate} strokeWidth="2.6" />
      <Motion x={24} y={38} dir={-120} spread={60} n={3} len={9} gap={8} color={PAL.sky} width={4} />
    </g>
  ),

  // "de deken": the blanket — a thick woollen checked blanket, folded, with its fringe hanging down.
  'w.deken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {[84, 64].map((y) => (
        <g key={y}><path d={`M16 ${y}H98Q110 ${y} 110 ${y + 10}T98 ${y + 20}H16Z`} fill={PAL.blueShade} /><path d={`M16 ${y}H98Q106 ${y} 108 ${y + 6}H16Z`} fill={PAL.blue} /><path d={`M16 ${y + 13}H102`} stroke={PAL.navy} strokeWidth="2" /></g>
      ))}
      <path d="M16 32H98Q110 32 110 44Q110 64 98 64H16Z" fill={PAL.blue} /><path d="M98 32Q110 32 110 44Q110 64 98 64H92V32Z" fill={PAL.blueShade} />
      <path d="M30 32V64M50 32V64M70 32V64M16 42H108M16 54H108" stroke={PAL.yellowLight} strokeWidth="3.4" /><path d="M39 32V64M60 32V64M81 32V64M16 48H109" stroke={PAL.white} strokeWidth="1.6" />
      <path d="M16 34H9M16 41H8M16 48H9M16 55H8M16 62H9" stroke={PAL.yellowLight} strokeWidth="2.6" />
    </g>
  ),

  // "houdbaar": that keeps for a long time (memory picture) — tins on a shelf, and one calendar leaf after
  // the other with a green tick: next year it is still good.
  'w.houdbaar': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="98" width="104" height="8" rx="2" fill={PAL.wood} /><rect x="8" y="103" width="104" height="4" rx="1.4" fill={PAL.woodShade} />
      <Tin x={12} y={96} c={PAL.red} sh={PAL.redShade} /><Tin x={40} y={96} c={PAL.green} sh={PAL.greenShade} /><Tin x={26} y={68} c={PAL.orange} sh={PAL.orangeShade} />
      {[[78, 14], [72, 20], [66, 26]].map(([x, y]) => <g key={x}><rect x={x} y={y} width="36" height="40" rx="2" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.8" /><rect x={x} y={y} width="36" height="9" rx="2" fill={PAL.red} /></g>)}
      <path d="M74 50L82 58L95 42" stroke={PAL.ok} strokeWidth="6.4" fill="none" />
      <path d="M72 84H100M92 76L102 84L92 92" stroke={PAL.sky} strokeWidth="5" fill="none" />
    </g>
  ),

  // "de powerbank": the power bank — the battery block with its little lights, a cable to the phone, which charges.
  'w.powerbank': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={48} ry={3.5} />
      <Phone x={12} y={14} w={42} h={78}><rect x="22" y="38" width="22" height="34" rx="2.4" fill="none" stroke={PAL.ok} strokeWidth="3" /><rect x="28" y="33" width="10" height="5" fill={PAL.ok} /><rect x="24.6" y="54" width="16.8" height="15.4" fill={PAL.ok} /><path d="M35 41L28 53H33L31 63L39 50H34Z" fill={PAL.yellow} /></Phone>
      <path d="M33 92Q34 106 54 104Q66 102 64 88Q62 26 84 26V38" fill="none" stroke={PAL.steelDark} strokeWidth="4" /><rect x="29" y="91" width="8" height="6" rx="1" fill={PAL.steel} /><rect x="80" y="34" width="8" height="8" rx="1" fill={PAL.steel} />
      <rect x="70" y="42" width="40" height="64" rx="5" fill={PAL.navyShade} stroke={PAL.navyRim} strokeWidth="1.6" /><rect x="70" y="42" width="34" height="64" rx="5" fill={PAL.navyLight} />
      <path d="M90 52L79 70H87L84 84L97 65H89Z" fill={PAL.yellow} />{[78, 85, 92].map((x) => <circle key={x} cx={x} cy="96" r="2.4" fill={PAL.lime} />)}<circle cx="99" cy="96" r="2.4" fill={PAL.steelDark} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
