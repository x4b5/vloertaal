import { Armen, KindArmen, KindPlaats, Plaats, Romp } from '../echt/tafelmens';
import { leuningLeer, mokWit, tafelvlak } from '../echt/aantafel';
import { dichteSchool } from '../echt/straat';
import { Zon } from '../echt/vast';
import { rugtasOranje } from '../echt/bijmensen';
import { openHuis } from '../echt/gebouwen';
import { School } from '../echt/loods';
import type { JSX } from 'react';
import { Ground, PAL, SKIN, r1 } from '../kit';
import { Clock } from '../kitMeer';
import { Bust } from '../bust';
import { Child, ChildBust } from '../child';

/** An arc on a clock dial from hour h0 to hour h1 (clockwise), radius R. */
const arc = (cx: number, cy: number, R: number, h0: number, h1: number) => {
  const pt = (h: number) => {
    const a = (h / 12) * 2 * Math.PI - Math.PI / 2;
    return `${r1(cx + Math.cos(a) * R)} ${r1(cy + Math.sin(a) * R)}`;
  };
  const span = ((h1 - h0 + 12) % 12) || 12;
  return `M${pt(h0)}A${R} ${R} 0 ${span > 6 ? 1 : 0} 1 ${pt(h1)}`;
};

/** A school bag (backpack) hanging from a hook at (x, y). */
const Bag = (x: number, y: number, c: string, sh: string) => (
  <g key={x}>
    <path d={`M${x - 4} ${y + 6}Q${x} ${y - 2} ${x + 4} ${y + 6}`} fill="none" stroke={sh} strokeWidth="2" />
    <path d={`M${x - 9} ${y + 9}Q${x - 9} ${y + 5} ${x - 5} ${y + 5}H${x + 5}Q${x + 9} ${y + 5} ${x + 9} ${y + 9}V${y + 25}Q${x + 9} ${y + 28} ${x + 6} ${y + 28}H${x - 6}Q${x - 9} ${y + 28} ${x - 9} ${y + 25}Z`} fill={c} />
    <path d={`M${x + 4} ${y + 5}H${x + 5}Q${x + 9} ${y + 5} ${x + 9} ${y + 9}V${y + 25}Q${x + 9} ${y + 28} ${x + 6} ${y + 28}H${x + 4}Z`} fill={sh} />
    <rect x={x - 6} y={y + 16} width="12" height="9" rx="1.5" fill={sh} />
    <circle cx={x} cy={y} r="1.8" fill={PAL.steelDark} />
  </g>
);

