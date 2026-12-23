import type { JSX } from 'react';
import { Arrow, Ground, Hand, PAL, SKIN } from '../kit';
import { Coin } from './parts';

/** An apple with its stem and leaf. */
function Apple({ x, y, r = 10, color = PAL.red, shade = PAL.redShade }: { x: number; y: number; r?: number; color?: string; shade?: string }) {
  const k = r / 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinecap="round">
      <path d="M0 -7C-4 -11 -11 -9 -11 -1C-11 7 -6 11 0 9.4C6 11 11 7 11 -1C11 -9 4 -11 0 -7Z" fill={color} />
      <path d="M6 -8.4C10 -7 11 -4 11 -1C11 7 6 11 0 9.4C6 8 8.6 1 6 -8.4Z" fill={shade} />
      <path d="M0 -7Q0 -11 2 -13" fill="none" stroke={PAL.brown} strokeWidth="2" />
      <path d="M2 -11Q6 -15 10 -12Q6 -9 2 -11Z" fill={PAL.leaf} />
    </g>
  );
}

/** A milk carton with a blue band and a drop on it. */
function Carton({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M0 -46L6 -58H30L36 -46V0H0Z" fill={PAL.paper} stroke={PAL.mist} strokeWidth="1.4" />
      <path d="M26 -46L30 -58L36 -46V0H26Z" fill={PAL.paperShade} />
      <rect x="6" y="-64" width="24" height="7" fill={PAL.blue} />
      <rect x="0" y="-34" width="36" height="24" fill={PAL.blue} />
      <rect x="26" y="-34" width="10" height="24" fill={PAL.blueShade} />
      <path d="M15 -31Q21 -22 21 -19A6 6 0 0 1 9 -19Q9 -22 15 -31Z" fill={PAL.white} />
    </g>
  );
}

