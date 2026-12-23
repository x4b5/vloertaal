import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { Child, ChildBust, type ChildHair, type HairTone } from '../child';
import { Bubble, CurveArrow, Ground, PAL, SKIN, Shade, r1 } from '../kit';
import { Pose } from '../poses';
import { Grandma, Heart, House } from './parts';

type Kid = { hair: ChildHair; tone: HairTone; lash?: boolean; shirt: [string, string]; skin?: [string, string] };
const BOY: Kid = { hair: 'short', tone: 'dark', shirt: [PAL.sky, PAL.skyShade], skin: SKIN.amina };
const GIRL: Kid = { hair: 'tails', tone: 'dark', lash: true, shirt: [PAL.orange, PAL.orangeShade], skin: SKIN.amina };

/**
 * A family tree (memory pictures of broer, zus, zoon and dochter): the two parents at the top, lines
 * down to their children, and a yellow disc behind the one the word is about.
 */
function Tree({ kids, who }: { kids: Kid[]; who: number }) {
  const xs = kids.length === 1 ? [60] : [34, 86];
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M60 40V54M${xs[0]} 66V54H${xs[xs.length - 1]}V66`} fill="none" stroke={PAL.steel} strokeWidth="3.4" />
      <Bust who="amina" x={40} y={48} scale={0.36} expr="pleased" bold />
      <Bust who="bram" x={80} y={48} scale={0.36} expr="pleased" bold />
      <path d="M8 48H112V50H8Z" fill="none" />
      <circle cx={xs[who]} cy={82} r={kids.length === 1 ? 28 : 25} fill={PAL.yellowLight} />
      {kids.map((k, i) => (
        <g key={i} opacity={i === who ? 1 : 0.62}>
          <ChildBust x={xs[i]} y={106} scale={i === who ? 0.5 : 0.4} skin={k.skin} hair={k.hair} tone={k.tone} lash={k.lash} shirt={k.shirt} expr={i === who ? 'joy' : 'pleased'} bold />
        </g>
      ))}
    </g>
  );
}

/** A football: a dark patch in the middle and parts of five more round the edge. */
const Ball = ({ x, y, r }: { x: number; y: number; r: number }) => {
  const at = (a: number, q: number) => `${r1(x + Math.cos(a) * q)} ${r1(y + Math.sin(a) * q)}`;
  const five = [0, 1, 2, 3, 4].map((i) => (i / 5) * Math.PI * 2 - Math.PI / 2);
  return (
    <g strokeLinejoin="round">
      <circle cx={x} cy={y} r={r} fill={PAL.white} stroke={PAL.steel} strokeWidth="1.6" />
      <path d={`M${five.map((a) => at(a, r * 0.4)).join('L')}Z`} fill={PAL.slate} />
      <path d={five.map((a) => `M${at(a, r * 0.4)}L${at(a, r * 0.72)}`).join('')} stroke={PAL.slate} strokeWidth={r1(r * 0.09)} />
      {five.map((a) => <path key={a} d={`M${at(a, r * 0.68)}L${at(a + 0.34, r * 0.84)}L${at(a + 0.26, r * 0.99)}L${at(a - 0.26, r * 0.99)}L${at(a - 0.34, r * 0.84)}Z`} fill={PAL.slate} />)}
    </g>
  );
};

export default {
  // "wonen": to live somewhere (memory picture) — a house with a red heart over the door and Amina
  // at home in front of it, her hand up in a greeting.
  'w.wonen': () => (
    <g>
      <Ground cx={60} cy={106} rx={48} ry={4} />
      <House x={48} y={106} w={78} />
      <Heart x={48} y={33} w={14} />
      <Figure who="amina" x={90} y={106} s={0.66} step={0} left near={[[15, -64], [17, -80]]} expr="joy" />
    </g>
  ),

  // "de taal": the language (memory picture) — two people talk; each bubble has its own signs: round
  // ones and square ones, two languages.
  'w.taal': () => (
    <g>
      <g transform="translate(2.7 0.3) scale(0.85)">
        <Bubble x={10} y={12} w={48} h={32} tail="left">
          <path d="M18 28Q22 20 26 28T34 28T42 28T50 28" fill="none" stroke={PAL.sky} strokeWidth="4" strokeLinecap="round" />
        </Bubble>
      </g>
      <g transform="translate(15.3 0.3) scale(0.85)">
        <Bubble x={64} y={22} w={46} h={32} tail="right" fill={PAL.yellowShine} depth={PAL.yellow}>
          <path d="M71 43V33H79V43H87V33H95V43H103V33" fill="none" stroke={PAL.orangeShade} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </Bubble>
      </g>
      <Bust who="jada" x={23.6} y={125.6} scale={0.7} expr="pleased" talk bold />
      <Bust who="henk" x={96.4} y={125.6} scale={0.64} expr="pleased" flip bold />
    </g>
  ),

  // "de hobby": the hobby (memory picture) — things for free time together: a guitar, a painter's
  // palette with a brush and a football.
  'w.hobby': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={48} ry={4} />
      {/* The guitar */}
      <g transform="rotate(14 38 60)">
        <rect x="35" y="12" width="7" height="50" rx="1.5" fill={PAL.brown} />
        <rect x="33" y="9" width="11" height="12" rx="2" fill={PAL.slate} />
        <Shade color={PAL.cardDark} opacity={1} at={[60, 82, 12, 34]}>
          <path d="M38 52C50 50 53 60 49 68C60 74 60 102 38 102S16 74 28 68C24 60 27 50 38 52Z" fill={PAL.card} />
        </Shade>
        <circle cx="38.5" cy="73" r="6.5" fill={PAL.brown} />
        <path d="M37 20V92M40.4 20V92" stroke={PAL.paper} strokeWidth="1.2" />
        <rect x="30" y="89" width="17" height="4" rx="1" fill={PAL.brown} />
      </g>
      {/* The palette and the brush */}
      <path d="M86 14C104 14 112 26 110 38C108 50 96 46 93 51C90 57 84 58 76 54C62 47 64 14 86 14Z" fill={PAL.tape} />
      <circle cx="75" cy="30" r="5" fill={PAL.red} /><circle cx="86" cy="22" r="5" fill={PAL.yellow} />
      <circle cx="99" cy="26" r="5" fill={PAL.sky} /><circle cx="78" cy="44" r="5" fill={PAL.green} />
      <path d="M112 12L92 44" stroke={PAL.woodShade} strokeWidth="4" />
      <path d="M93 42L88 51L97 45Z" fill={PAL.purple} />
      {/* The football */}
      <Ball x={86} y={84} r={20} />
    </g>
  ),

  // "de muziek": the music — a loudspeaker with big notes coming out of it.
  'w.muziek': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={38} cy={106} rx={30} ry={4} />
      <Shade color={PAL.slateDark} opacity={1} at={[66, 70, 10, 50]}>
        <rect x="12" y="40" width="50" height="66" rx="5" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" />
      </Shade>
      <circle cx="37" cy="55" r="8" fill={PAL.steel} /><circle cx="37" cy="55" r="3.4" fill={PAL.slateDark} />
      <circle cx="37" cy="83" r="17" fill={PAL.steel} /><circle cx="37" cy="83" r="12" fill={PAL.steelDark} /><circle cx="37" cy="83" r="5" fill={PAL.slateDark} />
      {/* A pair of notes and a single one */}
      <path d="M62 34V12L92 8V28" fill="none" stroke={PAL.purple} strokeWidth="5" />
      <path d="M62 18L92 14" stroke={PAL.purple} strokeWidth="6" />
      <ellipse cx="56" cy="35" rx="8" ry="6" transform="rotate(-18 56 35)" fill={PAL.purple} />
      <ellipse cx="86" cy="30" rx="8" ry="6" transform="rotate(-18 86 30)" fill={PAL.purple} />
      <path d="M96 82V52Q98 60 107 62" fill="none" stroke={PAL.sky} strokeWidth="5" />
      <ellipse cx="89" cy="84" rx="8.5" ry="6.4" transform="rotate(-18 89 84)" fill={PAL.sky} />
    </g>
  ),

  // "voetballen": to play football — Bram in full stride kicks the ball away over the grass.
  'w.voetballen': () => (
    <g strokeLinecap="round">
      <path d="M8 101H112V110H8Z" fill={PAL.leaf} />
      <path d="M8 107H112V110H8Z" fill={PAL.leafShade} />
      <Pose who="bram" x={44} y={63} s={1} lean={-9} near={[[14, 14], [29, 27]]} far={[[-3, 20], [-9, 38]]} nearFoot={-12} farFoot={8} nearArm={[[19, -17], [28, -27]]} farArm={[[-17, -14], [-25, -5]]} expr="joy" />
      <Ball x={96} y={80} r={14} />
      <path d="M70 100L78 95M66 92L74 88" stroke={PAL.line} strokeWidth="3" />
    </g>
  ),

  // "de leeftijd": the age (memory picture) — the same person as a toddler, as a schoolgirl and as a
  // grown-up in a row, an arrow over them: getting older.
  'w.leeftijd': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <Child x={22} y={105} s={0.9} age="toddler" skin={SKIN.jada} hair="curls" tone="dark" top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.blue, PAL.blueShade]} expr="joy" bold />
      <Child x={52} y={105} s={1.02} skin={SKIN.jada} hair="curls" tone="dark" lash top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.blue, PAL.blueShade]} expr="joy" bold />
      <Figure who="jada" x={90} y={105} s={0.84} step={0} expr="joy" />
      <CurveArrow from={[16, 50]} to={[70, 20]} bend={14} width={6} head={11} />
    </g>
  ),

  // "de moeder": the mother — Amina with her little daughter close beside her, both smiling.
  'w.moeder': () => (
    <g>
      <Bust who="amina" x={50} y={112} scale={0.8} expr="joy" bold />
      <ChildBust x={84} y={112} scale={0.56} skin={SKIN.amina} hair="tails" tone="dark" lash shirt={[PAL.orange, PAL.orangeShade]} expr="joy" bold />
    </g>
  ),

  // "de vader": the father — Bram with his little son close beside him, both smiling.
  'w.vader': () => (
    <g>
      <Bust who="bram" x={46} y={114} scale={0.78} expr="joy" bold />
      <ChildBust x={84} y={114} scale={0.58} skin={SKIN.bram} hair="short" tone="brown" shirt={[PAL.leaf, PAL.leafShade]} expr="joy" bold />
    </g>
  ),

  'w.broer': () => <Tree kids={[BOY, { ...GIRL, hair: 'bob' }]} who={0} />,
  'w.zus': () => <Tree kids={[{ ...BOY, tone: 'brown' }, GIRL]} who={1} />,
  'w.zoon': () => <Tree kids={[BOY]} who={0} />,
  'w.dochter': () => <Tree kids={[GIRL]} who={0} />,

  // "getrouwd": married — Bram and Amina close together with two linked gold rings over them.
  'w.getrouwd': () => (
    <g>
      <Bust who="bram" x={38} y={114} scale={0.62} expr="joy" bold tilt={5} />
      <Bust who="amina" x={80} y={114} scale={0.62} expr="joy" bold tilt={-5} />
      <g fill="none" strokeWidth="5">
        <circle cx="52" cy="24" r="12" stroke={PAL.yellow} />
        <circle cx="68" cy="24" r="12" stroke={PAL.yellowShade} />
        <path d="M59.6 14.8A12 12 0 0 1 63.4 20" stroke={PAL.yellow} />
      </g>
      <path d="M52 5L57 10L52 15L47 10Z" fill={PAL.ice} stroke={PAL.sky} strokeWidth="1.4" />
    </g>
  ),

  // "gescheiden": divorced (memory picture) — the two apart, each turned away, the broken heart between.
  'w.gescheiden': () => (
    <g strokeLinejoin="round">
      <Bust who="henk" x={21} y={123.6} scale={0.68} emotion="sad" bold tilt={-7} />
      <Bust who="jada" x={99} y={123.6} scale={0.68} emotion="sad" bold tilt={7} />
      <path d="M60 60V112" stroke={PAL.line} strokeWidth="3.4" strokeDasharray="7 7" strokeLinecap="round" />
      <path d="M56 19C52 11 38 13 38 25C38 36 48 42 56 49L60 40L53 33L59 26Z" fill={PAL.red} />
      <path d="M64 19C68 11 82 13 82 25C82 36 72 42 64 49L67 40L60 33L66 26Z" fill={PAL.redShade} />
    </g>
  ),

  // "de vriend": the friend (memory picture) — Bram and Henk laugh together over a cup of coffee.
  'w.vriend': () => (
    <g>
      <Bust who="bram" x={28.14} y={101.28} scale={0.71} expr="joy" bold tilt={4} />
      <Bust who="henk" x={91.86} y={101.28} scale={0.71} expr="joy" flip bold tilt={-4} />
      <g transform="translate(0 -3)">
        <Heart x={60} y={14} w={17} color={PAL.orange} />
      </g>
      <g transform="translate(-10.8 -19.08) scale(1.18)">
        <rect x="8" y="98" width="104" height="10" rx="2" fill={PAL.wood} />
        <rect x="8" y="104" width="104" height="4" rx="1" fill={PAL.woodShade} />
        {[46, 74].map((cx) => (
          <g key={cx}>
            <path d={`M${cx - 7} 84H${cx + 7}L${cx + 5} 98H${cx - 5}Z`} fill={PAL.sky} />
            <path d={`M${cx + 6.4} 87Q${cx + 12} 87 ${cx + 11} 91Q${cx + 10} 95 ${cx + 5.6} 94`} fill="none" stroke={PAL.sky} strokeWidth="2.4" />
            <ellipse cx={cx} cy="84" rx="7" ry="2" fill={PAL.brown} />
          </g>
        ))}
      </g>
    </g>
  ),

  // "de kinderen": the children — three children hand in hand, a small one in the middle.
  'w.kinderen': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <Child x={26} y={105} s={1.3} skin={SKIN.jada} hair="curls" tone="dark" top={[PAL.sky, PAL.skyShade]} near={[[14, -36], [22, -30]]} expr="joy" bold />
      <Child x={94} y={105} s={1.3} left skin={SKIN.bram} hair="tails" tone="blond" lash top={[PAL.red, PAL.redShade]} near={[[14, -36], [22, -30]]} expr="joy" bold />
      <Child x={60} y={105} s={1.2} age="toddler" skin={SKIN.amina} hair="bob" tone="dark" lash top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.green, PAL.greenShade]} expr="joy" bold />
    </g>
  ),

  // "de baby": the baby — a sleeping baby with a little hat, wrapped in a soft yellow blanket.
  'w.baby': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={102} rx={46} ry={4.5} />
      <g transform="rotate(-10 60 70)">
        <Shade color={PAL.yellowShade} opacity={0.9} at={[78, 108, 50, 22]}>
          <path d="M44 38C70 34 108 46 112 68C112 90 72 104 44 98C30 94 26 80 26 68S30 42 44 38Z" fill={PAL.yellowLight} />
        </Shade>
        <path d="M58 98Q82 74 66 37" fill="none" stroke={PAL.yellowShade} strokeWidth="3" />
        {[[84, 56], [94, 72], [80, 86], [101, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.8" fill={PAL.white} />)}
        <circle cx="43" cy="68" r="25" fill={SKIN.bram[0]} />
        <path d="M18 66A25 25 0 0 1 58 48Q42 50 34 62T18 70Z" fill={PAL.ice} /><path d="M18 71Q28 70 35 62T60 49" fill="none" stroke={PAL.blueLight} strokeWidth="5" />
        <path d="M33 72Q36.6 75.6 40 72M50 66Q53.6 69.6 57 66" fill="none" stroke={PAL.ink} strokeWidth="2.6" />
        <path d="M46 80Q50 82.6 54 78" fill="none" stroke="#9a5a48" strokeWidth="2.4" />
        <circle cx="34" cy="80" r="3.6" fill={PAL.redLight} /><circle cx="59" cy="73" r="3.4" fill={PAL.redLight} />
      </g>
    </g>
  ),

  // "de oma": the grandmother — an older woman with a grey bun, glasses and a purple cardigan.
  'w.oma': () => <Grandma x={60} y={114} scale={0.86} />,
} as Record<string, () => JSX.Element>;

