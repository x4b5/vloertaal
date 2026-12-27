import { Doet, HANGT } from '../doet';
import { kniestuk } from '../echt/signaal';
import type { JSX } from 'react';
import { Figure, type FigureArm } from '../bust';
import { Vuist } from '../vuist';
import { bezem } from '../echt/dagelijks';
import { CurveArrow } from '../kitMeer';
import { Ground, Hand, PAL, SKIN, Shade, type Pt } from '../kit';
import { Film } from '../film';
import { gewricht, pose } from '../gang';
import { Pose, type PoseLimb } from '../poses';
import { FruitBox } from './season';

/**
 * Word pictures of "Op het land" (u.field), lesson "Knielen, hurken, uitrekken" (docs/tekenstijl.md,
 * style B). The six words appear side by side in a choice, so each has its own main shape: Amina
 * upright on both knees (knielen), a pair of knee pads (de kniebeschermers), Jada low on her flat
 * feet with her knees up (hurken), a palm with a blister (de blaar), Bram standing with his arms
 * up over his head (uitrekken), and Amina twice, with a box and with a broom, two arrows going round
 * between them (afwisselen). Kneeling is not "onder de knie" (Bram on one knee with a tile and a tick),
 * squatting not "bukken" (Amina reaching to a low plant, an arrow down).
 */

/** Amina's far arm on the broom: the lower hand. */
const VEEGT: FigureArm = [[9.500, -57], [18.500, -50]];

