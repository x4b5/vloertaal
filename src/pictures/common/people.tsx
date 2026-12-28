import { Armen, Plaats, Rusthand, Tafelarm } from '../echt/tafelmens';
import { mokBlauw, mokOranje, tafelvlak } from '../echt/aantafel';
import { heg } from '../echt/figspul4';
import { dodePlant } from '../echt/voedsel';
import { overhemd } from '../echt/textiel';
import { lapStof } from '../echt/ambacht';
import { tranenHenk } from '../echt/bijmensen';
import { boeket } from '../echt/buiten';
import { tand } from '../echt/huisraad';
import { vuil } from '../echt/huisraad';
import { klein } from '../echt/huisraad';
import { dun } from '../echt/huisraad';
import { dik } from '../echt/huisraad';
import type { JSX, ReactNode } from 'react';
import { Bust } from '../bust';
import { ChildBust } from '../child';
import { House } from '../daily/parts';
import { Ground, PAL, r1, Shade, SKIN } from '../kit';
import { Bubble } from '../kitMeer';
import { Oor, Uitsnede } from '../echt/gezicht';
import { Verfvlak } from '../echt/verf';
import { Kop } from '../leven/kop';
import { jurk } from '../echt/spullen';
import { Film } from '../film';

/** A face cut out large on a round card, for the parts of the head: the yellow ring says which one. */
const Ring = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <circle cx={x} cy={y} r={r} fill="none" stroke={PAL.yellow} strokeWidth="4.6" />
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
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="jada" x={31}>
        <Bust who="jada" x={31} y={84} scale={0.56} expr="joy" bold tilt={4} />
      </Plaats>
      <Plaats who="amina" x={89}>
        <Bust who="amina" x={89} y={84} scale={0.56} expr="joy" flip bold tilt={-4} />
      </Plaats>
      {tafelvlak()}
      <Armen who="jada" x={31} mok={mokBlauw()} />
      <Armen who="amina" x={89} mok={mokOranje()} sleeve={[PAL.green, PAL.greenShade]} />
    </g>
  ),
  // "de buurman": the man next door, waving over the hedge in front of his house.
  'w.buurman': () => (
    <g strokeLinejoin="round">
      <House x={86} y={104} w={60} wall={PAL.paper} wallShade={PAL.paperShade} door={PAL.blue} />
      <Bust who="henk" x={48} y={104} scale={0.66} expr="pleased" bold reach={[{ side: 'l', x: 12, y: 64, scale: 0.52, mirror: true, elbow: [12, 81.5] }]} />
      {heg()}
    </g>
  ),
  // "heten" (memory picture): Amina holds a big name card in both hands and says her name.
  'w.heten': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust who="amina" x={60} y={114} scale={0.84} expr="pleased" talk bold reach={[
        { side: 'r', pose: 'pinch', samen: true, mirror: true, x: 97, y: 112, rotate: -40, scale: 0.54, elbow: [108, 128] },
        { side: 'l', pose: 'pinch', samen: true, x: 23, y: 112, rotate: 40, scale: 0.54, elbow: [12, 128], keep: true, hold: (
          <>
            <rect x="30" y="78" width="60" height="37" rx="4" fill={PAL.redShade} />
            <rect x="30" y="77" width="60" height="37" rx="4" fill={PAL.red} />
            <rect x="30" y="87.6" width="60" height="21" fill="#fbfcfd" />
            <path d="M46 82.4H74" stroke={PAL.white} strokeWidth="3" />
            <text x="60" y="102.4" fontSize="13" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif" textAnchor="middle" fill={PAL.navy}>Amina</text>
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
      {tranenHenk()}
    </g>
  ),
  // "de honger" (memory picture): an empty plate, and someone who thinks of bread.
  'w.honger': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Plaats who="jada" x={42} y={82} k={0.62}>
        <Bust who="jada" x={42} y={82} scale={0.62} emotion="worried" gaze={[0.2, 1]} bold />
      </Plaats>
      <Bubble x={70} y={1} w={46} h={34} naar={[62, 46, 78]}>
        <g transform="translate(0 -5)">
        <path d="M80 34V25Q76.500 16.500 87 16.500H100Q110 16.500 106.500 25V34Z" fill={PAL.card} /><path d="M83.500 31V24.500Q81.500 20 88 20H98.500Q105 20 103 24.500V31Z" fill={PAL.tape} />
        </g>
      </Bubble>
      {tafelvlak()}
      {/* Her plate is empty; the fork lies beside it */}
      <ellipse cx="43.500" cy="106" rx="17" ry="6.400" fill={PAL.brown} opacity=".28" />
      <ellipse cx="42.500" cy="105" rx="16.500" ry="6.200" fill={PAL.mist} />
      <ellipse cx="42.500" cy="104.200" rx="16.500" ry="6.200" fill={PAL.white} />
      <ellipse cx="42.500" cy="104.500" rx="11" ry="3.800" fill={PAL.paperShade} />
      <path d="M77 111L74 100M72 98L73.500 101.500L76 100.500L75.800 97M74 97.500L74.800 101" fill="none" stroke={PAL.steelDark} strokeWidth="1.300" />
      <Rusthand x={21.500} y={100} s={0.36} rotate={38} skin={SKIN.jada} />
      <Tafelarm who="jada" x={42} y={82} scale={0.62} side="l" elbow={[20, 91]} to={[21.800, 99.500]} />
      <Rusthand x={63.500} y={100} s={0.36} rotate={-38} mirror skin={SKIN.jada} />
      <Tafelarm who="jada" x={42} y={82} scale={0.62} side="r" elbow={[64, 91]} to={[63.200, 99.500]} />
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
      {lapStof()}
      <Film ms={3600} draw={(t) => <g transform={`translate(${r1(-11 + 11 * Math.cos(t * Math.PI * 4))} ${r1(-1.200 * Math.sin(t * Math.PI * 4) ** 2)})`}>
      <Rusthand x={87} y={66} s={0.86} rotate={-30} mirror skin={SKIN.amina} />
      <path d="M81.600 59.400L152 14V36L88.800 73.500Z" fill={PAL.green} />
      <path d="M86.400 68.600L88.800 73.500L152 36V27Z" fill={PAL.greenShade} opacity=".6" />
      <path d="M81.600 59.400L86.600 56.400L93.600 70.600L88.800 73.500Z" fill={PAL.greenShade} />
      </g>} />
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
      <g transform="translate(-4 0)">{boeket()}</g>
      <path d="M100 74L103 82L111 85L103 88L100 96L97 88L89 85L97 82Z" fill={PAL.yellow} />
    </g>
  ),
  'w.lelijk': () => dodePlant(),
  'w.klein': klein,
  // "vuil": a shirt full of mud.
  'w.vuil': vuil,
  // "dik" and "dun" (memory pictures): a thick and a thin book, the arrows measure it.
  'w.dik': dik,
  'w.dun': dun,

  // The colours: the same splash of paint as the other colours.
  'w.wit': () => <Verfvlak kleur="#ffffff" />,
  'w.zwart': () => <Verfvlak kleur="#1d2226" />,
  'w.grijs': () => <Verfvlak kleur={PAL.steel} />,
  'w.bruin': () => <Verfvlak kleur={PAL.brown} />,
  // "de jurk": the dress. "het hemd": the shirt with a collar and buttons.
  'w.jurk': jurk,
  'w.hemd': () => overhemd(),
} as Record<string, () => JSX.Element>;
