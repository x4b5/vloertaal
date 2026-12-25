import { tand } from '../echt/huisraad';
import { vuil } from '../echt/huisraad';
import { klein } from '../echt/huisraad';
import { dun } from '../echt/huisraad';
import { dik } from '../echt/huisraad';
import type { JSX, ReactNode } from 'react';
import { Bust } from '../bust';
import { ChildBust } from '../child';
import { House } from '../daily/parts';
import { Bubble, Ground, Hand, PAL, SKIN, Shade } from '../kit';
import { Oor, Uitsnede } from '../echt/gezicht';
import { Verfplas } from '../echt/verf';
import { Kop } from '../leven/kop';
import { jurk } from '../echt/spullen';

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
const Legs = ({ skin, children }: { skin: [string, string]; children?: ReactNode }) => (
  <g strokeLinejoin="round">
    <Ground cx={64} cy={109} rx={34} ry={4} />
    {/* Bare legs from the front (25 December 2026): the thigh, the knee, the calf and the ankle, bare feet in low shoes */}
    {[1, -1].map((k) => (
      <g key={k} transform={`translate(64 0) scale(${k} 1)`}>
        <Shade color={skin[1]} opacity={0.8} at={[k > 0 ? 20 : 2, 70, 6, 50]}>
          <path d="M3 34C3 46 4.6 54 5.6 61C4.4 68 4 76 5.6 84C6.6 90 7 94 6.8 101H14.4C14.4 94 16.4 88 18 80C19 74 17.6 67 16.8 61C19.4 52 21 44 21 34Z" fill={skin[0]} />
        </Shade>
        <path className="pic-fine" d="M7 57.6Q11 54.8 15.4 57.6M7.6 63.6Q11.4 66.4 15 63.4M8.4 98Q9.6 96.6 9.4 94.8" fill="none" stroke={skin[1]} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M5 101Q3.8 108.6 6 109H17.6Q21 108.6 19.4 105Q17 101.4 14.8 98.8Q10 101.8 6.6 98.8Q5 99.4 5 101Z" fill={PAL.slate} />
        <path d="M5 107H19.8Q19.8 109 17.6 109H6Q5 109 5 107Z" fill="#e3e8eb" />
      </g>
    ))}
    {/* The shorts, with their folds */}
    <Shade color={PAL.blueShade} opacity={1} at={[90, 30, 10, 30]}>
      <path d="M43 12H85Q89 28 88.6 45Q79 48 68.4 45.4L64 33L59.6 45.4Q49 48 39.4 45Q39 28 43 12Z" fill={PAL.blue} />
    </Shade>
    <path className="pic-fine" d="M64 18V33M57 34Q52 36 46 34M71 34Q76 36 82 34" fill="none" stroke={PAL.blueShade} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M43 12H85L86 18.6H42Z" fill={PAL.navy} />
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
  // "heten" (memory picture): Amina holds a big name card in both hands and says her name.
  'w.heten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="amina" x={60} y={114} scale={0.84} expr="pleased" talk bold reach={[
        { side: 'r', pose: 'pinch', samen: true, mirror: true, x: 95, y: 105, rotate: -62, scale: 0.54, elbow: [109, 128] },
        { side: 'l', pose: 'pinch', samen: true, x: 25, y: 105, rotate: 62, scale: 0.54, elbow: [11, 128], keep: true, hold: (
          <>
            <rect x="30" y="78" width="60" height="37" rx="4" fill={PAL.redShade} />
            <rect x="30" y="77" width="60" height="37" rx="4" fill={PAL.red} />
            <rect x="30" y="87.6" width="60" height="21" fill="#fbfcfd" />
            <path d="M46 82.4H74" stroke={PAL.white} strokeWidth="3" />
            <path d="M42 101Q46 90 49 101T56 101Q59 92 62 101T69 100Q73 93 76 100T81 99" fill="none" stroke={PAL.navy} strokeWidth="3" />
          </>
        ) },
      ]} />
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
      <Bubble x={56} y={8} w={56} h={38} naar={[51.8, 58.3, 66]}>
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

  // The body: "de neus", "het oor", "de mond" of a real face, large on a round card; the ring shows the part.
  'w.neus': () => (
    <Uitsnede x={63.4} y={64} zoom={2.5} over={<Ring x={66} y={62} r={19} />}>
      <Kop who="henk" bare expr="neutral" gaze={[0, 0]} />
    </Uitsnede>
  ),
  'w.oor': () => (
    <g strokeLinecap="round">
      <Oor skin={SKIN.amina[0]} />
      <path d="M22 44Q13 56 20 70M36 47Q30 56 34 66" fill="none" stroke={PAL.sky} strokeWidth="4" />
    </g>
  ),
  'w.mond': () => (
    <Uitsnede x={65} y={74} zoom={3.9}>
      <Kop who="jada" expr="joy" gaze={[0, 0]} />
    </Uitsnede>
  ),
  // "de tand": one big tooth.
  'w.tand': tand,
  // "het been": the leg, pointed out from the hip to the ankle.
  'w.been': () => (
    <Legs skin={SKIN.amina}>
      <path d="M22 26V94M15 33L22 25L29 33M15 87L22 95L29 87" fill="none" stroke={PAL.yellow} strokeWidth="5" strokeLinecap="round" />
    </Legs>
  ),
  // "de voet": a bare foot from the side.
  'w.voet': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={99} rx={48} ry={4.4} />
      {/* The foot from its inner side (25 December 2026): the heel, the ankle bone, the arch, the big toe with its
          nail and the other toes behind it */}
      {[[93, 85.6, 5], [89.4, 82.8, 4.8], [85.6, 80.6, 4.4]].map(([x, y, r]) => <circle key={x} cx={x + 3} cy={y} r={r} fill={SKIN.henk[1]} />)}
      <Shade color={SKIN.henk[1]} opacity={0.85} at={[62, 100, 60, 10]}>
        <path d="M27 6H53C53 24 52 38 57 48C63 58 76 65 88 74C94 78 104 80 109 86C113 92 110 97.6 103 98C97 98.4 92 97.4 86 96C78 93 68 89 58 92C50 95.6 42 98.6 33 98C22 97 17.6 89 19.6 79C22 68 29 58 28.6 44C28.4 30 27 18 27 6Z" fill={SKIN.henk[0]} />
      </Shade>
      <path className="pic-fine" d="M40 58Q46 54 50 59.6Q51.6 65 46.6 67M30 64Q27.4 72 27.6 80M62 60Q70 68 82 74M58 92Q68 85.6 80 90.6M94 80.4Q90.6 86 94 91" fill="none" stroke={SKIN.henk[1]} strokeWidth="1.7" />
      <path d="M103.6 82.4Q109.6 85 110.4 90Q105.4 89.4 102.4 86.4Z" fill="#fbe6da" stroke={SKIN.henk[1]} strokeWidth=".7" />
      <Shade color={PAL.blueShade} opacity={1} at={[58, 14, 9, 24]}><path d="M24 4H56V20Q40 25 24 20Z" fill={PAL.blue} /></Shade>
      <path d="M24 16Q40 21 56 16V21Q40 26 24 21Z" fill={PAL.blueShade} />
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
  'w.klein': klein,
  // "vuil": a shirt full of mud.
  'w.vuil': vuil,
  // "dik" and "dun" (memory pictures): a thick and a thin book, the arrows measure it.
  'w.dik': dik,
  'w.dun': dun,

  // The colours: the same splash of paint as the other colours.
  'w.wit': () => <Verfplas kleur="#ffffff" />,
  'w.zwart': () => <Verfplas kleur="#1d2226" />,
  'w.grijs': () => <Verfplas kleur={PAL.steel} />,
  'w.bruin': () => <Verfplas kleur={PAL.brown} />,
  // "de jurk": the dress. "het hemd": the shirt with a collar and buttons.
  'w.jurk': jurk,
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
