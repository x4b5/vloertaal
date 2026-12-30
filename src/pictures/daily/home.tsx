import { pakt } from '../mens/meet';
import { stroommeter } from '../echt/negentiende';
import { Kop } from '../leven/kop';
import { legekamer } from '../echt/figspul2';
import { gasfornuis } from '../echt/slotronde';
import { flatThuis } from '../echt/gebouwen';
import { MuntStapel } from '../echt/vast';
import { verfMuur } from '../echt/bijdingen';
import { burenBank, burenhuis } from '../echt/bijplekken';
import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { Arrow } from '../kitMeer';
import { Ground, Hand, PAL, r1, SKIN } from '../kit';
import { Coin, House, Key, Sheet } from './parts';
import { Film, Langs } from '../film';

/** A bolt of electricity, its middle at (x, y). */
const Bolt = ({ x, y, s = 1, color = PAL.yellow }: { x: number; y: number; s?: number; color?: string }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M3 -14L-8 2H-1L-4 14L8 -3H1Z" fill={color} stroke={PAL.yellowDark} strokeWidth="1.2" strokeLinejoin="round" />;
/** A gas flame, its foot at (x, y). */
const Flame = ({ x, y, s = 1, blue = false }: { x: number; y: number; s?: number; blue?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0C-10 -2 -9 -12 -3 -17C-3 -12 0 -13 1 -22C8 -16 12 -3 0 0Z" fill={blue ? PAL.sky : PAL.orange} />
    <path d="M0 0C-5 -1 -4 -7 0 -11C5 -7 5 -1 0 0Z" fill={blue ? PAL.ice : PAL.yellowLight} />
  </g>
);

export default {
  // "het appartement": the flat — a block of flats with balconies, one flat lit in yellow.
  'w.appartement': () => flatThuis(),

  // "de wachtlijst": the waiting list (memory picture) — a long list of names, yours far down in
  // yellow, and an hourglass.
  'w.wachtlijst': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Sheet x={12} y={10} w={62} h={98}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const me = i === 4;
          return (
            <g key={i}>
              {me && <rect x="15" y={17 + i * 15} width="54" height="14" rx="2" fill={PAL.yellow} />}
              <circle cx="23" cy={22 + i * 15} r="2.6" fill={me ? PAL.ink : PAL.steel} /><path d={`M18.4 ${28.6 + i * 15}Q23 ${23 + i * 15} 27.6 ${28.6 + i * 15}Z`} fill={me ? PAL.ink : PAL.steel} />
              <path d={`M34 ${24 + i * 15}H${i % 2 ? 60 : 64}`} stroke={me ? PAL.ink : PAL.line} strokeWidth="3" />
            </g>
          );
        })}
      </Sheet>
      <path d="M84 50H108M84 102H108" stroke={PAL.woodShade} strokeWidth="6" />
      <path d="M87 54H105Q105 68 98 76Q105 84 105 98H87Q87 84 94 76Q87 68 87 54Z" fill={PAL.ice} stroke={PAL.blueLight} strokeWidth="1.6" />
      <path d="M90 64H102Q100 70 96 75Q92 70 90 64ZM89 98Q90 89 96 87T103 98Z" fill={PAL.yellowShade} /><path d="M96 75V88" stroke={PAL.yellowShade} strokeWidth="1.8" />
    </g>
  ),

  // "de makelaar": the estate agent — a man in a suit holds up the key; behind him a house with a sign in the garden.
  'w.makelaar': () => (
    <g strokeLinecap="round">
      <Ground cx={82} cy={106} rx={30} ry={4} />
      <House x={82} y={90} w={54} wall={PAL.paper} wallShade={PAL.paperShade} door={PAL.red} />
      <path d="M100 106V74" stroke={PAL.woodShade} strokeWidth="4" /><rect x="86" y="70" width="26" height="19" rx="1.5" fill={PAL.orange} /><path d="M93 82V78L99 73.6L105 78V82Z" fill={PAL.white} />
      <Bust who="henk" x={36} y={116} scale={0.7} expr="pleased" bold
        wear={<g><path d="M48 92L60 134L72 92Z" fill={PAL.white} /></g>}
        reach={[{ side: 'r', pose: 'pinch', x: 72, y: 84, rotate: -8, scale: 0.56, elbow: [78, 106], hold: <Key x={72.5} y={70} s={0.5} rot={-72} /> }]} />
    </g>
  ),

  // "de bezichtiging": the viewing — the door of an empty room stands open, two people go in and look round.
  'w.bezichtiging': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {legekamer()}
      <Figure who="amina" x={58} y={105} s={0.84} step={0.4} expr="joy" near={[[18, -70], [27, -83]]} open />
      <Figure who="bram" x={30} y={107} s={0.86} step={0} expr="pleased" head={<Kop who="bram" expr="pleased" bare />} clothes={[PAL.red, PAL.redShade, PAL.red, PAL.redShade, PAL.navyLight, PAL.navy]} />
    </g>
  ),

  // "de verhuurder": the landlord (memory picture) — a house in one hand, coins go to the other: you
  // get the home, the landlord gets the rent.
  'w.verhuurder': () => (
    <g transform="translate(60 118) scale(.9) translate(-60 -118)">
      <Bust who="henk" x={60} y={118} scale={0.76} expr="neutral" bold reach={[
        { side: 'l', pose: 'palm', x: 22, y: 90, rotate: -62, scale: 0.54, elbow: [33, 111] },
        { side: 'r', pose: 'palm', x: 98, y: 90, rotate: 62, mirror: true, scale: 0.54, elbow: [87, 111] },
      ]} />
      <House x={18} y={82} w={34} />
      <Coin x={100} y={73} r={8} /><Coin x={92} y={60} r={8} /><Coin x={105} y={56} r={8} />
      <Arrow from={[98, 18]} to={[98, 44]} color={PAL.ok} width={6} head={11} />
    </g>
  ),

  // "de huurverhoging": the rent increase (memory picture) — a house, three piles of coins, each
  // higher than the one before, and a red arrow up.
  'w.huurverhoging': () => (
    <g>
      <Ground cx={60} cy={106} rx={50} ry={4} />
      <House x={30} y={106} w={46} />
      {[[63, 2], [83, 4.4], [103, 6.8]].map(([x, n]) => <MuntStapel key={x} cx={x} base={107} n={n} rx={9.5} />)}
      <Arrow from={[52, 66]} to={[104, 20]} color={PAL.red} width={7} head={14} />
    </g>
  ),

  // "het onderhoud": the maintenance — Bram on a ladder paints the window frame of the house, tools at his feet.
  'w.onderhoud': () => (
    <Film ms={3600} draw={(t) => {
      // The brush goes down along the frame, with the wood
      const y = t >= 1 ? 0 : 6 - 6 * Math.cos(t * Math.PI * 6);
      // His hand round the handle of the brush: we see its back
      const g = pakt('bram', 'rug', [20, -58 + y], 180);
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {verfMuur()}
          <Figure who="bram" x={51.5} y={81} s={0.74} step={0.1} expr="pleased" hand={false} near={[[14, r1(-63 + y * 0.6)], g.pols]} far={[[-20, -62], [-14.6, -51]]}>
            <g transform={`translate(-4 ${r1(y)})`}>
            <path d="M22 -58L27 -58" stroke={PAL.woodShade} strokeWidth="4" /><path d="M26.5 -61.5H29.5V-54.5H26.5Z" fill={PAL.steel} /><path d="M29.5 -61.5L36 -60.5Q37.5 -58 36 -55.5L29.5 -54.5Z" fill={PAL.green} />
            </g>
            {g.hand}
          </Figure>
        </g>
      );
    }} />
  ),

  // "de buren": the neighbours — two houses side by side; from both windows a person waves to the other.
  'w.buren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {burenhuis()}
      <Bust who="bram" bare trui={[PAL.red, PAL.redShade]} x={31} y={82} scale={0.32} expr="joy" bold reach={[{ side: 'r', pose: 'open', x: 48, y: 70, rotate: 10, scale: 0.27, elbow: [47, 80] }]} />
      <Bust who="jada" x={89} y={82} scale={0.32} expr="joy" bold flip reach={[{ side: 'l', pose: 'open', x: 72, y: 70, rotate: -10, scale: 0.27, mirror: true, elbow: [73, 80] }]} />
      {burenBank()}
    </g>
  ),

  // "de energierekening": the energy bill — a bill with a bolt and a flame on it, and coins.
  'w.energierekening': () => (
    <g>
      <Sheet x={14} y={10} w={68} h={96} lines={0}>
        <rect x="14" y="10" width="68" height="13" rx="2" fill={PAL.orange} />
        <Bolt x={32} y={43} s={1.05} /><path d="M46 43H72M46 74H72" stroke={PAL.line} strokeWidth="4" strokeLinecap="round" />
        <Flame x={32} y={84} s={1.05} />
        <path d="M22 93H74" stroke={PAL.slate} strokeWidth="2.6" />
      </Sheet>
      <Coin x={92} y={88} r={16} /><Coin x={98} y={64} r={12} />
    </g>
  ),

  // "het gas": the gas — a burning gas ring on the cooker, blue flames, the knob and the gas pipe.
  'w.gas': () => gasfornuis(),

  // "het termijnbedrag": the monthly amount (memory picture) — one calendar leaf after the other, on each the same coin.
  'w.termijnbedrag': () => (
    <g strokeLinejoin="round">
      {[[56, 12], [35, 28], [14, 44]].map(([x, y], i) => (
        <g key={x}>
          <rect x={x} y={y + 3} width="50" height="58" rx="3" fill={PAL.steel} opacity=".6" /><rect x={x} y={y} width="50" height="58" rx="3" fill={PAL.white} stroke={PAL.mist} strokeWidth="1.6" /><rect x={x} y={y} width="50" height="12" rx="3" fill={PAL.red} />
          <rect x={x + 10} y={y - 4} width="4.4" height="9" rx="1.4" fill={PAL.slate} /><rect x={x + 36} y={y - 4} width="4.4" height="9" rx="1.4" fill={PAL.slate} />
          {i === 2 ? <Coin x={x + 25} y={y + 35} r={15} /> : <Coin x={x + 41} y={y + 22} r={6.6} />}
        </g>
      ))}
      <Bolt x={88} y={92} s={1.1} />
    </g>
  ),

  // "het verbruik": the usage (memory picture) — the meter in the cupboard with its needle, a bolt and a flame.
  'w.verbruik': () => (
    <g>
      {stroommeter()}
      <Bolt x={104} y={36} s={0.9} />
      <Flame x={104} y={92} s={0.9} />
    </g>
  ),

  // "zuinig": economical (memory picture) — a hand turns the light off; the lamp over it is dark, and a green leaf.
  'w.zuinig': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Film ms={3000} draw={(t) => t < 0.52 ? <path d="M22 46L8 58H72L58 46Z" fill={PAL.yellowLight} opacity=".7" /> : <g />} />
      <path d="M40 8V22" stroke={PAL.steelDark} strokeWidth="3" /><path d="M20 44Q22 22 40 22T60 44Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" /><Film ms={3000} draw={(t) => <path d="M32 45A8 8 0 0 0 48 45Z" fill={t < 0.52 ? PAL.yellow : PAL.mist} />} />
      <path d="M96 14Q110 34 92 44Q74 48 74 32Q78 20 96 14Z" fill={PAL.leaf} /><path d="M96 14Q110 34 92 44Q88 45 84 44.6Q98 32 96 14Z" fill={PAL.leafShade} /><path d="M94 20Q84 32 74 50" stroke={PAL.leafShade} strokeWidth="2.4" fill="none" />
      <rect x="16" y="58" width="40" height="48" rx="4" fill={PAL.white} stroke={PAL.mist} strokeWidth="2" /><rect x="25" y="67" width="22" height="30" rx="2" fill={PAL.paperShade} /><path d="M25 82H47V95Q47 97 45 97H27Q25 97 25 95Z" fill={PAL.white} stroke={PAL.line} strokeWidth="1" />
      {/* The finger pushes, and the light goes out */}
      <Langs ms={3000} weg={[[0, 18, 7], [0.1, 18, 7], [0.42, 2, 0.5], [0.5, -1, 0], [0.62, -1, 0]]}><Hand pose="press" x={74} y={92} rotate={-86} scale={0.86} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={90} mirror /></Langs>
    </g>
  ),
} as Record<string, () => JSX.Element>;
