import { muntenpot } from '../echt/tweeentwintigste';
import { loketglas, loketmuur } from '../echt/dagding';
import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { Child } from '../child';
import { CalPage } from '../kitMeer';
import { Ground, Hand, PAL, r1, SKIN } from '../kit';
import { Bubble } from '../kitMeer';
import { Coin, Envelope, Key, Phone, Sheet } from './parts';
import { Film } from '../film';
import { zacht } from '../gang';

/** A person on a card or a screen: a head and shoulders in one colour, the neck at (x, y). */
const Someone = ({ x, y, s = 1, color = PAL.navyLight }: { x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}><circle cx="0" cy="-8" r="7" /><path d="M-13 14Q-13 2 0 2T13 14Z" /></g>
);
/** A government building: steps, pillars and a gable. */
const TownHall = ({ x, y, s = 1, color = PAL.blue }: { x: number; y: number; s?: number; color?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} strokeLinejoin="round"><path d="M-14 -14L0 -24L14 -14Z" /><rect x="-12" y="-12" width="5" height="10" /><rect x="-2.5" y="-12" width="5" height="10" /><rect x="7" y="-12" width="5" height="10" /><rect x="-14" y="-1.4" width="28" height="4" /></g>
);
/** A closed padlock, its body's top left at (x, y). */
const Lock = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M4 2V-5A7 7 0 0 1 18 -5V2" fill="none" stroke={PAL.steelDark} strokeWidth="4" /><rect x="0" y="0" width="22" height="18" rx="2" fill={PAL.yellow} /><path d="M17 0H20Q22 0 22 2V16Q22 18 20 18H17Z" fill={PAL.yellowShade} /><circle cx="11" cy="8" r="2.6" fill={PAL.ink} /><path d="M11 8V13" stroke={PAL.ink} strokeWidth="2.2" strokeLinecap="round" /></g>
);

