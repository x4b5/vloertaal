import type { JSX, ReactNode } from 'react';
import { Bust, Figure } from '../bust';
import { Coin, House } from '../daily/parts';
import { CalPage, Ground, Hand, PAL, SKIN } from '../kit';
import { dorpFietser } from './cyclist';

/** A window on the sky over a field with a house, for the parts of the day. */
const View = ({ sky, land = PAL.leaf, children }: { sky: string; land?: string; children?: ReactNode }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <rect x="10" y="12" width="100" height="94" rx="4" fill={sky} />
    {children}
    <path d="M10 88Q40 80 64 88T110 86V102Q110 106 106 106H14Q10 106 10 102Z" fill={land} />
  </g>
);

const Sun = ({ x, y, r = 13 }: { x: number; y: number; r?: number }) => (
  <g strokeLinecap="round">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d={`M${x} ${y - r - 5}V${y - r - 11}`} stroke={PAL.yellow} strokeWidth="4" transform={`rotate(${a} ${x} ${y})`} />)}
    <circle cx={x} cy={y} r={r} fill={PAL.yellow} />
  </g>
);

const CROWN = [[60, 34, 22], [38, 50, 18], [82, 50, 18], [60, 56, 22]] as const;
/** The same tree in the four seasons. */
const Season = ({ ground, crown, shade, children }: { ground: string; crown?: string; shade?: string; children?: ReactNode }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="60" cy="103" rx="48" ry="8" fill={ground} />
    <path d="M54 104Q57 84 55 62H65Q63 84 66 104Z" fill={PAL.brown} />
    <path d="M59 68L40 44M61 66L80 42M60 62V28M48 54L36 54M72 52L86 54M60 44L70 32M60 48L50 34" fill="none" stroke={PAL.brown} strokeWidth="4.4" />
    {crown && CROWN.map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={crown} />)}
    {shade && <path d="M100 50A18 18 0 0 1 80 68A22 22 0 0 1 46 73Q72 70 78 44Q84 32 82 32A18 18 0 0 1 100 50Z" fill={shade} />}
    {children}
  </g>
);

/** A calendar page; a tick is a day it happens. */
const Row = ({ on }: { on: readonly number[] }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <CalPage y={18} h={86} cell={(i, x, y) => (on.includes(i) ? (
      <><circle cx={x} cy={y} r="8.6" fill={PAL.yellow} /><path d={`M${x - 4.4} ${y}L${x - 1} ${y + 4}L${x + 5} ${y - 4.4}`} fill="none" stroke={PAL.slate} strokeWidth="3" /></>
    ) : null)} />
  </g>
);