export default {
  // "de schooltijden": the school hours — a small school next to a clock; a coloured band on the
  // dial runs from half past eight round to three o'clock: the hours the school is open.
  'w.schooltijden': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={38} cy={105} rx={32} ry={4} />
      <School x={2} y={105} w={74} />
      <Clock cx={80} cy={42} r={30} hour={8} minute={30} rim={PAL.navyLight} rimShade={PAL.navy}
        face={<path d={arc(80, 42, 30 * 0.72, 8.5, 3)} fill="none" stroke={PAL.orangeLight} strokeWidth={32 * 0.22} strokeLinecap="butt" />} />
    </g>
  ),

  // "de bso": after-school care — two school children at a low table with a puzzle and blocks, a
  // carer (Amina) with them, their school bags on hooks on the wall and the low afternoon sun in the window.
  'w.bso': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(0 -6)">
      {/* The window with the low afternoon sun */}
      <rect x="80" y="8" width="30" height="28" rx="2" fill={PAL.slate} />
      <rect x="83" y="11" width="24" height="22" rx="1" fill={PAL.yellowShine} />
      <path d="M86 33A9 9 0 0 1 104 33Z" fill={PAL.orange} />
      <path d="M95 11V33M83 22H107" stroke={PAL.slate} strokeWidth="2.4" />
      {/* The rail with the school bags */}
      <rect x="10" y="11" width="62" height="4" rx="1.5" fill={PAL.woodShade} />
      {Bag(22, 15, PAL.red, PAL.redShade)}
      {Bag(41, 15, PAL.blue, PAL.blueShade)}
      {Bag(60, 15, PAL.green, PAL.greenShade)}
      </g>
      {/* The carer and two school children behind the table */}
      <KindPlaats x={22} k={0.47} y={86} kleur={PAL.red}>
        <ChildBust x={22} y={86} scale={0.47} skin={SKIN.jada} hair="curls" tone="dark" shirt={[PAL.red, PAL.redShade]} expr="pleased" bold />
      </KindPlaats>
      <KindPlaats x={55} k={0.47} y={86} kleur={PAL.sky}>
        <ChildBust x={55} y={86} scale={0.47} skin={SKIN.bram} hair="bob" tone="blond" lash shirt={[PAL.sky, PAL.skyShade]} expr="pleased" bold />
      </KindPlaats>
      <Plaats who="amina" x={93} k={0.52} y={84}>
        <Bust who="amina" x={93} y={84} scale={0.52} expr="pleased" bold />
      </Plaats>
      {/* The table with blocks */}
      {tafelvlak()}
      <KindArmen x={22} k={0.47} y={86} skin={SKIN.jada} sleeve={[PAL.red, PAL.redShade]} />
      <KindArmen x={55} k={0.47} y={86} skin={SKIN.bram} sleeve={[PAL.sky, PAL.skyShade]} />
      <Armen who="amina" x={93} k={0.52} y={84} sleeve={[PAL.green, PAL.greenShade]} />
      {([[33.500, 112, 'red'], [44.500, 112, 'yellow'], [39, 102, 'sky'], [70, 112, 'green']] as const).map(([x, y, c]) => (
        <g key={x} strokeWidth=".6">
          <path d={`M${x - 5} ${y - 9}L${x - 2} ${y - 12}H${x + 8}L${x + 5} ${y - 9}Z`} fill={PAL[c]} /><path d={`M${x - 5} ${y - 9}L${x - 2} ${y - 12}H${x + 8}L${x + 5} ${y - 9}Z`} fill={PAL.white} opacity=".4" />
          <path d={`M${x - 5} ${y - 9}H${x + 5}V${y + 1}H${x - 5}Z`} fill={PAL[c]} />
          <path d={`M${x + 5} ${y - 9}L${x + 8} ${y - 12}V${y - 2}L${x + 5} ${y + 1}Z`} fill={PAL[`${c}Shade`]} />
        </g>
      ))}
    </g>
  ),

  // "de gastouder": the childminder — under the roof of a house with a round window in its gable, a woman
  // (Jada) at her kitchen table with two small children: care in someone's own home.
  'w.gastouder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The house, open at the front */}
      {openHuis()}
      {/* Jada and two toddlers at the table */}
      <KindPlaats x={36} k={0.38} y={84} kleur={PAL.purple}>
        <ChildBust x={36} y={84} scale={0.38} skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.purple, PAL.purpleShade]} expr="joy" bold />
      </KindPlaats>
      <KindPlaats x={84} k={0.38} y={84} kleur={PAL.sky}>
        <ChildBust x={84} y={84} scale={0.38} skin={SKIN.amina} hair="short" tone="dark" shirt={[PAL.sky, PAL.skyShade]} expr="pleased" bold />
      </KindPlaats>
      <Romp who="jada" x={60} y={82} scale={0.42} />
      <Bust who="jada" x={60} y={82} scale={0.42} expr="pleased" bold />
      <g transform="translate(18.600 23.500) scale(.69)">
        {tafelvlak()}
        <KindArmen x={25.200} k={0.55} y={87.700} skin={SKIN.henk} sleeve={[PAL.purple, PAL.purpleShade]} />
        <KindArmen x={94.800} k={0.55} y={87.700} skin={SKIN.amina} sleeve={[PAL.sky, PAL.skyShade]} />
        <Armen who="jada" x={60} k={0.61} y={84.800} mok={mokWit()} />
      </g>
    </g>
  ),

  // "de schoolvakantie": the school holidays — the school gate shut with a chain and a padlock on the
  // left; on the right the sun and a beach umbrella in the sand.
  'w.schoolvakantie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Zon x={100} y={18} r={10} />
      {dichteSchool()}
    </g>
  ),
  'w.leerplicht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* The school, with its clock and door */}
      <School x={38} y={98} w={78} />
      {/* The calendar: one week, five days ticked, the weekend free */}
      <rect x="8" y="14" width="62" height="34" rx="2" fill={PAL.paperShade} />
      <rect x="8" y="11" width="62" height="34" rx="2" fill={PAL.white} />
      <path d="M8 13A2 2 0 0 1 10 11H68A2 2 0 0 1 70 13V20H8Z" fill={PAL.red} />
      <rect x="20" y="6" width="4" height="10" rx="1" fill={PAL.slate} />
      <rect x="54" y="6" width="4" height="10" rx="1" fill={PAL.slate} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${r1(12.5 + i * 8.2)} ${32.5}L${r1(15 + i * 8.2)} 35.5L${r1(19.5 + i * 8.2)} 28.5`} fill="none" stroke={PAL.blue} strokeWidth="2.4" />
      ))}
      <rect x="53" y="28" width="6" height="7" rx="1" fill={PAL.mist} />
      <rect x="61" y="28" width="6" height="7" rx="1" fill={PAL.mist} />
      {/* The child walking to the door, the bag on its back */}
      <Child x={26} y={109} s={0.8} step={0.6} skin={SKIN.henk} hair="short" tone="red" expr="pleased"
        top={[PAL.green, PAL.greenShade]} legs={[PAL.navy, PAL.navyShade]} shoes={PAL.slateDark}>
        <g transform="translate(-4.4 -43) scale(.6)">{rugtasOranje()}</g>
      </Child>
    </g>
  ),

  // "de directeur": the head of the school — Henk at a big desk in his office, a nameplate on the
  // desk (no text) and a framed picture of the school on the wall behind him. Not the teacher at the board.
  'w.directeur': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The framed picture of the school */}
      <rect x="10" y="12" width="36" height="30" rx="1.5" fill={PAL.cardDark} />
      <rect x="13" y="15" width="30" height="24" rx="1" fill="#e3f5ff" />
      <School x={17} y={37} w={22} />
      {/* Henk in his chair at the desk, his forearms on the table top */}
      <g transform="translate(64 47)">{leuningLeer()}</g>
      <Romp who="henk" x={64} y={82} scale={0.62} />
      <Bust who="henk" x={64} y={82} scale={0.62} expr="pleased" bold />
      {tafelvlak()}
      <Armen who="henk" x={64} y={82} k={0.62} />
      {/* The nameplate and the pens */}
      <path d="M6 108L9 96H33L36 108Z" fill={PAL.slate} />
      <rect x="11" y="99" width="20" height="6" rx="1" fill={PAL.brass} />
      <path d="M108 92L106 80M112 92L115 79" stroke={PAL.red} strokeWidth="2.4" />
      <path d="M104 90H116L115 105Q110 107 105 105Z" fill={PAL.slate} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