/** A long loaf standing up out of a bag. */
const Baguette = ({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) => (
  <g transform={`rotate(${rot} ${x} ${y})`} strokeLinecap="round">
    <rect x={x - 6} y={y - 46} width="12" height="50" rx="6" fill={PAL.card} />
    <path d={`M${x - 3} ${y - 34}L${x + 3} ${y - 38}M${x - 3} ${y - 24}L${x + 3} ${y - 28}M${x - 3} ${y - 14}L${x + 3} ${y - 18}`} stroke={PAL.cardDark} strokeWidth="2.2" />
  </g>
);

/** One low shoe seen from the side, toe right. */
const Shoe = ({ x, y, c, sh }: { x: number; y: number; c: string; sh: string }) => (
  <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 -24Q8 -20 18 -24L30 -13Q48 -10 52 0H0Q-3 -12 0 -24Z" fill={c} />
    <path d="M0 -5H51.4Q52 -2 52 0H0Z" fill={sh} />
    <path d="M18 -24L30 -13L24 -9L10 -21Z" fill={sh} />
    <path d="M15 -17L20 -22M20 -13L25 -18" stroke={PAL.white} strokeWidth="2.2" />
    <rect x="-1" y="0" width="54" height="5" rx="2" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="1" />
  </g>
);

const Sock = ({ x, y, c, sh, stripe }: { x: number; y: number; c: string; sh: string; stripe: string }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <path d="M0 0H24V48Q25 54 32 58L42 64Q50 70 44 78Q38 84 28 80L8 70Q-1 65 0 54Z" fill={c} />
    <path d="M17 0H24V48Q25 54 32 58L42 64Q50 70 44 78Q42 80 39 81Q42 72 32 66Q17 58 17 48Z" fill={sh} />
    <rect x="-1.4" y="-3" width="26.8" height="10" rx="2" fill={stripe} />
    <rect x="0" y="14" width="24" height="5" fill={stripe} /><rect x="0" y="25" width="24" height="5" fill={stripe} />
  </g>
);

export default {
  // "het brood": the bread — a brown loaf with two slices cut off, on a board.
  'w.brood': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={102} rx={50} ry={4} />
      <rect x="10" y="90" width="100" height="10" rx="3" fill={PAL.wood} />
      <rect x="10" y="96" width="100" height="4" rx="2" fill={PAL.woodShade} />
      <path d="M44 90V52Q36 44 44 36Q50 30 62 30H92Q108 30 110 44Q110 50 105 54V90Z" fill={PAL.cardDark} />
      <path d="M56 38L64 46M70 34L78 42M86 34L94 42" stroke={PAL.card} strokeWidth="4" />
      <path d="M94 32Q108 32 110 44Q110 50 105 54V90H94Z" fill={PAL.brown} opacity=".35" />
      {[28, 12].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M4 90V56Q-3 50 2 42Q6 37 18 37T34 42Q39 50 32 56V90Z" fill={PAL.cardDark} />
          <path d="M8 86V55Q2 50 6 45Q9 41 18 41T30 45Q34 50 28 55V86Z" fill={PAL.tape} />
          <circle cx="14" cy="56" r="1.6" fill={PAL.card} /><circle cx="22" cy="66" r="1.6" fill={PAL.card} /><circle cx="14" cy="76" r="1.6" fill={PAL.card} />
        </g>
      ))}
    </g>
  ),

  // "de melk": the milk — a carton with a drop on it and a full glass of milk.
  'w.melk': () => (
    <g>
      <Ground cx={60} cy={104} rx={44} ry={4} />
      <Carton x={16} y={104} s={1.36} />
      <path d="M74 54H108L103 104H79Z" fill={PAL.ice} opacity=".75" stroke={PAL.blueLight} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M76 66H106L102.4 101H79.6Z" fill={PAL.white} />
      <path d="M97 66H106L102.4 101H94Z" fill={PAL.paperShade} />
      <ellipse cx="91" cy="66" rx="15" ry="3" fill={PAL.paper} />
    </g>
  ),

  // "de kaas": the cheese — a yellow Dutch cheese wheel with a wedge cut out in front, holes in it.
  'w.kaas': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={103} rx={50} ry={4} />
      <path d="M14 46V76Q14 94 58 94T102 76V46Z" fill={PAL.yellowShade} />
      <ellipse cx="58" cy="46" rx="44" ry="20" fill={PAL.yellow} />
      <path d="M58 46L36 64Q20 58 14 46Z" fill={PAL.yellowLight} opacity=".5" />
      {/* The wedge in front */}
      <path d="M52 76L108 62V88L52 102Z" fill={PAL.yellow} />
      <path d="M52 76L108 62L80 52Z" fill={PAL.yellowLight} />
      <path d="M52 76V102L46 96V72L80 52Z" fill={PAL.orange} />
      <circle cx="66" cy="87" r="5" fill={PAL.yellowShade} /><circle cx="84" cy="80" r="4" fill={PAL.yellowShade} /><circle cx="97" cy="80" r="5" fill={PAL.yellowShade} /><circle cx="78" cy="92" r="2.6" fill={PAL.yellowShade} />
    </g>
  ),

  // "de groente": the vegetables — broccoli, carrots and a pepper side by side.
  'w.groente': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      <path d="M26 66H46L43 102H31Z" fill={PAL.lime} />
      <path d="M38 66H46L43 102H37Z" fill={PAL.leaf} />
      <g fill={PAL.greenShade}><circle cx="20" cy="56" r="12" /><circle cx="52" cy="56" r="12" /><circle cx="36" cy="62" r="13" /></g>
      <g fill={PAL.green}><circle cx="27" cy="42" r="13" /><circle cx="45" cy="42" r="13" /><circle cx="36" cy="33" r="12" /></g>
      <path d="M24 36Q26 32 30 32M40 28Q44 27 46 31" stroke={PAL.leaf} strokeWidth="2.6" fill="none" />
      <path d="M85 32Q80 16 72 14M86 32Q88 16 86 10M88 32Q96 18 102 16" stroke={PAL.leafShade} strokeWidth="5" fill="none" />
      <path d="M76 38Q76 30 86 30Q97 30 97 38L90 98Q87 104 84 98Z" fill={PAL.orange} />
      <path d="M91 31Q97 32 97 38L90 98Q88 102 86 101Z" fill={PAL.orangeShade} />
      <path d="M79 48H86M80 62H85M88 74H91" stroke={PAL.orangeShade} strokeWidth="2.2" />
      <path d="M56 76Q48 78 50 92Q52 106 62 104Q68 106 74 104Q84 106 84 90Q84 76 76 77Q66 73 56 76Z" fill={PAL.red} />
      <path d="M74 77Q84 76 84 90Q84 106 74 104Q78 92 74 77Z" fill={PAL.redShade} />
      <path d="M66 77Q66 70 72 68" stroke={PAL.leafShade} strokeWidth="5" fill="none" />
    </g>
  ),

  // "het fruit": the fruit — a bowl with an apple, bananas, an orange and grapes.
  'w.fruit': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={34} ry={4} />
      <path d="M20 26Q22 62 62 70L68 60Q36 52 30 24Z" fill={PAL.yellow} />
      <path d="M20 26Q22 62 62 70L64.6 66Q28 56 24 25Z" fill={PAL.yellowShade} />
      <path d="M19 27L25 21L31 24" stroke={PAL.brown} strokeWidth="4" fill="none" />
      <circle cx="56" cy="50" r="16" fill={PAL.orange} /><path d="M64 36Q74 42 71 55Q68 64 58 66Q68 54 64 36Z" fill={PAL.orangeShade} />
      <Apple x={84} y={50} r={16} />
      <g fill={PAL.purple}>{[[98, 58], [104, 66], [94, 68], [100, 74]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" />)}</g>
      <path d="M10 66H110Q106 100 74 102H46Q14 100 10 66Z" fill={PAL.sky} />
      <path d="M96 66H110Q106 100 74 102H64Q92 96 96 66Z" fill={PAL.skyShade} />
      <rect x="44" y="100" width="32" height="6" rx="2" fill={PAL.skyShade} />
    </g>
  ),

  // "de rijst": the rice — a red bowl heaped with white rice, grains on it, two chopsticks across.
  'w.rijst': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={34} ry={4} />
      <path d="M18 64Q22 28 60 28T102 64Z" fill={PAL.paperShade} />
      <path d="M18 62Q22 26 58 26Q92 26 98 62Z" fill={PAL.white} />
      <path d="M34 48L39 45M48 38L54 38M66 36L71 39M80 47L84 51M44 56L49 53M58 50L64 50M72 58L76 55M30 60L35 58" stroke={PAL.line} strokeWidth="3" />
      <path d="M88 14L62 50M100 20L70 52" stroke={PAL.woodShade} strokeWidth="4.4" />
      <path d="M10 62H110Q106 98 74 102H46Q14 98 10 62Z" fill={PAL.red} />
      <path d="M94 62H110Q106 98 74 102H62Q92 94 94 62Z" fill={PAL.redShade} />
      <path d="M14 72Q60 82 106 72" stroke={PAL.yellowLight} strokeWidth="3.4" fill="none" />
      <rect x="44" y="100" width="32" height="6" rx="2" fill={PAL.redShade} />
    </g>
  ),

  // "de supermarkt": the supermarket — the shop from the street: fruit crates in the window, a
  // striped awning and a trolley at the door.
  'w.supermarkt': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <rect x="10" y="20" width="100" height="86" rx="2" fill={PAL.paper} />
      <rect x="100" y="20" width="10" height="86" fill={PAL.paperShade} />
      <rect x="10" y="14" width="100" height="18" rx="2" fill={PAL.green} />
      <path d="M48 19H51L54 27H66L69 21H53" fill="none" stroke={PAL.white} strokeWidth="2.6" /><circle cx="56" cy="30" r="1.6" fill={PAL.white} /><circle cx="65" cy="30" r="1.6" fill={PAL.white} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M${10 + i * 10} 32H${20 + i * 10}V42A5 5 0 0 1 ${10 + i * 10} 42Z`} fill={i % 2 ? PAL.white : PAL.red} />)}
      <rect x="16" y="52" width="50" height="40" fill={PAL.ice} />
      <path d="M16 72H66" stroke={PAL.wood} strokeWidth="4" />
      {[23, 33, 43].map((x) => <circle key={x} cx={x} cy="65" r="5" fill={PAL.red} />)}
      <rect x="51" y="57" width="11" height="13" fill={PAL.blue} />
      {[23, 33].map((x) => <circle key={x} cx={x} cy="87" r="5" fill={PAL.orange} />)}
      <circle cx="47" cy="86" r="6" fill={PAL.leaf} /><circle cx="58" cy="86" r="6" fill={PAL.leafShade} />
      <rect x="12" y="92" width="58" height="8" fill={PAL.wood} />
      <rect x="76" y="50" width="24" height="56" fill={PAL.slate} /><rect x="78" y="52" width="9.4" height="54" fill={PAL.ice} /><rect x="89" y="52" width="9.4" height="54" fill={PAL.ice} />
    </g>
  ),

  // "de boodschappen": the groceries — a full paper bag: bread, milk, a carrot and an apple stick out.
  'w.boodschappen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={40} ry={4} />
      <Baguette x={38} y={56} rot={-12} />
      <Carton x={46} y={78} s={0.94} />
      <path d="M92 26Q88 14 82 12M93 26Q98 14 104 14" stroke={PAL.leafShade} strokeWidth="4" fill="none" />
      <path d="M86 32Q87 25 93 25Q100 26 99 33L88 66H80Z" fill={PAL.orange} />
      <Apple x={74} y={53} r={11} />
      <path d="M22 56L30 60L38 55L46 60L54 55L62 60L70 55L78 60L86 55L98 60L94 107H26Z" fill={PAL.card} />
      <path d="M84 56L98 60L94 107H80Z" fill={PAL.cardShade} />
      <path d="M46 70V78Q46 86 58 86T70 78V70" fill="none" stroke={PAL.cardDark} strokeWidth="3.6" />
    </g>
  ),

  // "het boodschappenlijstje": the shopping list — a note with little pictures of what to buy, the
  // first two ticked off, and a pencil.
  'w.boodschappenlijstje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-4 56 60)">
        <rect x="20" y="13" width="66" height="98" rx="3" fill={PAL.yellowShade} />
        <rect x="20" y="10" width="66" height="98" rx="3" fill={PAL.yellowShine} />
        <path d="M28 10V17M38 10V17M48 10V17M58 10V17M68 10V17M78 10V17" stroke={PAL.steelDark} strokeWidth="2.6" />
        {[30, 50, 70, 90].map((y, i) => (
          <g key={y}>
            <rect x="27" y={y - 6} width="12" height="12" rx="2" fill={PAL.white} stroke={PAL.steel} strokeWidth="1.8" />
            {i < 2 && <path d={`M29.6 ${y}L32.6 ${y + 3.4}L39 ${y - 6}`} fill="none" stroke={PAL.ok} strokeWidth="3.4" />}
            <path d={`M64 ${y}H78`} stroke={PAL.line} strokeWidth="2.6" />
          </g>
        ))}
        <path d="M46 34V27Q44 22 52 22T58 27V34Z" fill={PAL.cardDark} />
        <Carton x={47} y={59} s={0.27} />
        <Apple x={52} y={71} r={6.4} />
        <path d="M46 95L60 88V95Z" fill={PAL.yellow} /><path d="M46 95H60" stroke={PAL.yellowShade} strokeWidth="2" />
      </g>
      <g transform="rotate(34 98 74)">
        <rect x="94" y="42" width="9" height="46" fill={PAL.red} /><rect x="100" y="42" width="3" height="46" fill={PAL.redShade} />
        <path d="M94 88L98.5 100L103 88Z" fill={PAL.tape} /><path d="M97 95.6L98.5 100L100 95.6Z" fill={PAL.ink} />
        <rect x="94" y="36" width="9" height="7" rx="2" fill={PAL.silverShade} />
      </g>
    </g>
  ),

  // "het mandje": the shopping basket — a red plastic basket with its two handles up, a few things in it.
  'w.mandje': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={105} rx={42} ry={4} />
      <path d="M26 58Q30 18 60 18T94 58" fill="none" stroke={PAL.steelDark} strokeWidth="5" />
      <path d="M34 58Q40 28 60 28T86 58" fill="none" stroke={PAL.slate} strokeWidth="5" />
      <Apple x={44} y={54} r={10} color={PAL.leaf} shade={PAL.leafShade} />
      <rect x="58" y="40" width="18" height="24" rx="2" fill={PAL.blue} /><rect x="58" y="47" width="18" height="8" fill={PAL.white} />
      <path d="M12 58H108L98 104H22Z" fill={PAL.red} />
      <path d="M94 58H108L98 104H86Z" fill={PAL.redShade} />
      <rect x="9" y="55" width="102" height="9" rx="3" fill={PAL.redShade} />
      {[74, 86].map((y) => <path key={y} d={`M30 ${y}H36M44 ${y}H50M58 ${y}H64M72 ${y}H78M86 ${y}H90`} stroke={PAL.redShade} strokeWidth="6" />)}
    </g>
  ),

  // "de zelfscankassa": the self-checkout — a till with a screen and a card reader, a hand moves the
  // milk over the red light of the scanner.
  'w.zelfscankassa': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={56} cy={107} rx={46} ry={3.5} />
      <rect x="46" y="44" width="10" height="34" fill={PAL.steelDark} />
      <rect x="12" y="10" width="62" height="42" rx="4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" />
      <rect x="17" y="15" width="52" height="32" rx="1" fill="#e3f5ff" />
      <Apple x={30} y={31} r={8} /><path d="M44 25H62M44 32H58" stroke={PAL.line} strokeWidth="3" /><rect x="44" y="38" width="20" height="6" rx="2" fill={PAL.ok} />
      <rect x="10" y="76" width="82" height="30" rx="3" fill={PAL.steel} />
      <rect x="82" y="76" width="10" height="30" fill={PAL.steelDark} />
      <rect x="10" y="73" width="82" height="8" rx="2" fill={PAL.mist} />
      <path d="M22 77H50" stroke={PAL.red} strokeWidth="3.4" />
      <path d="M24 74L30 60M48 74L42 60" stroke={PAL.redLight} strokeWidth="2.4" />
      <Hand pose="hold" x={108} y={74} rotate={-68} scale={0.66} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={24} />
      <Carton x={70} y={72} s={0.5} />
    </g>
  ),

  // "goedkoop": cheap (memory picture) — a price tag with one small coin on it and a green arrow down.
  'w.goedkoop': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M12 42L34 18H80Q84 18 84 22V84Q84 88 80 88H34Q30 88 28 84L12 66Q9 54 12 42Z" fill={PAL.yellowShade} transform="translate(2 3)" />
      <path d="M12 42L34 18H80Q84 18 84 22V84Q84 88 80 88H34Q30 88 28 84L12 66Q9 54 12 42Z" fill={PAL.yellow} />
      <circle cx="25" cy="53" r="5" fill={PAL.white} stroke={PAL.yellowDark} strokeWidth="2" />
      <Coin x={57} y={53} r={16} />
      <Arrow from={[98, 24]} to={[98, 104]} color={PAL.ok} width={11} head={18} />
    </g>
  ),

  // "de kleren": the clothes — a rail with a dress, a shirt and trousers on hangers.
  'w.kleren': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={50} ry={3.5} />
      <path d="M14 104V18H106V104M8 106H22M98 106H112" fill="none" stroke={PAL.steelDark} strokeWidth="4" />
      {[34, 61, 88].map((x) => <path key={x} d={`M${x} 18V26M${x - 11} 34L${x} 26L${x + 11} 34`} fill="none" stroke={PAL.steel} strokeWidth="2.6" />)}
      <path d="M26 31L34 38L42 31L46 36L42 52L50 88H18L26 52L22 36Z" fill={PAL.red} /><path d="M42 31L46 36L42 52L50 88H40L37 52V36Z" fill={PAL.redShade} />
      <path d="M50 31H56Q61 37 66 31H72L80 44L74 48L71 44V76H51V44L48 48L42 44Z" fill={PAL.sky} /><path d="M66 31H72L80 44L74 48L71 44V76H64Z" fill={PAL.skyShade} />
      <path d="M78 32H98L101 94H91L88 50L85 94H75Z" fill={PAL.navyLight} stroke={PAL.navyRim} strokeWidth="1.2" /><path d="M92 32H98L101 94H94Z" fill={PAL.navy} />
    </g>
  ),

  // "de broek": the trousers — a pair of jeans, front, with a belt loop, pockets and a button.
  'w.broek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M32 12H88L98 108H70L60 48L50 108H22Z" fill={PAL.blue} />
      <path d="M74 12H88L98 108H84Z" fill={PAL.blueShade} />
      <path d="M50 108L60 48L70 108H66L60 70L54 108Z" fill={PAL.blueShade} />
      <rect x="31" y="10" width="58" height="9" rx="1.5" fill={PAL.blueShade} />
      <circle cx="60" cy="15" r="3" fill={PAL.brass} />
      <path d="M60 20V44M34 22Q36 34 46 34L48 20M86 22Q84 34 74 34L72 20" fill="none" stroke={PAL.blueLight} strokeWidth="2" />
      <path d="M24 100H51M69 100H97" stroke={PAL.blueLight} strokeWidth="2.4" />
    </g>
  ),

  // "de trui": the sweater — a warm knitted jumper with a round collar, ribbed cuffs and a pattern.
  'w.trui': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M42 18H78L96 28L112 86L96 92L86 58V104H34V58L24 92L8 86L24 28Z" fill={PAL.orange} />
      <path d="M78 18L96 28L112 86L96 92L86 58V104H76V30Z" fill={PAL.orangeShade} />
      <path d="M42 18Q60 34 78 18L74 13H46Z" fill={PAL.orangeShade} />
      <path d="M46 14Q60 25 74 14" fill="none" stroke={PAL.orangeLight} strokeWidth="3" />
      <path d="M35 52L43 44L51 52L59 44L67 52L75 44L85 53" fill="none" stroke={PAL.yellowShine} strokeWidth="4" />
      <path d="M35 64H85" stroke={PAL.yellowShine} strokeWidth="3" strokeDasharray="4 6" />
      <path d="M36 97H84M42 94V104M52 94V104M62 94V104M72 94V104M11 80L26 86M110 80L94 86" stroke={PAL.orangeLight} strokeWidth="2.4" />
    </g>
  ),

  // "de schoenen": the shoes — a pair of brown lace-up shoes.
  'w.schoenen': () => (
    <g>
      <Ground cx={60} cy={94} rx={50} ry={5} />
      <g transform="translate(26 74) scale(1.5)"><Shoe x={0} y={0} c={PAL.cardShade} sh={PAL.cardDark} /></g>
      <g transform="translate(12 92) scale(1.6)"><Shoe x={0} y={0} c={PAL.cardDark} sh={PAL.brown} /></g>
    </g>
  ),

  // "de sokken": the socks — a pair of striped socks.
  'w.sokken': () => (
    <g>
      <g transform="translate(58 14) scale(1.04)"><Sock x={0} y={0} c={PAL.green} sh={PAL.greenShade} stripe={PAL.yellowLight} /></g>
      <g transform="translate(16 24) scale(1.04)"><Sock x={0} y={0} c={PAL.leaf} sh={PAL.leafShade} stripe={PAL.yellowLight} /></g>
    </g>
  ),

  // "het shirt": the T-shirt — a plain short-sleeved shirt with a round neck.
  'w.shirt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M42 16Q60 30 78 16L112 36L100 60L86 53V106H34V53L20 60L8 36Z" fill={PAL.purpleLight} />
      <path d="M78 16L112 36L100 60L86 53V106H74V24Z" fill={PAL.purple} />
      <path d="M42 16Q60 32 78 16" fill="none" stroke={PAL.purpleShade} strokeWidth="4" />
      <path d="M13 40L24 56M107 40L97 55M36 100H84" stroke={PAL.purpleShade} strokeWidth="1.8" fill="none" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