export default {
  // "knielen": to kneel — Amina, side on, upright on both knees on the ground, her shins flat on
  // the floor behind her, her hands resting on her thighs. (No knee pads: those are their own word.)
  // On the intro card she stands, goes down on one knee and then on the other.
  'w.knielen': () => (
    <Film ms={3200} draw={(t) => {
      const p = pose(t,
        [0, { x: 60, y: 50, lean: 0, near: [3, 40.5], far: [-3, 40.5], voet: [0, 0], na: [[-3, -13], [6, -1]], fa: [[8, -13], [11, -1]] }],
        [0.18, { x: 58, y: 52, lean: 4, near: [-12, 38], far: [11, 38.8], voet: [34, 0], na: [[-3, -12], [7, -3]], fa: [[9, -13], [14, -3]] }],
        [0.5, { x: 59, y: 73, lean: 7, near: [-19, 22], far: [19, 21.4], voet: [158, 0], na: [[-2, -11], [10, -4]], fa: [[13, -13], [19, -3]] }],
        [0.62, { x: 59, y: 73, lean: 5, near: [-18, 22], far: [17, 21.4], voet: [160, 6], na: [[-2, -11], [9, -4]], fa: [[12, -13], [17, -3]] }],
        [0.8, { x: 60, y: 71.4, lean: 5, near: [-16.4, 23.6], far: [-9, 21.6], voet: [160, 62], na: [[-3, -12], [7, -3]], fa: [[9, -13], [13, -3]] }],
        [1, { x: 60, y: 74, lean: 2, near: [-16, 21.6], far: [-19, 21.6], voet: [160, 160], na: [[-3, -12], [6, -2]], fa: [[8, -13], [11, -2.4]] }],
      );
      const [dicht, ver] = [p.near, p.far] as Pt[];
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          <Ground cx={56} cy={104} rx={40} ry={3.6} />
          <Pose who="amina" x={p.x} y={p.y} s={1.2} lean={p.lean} expr="neutral" gaze={[1, 0.1]}
            near={[gewricht([2, 0], dicht, 21.2, 21), dicht]} far={[gewricht([-2, 0], ver, 21.2, 20), ver]} nearFoot={p.voet[0]} farFoot={p.voet[1]}
            nearArm={p.na as PoseLimb} farArm={p.fa as PoseLimb}
          />
        </g>
      );
    }} />
  ),

  // "de kniebeschermers": the knee pads — the pair, standing side by side: a grey foam pad with an
  // orange ribbed hard cap over the knee, two straps with buckles.
  'w.kniebeschermer': () => (
    <g>
      <Ground cx={60} cy={102} rx={50} ry={4} />
      <g transform="translate(34 61) rotate(-5) scale(.94)">{kniestuk()}</g>
      <g transform="translate(86 63) rotate(5) scale(.94)">{kniestuk()}</g>
    </g>
  ),

  // "hurken": to squat (sit low on your feet) — Jada, side on, sits low on her flat feet, her knees
  // up high in front of her chest, her forearms resting on her knees. (Not kneeling: no knee on the
  // ground.)
  'w.hurken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={32} ry={3.6} />
      <Doet ms={2600}
        momenten={[
          // (Standing up straight, her head would be above the card)
          [0, { x: 56, y: 62, lean: 12, nearArm: [[9, -16], [18, -8]], farArm: [[11, -17], [20, -9]] }],
          [0.15, { x: 56, y: 62, lean: 12, nearArm: [[9, -16], [18, -8]], farArm: [[11, -17], [20, -9]] }],
          [0.65, { x: 52, y: 74, lean: 24, nearArm: [[13, -16], [24, -10]], farArm: [[13, -17], [23, -11]] }],
        ]}
        who="jada" x={50} y={84} s={1.3} lean={18} expr="neutral" gaze={[1, 0]} thighFront
        near={[[19, -8], [12, 11.5]]} far={[[16, -7], [8, 11.5]]}
        nearArm={[[17, -17], [28, -11.4]]} farArm={[[14, -17], [25, -12.4]]}
      />
    </g>
  ),

  // "de blaar": the blister — an open palm with a small pale raised bubble of skin with a pink rim and a
  // shine at the base of the little finger. (Not "de brandwond": no red patch, no pain lines.)
  'w.blaar': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Hand pose="open" x={56} y={104} scale={1.6} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} />
      {/* The blister: a pink rim of rubbed skin, the pale bubble, its shadow side and a shine */}
      <g transform="translate(71 55) scale(.5) translate(-62 -70)">
      <ellipse cx="62" cy="70" rx="15" ry="12" fill={PAL.redLight} />
      <Shade color={PAL.yellowLight} opacity={1} at={[72, 75, 8, 9]}>
        <ellipse cx="61.6" cy="69.2" rx="11.6" ry="9.2" fill={PAL.yellowShine} />
      </Shade>
      <path d="M54 65.6Q57 62 62 62" fill="none" stroke={PAL.white} strokeWidth="2.6" strokeLinecap="round" opacity=".95" />
      </g>
    </g>
  ),

  // "uitrekken": to stretch (your back, your arms) — Bram stands, side on, leaning back a little,
  // both arms straight up over his head, the hands together, his face up.
  'w.uitrekken': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={24} ry={3.6} />
      <Doet ms={3200}
        momenten={[
          [0, { lean: 0, tilt: 0, ...HANGT }],
          [0.12, { lean: 0, tilt: 0, ...HANGT }],
          [0.34, { lean: 0, tilt: 0, nearArm: [[21, -25], [32, -31]], farArm: [[-21, -25], [-32, -31]] }],
          [0.6, { lean: -4, tilt: -6, nearArm: [[11, -42], [8, -54]], farArm: [[-13, -41], [-12, -53]] }],
          [0.8, { lean: -16, tilt: -18, y: 65.6, nearArm: [[0, -44], [0, -56.6]], farArm: [[-15, -39], [-20, -50]] }],
        ]}
        who="bram" x={60} y={66.5} s={0.88} lean={-12} tilt={-14} expr="pleased" gaze={[0.5, -1]}
        near={[[4, 21], [5, 40.5]]} far={[[-2, 21], [-3, 40.5]]}
        nearArm={[[2, -44], [4, -56]]} farArm={[[-12, -41], [-15.4, -52.6]]}
      />
    </g>
  ),

  // "afwisselen": to change from one task to another — Amina carries a box of strawberries, then she
  // sweeps, and two curved arrows go round between the two jobs.
  'w.afwisselen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={29} cy={100} rx={26} ry={3} />
      <Ground cx={92} cy={100} rx={26} ry={3} />
      <Figure who="amina" x={17} y={100} s={0.7} step={0.7} expr="pleased" near={[[8, -52], [17, -50]]} far={[[10, -54], [19, -52]]} />
      <g transform="translate(25 44) scale(.62)"><FruitBox x={0} y={10} w={30} h={24} /></g>
      <Figure who="amina" x={82} y={100} s={0.7} step={0.4} expr="pleased" gaze={[1, 0.6]} near={[[2.500, -57.500], [13, -61]]} far={VEEGT}>
        <g transform="scale(1.4286) translate(-82 -100)">
          <g transform="translate(122.4 71) scale(-.26 .26)">{bezem()}</g>
          <path d="M102.400 80.300L88.900 43.200" fill="none" stroke={PAL.woodShade} strokeWidth="2.200" />
          <path d="M102 80L88.500 43" fill="none" stroke={PAL.wood} strokeWidth="1.100" />
        </g>
        <Vuist arm={VEEGT} skin={SKIN.amina[1]} s={0.88} />
      </Figure>
      <CurveArrow from={[34, 24]} to={[82, 22]} bend={13} color={PAL.sky} width={5} head={10} />
      <CurveArrow from={[84, 107]} to={[36, 107]} bend={8} color={PAL.sky} width={5} head={10} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
