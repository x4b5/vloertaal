import { Fingers } from '../samen';
import type { JSX } from 'react';
import { Bust, Figure } from '../bust';
import { ChildBust } from '../child';
import { Dots } from '../kitMeer';
import { Bubble, Ground, PAL, SKIN } from '../kit';
import { WritingHand } from '../handwerk';
import { Desk, Sheet } from './parts';

export default {
  // "de ruzie": the argument — two people with angry faces, over them two jagged red clouds that clash.
  'w.ruzie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M10 14L20 18L28 9L34 18L46 11L46 22L56 26L47 32L50 42L38 38L32 48L26 39L13 43L17 32L7 26L17 23Z" fill={PAL.red} />
      <path d="M110 14L100 18L92 9L86 18L74 11L74 22L64 26L73 32L70 42L82 38L88 48L94 39L107 43L103 32L113 26L103 23Z" fill={PAL.orange} />
      <path d="M25 29H39M81 29H95" stroke={PAL.white} strokeWidth="5" />
      <Bust who="bram" x={22} y={124} scale={0.72} emotion="angry" talk bold tilt={5} />
      <Bust who="jada" x={98} y={124} scale={0.72} emotion="angry" flip talk bold tilt={-5} />
    </g>
  ),

  // "verbieden": to forbid (memory picture) — Henk wags a finger: not allowed; beside him the red ring with its bar.
  'w.verbieden': () => (
    <g strokeLinecap="round">
      <Bust who="henk" x={38} y={116} scale={0.72} emotion="angry" bold reach={[{ side: 'r', pose: 'point', x: 74, y: 88, scale: 0.6, elbow: [76, 110] }]} />
      <circle cx="92" cy="34" r="18" fill={PAL.white} stroke={PAL.red} strokeWidth="7" /><path d="M80 22L104 46" stroke={PAL.red} strokeWidth="7" />
    </g>
  ),

  // "huilen": to cry — Amina's sad face with big tears.
  'w.huilen': () => (
    <g>
      <Bust who="amina" x={60} y={116} scale={0.92} emotion="sad" bold />
      {[[52, 63], [69, 63], [51, 73], [70, 74]].map(([x, y]) => <path key={x} transform={`translate(${x} ${y}) scale(.7) translate(${-x} ${-y})`} d={`M${x} ${y - 7}Q${x + 5.6} ${y + 1} ${x + 5.6} ${y + 3.6}A5.6 5.6 0 0 1 ${x - 5.6} ${y + 3.6}Q${x - 5.6} ${y + 1} ${x} ${y - 7}Z`} fill={PAL.sky} stroke={PAL.ice} strokeWidth="1.4" />)}
    </g>
  ),

  // "de maatschappelijk werker": the social worker (memory picture) — at a table Henk listens to a
  // mother and makes notes; her worry is in the bubble.
  'w.maatschappelijkwerker': () => (
    <g strokeLinecap="round">
      <Bubble x={12} y={10} w={46} h={28} naar={[43, 67.8, 48]}><Dots cx={35} cy={24} gap={11} r={3.8} /></Bubble>
      <Bust who="jada" x={32} y={102} scale={0.56} emotion="worried" bold />
      <Bust who="henk" x={88} y={102} scale={0.58} expr="pleased" flip bold />
      <Desk y={92} color={PAL.card} shade={PAL.cardShade} />
      <Sheet x={58} y={84} w={26} h={16} lines={2} top={5} />
    </g>
  ),

  // "de opvang": the shelter (memory picture) — a mother and her child safe under a big roof, a bed ready.
  'w.opvang': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 50V106H104V50L60 18Z" fill={PAL.yellowShine} />
      <path d="M8 52L60 13L112 52" fill="none" stroke={PAL.ok} strokeWidth="9" />
      <Bust who="amina" x={42} y={106} scale={0.48} expr="pleased" bold />
      <ChildBust x={66} y={106} scale={0.4} skin={SKIN.amina} hair="bob" tone="dark" lash shirt={[PAL.orange, PAL.orangeShade]} expr="pleased" bold />
      <path d="M80 72V106M80 98H102" stroke={PAL.woodShade} strokeWidth="4" /><rect x="82" y="86" width="21" height="11" rx="2" fill={PAL.sky} /><rect x="82" y="80" width="11" height="8" rx="2.4" fill={PAL.white} />
      <path d="M12 106H108" stroke={PAL.ok} strokeWidth="5" />
    </g>
  ),

  // "de scheiding": the separation (memory picture) — one house torn in two, a person walks off on each side.
  'w.scheiding': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={52} ry={3.5} />
      <g transform="translate(-5 0)"><path d="M32 44L60 20V44Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" /><path d="M36 44H60L55 55L60 66L55 77L60 88V88H36Z" fill={PAL.clayLight} /><rect x="41" y="52" width="10" height="11" fill={PAL.ice} stroke={PAL.white} strokeWidth="1.6" /></g>
      <g transform="translate(5 0)"><path d="M88 44L60 20V44Z" fill={PAL.slate} stroke={PAL.steelDark} strokeWidth="1.4" /><path d="M84 44H60L55 55L60 66L55 77L60 88H84Z" fill={PAL.clay} /><rect x="69" y="52" width="10" height="11" fill={PAL.ice} stroke={PAL.white} strokeWidth="1.6" /></g>
      <Figure who="bram" x={18} y={107} s={0.62} step={0.9} left expr="disappointed" />
      <Figure who="jada" x={102} y={107} s={0.62} step={0.9} expr="disappointed" />
    </g>
  ),

  // "aangifte doen": to report a crime — at the police desk an officer writes down what happened.
  'w.aangiftedoen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Bust who="henk" x={56} y={88} scale={0.66} expr="neutral" bold wear={<g><path d="M20 112H100V119H20Z" fill={PAL.yellow} /></g>} />
      {/* The police cap */}
      <g transform="translate(56 31) scale(.8) translate(-56 -36)"><path d="M34 28Q56 6 78 28L74 35H38Z" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="1.4" /><path d="M36 35Q56 29 76 35L74 41Q56 35 38 41Z" fill={PAL.slateDark} stroke={PAL.steelDark} strokeWidth="1" /><circle cx="56" cy="24" r="4" fill={PAL.yellow} /></g>
      <Desk y={82} color={PAL.blue} shade={PAL.blueShade} />
      <path d="M22 88H76L84 108H14Z" fill={PAL.white} /><path d="M28 94H58M25 101H50" stroke={PAL.line} strokeWidth="2.6" />
      <WritingHand x={71} y={106} scale={0.56} skin={SKIN.jada} sleeve={[PAL.green, PAL.greenShade]} arm={70} />
    </g>
  ),

  // "steunen": to support (memory picture) — a hand on the shoulder of someone who has a hard time.
  'w.steunen': () => (
    <g>
      {/* Her arm round him: behind his back, the fingers on the far shoulder */}
      <Bust who="jada" x={86} y={116} scale={0.68} expr="pleased" flip bold reach={[{ side: 'l', pose: 'side', x: 30, y: 98, scale: 0.4, mirror: true, elbow: [50, 100] }]} />
      <Bust who="bram" x={39} y={116} scale={0.72} emotion="sad" bold tilt={6} />
      <Fingers x={16.6} y={94.6} turn={-24} skin={SKIN.jada} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