const Cup = ({ x, y, children }: { x: number; y: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <path d="M56 8Q74 6 72 22T50 34" fill="none" stroke={PAL.mist} strokeWidth="7" />
    <path d="M0 0H60Q60 40 40 46H20Q0 40 0 0Z" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.6" /><path d="M46 0H60Q60 40 40 46H32Q46 36 46 0Z" fill={PAL.paperShade} />
    <ellipse cx="30" cy="0" rx="30" ry="6.6" fill={PAL.paperShade} />
    {children}
  </g>
);

export default {
  // "de dag", "de middag", "de nacht": the same view with the sun low, high, and the moon.
  'w.dag': () => (
    <View sky={PAL.ice}><Sun x={82} y={42} /><path d="M22 44Q22 36 30 36Q33 28 42 31Q52 30 52 38Q58 44 50 47H28Q22 48 22 44Z" fill={PAL.white} /><House x={44} y={94} w={44} /></View>
  ),
  // The clock says three: the afternoon.
  'w.middag': () => (
    <View sky={PAL.yellowShine}>
      <Sun x={35} y={41} r={12} />
      <circle cx="78" cy="56" r="25" fill={PAL.white} stroke={PAL.orange} strokeWidth="6" />
      <path d="M78 56V39M78 56H90" stroke={PAL.slate} strokeWidth="4.6" /><circle cx="78" cy="56" r="3" fill={PAL.slate} />
    </View>
  ),
  'w.nacht': () => (
    <View sky={PAL.navyShade} land={PAL.slateDark}>
      <path d="M88 20A17 17 0 1 0 103 44A15 15 0 0 1 88 20Z" fill={PAL.yellowShine} />
      {[[24, 26], [44, 20], [58, 36], [22, 50], [100, 64]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill={PAL.yellowShine} />)}
      <House x={44} y={96} w={48} wall={PAL.slate} wallShade={PAL.slateDark} roof="#1b2329" door="#1b2329" />
      <path d="M70 60H78L70 69H78M83 47H92L83 57H92" fill="none" stroke={PAL.white} strokeWidth="3" />
    </View>
  ),
  // "het jaar" (memory picture): the twelve months in one circle, in the colours of the seasons.
  'w.jaar': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M50.5 14.8A46 46 0 0 1 69.5 14.8L64.8 38A22 22 0 0 0 55.2 38Z" transform={`rotate(${i * 30} 60 60)`} stroke={PAL.white} strokeWidth="1.6" fill={[PAL.blueLight, PAL.blueLight, PAL.leaf, PAL.leaf, PAL.leaf, PAL.yellow, PAL.yellow, PAL.yellow, PAL.orange, PAL.orange, PAL.orange, PAL.blueLight][i]} />
      ))}
      <path d="M50 66A12 12 0 1 0 50 53M50 45V54H59" fill="none" stroke={PAL.slate} strokeWidth="4" />
    </g>
  ),
  // "soms" and "vaak" (memory pictures): a calendar with a tick now and then, and one nearly full.
  'w.soms': () => <Row on={[2, 9]} />,
  'w.vaak': () => <Row on={[0, 1, 2, 4, 5, 6, 7, 9, 10]} />,

  // The four seasons: one tree, in blossom, in full leaf, losing its leaves, bare in the snow.
  'w.lente': () => (
    <Season ground={PAL.leaf} crown="#f2b8c6" shade="#dc93a6">
      {[[52, 30], [70, 40], [36, 46], [84, 54], [60, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.4" fill={PAL.white} />)}
      {[[22, 100], [96, 100]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}V${y - 12}`} stroke={PAL.greenShade} strokeWidth="3" /><path d={`M${x - 6} ${y - 22}L${x - 3} ${y - 18}L${x} ${y - 23}L${x + 3} ${y - 18}L${x + 6} ${y - 22}Q${x + 6} ${y - 11} ${x} ${y - 11}T${x - 6} ${y - 22}Z`} fill={PAL.red} /></g>)}
    </Season>
  ),
  'w.zomer': () => <Season ground={PAL.leaf} crown={PAL.green} shade={PAL.greenShade}><Sun x={98} y={24} r={10} /></Season>,
  'w.herfst': () => (
    <Season ground={PAL.cardShade} crown={PAL.orange} shade={PAL.orangeShade}>
      {[[24, 78, PAL.orange], [94, 82, PAL.red], [36, 98, PAL.yellow], [84, 101, PAL.orange], [18, 100, PAL.red], [104, 98, PAL.yellow]].map(([x, y, c]) => <path key={x as number} d={`M${x} ${(y as number) - 6}q7 4 0 12q-7 -8 0 -12Z`} fill={c as string} transform={`rotate(${(x as number) * 3} ${x} ${y})`} />)}
    </Season>
  ),
  'w.winter': () => (
    <Season ground={PAL.white}>
      <path d="M36 40Q40 38 45 45M76 42Q80 36 84 40M56 26Q60 20 64 26M34 51H44M76 50L88 51" stroke={PAL.white} strokeWidth="5" fill="none" />
      <path d="M14 103Q36 92 60 98T106 103Q84 112 60 112T14 103Z" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.6" />
      {[[20, 28], [100, 26], [26, 70], [96, 72], [16, 50], [104, 50], [78, 20]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 4} ${y}H${x + 4}M${x - 2} ${y - 3.5}L${x + 2} ${y + 3.5}M${x + 2} ${y - 3.5}L${x - 2} ${y + 3.5}`} stroke={PAL.blueLight} strokeWidth="1.8" />)}
    </Season>
  ),
  // "warm": the thermometer is high, the sun beside it.
  'w.warm': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Sun x={91} y={42} r={14} />
      <path d="M28 20A12 12 0 0 1 52 20V72A20 20 0 1 1 28 72Z" fill={PAL.white} stroke={PAL.line} strokeWidth="3" />
      <circle cx="40" cy="88" r="13" fill={PAL.red} /><path d="M40 88V28" stroke={PAL.red} strokeWidth="8" />
      <path d="M56 28H63M56 42H63M56 56H63" stroke={PAL.steel} strokeWidth="3" />
    </g>
  ),
  // "droog" (memory picture): dry laundry on the line in the sun.
  'w.droog': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Sun x={96} y={22} r={9} />
      <path d="M6 42Q60 52 114 42" fill="none" stroke={PAL.steelDark} strokeWidth="2.6" />
      <path d="M14 46H48V92H14Z" fill={PAL.orange} /><path d="M40 46H48V92H40Z" fill={PAL.orangeShade} /><path d="M14 80H48" stroke={PAL.orangeLight} strokeWidth="4" />
      <path d="M62 49Q74 56 86 49L106 58L99 73L94 70V104H56V70L51 73L44 58Z" fill={PAL.blueLight} transform="translate(6 0)" />
      <path d="M86 49L106 58L99 73L94 70V104H84V54Z" fill={PAL.blue} transform="translate(6 0)" />
      {[19, 43, 68, 92].map((x) => <path key={x} d={`M${x} 38V52`} stroke={PAL.wood} strokeWidth="4.4" />)}
    </g>
  ),

  // "kopen" (memory picture): money on the counter, the apple comes back.
  'w.kopen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 82H116V104H4Z" fill={PAL.wood} /><path d="M4 96H116V104H4Z" fill={PAL.woodShade} />
      <Hand pose="pinch" x={18} y={70} rotate={64} scale={0.8} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} />
      <Coin x={52} y={56} r={13} />
      <path d="M70 48Q74 38 82 40Q92 36 104 40Q112 46 108 60Q104 76 90 74Q76 78 71 64Q68 56 70 48Z" fill={PAL.red} /><path d="M100 39Q112 44 108 60Q104 76 90 74Q104 60 100 39Z" fill={PAL.redShade} />
      <path d="M88 42Q88 34 92 30" fill="none" stroke={PAL.brown} strokeWidth="3.4" /><path d="M92 34Q98 26 106 30Q100 38 92 34Z" fill={PAL.leaf} />
      <path d="M40 20H76M68 12L77 20L68 28" fill="none" stroke={PAL.sky} strokeWidth="6" />
    </g>
  ),
  // "de winkel": the shop with its awning and window.
  'w.winkel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <path d="M14 22H106V104H14Z" fill={PAL.clayLight} /><path d="M94 22H106V104H94Z" fill={PAL.clay} />
      <path d="M12 16H108V28H12Z" fill={PAL.navy} /><path d="M40 22H80" stroke={PAL.white} strokeWidth="4" />
      <rect x="20" y="54" width="46" height="36" fill={PAL.ice} stroke={PAL.white} strokeWidth="3" /><rect x="74" y="52" width="22" height="52" fill={PAL.green} /><rect x="78" y="57" width="14" height="24" fill={PAL.ice} />
      <path d="M28 88V72H38V88ZM44 88V66H54V88Z" fill={PAL.red} /><circle cx="60" cy="84" r="4" fill={PAL.orange} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${10 + i * 16.7} 32H${26.7 + i * 16.7}V46Q${18.4 + i * 16.7} 56 ${10 + i * 16.7} 46Z`} fill={i % 2 ? PAL.white : PAL.red} />)}
    </g>
  ),
  // "de markt": a stall with fruit under a striped cloth.
  'w.markt': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 36V106M102 36V106" stroke={PAL.woodShade} strokeWidth="5" />
      <g transform="translate(0 -2)"><Bust who="amina" x={60} y={82} scale={0.46} expr="joy" bold /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${20 + i * 13.4} 14H${33.4 + i * 13.4}L${26 + i * 17} 34Q${17.5 + i * 17} 44 ${9 + i * 17} 34Z`} fill={i % 2 ? PAL.yellowShine : PAL.green} />)}
      <path d="M10 78H110L104 100H16Z" fill={PAL.wood} /><path d="M10 90H107L104 100H16L13 90Z" fill={PAL.woodShade} />
      {[18, 27, 36].map((x) => <circle key={x} cx={x} cy="75" r="6" fill={PAL.red} />)}{[49, 58, 67].map((x) => <circle key={x} cx={x} cy="75" r="6" fill={PAL.orange} />)}{[80, 89, 98].map((x) => <circle key={x} cx={x} cy="75" r="6" fill={PAL.leaf} />)}
      <path d="M43 70V88M73.5 70V88" stroke={PAL.woodShade} strokeWidth="3" />
    </g>
  ),
  // "de stad": tall buildings close together. "het dorp": a few houses round a church, in the green.
  'w.stad': () => (
    <g strokeLinejoin="round">
      <path d="M6 48H30V106H6Z" fill={PAL.clay} /><path d="M28 20H54V106H28Z" fill={PAL.blue} /><path d="M46 20H54V106H46Z" fill={PAL.blueShade} />
      <path d="M52 40H78V106H52Z" fill={PAL.steel} /><path d="M70 40H78V106H70Z" fill={PAL.steelDark} /><path d="M76 12H98V106H76Z" fill={PAL.navyLight} /><path d="M90 12H98V106H90Z" fill={PAL.navy} /><path d="M96 54H114V106H96Z" fill={PAL.clayLight} />
      {[[10, 54], [20, 54], [10, 66], [20, 66], [10, 78], [20, 78], [33, 28], [33, 40], [33, 52], [33, 64], [33, 76], [40, 28], [40, 40], [40, 52], [40, 64], [40, 76], [57, 48], [57, 60], [57, 72], [64, 48], [64, 60], [64, 72], [80, 20], [80, 32], [80, 44], [80, 56], [80, 68], [101, 62], [101, 74]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="5" height="7" fill={PAL.yellowLight} />)}
      <path d="M4 92H116V106H4Z" fill={PAL.slate} /><path d="M10 99H24M34 99H48M58 99H72M82 99H96" stroke={PAL.white} strokeWidth="2.4" />
    </g>
  ),
  'w.dorp': () => (
    <g strokeLinejoin="round">
      <path d="M4 92Q32 78 60 88T116 88V106H4Z" fill={PAL.leaf} />
      <path d="M52 38L60 10L68 38Z" fill={PAL.slate} /><path d="M52 38H68V92H52Z" fill={PAL.paper} /><path d="M62 38H68V92H62Z" fill={PAL.paperShade} /><circle cx="59" cy="48" r="4.4" fill={PAL.navy} />
      <path d="M66 70L78 58L90 70V92H66Z" fill={PAL.paper} /><path d="M62 72L78 55L94 72Z" fill={PAL.slate} />
      <House x={28} y={98} w={42} /><House x={94} y={100} w={38} wall={PAL.paper} wallShade={PAL.paperShade} door={PAL.red} />
      <path d="M58 106Q56 98 60 92H64Q66 98 72 106Z" fill={PAL.tape} />
    </g>
  ),
  // "fietsen": someone rides a bike.
  'w.fietsen': dorpFietser,

  // "koken": a pan on the fire, someone stirs.
  'w.koken': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M44 22Q38 15 44 8M60 24Q54 16 60 9M76 22Q70 15 76 8" fill="none" stroke={PAL.line} strokeWidth="4" />
      <path d="M84 12L62 52" stroke={PAL.wood} strokeWidth="6" />
      <path d="M8 56H24M96 56H112" stroke={PAL.slateDark} strokeWidth="7" /><path d="M20 44H100V78Q100 88 90 88H30Q20 88 20 78Z" fill={PAL.steel} /><path d="M86 44H100V78Q100 88 90 88H76Q86 78 86 44Z" fill={PAL.steelDark} />
      <ellipse cx="60" cy="44" rx="40" ry="8" fill={PAL.slate} /><ellipse cx="60" cy="45" rx="34" ry="5.6" fill={PAL.orange} /><path d="M62 47L68 36" stroke={PAL.wood} strokeWidth="6" />
      {[34, 52, 70, 88].map((x) => <path key={x} d={`M${x} 92Q${x + 6} 99 ${x} 106Q${x - 9} 104 ${x - 4} 97Q${x - 1} 96 ${x} 92Z`} fill={PAL.sky} />)}
      <path d="M16 108H104" stroke={PAL.slate} strokeWidth="5" />
    </g>
  ),
  // "het water": a glass of water.
  'w.water': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={28} ry={4} />
      <path d="M32 14H88L80 104H40Z" fill={PAL.white} opacity=".75" stroke={PAL.line} strokeWidth="3" /><path d="M35.4 42Q48 36 60 42T84.6 42L79 102H41Z" fill={PAL.ice} /><path d="M72 40Q78 39 84.6 42L79 102H68Z" fill={PAL.blueLight} />
      <path d="M44 52L47 84" stroke={PAL.white} strokeWidth="5" />
    </g>
  ),
  // "de thee": a cup with the tea bag's label hanging out.
  'w.thee': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M38 34Q32 26 38 18M54 34Q48 25 54 16M70 34Q64 26 70 18" fill="none" stroke={PAL.line} strokeWidth="4" />
      <ellipse cx="54" cy="100" rx="46" ry="7" fill={PAL.mist} />
      <Cup x={24} y={50}><ellipse cx="30" cy="1" rx="25" ry="4.8" fill={PAL.orangeShade} /><path d="M12 2Q6 14 12 22" fill="none" stroke={PAL.steel} strokeWidth="1.8" /><path d="M4 20H20V36H4Z" fill={PAL.green} /><path d="M12 24Q17 28 12 33Q7 28 12 24Z" fill={PAL.lime} /></Cup>
    </g>
  ),
  // "de suiker": sugar cubes and a spoon full.
  'w.suiker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={48} ry={4} />
      {[[14, 72], [46, 72], [30, 46]].map(([x, y]) => (
        <g key={x} stroke={PAL.line} strokeWidth="1.4"><path d={`M${x} ${y + 6}H${x + 26}V${y + 30}H${x}Z`} fill={PAL.white} /><path d={`M${x} ${y + 6}L${x + 7} ${y}H${x + 33}L${x + 26} ${y + 6}Z`} fill={PAL.paper} /><path d={`M${x + 26} ${y + 6}L${x + 33} ${y}V${y + 24}L${x + 26} ${y + 30}Z`} fill={PAL.mist} /></g>
      ))}
      <path d="M96 50L108 14" stroke={PAL.steel} strokeWidth="6" /><ellipse cx="91" cy="64" rx="13" ry="17" fill={PAL.steel} transform="rotate(18 91 64)" /><path d="M80 60Q90 44 102 62Q92 74 80 60Z" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.4" />
      {[[86, 88], [94, 92], [90, 98], [98, 99], [84, 96]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill={PAL.white} stroke={PAL.line} strokeWidth=".8" />)}
    </g>
  ),
  // "het zout": the salt shaker, grains fall out.
  'w.zout': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(-128 58 46)">
        <path d="M40 26H76L82 82Q82 88 76 88H40Q34 88 34 82Z" fill={PAL.white} stroke={PAL.line} strokeWidth="2" /><path d="M66 26H76L82 82Q82 88 76 88H66Z" fill={PAL.paperShade} />
        <path d="M37 52H79L82 82Q82 88 76 88H40Q34 88 34 82Z" fill={PAL.mist} />
        <path d="M40 28Q40 6 58 6T76 28Z" fill={PAL.steel} /><circle cx="50" cy="15" r="2" fill={PAL.slateDark} /><circle cx="58" cy="12" r="2" fill={PAL.slateDark} /><circle cx="66" cy="15" r="2" fill={PAL.slateDark} />
      </g>
      {[[20, 76], [28, 82], [16, 88], [24, 93], [33, 90], [20, 100], [30, 101], [38, 99], [12, 98]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="3.6" height="3.6" fill={PAL.white} stroke={PAL.line} strokeWidth="1" />)}
      <path d="M8 110Q24 100 46 110Z" fill={PAL.white} stroke={PAL.line} strokeWidth="1.4" />
    </g>
  ),
  // "de lunch": a sandwich, an apple and a glass at noon.
  'w.lunch': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="52" cy="98" rx="46" ry="9" fill={PAL.mist} /><ellipse cx="52" cy="95" rx="46" ry="9" fill={PAL.white} />
      <path d="M14 90L52 58L86 90Z" fill={PAL.cardLight} /><path d="M14 80L52 48L86 80V84Q76 90 68 84Q58 90 50 84Q40 90 32 84Q24 90 14 84Z" fill={PAL.leaf} /><path d="M14 78H86V82H14Z" fill={PAL.red} /><path d="M14 74L52 40L86 74V78H14Z" fill={PAL.card} /><path d="M18 73L52 45L82 73Z" fill={PAL.tape} />
      <path d="M90 46H112L109 92H93Z" fill={PAL.orange} opacity=".9" /><path d="M89 36H113L112 48H90Z" fill={PAL.white} stroke={PAL.line} strokeWidth="1.4" />
      <circle cx="28" cy="26" r="17" fill={PAL.white} stroke={PAL.sky} strokeWidth="5" /><path d="M28 27V15" stroke={PAL.slate} strokeWidth="4.6" />
    </g>
  ),

  // "het boek": an open book.
  'w.boek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M6 32H114V100H6Z" fill={PAL.red} /><path d="M60 32H114V100H60Z" fill={PAL.redShade} />
      <path d="M12 26Q38 16 60 30V96Q38 82 12 92Z" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.6" /><path d="M108 26Q82 16 60 30V96Q82 82 108 92Z" fill={PAL.paperShade} />
      <path d="M20 38Q36 33 52 40M20 50Q36 45 52 52M20 62Q36 57 52 64M20 74Q36 69 52 76M68 40Q84 33 100 38M68 52Q84 45 100 50M68 64Q84 57 100 62" fill="none" stroke={PAL.line} strokeWidth="2.8" />
      <path d="M90 78V104L95 98L100 104V77Z" fill={PAL.yellow} />
    </g>
  ),
  // "de film": the screen in the dark, two people watching.
  'w.film': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x="6" y="10" width="108" height="98" rx="4" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="1.6" />
      <rect x="16" y="18" width="88" height="52" fill={PAL.ice} /><path d="M16 60Q40 44 60 58T104 52V70H16Z" fill={PAL.leaf} /><circle cx="84" cy="34" r="8" fill={PAL.yellow} />
      <path d="M52 34V56L70 45Z" fill={PAL.white} stroke={PAL.navy} strokeWidth="2.4" />
      {[38, 80].map((x) => <g key={x}><path d={`M${x - 17} 108V96Q${x - 17} 88 ${x} 88T${x + 17} 96V108Z`} fill={PAL.red} /><circle cx={x} cy="84" r="9" fill={PAL.brown} /></g>)}
    </g>
  ),
  // "de sport": a ball, a racket and a shoe's track: things to play with.
  'w.sport': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={46} ry={4} />
      <g transform="rotate(38 84 42)"><ellipse cx="84" cy="34" rx="19" ry="24" fill={PAL.paper} stroke={PAL.red} strokeWidth="5" /><path d="M72 22H96M68 34H100M72 46H96M76 14V54M84 12V56M92 14V54" stroke={PAL.line} strokeWidth="1.6" /><path d="M84 60V98" stroke={PAL.wood} strokeWidth="7" /></g>
      <circle cx="36" cy="78" r="26" fill={PAL.orange} /><path d="M36 52A26 26 0 0 1 36 104Q54 78 36 52Z" fill={PAL.orangeShade} /><path d="M10 78H62M36 52V104M18 60Q32 78 18 96M54 60Q40 78 54 96" fill="none" stroke={PAL.slateDark} strokeWidth="2.6" />
      <circle cx="96" cy="96" r="8" fill={PAL.lime} /><path d="M90 92Q96 96 92 102" fill="none" stroke={PAL.white} strokeWidth="2" />
    </g>
  ),
  // "de vogel": a small blue bird on a branch.
  'w.vogel': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M6 94Q50 86 114 92" fill="none" stroke={PAL.brown} strokeWidth="7" /><path d="M96 90Q100 78 112 78Q110 90 96 90Z" fill={PAL.leaf} />
      <path d="M30 66L6 80L14 62Z" fill={PAL.blueShade} />
      <path d="M22 66Q34 38 58 38Q62 20 78 20Q96 20 96 40Q96 82 58 82Q34 82 22 66Z" fill={PAL.sky} /><path d="M94 46Q92 82 58 82Q46 82 38 78Q70 78 78 50Z" fill={PAL.orangeLight} />
      <path d="M34 62Q48 44 66 52Q62 72 40 70Z" fill={PAL.blueShade} />
      <path d="M95 32L110 38L95 43Z" fill={PAL.yellow} /><circle cx="82" cy="34" r="3.6" fill={PAL.ink} /><circle cx="83.2" cy="32.8" r="1.2" fill={PAL.white} />
      <path d="M52 82V91M64 81V90" stroke={PAL.orangeShade} strokeWidth="3.4" />
    </g>
  ),
  // "de tuin": the garden behind the house: grass, flowers, a tree and a fence.
  'w.tuin': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[8, 22, 36, 50, 64, 78, 92].map((x) => <path key={x} d={`M${x} 80V46L${x + 6} 40L${x + 12} 46V80Z`} fill={PAL.cardLight} />)}<path d="M6 54H110M6 70H110" stroke={PAL.cardShade} strokeWidth="4" />
      <path d="M88 82V50" stroke={PAL.brown} strokeWidth="7" /><circle cx="88" cy="34" r="22" fill={PAL.green} /><path d="M100 16A22 22 0 0 1 78 54Q100 46 100 16Z" fill={PAL.greenShade} />
      <path d="M4 78H116V106H4Z" fill={PAL.leaf} /><path d="M4 98H116V106H4Z" fill={PAL.leafShade} />
      {([[18, 74, PAL.red], [34, 70, PAL.yellow], [50, 75, PAL.purple]] as const).map(([x, y, c]) => <g key={x}><path d={`M${x} ${y}V${y + 22}`} stroke={PAL.greenShade} strokeWidth="3.4" />{[0, 90, 180, 270].map((a) => <circle key={a} cx={x} cy={y - 5} r="5" fill={c} transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r="3.4" fill={PAL.white} /></g>)}
    </g>
  ),
  // "wandelen": someone walks on a path in the green.
  'w.wandelen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 88Q34 80 60 86T116 82V108H4Z" fill={PAL.leaf} /><path d="M10 108Q50 92 116 94V102Q70 100 48 108Z" fill={PAL.tape} />
      <path d="M94 86V64" stroke={PAL.brown} strokeWidth="6" /><circle cx="94" cy="50" r="19" fill={PAL.green} /><path d="M104 34A19 19 0 0 1 86 67Q106 58 104 34Z" fill={PAL.greenShade} />
      <Figure who="henk" x={46} y={103} s={0.92} step={0.95} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
