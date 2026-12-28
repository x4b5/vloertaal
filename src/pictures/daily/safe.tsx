import { Armen, Plaats, Schrijfarm } from '../echt/tafelmens';
import { tafelblad, tafelvlak } from '../echt/aantafel';
import { BustBody } from '../bustBody';
import { BLOND, JAS, TRUI, VreemdeKop } from '../leven/vreemde';
import { PolitiePet } from '../echt/streng';
import { halfHuisLinks, halfHuisRechts } from '../echt/bijdingen';
import { tranenAmina } from '../echt/bijmensen';
import { openHuisGroen } from '../echt/gebouwen';
import { Fingers } from '../samen';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { ChildBust } from '../child';
import { Dots } from '../kitMeer';
import { Ground, PAL, SKIN } from '../kit';
import { Bubble } from '../kitMeer';
import { WritingHand } from '../handwerk';
import { Film, Langs } from '../film';
import { Loopt } from '../loopt';

export default {
  // "de ruzie": the argument — two people with angry faces, over them two jagged red clouds that clash.
  'w.ruzie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* Two strangers: the cast sets the example */}
      <BustBody who="henk" x={24} y={124} scale={0.76} tilt={5} trui={TRUI} kop={(look) => <VreemdeKop emotion="angry" talk look={look} />} />
      <BustBody who="henk" x={96} y={124} scale={0.76} tilt={-5} flip trui={JAS} kop={() => <VreemdeKop emotion="angry" talk haar={BLOND} />} />
      <path d="M10 10L20 14L28 5L34 14L46 7L46 18L56 22L47 28L50 38L38 34L32 44L26 35L13 39L17 28L7 22L17 19Z" fill={PAL.red} />
      <path d="M110 10L100 14L92 5L86 14L74 7L74 18L64 22L73 28L70 38L82 34L88 44L94 35L107 39L103 28L113 22L103 19Z" fill={PAL.orange} />
      <path d="M22 26L27 20L31 28L36 20L41 26M79 26L84 20L89 28L93 20L98 26" fill="none" stroke={PAL.white} strokeWidth="3.4" />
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
      <Film ms={3600} draw={(t) => tranenAmina(t)} />
    </g>
  ),

  // "de maatschappelijk werker": the social worker (memory picture) — at a table Henk listens to a
  // mother and makes notes; her worry is in the bubble.
  'w.maatschappelijkwerker': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="jada" x={31} k={0.56}>
        <Bust who="jada" x={31} y={84} scale={0.56} emotion="worried" bold />
      </Plaats>
      <Plaats who="henk" x={89} k={0.56}>
        <Bust who="henk" x={89} y={84} scale={0.56} expr="pleased" flip bold />
      </Plaats>
      <Bubble x={42} y={2} w={34} h={20} naar={[43, 52, 52]}><Dots cx={59} cy={12} gap={8} r={2.8} /></Bubble>
      {tafelvlak()}
      <Armen who="jada" x={31} k={0.56} />
      <g transform="translate(89 109) scale(0.8)">{tafelblad()}</g>
      <Armen who="henk" x={89} wat="l" />
      <Schrijfarm who="henk" x={89} y={84} scale={0.56} elbow={[113, 91]} pen={[91, 108]} s={0.35} />
    </g>
  ),

  // "de opvang": the shelter (memory picture) — a mother and her child safe under a big roof, a bed ready.
  'w.opvang': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {openHuisGroen()}
      <Bust who="amina" x={42} y={106} scale={0.48} expr="pleased" bold />
      <ChildBust x={66} y={106} scale={0.4} skin={SKIN.amina} hair="bob" tone="dark" lash shirt={[PAL.orange, PAL.orangeShade]} expr="pleased" bold />
      <path d="M80 72V106M80 98H102" stroke={PAL.woodShade} strokeWidth="4" /><rect x="82" y="86" width="21" height="11" rx="2" fill={PAL.sky} /><rect x="82" y="80" width="11" height="8" rx="2.4" fill={PAL.white} />
    </g>
  ),

  // "de scheiding": the separation (memory picture) — one house torn in two, a person walks off on each side.
  'w.scheiding': () => (
    <g strokeLinejoin="round">
      <Ground cx={60} cy={107} rx={52} ry={3.5} />
      <g transform="translate(-9 2) scale(1.15)"><Langs ms={2000} weg={[[0, 4, 0], [0.1, 4, 0]]}>{halfHuisLinks()}</Langs><Langs ms={2000} weg={[[0, -4, 0], [0.1, -4, 0]]}>{halfHuisRechts()}</Langs></g>
      <Loopt n={2.6} ms={2900} who="bram" x={15} y={110} s={0.5} step={0.9} left expr="disappointed" />
      <Loopt n={2.6} ms={2900} who="jada" x={105} y={110} s={0.5} step={0.9} expr="disappointed" />
    </g>
  ),

  // "aangifte doen": to report a crime — at the police desk an officer writes down what happened.
  'w.aangiftedoen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="henk" x={54} y={82} k={0.62}>
        <Bust who="henk" x={54} y={82} scale={0.62} expr="neutral" bold wear={<g><path d="M20 112H100V119H20Z" fill={PAL.yellow} /></g>} />
      </Plaats>
      {/* The police cap */}
      <PolitiePet x={54} y={82} scale={0.62} />
      {tafelvlak()}
      {/* The form lying between them */}
      <path d="M34 102H74L78 116H30Z" fill={PAL.white} /><path d="M39 105.500H62M37 110H56" stroke={PAL.line} strokeWidth="1.800" />
      <Armen who="henk" x={54} k={0.62} y={82} dy={-6} />
      <WritingHand x={64} y={112} scale={0.44} skin={SKIN.jada} sleeve={[PAL.green, PAL.greenShade]} arm={70} />
    </g>
  ),

  // "steunen": to support (memory picture) — a hand on the shoulder of someone who has a hard time.
  'w.steunen': () => (
    <g>
      {/* Her arm round him: behind his back, the fingers on the far shoulder */}
      <Bust who="jada" x={86} y={116} scale={0.68} expr="pleased" flip bold reach={[{ side: 'l', pose: 'side', x: 30, y: 98, ownHand: <g />, elbow: [50, 100] }]} />
      <Bust who="bram" x={39} y={116} scale={0.72} emotion="sad" bold tilt={6} />
      <Fingers x={11.800} y={100} turn={5} s={0.7} skin={SKIN.jada} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
