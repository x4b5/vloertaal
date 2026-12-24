import type { JSX, ReactNode } from 'react';
import { Bust } from '../bust';
import { ChildBust } from '../child';
import { House } from '../daily/parts';
import { Bubble, Ground, Hand, PAL, SKIN } from '../kit';
import { Splash } from '../verf';

/** A face cut out large on a round card, for the parts of the head: the yellow ring says which one. */
const Ring = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <circle cx={x} cy={y} r={r} fill="none" stroke={PAL.yellow} strokeWidth="4.6" />
);

/** A plate, seen from above at a slant. */
const Plate = ({ x, y, rx }: { x: number; y: number; rx: number }) => (
  <g>
    <ellipse cx={x} cy={y + 2.4} rx={rx} ry={rx * 0.34} fill={PAL.line} />
    <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.34} fill={PAL.white} stroke={PAL.mist} strokeWidth="1.4" />
    <ellipse cx={x} cy={y} rx={rx * 0.68} ry={rx * 0.21} fill={PAL.paperShade} />
  </g>
);

/** The pair of legs from the hips down, in shorts and shoes, seen from the front. */
const Legs = ({ bare, children }: { bare: string; children?: ReactNode }) => (
  <g strokeLinejoin="round">
    <Ground cx={60} cy={108} rx={36} ry={4} />
    <path d="M42 34L44 70L42 98H54L58 70V34Z" fill={bare} /><path d="M78 34L76 70L78 98H66L62 70V34Z" fill={SKIN.amina[1]} />
    <path d="M36 12H84L86 44H63L60 34L57 44H34Z" fill={PAL.blue} /><path d="M72 12H84L86 44H72Z" fill={PAL.blueShade} />
    <path d="M36 12H84V19H36Z" fill={PAL.navy} />
    <path d="M41 96H55V104Q55 108 51 108H31Q29 101 41 96Z" fill={PAL.slate} /><path d="M79 96H65V104Q65 108 69 108H89Q91 101 79 96Z" fill={PAL.slateDark} />
    {children}
  </g>
);