export default {
  // "de DigiD": your login for the government (memory picture) — a phone with a person on the screen
  // and a padlock, beside it the town hall. (Not the real logo.)
  'w.digid': () => (
    <g strokeLinecap="round">
      <Ground cx={40} cy={107} rx={28} ry={3.5} />
      <Phone x={14} y={12} w={50} h={94}><Someone x={39} y={46} s={1.2} /><path d="M27 78H51" stroke={PAL.line} strokeWidth="3" /><path d="M28 87H50" stroke={PAL.ok} strokeWidth="6" /></Phone>
      <TownHall x={92} y={52} s={1.2} />
      <Lock x={68} y={80} s={1.36} />
    </g>
  ),

  // "activeren": to activate (memory picture) — a finger presses the round switch, and it lights up green.
  'w.activeren': () => (
    <g strokeLinecap="round">
      <Film ms={2800} draw={(t) => {
        // The finger pushes the button in; only then it is on: green, with its light
        const duw = zacht(t, 0.3, 0.42) - zacht(t, 0.54, 0.7);
        const aan = t > 0.4;
        const ver = 1 - zacht(t, 0.06, 0.3);
        return (
          <>
      {aan && [-60, -30, 0, 30, 60].map((a) => <path key={a} d="M52 14V7" stroke={PAL.leaf} strokeWidth="5" transform={`rotate(${a} 52 50)`} />)}
      <circle cx="52" cy="53" r="32" fill={aan ? PAL.okShade : PAL.steelDark} /><g transform={`translate(0 ${r1(2.500 * duw)})`}><circle cx="52" cy="50" r="32" fill={aan ? PAL.ok : PAL.steel} />
      <path d="M41 40A15 15 0 1 0 63 40M52 32V48" fill="none" stroke={PAL.white} strokeWidth="6" /></g>
      <Hand pose="press" x={r1(92 + 14 * ver - duw)} y={r1(106 + 12 * ver - 1.500 * duw)} rotate={-34} scale={0.92} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} mirror />
          </>
        );
      }} />
    </g>
  ),

  // "de activeringscode": the activation code (memory picture) — a letter out of its envelope with a row
  // of boxes, a star in each, and a key.
  'w.activeringscode': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={42} ry={3.5} />
      <Sheet x={20} y={10} w={80} h={76}><TownHall x={36} y={34} s={0.7} /><path d="M54 21H88M54 29H78" stroke={PAL.line} strokeWidth="2.8" /></Sheet>
      <rect x="25" y="42" width="70" height="20" rx="3" fill={PAL.yellowLight} />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${36 + i * 16} 52)`}><rect x="-6" y="-7" width="12" height="14" rx="1.6" fill={PAL.white} stroke={PAL.steelDark} strokeWidth="1.4" /><path d="M0 -4V4M-3.4 -2L3.4 2M3.4 -2L-3.4 2" stroke={PAL.ink} strokeWidth="1.8" /></g>)}
      <path d="M12 64L60 88L108 64V104H12Z" fill={PAL.paper} stroke={PAL.mist} strokeWidth="1.6" /><path d="M12 104L48 82L60 88L72 82L108 104Z" fill={PAL.paperShade} />
      <Key x={46} y={98} s={0.8} rot={-12} />
    </g>
  ),

  // "machtigen": to authorise (memory picture) — Amina gives a key to Bram: he may do it for her now.
  'w.machtigen': () => (
    <g>
      <g transform="translate(6 0) scale(0.9)">
        <Bubble x={36} y={8} w={48} h={30} tail="none"><TownHall x={60} y={33} s={0.94} /></Bubble>
      </g>
      {/* Her hand gives the key, his takes it: both arms from the shoulders */}
      <Bust who="amina" x={18} y={120} scale={0.66} expr="pleased" bold reach={[{ side: 'r', pose: 'pinch', x: 49, y: 99, rotate: 78, scale: 0.46, elbow: [42, 114.5] }]} />
      <Bust who="bram" x={99} y={120} scale={0.66} expr="joy" flip bold reach={[{ side: 'l', pose: 'palm', x: 80, y: 112, rotate: -76, scale: 0.46, elbow: [90, 121] }]} />
      <Key x={65.5} y={101} s={0.4} rot={90} />
    </g>
  ),

  // "het loket": the counter — Jada behind the glass with the gap for papers, a ticket number lamp over it.
  'w.loket': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {loketmuur()}
      <Bust who="jada" x={60} y={86} scale={0.52} expr="pleased" bold />
      {loketglas()}
    </g>
  ),

  // "de Berichtenbox": the message box (memory picture) — a laptop with a tray on the screen, letters with
  // the town hall drop into it.
  'w.berichtenbox': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      <rect x="18" y="12" width="84" height="78" rx="4" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.6" /><rect x="23" y="17" width="74" height="68" fill="#e3f5ff" />
      <Envelope x={40} y={20} w={40} h={27} /><circle cx="80" cy="21" r="7" fill={PAL.red} />
      <TownHall x={60} y={44} s={0.4} />
      <path d="M60 50V58M54 54L60 60L66 54" stroke={PAL.sky} strokeWidth="4.6" fill="none" />
      <path d="M32 62H46L50 70H70L74 62H88V80H32Z" fill={PAL.blue} /><path d="M80 62H88V80H78Z" fill={PAL.blueShade} />
      <path d="M8 92H112L106 102H14Z" fill={PAL.steel} /><path d="M48 92H72L70 96H50Z" fill={PAL.steelDark} />
    </g>
  ),

  // "het kwartaal": the quarter (memory picture) — the twelve months on a page, the first three in yellow.
  'w.kwartaal': () => <CalPage cell={(i, cx, cy) => (i % 4 === 3 ? null : <rect x={cx - 9} y={cy - 6.4} width="18" height="12.8" rx="2" fill={i < 3 ? PAL.orange : PAL.mist} />)} />,

  // "schatten": to estimate (memory picture) — Amina thinks: about how many coins are in the jar?
  'w.schatten': () => (
    <g strokeLinecap="round">
      <Bust who="amina" x={36} y={116} scale={0.68} expr="thinking" bold tilt={-4} reach={[{ side: 'l', mirror: true, pose: 'rug', x: 33, y: 95, rotate: 26, scale: 0.46, elbow: [14, 116] }]} />
      {muntenpot()}
      <path d="M77 14Q83 6 89 14T101 14M77 25Q83 17 89 25T101 25" stroke={PAL.sky} strokeWidth="5" fill="none" />
    </g>
  ),

  // "stopzetten": to stop (memory picture) — coins ran along a line every month; a hand holds it: no more.
  'w.stopzetten': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Coin x={18} y={62} r={10} /><Coin x={42} y={62} r={10} />
      <path d="M24 40H46M36 30L48 40L36 50" stroke={PAL.line} strokeWidth="5" fill="none" />
      <path d="M72 18H98L114 34V60L98 76H72L56 60V34Z" fill={PAL.redShade} transform="translate(0 3)" /><path d="M72 18H98L114 34V60L98 76H72L56 60V34Z" fill={PAL.red} /><path d="M73.4 22H96.6L110 35.4V58.6L96.6 72H73.4L60 58.6V35.4Z" fill="none" stroke={PAL.white} strokeWidth="2.4" />
      <Hand pose="open" x={86} y={92} scale={1.06} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={39} />
    </g>
  ),

  // "de ouders": the parents — a father and a mother with their child between them, hand in hand.
  'w.ouders': () => (
    <g>
      <Ground cx={60} cy={107} rx={44} ry={4} />
      <Child x={60} y={107} s={1.06} skin={SKIN.amina} hair="short" tone="dark" top={[PAL.yellow, PAL.yellowShade]} legs={[PAL.red, PAL.redShade]} near={[[10, -33.6], [9.4, -37]]} far={[[-10, -33.6], [-9.4, -37]]} expr="joy" bold />
      <Figure who="stranger" trui={[PAL.navyLight, PAL.navy]} x={28} y={107} s={0.98} step={0} expr="joy" near={[[13, -58], [22, -44]]} />
      <Figure who="amina" x={92} y={107} s={0.94} step={0} left expr="joy" near={[[14, -58], [21, -45.5]]} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
