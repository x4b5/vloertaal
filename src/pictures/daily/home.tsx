import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { Arrow } from '../kitMeer';
import { Ground, Hand, PAL, SKIN } from '../kit';
import { Coin, House, Key, Sheet } from './parts';

/** A bolt of electricity, its middle at (x, y). */
const Bolt = ({ x, y, s = 1, color = PAL.yellow }: { x: number; y: number; s?: number; color?: string }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M3 -14L-8 2H-1L-4 14L8 -3H1Z" fill={color} stroke={PAL.yellowDark} strokeWidth="1.2" strokeLinejoin="round" />;
/** A gas flame, its foot at (x, y). */
const Flame = ({ x, y, s = 1, blue = false }: { x: number; y: number; s?: number; blue?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0C-10 -2 -9 -12 -3 -17C-3 -12 0 -13 1 -22C8 -16 12 -3 0 0Z" fill={blue ? PAL.sky : PAL.orange} />
    <path d="M0 0C-5 -1 -4 -7 0 -11C5 -7 5 -1 0 0Z" fill={blue ? PAL.ice : PAL.yellowLight} />
  </g>
);
/** A wall clock-like meter dial with a needle. */
function Meter({ x, y, r = 22, needle = 40 }: { x: number; y: number; r?: number; needle?: number }) {
  return (
    <g strokeLinecap="round">
      <circle cx={x} cy={y} r={r} fill={PAL.steelDark} /><circle cx={x} cy={y} r={r * 0.84} fill={PAL.white} />
      <path d={`M${x - r * 0.6} ${y + r * 0.2}A${r * 0.63} ${r * 0.63} 0 0 1 ${x - r * 0.2} ${y - r * 0.6}`} fill="none" stroke={PAL.ok} strokeWidth={r * 0.2} />
      <path d={`M${x + r * 0.02} ${y - r * 0.63}A${r * 0.63} ${r * 0.63} 0 0 1 ${x + r * 0.46} ${y - r * 0.42}`} fill="none" stroke={PAL.yellow} strokeWidth={r * 0.2} />
      <path d={`M${x + r * 0.58} ${y - r * 0.24}A${r * 0.63} ${r * 0.63} 0 0 1 ${x + r * 0.6} ${y + r * 0.2}`} fill="none" stroke={PAL.red} strokeWidth={r * 0.2} />
      <path d={`M${x} ${y}V${y - r * 0.6}`} stroke={PAL.ink} strokeWidth={r * 0.13} transform={`rotate(${needle} ${x} ${y})`} /><circle cx={x} cy={y} r={r * 0.13} fill={PAL.ink} />
    </g>
  );
}

export default {
  // "het appartement": the flat — a block of flats with balconies, one flat lit in yellow.
  'w.appartement': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={44} ry={4} />
      <rect x="22" y="12" width="76" height="95" rx="1" fill={PAL.clayLight} /><rect x="86" y="12" width="12" height="95" fill={PAL.clay} /><rect x="19" y="9" width="82" height="6" rx="1" fill={PAL.steelDark} />
      {[0, 1, 2].map((f) => [0, 1, 2].map((c) => {
        const x = 28 + c * 23; const y = 21 + f * 23; const lit = f === 1 && c === 1;
        return (
          <g key={`${f}${c}`}>
            <rect x={x} y={y} width="17" height="13" fill={lit ? PAL.yellowLight : PAL.ice} stroke={PAL.white} strokeWidth="1.6" />
            <rect x={x - 2} y={y + 11} width="21" height="7" fill={lit ? PAL.red : PAL.paper} /><path d={`M${x + 3} ${y + 11}V${y + 18}M${x + 8.5} ${y + 11}V${y + 18}M${x + 14} ${y + 11}V${y + 18}`} stroke={lit ? PAL.redShade : PAL.line} strokeWidth="1.4" />
          </g>
        );
      }))}
      <rect x="50" y="90" width="20" height="17" fill={PAL.slate} /><rect x="52" y="92" width="7.4" height="15" fill={PAL.ice} /><rect x="60.6" y="92" width="7.4" height="15" fill={PAL.ice} />
    </g>
  ),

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
        wear={<g><path d="M48 92L60 134L72 92Z" fill={PAL.white} /><path d="M57 100H63L65 122L60 128L55 122Z" fill={PAL.orange} /></g>}
        reach={[{ side: 'r', pose: 'pinch', x: 72, y: 84, rotate: -8, scale: 0.56, elbow: [78, 106], hold: <Key x={76} y={56} s={0.66} rot={64} /> }]} />
    </g>
  ),

  // "de bezichtiging": the viewing — the door of an empty room stands open, two people go in and look round.
  'w.bezichtiging': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M10 14H110V84H10Z" fill="#fbf1e2" /><path d="M10 84H110L116 108H4Z" fill={PAL.wood} /><path d="M10 84L4 108M36 84L32 108M62 84V108M88 84L92 108" stroke={PAL.woodShade} strokeWidth="1.6" />
      <rect x="70" y="24" width="32" height="34" fill={PAL.white} /><rect x="73" y="27" width="26" height="28" fill={PAL.ice} /><path d="M86 27V55M73 41H99" stroke={PAL.white} strokeWidth="2.6" />
      <rect x="74" y="66" width="24" height="16" rx="1.4" fill={PAL.paperShade} /><path d="M79 68V80M84 68V80M89 68V80M94 68V80" stroke={PAL.steel} strokeWidth="1.8" />
      <Figure who="amina" x={28} y={105} s={0.84} step={0.4} expr="joy" near={[[20, -66], [32, -76]]} />
      <Figure who="bram" x={58} y={107} s={0.86} step={0} expr="pleased" />
    </g>
  ),

  // "de verhuurder": the landlord (memory picture) — a house in one hand, coins go to the other: you
  // get the home, the landlord gets the rent.
  'w.verhuurder': () => (
    <g transform="translate(60 118) scale(.9) translate(-60 -118)">
      <Bust who="henk" x={60} y={118} scale={0.76} expr="neutral" bold reach={[
        { side: 'l', pose: 'side', x: 22, y: 90, rotate: -62, scale: 0.54, elbow: [33, 111] },
        { side: 'r', pose: 'side', x: 98, y: 90, rotate: 62, mirror: true, scale: 0.54, elbow: [87, 111] },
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
      {[[62, 2], [82, 4], [102, 6]].map(([x, n]) => Array.from({ length: n }, (_, i) => (
        <g key={`${x}${i}`}><rect x={x - 9} y={98 - i * 8} width="18" height="8" rx="3" fill={PAL.yellowShade} /><rect x={x - 9} y={97 - i * 8} width="18" height="5.6" rx="2.6" fill={PAL.yellow} /></g>
      )))}
      <Arrow from={[52, 66]} to={[104, 20]} color={PAL.red} width={7} head={14} />
    </g>
  ),

  // "het onderhoud": the maintenance — Bram on a ladder paints the window frame of the house, tools at his feet.
  'w.onderhoud': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={50} ry={3.5} />
      <rect x="62" y="12" width="48" height="94" fill={PAL.clayLight} /><path d="M62 28H78M88 22H104M62 92H76M88 98H106M66 84H80" stroke={PAL.clay} strokeWidth="2.6" />
      <rect x="72" y="34" width="32" height="38" fill={PAL.white} /><rect x="77" y="39" width="22" height="28" fill={PAL.ice} /><path d="M88 39V67" stroke={PAL.white} strokeWidth="3" />
      <path d="M72 34H77V60H72Z" fill={PAL.green} />
      <path d="M34 106L50 40M52 106L62 40M39 88H54M43 72H57M47 56H60" stroke={PAL.steelDark} strokeWidth="3.6" />
      <Figure who="bram" x={40} y={88} s={0.78} step={0.2} expr="pleased" near={[[19, -64], [29, -56]]}>
        <path d="M31 -53L40 -48" stroke={PAL.woodShade} strokeWidth="4" /><path d="M38 -52L46 -47L42 -41L35 -46Z" fill={PAL.green} />
      </Figure>
      <path d="M10 92H28L26 106H12Z" fill={PAL.steel} /><path d="M10 92Q19 78 28 92" fill="none" stroke={PAL.steelDark} strokeWidth="2" /><ellipse cx="19" cy="92" rx="9" ry="2.6" fill={PAL.green} />
    </g>
  ),

  // "de buren": the neighbours — two houses side by side; from both windows a person waves to the other.
  'w.buren': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      <path d="M8 46L33 18L60 46Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" /><path d="M60 46L87 18L112 46Z" fill={PAL.clayShade} />
      <rect x="11" y="45" width="49" height="61" fill={PAL.clayLight} /><rect x="60" y="45" width="49" height="61" fill={PAL.yellowShine} />
      <rect x="15" y="50" width="38" height="32" fill={PAL.white} /><rect x="18" y="53" width="32" height="28" fill={PAL.ice} />
      <rect x="67" y="50" width="38" height="32" fill={PAL.white} /><rect x="70" y="53" width="32" height="28" fill={PAL.ice} />
      <Bust who="bram" bare trui={[PAL.red, PAL.redShade]} x={31} y={82} scale={0.32} expr="joy" bold reach={[{ side: 'r', pose: 'open', x: 48, y: 70, rotate: 10, scale: 0.27, elbow: [47, 80] }]} />
      <Bust who="jada" x={89} y={82} scale={0.32} expr="joy" bold flip reach={[{ side: 'l', pose: 'open', x: 72, y: 70, rotate: -10, scale: 0.27, mirror: true, elbow: [73, 80] }]} />
      <rect x="13" y="81" width="42" height="5" fill={PAL.white} /><rect x="65" y="81" width="42" height="5" fill={PAL.white} />
      <rect x="42" y="88" width="13" height="18" fill={PAL.green} /><rect x="65" y="88" width="13" height="18" fill={PAL.blue} />
      <path d="M60 45V106" stroke={PAL.clayShade} strokeWidth="2.4" />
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
  'w.gas': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={44} ry={3.5} />
      {[-32, -20, -8, 8, 20, 32].map((dx) => <Flame key={dx} x={60 + dx} y={54} s={1.4} blue />)}
      <path d="M20 52H100" stroke={PAL.slate} strokeWidth="7" /><path d="M24 50V32M96 50V32M16 30H40M80 30H104" stroke={PAL.steelDark} strokeWidth="5" />
      <rect x="10" y="60" width="100" height="46" rx="3" fill={PAL.steel} /><rect x="96" y="60" width="14" height="46" fill={PAL.steelDark} /><rect x="10" y="56" width="100" height="8" rx="2" fill={PAL.mist} />
      {[34, 60].map((x) => <g key={x}><circle cx={x} cy="84" r="10" fill={PAL.slate} /><path d={`M${x} 84V77`} stroke={PAL.white} strokeWidth="2.8" /></g>)}
      <circle cx="86" cy="84" r="10" fill={PAL.slate} /><path d="M86 84L92 80" stroke={PAL.red} strokeWidth="3" />
    </g>
  ),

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
    <g strokeLinejoin="round">
      <rect x="16" y="10" width="88" height="98" rx="5" fill={PAL.steelDark} /><rect x="16" y="8" width="88" height="97" rx="5" fill={PAL.mist} />
      <Meter x={60} y={46} r={31} needle={62} />
      <rect x="28" y="84" width="64" height="15" rx="2" fill={PAL.slate} /><path d="M41 84V99M54 84V99M67 84V99M80 84V99" stroke={PAL.steel} strokeWidth="1.6" />
      <Bolt x={29} y={74} s={0.62} /><Flame x={91} y={82} s={0.7} />
    </g>
  ),

  // "zuinig": economical (memory picture) — a hand turns the light off; the lamp over it is dark, and a green leaf.
  'w.zuinig': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 8V22" stroke={PAL.steelDark} strokeWidth="3" /><path d="M20 44Q22 22 40 22T60 44Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" /><path d="M32 45A8 8 0 0 0 48 45Z" fill={PAL.mist} />
      <path d="M96 14Q110 34 92 44Q74 48 74 32Q78 20 96 14Z" fill={PAL.leaf} /><path d="M96 14Q110 34 92 44Q88 45 84 44.6Q98 32 96 14Z" fill={PAL.leafShade} /><path d="M94 20Q84 32 74 50" stroke={PAL.leafShade} strokeWidth="2.4" fill="none" />
      <rect x="16" y="58" width="40" height="48" rx="4" fill={PAL.white} stroke={PAL.mist} strokeWidth="2" /><rect x="25" y="67" width="22" height="30" rx="2" fill={PAL.paperShade} /><path d="M25 82H47V95Q47 97 45 97H27Q25 97 25 95Z" fill={PAL.white} stroke={PAL.line} strokeWidth="1" />
      <Hand pose="press" x={86} y={92} rotate={-86} scale={0.86} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} arm={55} mirror />
    </g>
  ),
} as Record<string, () => JSX.Element>;