export default {
  // "de jongen", "het meisje": a boy and a girl of school age.
  'w.jongen': () => <ChildBust x={60} y={112} scale={0.92} hair="short" tone="brown" expr="pleased" shirt={[PAL.sky, PAL.skyShade]} bold />,
  'w.meisje': () => <ChildBust x={60} y={112} scale={0.92} hair="tails" tone="dark" lash skin={SKIN.jada} expr="pleased" shirt={[PAL.orange, PAL.orangeShade]} bold />,
  // "de vrouw": the woman.
  'w.vrouw': () => <Bust who="jada" x={60} y={118} scale={0.84} expr="pleased" bold />,
  // "de vriendin" (memory picture): two friends side by side, a heart between them.
  'w.vriendin': () => (
    <g>
      <Bust who="jada" x={35} y={114} scale={0.66} expr="joy" bold />
      <Bust who="amina" x={85} y={114} scale={0.66} expr="joy" flip bold />
      <g transform="translate(0 7)">
        <rect x="8" y="98" width="104" height="13" rx="2" fill={PAL.wood} />
        <rect x="8" y="106" width="104" height="5" rx="1" fill={PAL.woodShade} />
        {[46, 74].map((cx, i) => (
          <g key={cx}>
            <path d={`M${cx - 8} 82H${cx + 8}L${cx + 6} 99H${cx - 6}Z`} fill={i ? PAL.orange : PAL.sky} />
            <path d={`M${cx + 7.4} 86Q${cx + 13.6} 86 ${cx + 12.6} 90.6Q${cx + 11.6} 95 ${cx + 6.6} 94`} fill="none" stroke={i ? PAL.orange : PAL.sky} strokeWidth="2.6" />
            <ellipse cx={cx} cy="82" rx="8" ry="2.2" fill={PAL.brown} />
          </g>
        ))}
      </g>
    </g>
  ),
  // "de buurman": the man next door, waving over the hedge in front of his house.
  'w.buurman': () => (
    <g strokeLinejoin="round">
      <House x={86} y={104} w={60} wall={PAL.paper} wallShade={PAL.paperShade} door={PAL.blue} />
      <Bust who="henk" x={48} y={104} scale={0.66} expr="pleased" bold reach={[{ side: 'l', x: 11, y: 54, scale: 0.52, mirror: true, elbow: [12, 81] }]} />
      <path d="M4 112V96Q8 88 15 92Q21 84 29 91Q37 85 44 92Q52 85 60 92Q68 85 75 92Q83 85 91 92Q99 86 106 92Q114 88 116 96V112Z" fill={PAL.leaf} />
      <path d="M4 104H116V112H4Z" fill={PAL.leafShade} />
    </g>
  ),
  // "heten" (memory picture): someone points at the name on their badge.
  'w.heten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="amina" x={38} y={106} scale={0.7} expr="pleased" talk bold reach={[{ side: 'r', pose: 'pinch', x: 83.4, y: 118.8, rotate: 20, scale: 0.5, elbow: [80, 122], under: (
        <>
      <rect x="54" y="60" width="58" height="42" rx="5" fill={PAL.red} />
      <rect x="54" y="74" width="58" height="22" fill={PAL.white} />
      <path d="M66 67H100" stroke={PAL.white} strokeWidth="3.4" />
      <path d="M62 88Q66 78 69 88T76 88Q79 79 82 88T89 87Q93 80 96 87T104 86" fill="none" stroke={PAL.navy} strokeWidth="3.4" />
        </>
      ) }]} />
    </g>
  ),

  // "blij", "verdrietig": two clear faces.
  'w.blij': () => (
    <g strokeLinecap="round">
      <Bust who="bram" x={60} y={118} scale={0.88} expr="joy" bold />
      {[[16, 40, -50], [12, 62, -80], [104, 40, 50], [108, 62, 80]].map(([x, y, a]) => <path key={x} d="M0 5V-6" stroke={PAL.yellow} strokeWidth="5" transform={`translate(${x} ${y}) rotate(${a})`} />)}
    </g>
  ),
  'w.verdrietig': () => (
    <g>
      <Bust who="henk" x={60} y={118} scale={0.88} emotion="sad" bold />
      <path transform="translate(73 61) scale(.68) translate(-73 -66)" d="M73 66Q78 73 78 76A5 5 0 0 1 68 76Q68 73 73 66Z" fill={PAL.ice} stroke={PAL.sky} strokeWidth="1.4" />
    </g>
  ),
  // "de honger" (memory picture): an empty plate, and someone who thinks of bread.
  'w.honger': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bubble x={56} y={8} w={56} h={38} tail="left">
        <path d="M66 36V25Q62 16 74 16H94Q106 16 102 25V36Z" fill={PAL.card} /><path d="M70 33V25Q68 20 76 20H92Q100 20 98 25V33Z" fill={PAL.tape} />
      </Bubble>
      <Bust who="jada" x={40} y={96} scale={0.62} emotion="worried" bold />
      <path d="M6 92H114V104H6Z" fill={PAL.wood} /><path d="M6 100H114V106H6Z" fill={PAL.woodShade} />
      <Plate x={78} y={91} rx={24} />
    </g>
  ),
  // "lachen": two colleagues laugh together.
  'w.lachen': () => (
    <g strokeLinecap="round">
      <Bust who="bram" x={36} y={114} scale={0.68} expr="joy" squint bold />
      <Bust who="jada" x={86} y={114} scale={0.68} expr="joy" squint flip bold />
      {[[60, 24, 0], [49, 28, -30], [71, 28, 30]].map(([x, y, a]) => <path key={x} d="M0 5V-7" stroke={PAL.yellow} strokeWidth="4.6" transform={`translate(${x} ${y}) rotate(${a})`} />)}
    </g>
  ),
  // "voelen" (memory picture): a hand feels how soft the blanket is.
  'w.voelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 78Q24 66 42 74T78 74T112 76V104Q92 112 72 104T34 106T8 102Z" fill={PAL.purpleLight} />
      <path d="M8 92Q24 84 42 92T78 92T112 92V104Q92 112 72 104T34 106T8 102Z" fill={PAL.purple} />
      {[[20, 82], [98, 82], [88, 100], [30, 98], [56, 101]].map(([x, y]) => <path key={x} d={`M${x} ${y}l-3 -4M${x} ${y}l1 -5M${x} ${y}l4 -3`} stroke={PAL.white} strokeWidth="1.8" />)}
      <Hand pose="press" x={78} y={38} rotate={-140} scale={0.95} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={66} />
      <path d="M22 66Q18 60 22 54M34 62Q30 55 34 49" fill="none" stroke={PAL.yellow} strokeWidth="3.6" />
    </g>
  ),
  // "denken" (memory picture): someone thinks; the thought in a cloud.
  'w.denken': () => (
    <g>
      <Bust who="henk" x={42} y={118} scale={0.8} expr="thinking" bold />
      <g fill={PAL.white} stroke={PAL.line} strokeWidth="1.8">
        <circle cx="70" cy="54" r="3.4" /><circle cx="76" cy="46" r="5" />
        <path d="M74 36Q64 34 67 24Q68 14 79 15Q84 5 95 9Q106 7 107 17Q116 21 112 31Q109 40 98 37Q88 44 74 36Z" />
      </g>
      <path d="M86 19Q87 14 92 15Q97 17 94 21Q91 23 91 26M91 31V31.4" fill="none" stroke={PAL.sky} strokeWidth="3.6" strokeLinecap="round" />
    </g>
  ),

  // The body: "de neus", "het oor", "de mond" large on a card of skin; the ring shows the part.
  'w.neus': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="60" r="50" fill={SKIN.bram[0]} />
      <path d="M22 34Q32 27 43 32M77 32Q88 27 98 34" fill="none" stroke={PAL.brown} strokeWidth="4.6" />
      {[34, 86].map((x) => <g key={x}><ellipse cx={x} cy="44" rx="8" ry="5" fill={PAL.white} /><circle cx={x} cy="44" r="3.8" fill={PAL.skyShade} /><circle cx={x} cy="44" r="1.8" fill={PAL.ink} /><path d={`M${x - 8.6} 43Q${x} 35.6 ${x + 8.6} 43`} fill="none" stroke={PAL.brown} strokeWidth="2.6" /></g>)}
      <path d="M57 28Q55 48 47 64Q40 76 49 80Q54 82 60 86Q66 82 71 80Q80 76 73 64Q65 48 63 28Z" fill={SKIN.bram[1]} opacity=".45" />
      <path d="M56 30Q55 50 47 64Q41 76 50 79Q55 79 60 85Q65 79 70 79Q79 76 73 64" fill="none" stroke={SKIN.bram[1]} strokeWidth="3.6" />
      <path d="M52 76Q54 73 57 77M68 76Q66 73 63 77" fill="none" stroke={PAL.brown} strokeWidth="3" />
      <Ring x={60} y={66} r={27} />
    </g>
  ),
  'w.oor': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 60A50 50 0 0 1 60 10V110A50 50 0 0 1 10 60Z" fill={SKIN.amina[1]} />
      <path d="M10 60A50 50 0 0 1 60 10Q48 34 46 60T60 110A50 50 0 0 1 10 60Z" fill={SKIN.amina[0]} />
      <path d="M50 46Q52 24 72 24Q94 26 92 50Q91 64 80 72Q75 78 74 86Q71 97 61 95Q51 92 52 78Z" fill={SKIN.amina[0]} stroke={SKIN.amina[1]} strokeWidth="2.6" />
      <path d="M60 46Q62 33 73 34Q84 36 82 50Q80 58 74 62Q68 67 67 74" fill="none" stroke={SKIN.amina[1]} strokeWidth="4" />
      <path d="M62 60Q70 56 68 48" fill="none" stroke={SKIN.amina[1]} strokeWidth="4" />
      <path d="M100 40Q106 50 100 62M108 34Q117 50 108 68" fill="none" stroke={PAL.sky} strokeWidth="4" />
    </g>
  ),
  'w.mond': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="60" r="50" fill={SKIN.jada[0]} />
      <path d="M22 56Q34 40 50 40Q56 40 60 44Q64 40 70 40Q86 40 98 56Q86 84 60 84T22 56Z" fill="#b5524f" />
      <path d="M30 56Q46 52 60 54T90 56Q80 74 60 74T30 56Z" fill={PAL.mouth} />
      <path d="M36 55Q48 53 60 54T84 55Q80 62 60 62T36 55Z" fill={PAL.white} />
      <path d="M46 71Q60 62 74 71Q66 75 60 74.6T46 71Z" fill={PAL.clayLight} />
      <path d="M48 21Q50 26 54 26M72 21Q70 26 66 26M50 95Q60 99 70 95" fill="none" stroke={SKIN.jada[1]} strokeWidth="3" />
    </g>
  ),
  // "de tand": one big tooth.
  'w.tand': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M28 40Q26 18 46 18Q54 18 60 22Q66 18 74 18Q94 18 92 40Q90 56 84 66Q82 74 80 90Q78 104 72 102Q67 100 66 86Q65 74 60 74T54 86Q53 100 48 102Q42 104 40 90Q38 74 36 66Q30 56 28 40Z" fill={PAL.white} stroke={PAL.line} strokeWidth="2.4" />
      <path d="M80 20Q94 22 92 40Q90 56 84 66Q82 74 80 90Q78 104 72 102Q76 84 78 68Q86 40 80 20Z" fill={PAL.mist} />
      <path d="M38 34Q38 27 46 27" fill="none" stroke={PAL.ice} strokeWidth="4" />
    </g>
  ),
  // "het been": the leg, pointed out from the hip to the ankle.
  'w.been': () => (
    <Legs bare={SKIN.amina[0]}>
      <path d="M22 26V94M15 33L22 25L29 33M15 87L22 95L29 87" fill="none" stroke={PAL.yellow} strokeWidth="5" strokeLinecap="round" />
    </Legs>
  ),
  // "de voet": a bare foot from the side.
  'w.voet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={98} rx={46} ry={4.4} />
      <path d="M28 8H54V44Q56 58 70 66Q86 72 100 78Q110 82 108 91Q106 97 98 97H40Q22 98 22 82Q22 72 28 60Z" fill={SKIN.henk[0]} />
      <path d="M28 8H36V60Q30 74 32 84Q36 92 50 92H108Q105 97 98 97H40Q22 98 22 82Q22 72 28 60Z" fill={SKIN.henk[1]} opacity=".6" />
      <path d="M94 82Q98 85 97 90M87 80Q91 84 90 89" fill="none" stroke={SKIN.henk[1]} strokeWidth="2.6" />
      <path d="M102 82Q107 84 106 88Q102 88 100 85Z" fill={PAL.white} opacity=".7" />
      <path d="M26 8H56V22H26Z" fill={PAL.blue} /><path d="M26 17H56V24H26Z" fill={PAL.blueShade} />
    </g>
  ),

  // "mooi" and "lelijk" (memory pictures): a vase with fresh flowers, and one cracked with a dead one.
  'w.mooi': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 74V42M60 74L38 44M60 74L83 46" stroke={PAL.leafShade} strokeWidth="4" />
      <path d="M54 62Q42 64 38 56Q48 52 54 62ZM66 62Q78 64 82 56Q72 52 66 62Z" fill={PAL.leaf} />
      {([[60, 28, PAL.red, PAL.redShade], [34, 38, PAL.orange, PAL.orangeShade], [87, 40, PAL.purple, PAL.purpleShade]] as const).map(([x, y, c, d]) => (
        <g key={x}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x} cy={y - 8} r="7.4" fill={a > 90 && a < 270 ? d : c} transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r="5" fill={PAL.yellow} /></g>
      ))}
      <path d="M44 70H76L72 80Q82 88 78 100Q76 106 70 106H50Q44 106 42 100Q38 88 48 80Z" fill={PAL.sky} /><path d="M68 70H76L72 80Q82 88 78 100Q76 106 70 106H62Q72 92 66 80Z" fill={PAL.skyShade} />
      <path d="M100 74L103 82L111 85L103 88L100 96L97 88L89 85L97 82Z" fill={PAL.yellow} />
    </g>
  ),
  'w.lelijk': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M56 74Q58 44 70 36Q84 30 88 46" fill="none" stroke={PAL.brown} strokeWidth="4" />
      <path d="M80 44Q76 56 82 62L87 52L92 62Q100 56 94 44Q87 40 80 44Z" fill={PAL.cardDark} />
      <path d="M58 58Q46 60 42 68Q54 70 58 58Z" fill={PAL.cardShade} />
      <path d="M40 71L48 76L54 69L62 76L70 70L78 74L73 82Q82 90 78 101Q76 106 70 106H50Q42 106 41 98Q36 88 47 80Z" fill={PAL.line} />
      <path d="M66 74L70 70L78 74L73 82Q82 90 78 101Q76 106 70 106H62Q72 92 66 80Z" fill={PAL.steel} />
      <path d="M52 78L58 86L52 92L60 102" fill="none" stroke={PAL.slate} strokeWidth="2.6" />
      <path d="M92 104L100 102L98 96ZM22 104L30 105L27 99Z" fill={PAL.cardDark} />
    </g>
  ),
  // "klein" (memory picture): a small box beside a big one, the arrow at the small one.
  'w.klein': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <path d="M44 26H112V104H44Z" fill={PAL.mist} /><path d="M98 26H112V104H98Z" fill={PAL.line} opacity=".6" />
      <path d="M10 82H32V104H10Z" fill={PAL.orange} /><path d="M26 82H32V104H26Z" fill={PAL.orangeShade} />
      <path d="M21 48V70M13 62L21 71L29 62" fill="none" stroke={PAL.sky} strokeWidth="6" />
    </g>
  ),
  // "vuil": a shirt full of mud.
  'w.vuil': () => (
    <g strokeLinejoin="round">
      <path d="M42 16Q60 30 78 16L112 36L100 60L86 53V106H34V53L20 60L8 36Z" fill={PAL.white} stroke={PAL.line} strokeWidth="2" />
      <path d="M78 16L112 36L100 60L86 53V106H76V24Z" fill={PAL.paperShade} />
      <path d="M44 48Q52 40 58 48Q68 44 68 54Q74 62 64 64Q58 72 50 66Q38 66 42 56Q38 50 44 48ZM62 82Q70 76 76 82Q84 84 78 92Q72 100 64 94Q54 92 62 82ZM22 40Q28 36 31 42Q32 49 25 48Q18 46 22 40ZM44 86Q50 84 50 90Q46 96 42 92Z" fill={PAL.brown} />
      <circle cx="78" cy="68" r="3" fill={PAL.brown} /><circle cx="46" cy="76" r="2.4" fill={PAL.brown} /><circle cx="96" cy="44" r="3.4" fill={PAL.brown} />
    </g>
  ),
  // "dik" and "dun" (memory pictures): a thick and a thin book, the arrows measure it.
  'w.dik': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={100} rx={44} ry={4} />
      <path d="M12 34H84V98H18Q12 98 12 92Z" fill={PAL.red} /><path d="M20 42H84V90H20Z" fill={PAL.paper} />
      <path d="M22 50H84M22 58H84M22 66H84M22 74H84M22 82H84" stroke={PAL.mist} strokeWidth="2" />
      <path d="M12 34H86V42H20V90H86V98H18Q12 98 12 92Z" fill={PAL.red} /><path d="M12 60V92Q12 98 18 98H86V90H20V60Z" fill={PAL.redShade} />
      <path d="M102 38V94M95 45L102 37L109 45M95 87L102 95L109 87" fill="none" stroke={PAL.sky} strokeWidth="5" />
    </g>
  ),
  'w.dun': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={84} rx={44} ry={4} />
      <path d="M12 70H86V82H16Q12 82 12 78Z" fill={PAL.blue} /><path d="M20 74H86V78H20Z" fill={PAL.white} /><path d="M12 78H86V82H16Q12 82 12 78Z" fill={PAL.blueShade} />
      <path d="M102 40V62M95 55L102 63L109 55M102 112V90M95 97L102 89L109 97" fill="none" stroke={PAL.sky} strokeWidth="5" />
    </g>
  ),

  // The colours: the same splash of paint as the other colours.
  'w.wit': () => <><g stroke={PAL.line} strokeWidth="3.4"><Splash color={PAL.line} shade={PAL.line} /></g><Splash color={PAL.white} shade={PAL.mist} /></>,
  'w.zwart': () => <Splash color="#1d2226" shade="#0c0f11" shine={PAL.steel} />,
  'w.grijs': () => <Splash color={PAL.steel} shade={PAL.steelDark} />,
  'w.bruin': () => <Splash color={PAL.brown} shade="#55311a" shine={PAL.card} />,
  // "de jurk": the dress. "het hemd": the shirt with a collar and buttons.
  'w.jurk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M44 12L48 12Q52 26 60 26T72 12L76 12Q78 24 84 30L76 50L98 98Q80 108 60 108T22 98L44 50L36 30Q42 24 44 12Z" fill={PAL.purple} />
      <path d="M72 12L76 12Q78 24 84 30L76 50L98 98Q86 105 74 107Q78 76 68 50Z" fill={PAL.purpleShade} />
      <path d="M44 48H76V56H44Z" fill={PAL.yellow} />
      {[[40, 82], [56, 72], [60, 94], [76, 84], [36, 98]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="3.6" fill={PAL.purpleLight} />)}
    </g>
  ),
  'w.hemd': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M44 14L60 24L76 14L98 24L112 84L96 88L88 52V108H32V52L24 88L8 84L22 24Z" fill={PAL.ice} />
      <path d="M76 14L98 24L112 84L96 88L88 52V108H78V30Z" fill={PAL.blueLight} />
      <path d="M44 14L60 26L48 38L38 18ZM76 14L60 26L72 38L82 18Z" fill={PAL.white} stroke={PAL.blueLight} strokeWidth="1.6" />
      <path d="M60 28V108" stroke={PAL.blueShade} strokeWidth="1.8" />
      {[44, 60, 76, 92].map((y) => <circle key={y} cx="60" cy={y} r="2.8" fill={PAL.navy} />)}
      <path d="M68 50H82V60Q75 66 68 60Z" fill={PAL.blueLight} stroke={PAL.blueShade} strokeWidth="1.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
