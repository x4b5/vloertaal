import { Armen, Plaats } from '../echt/tafelmens';
import { mokBlauw, mokOranje, tafelvlak } from '../echt/aantafel';
import { luidspreker } from '../echt/huishoud';
import { muzieknoten } from '../echt/negenentwintigste';
import { gitaar } from '../echt/negende';
import { veld } from '../echt/lijfdingen';
import { BabyInDoek } from '../baby';
import { Fingers } from '../samen';
import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { Child, ChildBust, type ChildHair, type HairTone } from '../child';
import { CurveArrow } from '../kitMeer';
import { Ground, PAL, SKIN, r1, type Pt } from '../kit';
import { Bubble } from '../kitMeer';
import { Film } from '../film';
import { gewricht, pose, zacht } from '../gang';
import { Pose, type PoseLimb } from '../poses';
import { Grandma, House } from './parts';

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
      <Bust who="bram" bare trui={[PAL.blue, PAL.blueShade]} x={80} y={48} scale={0.36} expr="pleased" bold />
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
  // "wonen": to live somewhere (memory picture) — a house and Amina
  // at home in front of it, her hand up in a greeting.
  'w.wonen': () => (
    <g>
      <Ground cx={60} cy={106} rx={48} ry={4} />
      <House x={46} y={106} w={68} />
      <Figure who="amina" x={99} y={107} s={0.5} step={0} left near={[[15, -64], [17, -80]]} expr="joy" />
    </g>
  ),

  // "de taal": the language (memory picture) — two people talk; each bubble has its own signs: round
  // ones and square ones, two languages.
  'w.taal': () => (
    <g>
      <g transform="translate(3 0) scale(0.85)">
        <Bubble x={10} y={12} w={48} h={32} naar={[39.8, 98.2, 46.2]} zak={9.5}>
          <path d="M18 28Q22 20 26 28T34 28T42 28T50 28" fill="none" stroke={PAL.sky} strokeWidth="4" strokeLinecap="round" />
        </Bubble>
      </g>
      <g transform="translate(15 0) scale(0.85)">
        <Bubble x={64} y={22} w={46} h={32} fill={PAL.yellowShine} depth={PAL.yellow} naar={[81.1, 103.3, 75.6]} zak={10}>
          <path d="M71 43V33H79V43H87V33H95V43H103V33" fill="none" stroke={PAL.orangeShade} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </Bubble>
      </g>
      <Bust who="jada" x={24} y={126} scale={0.7} expr="pleased" talk bold />
      <Bust who="henk" x={96} y={126} scale={0.64} expr="pleased" flip bold />
    </g>
  ),

  // "de hobby": the hobby — (memory picture): things for free time together: a guitar, a painter's
  // palette with a brush and a football.
  'w.hobby': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={106} rx={48} ry={4} />
      {/* The guitar */}
      <g transform="translate(14 3) rotate(10 25 50) scale(.98)">{gitaar()}</g>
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
      <g transform="translate(-2 26) scale(.78)">{luidspreker()}</g>
      {muzieknoten()}
    </g>
  ),

  // "voetballen": to play football — Bram in full stride kicks the ball away over the grass.
  // On the intro card he takes two steps, swings his leg back and kicks; the ball rolls off.
  'w.voetballen': () => (
    <Film ms={2600} draw={(t) => {
      const p = pose(t,
        [0, { x: -10, y: 60, lean: 6, near: [16, 40.5], far: [-12, 37], voet: [-4, 26], na: [[16, -14], [24, -6]], fa: [[-17, -14], [-22, -4]] }],
        [0.18, { x: 6, y: 58.6, lean: 7, near: [1, 42], far: [2, 34], voet: [0, 18], na: [[13, -14], [15, -3]], fa: [[-14, -14], [-14, -2]] }],
        [0.36, { x: 22, y: 60.4, lean: 5, near: [-15, 37], far: [13, 40], voet: [26, -6], na: [[10, -14], [6, -3]], fa: [[-15, -15], [-13, -4]] }],
        [0.54, { x: 38, y: 63, lean: -4, near: [-27, 24], far: [-3, 38], voet: [48, 0], na: [[20, -20], [30, -24]], fa: [[-18, -18], [-28, -15]] }],
        [0.7, { x: 43, y: 63.4, lean: -7, near: [14, 37], far: [-8, 37.6], voet: [0, 4], na: [[19, -16], [28, -20]], fa: [[-17, -15], [-26, -10]] }],
        [0.8, { x: 44, y: 62.4, lean: -13, near: [32, 20], far: [-9, 38.6], voet: [-18, 10], na: [[19, -19], [27, -31]], fa: [[-17, -13], [-24, -2]] }],
        [1, { x: 44, y: 63, lean: -9, near: [29, 27], far: [-9, 38], voet: [-12, 8], na: [[19, -17], [28, -27]], fa: [[-17, -14], [-25, -5]] }],
      );
      const [dicht, ver] = [p.near, p.far] as Pt[];
      const rol = 20 * (1 - zacht(t, 0.68, 1));
      return (
        <g strokeLinecap="round">
          {veld()}
          <Pose who="bram" bare clothes={[PAL.red, PAL.redShade, PAL.red, PAL.redShade, PAL.navyLight, PAL.navy]} x={p.x} y={p.y} s={1} lean={p.lean}
            near={[gewricht([2, 0], dicht, 18.6, 20), dicht]} far={[gewricht([-2, 0], ver, 20.2, 19), ver]} nearFoot={p.voet[0]} farFoot={p.voet[1]}
            nearArm={p.na as PoseLimb} farArm={p.fa as PoseLimb} expr="joy" />
          <g transform={`rotate(${-rol * 8} ${90 - rol * 0.45} 93)`}><Ball x={90 - rol * 0.45} y={93} r={7.6} /></g>
        </g>
      );
    }} />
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
      <Fingers x={100} y={101} r s={0.66} skin={SKIN.amina} />
    </g>
  ),

  // "de vader": the father — Bram with his little son close beside him, both smiling.
  'w.vader': () => (
    <g>
      <Bust who="bram" x={46} y={114} scale={0.78} expr="joy" bold bare trui={[PAL.blue, PAL.blueShade]} />
      <ChildBust x={84} y={114} scale={0.58} skin={SKIN.bram} hair="short" tone="brown" shirt={[PAL.leaf, PAL.leafShade]} expr="joy" bold />
      <Fingers x={101} y={104} r s={0.68} skin={SKIN.bram} />
    </g>
  ),

  'w.broer': () => <Tree kids={[BOY, { ...GIRL, hair: 'bob' }]} who={0} />,
  'w.zus': () => <Tree kids={[{ ...BOY, tone: 'brown' }, GIRL]} who={1} />,
  'w.zoon': () => <Tree kids={[BOY]} who={0} />,
  'w.dochter': () => <Tree kids={[GIRL]} who={0} />,

  // "getrouwd": married — Bram and Amina close together with two linked gold rings over them.
  'w.getrouwd': () => (
    <g>
      <Bust who="bram" bare trui={[PAL.navy, PAL.navyShade]} x={38} y={114} scale={0.62} expr="joy" bold tilt={5} />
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
      <Bust who="henk" x={21} y={124} scale={0.68} emotion="sad" bold tilt={-7} />
      <Bust who="jada" x={99} y={124} scale={0.68} emotion="sad" bold tilt={7} />
      <path d="M60 60V112" stroke={PAL.line} strokeWidth="3.4" strokeDasharray="7 7" strokeLinecap="round" />
      <path d="M56 19C52 11 38 13 38 25C38 36 48 42 56 49L60 40L53 33L59 26Z" fill={PAL.red} />
      <path d="M64 19C68 11 82 13 82 25C82 36 72 42 64 49L67 40L60 33L66 26Z" fill={PAL.redShade} />
    </g>
  ),

  // "de vriend": the friend (memory picture) — Bram and Henk laugh together over a cup of coffee.
  'w.vriend': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="bram" x={31}>
        <Bust who="bram" x={31} y={84} scale={0.56} expr="joy" bold tilt={4} />
      </Plaats>
      <Plaats who="henk" x={89}>
        <Bust who="henk" x={89} y={84} scale={0.56} expr="joy" flip bold tilt={-4} />
      </Plaats>
      {tafelvlak()}
      <Armen who="bram" x={31} mok={mokBlauw()} />
      <Armen who="henk" x={89} mok={mokOranje()} />
    </g>
  ),

  // "de kinderen": the children — three children hand in hand, a small one in the middle.
  'w.kinderen': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <Child x={60} y={105} s={1.2} age="toddler" skin={SKIN.amina} hair="bob" tone="dark" lash top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.green, PAL.greenShade]} near={[[9.6, -29], [9.8, -24]]} far={[[-9.6, -29], [-9.8, -24]]} expr="joy" bold />
      <Child x={26} y={105} s={1.3} skin={SKIN.jada} hair="curls" tone="dark" top={[PAL.sky, PAL.skyShade]} near={[[11, -31], [15, -23.4]]} expr="joy" bold />
      <Child x={94} y={105} s={1.3} left skin={SKIN.bram} hair="tails" tone="blond" lash top={[PAL.red, PAL.redShade]} near={[[11, -31], [15, -23.4]]} expr="joy" bold />
    </g>
  ),

  // "de baby": the baby — a sleeping baby with a little hat, wrapped in a soft yellow blanket.
  'w.baby': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={100} rx={48} ry={4.5} />
      <BabyInDoek x={63} y={74} s={1.64} rot={-6} cloth={[PAL.yellowLight, PAL.yellow]} line={PAL.yellowShade} />
    </g>
  ),

  // "de oma": the grandmother — an older woman with a grey bun, glasses and a purple cardigan.
  'w.oma': () => <Grandma x={60} y={114} scale={0.86} />,
} as Record<string, () => JSX.Element>;

