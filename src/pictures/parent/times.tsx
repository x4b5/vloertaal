import type { JSX } from 'react';
import { Clock, Ground, PAL, SKIN, Shade, Shine, r1 } from '../kit';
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

/** A small school building: flat blue roof, yellow walls, a red door; (x, y) bottom left, w wide. */
const School = ({ x, y, w }: { x: number; y: number; w: number }) => {
  const h = w * 0.62;
  const win = w * 0.22;
  return (
    <g>
      <Shade color={PAL.yellowShade} opacity={1} at={[x + w, y - h / 2, w * 0.22, h]}>
        <rect x={x} y={y - h} width={w} height={h} rx="1.5" fill={PAL.yellow} />
      </Shade>
      <rect x={x - 3} y={y - h - 6} width={w + 6} height={8} rx="2" fill={PAL.sky} />
      <rect x={x - 3} y={y - h} width={w + 6} height={2} fill={PAL.skyShade} />
      <rect x={x + w * 0.09} y={y - h + w * 0.12} width={win} height={win * 0.85} rx="1.5" fill="#e3f5ff" />
      <rect x={x + w * 0.69} y={y - h + w * 0.12} width={win} height={win * 0.85} rx="1.5" fill="#e3f5ff" />
      <rect x={x + w * 0.39} y={y - h * 0.58} width={w * 0.22} height={h * 0.58} rx="1.5" fill={PAL.red} />
      <rect x={x + w * 0.52} y={y - h * 0.58} width={w * 0.09} height={h * 0.58} fill={PAL.redShade} />
    </g>
  );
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
      <School x={10} y={104} w={50} />
      <Clock cx={78} cy={46} r={32} hour={8.5} minute={30} rim={PAL.navyLight} rimShade={PAL.navy}
        face={<path d={arc(78, 46, 32 * 0.72, 8.5, 3)} fill="none" stroke={PAL.orangeLight} strokeWidth={32 * 0.22} strokeLinecap="butt" />} />
    </g>
  ),

  // "de bso": after-school care — two school children at a low table with a puzzle and blocks, a
  // carer (Amina) with them, their school bags on hooks on the wall and the low afternoon sun in the window.
  'w.bso': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The window with the low afternoon sun */}
      <rect x="80" y="8" width="30" height="28" rx="2" fill={PAL.slate} />
      <rect x="83" y="11" width="24" height="22" rx="1" fill={PAL.yellowShine} />
      <path d="M86 33A9 9 0 0 1 104 33Z" fill={PAL.orange} />
      <path d="M95 11V33M83 22H107" stroke={PAL.slate} strokeWidth="2.4" />
      {/* The rail with the school bags */}
      <rect x="10" y="14" width="62" height="4" rx="1.5" fill={PAL.woodShade} />
      {Bag(22, 18, PAL.red, PAL.redShade)}
      {Bag(41, 18, PAL.blue, PAL.blueShade)}
      {Bag(60, 18, PAL.green, PAL.greenShade)}
      {/* The carer and two school children behind the table */}
      <Bust who="amina" x={90} y={95} scale={0.52} expr="pleased" bold />
      <ChildBust x={28} y={94} scale={0.42} skin={SKIN.jada} hair="curls" tone="dark" shirt={[PAL.red, PAL.redShade]} expr="pleased" bold />
      <ChildBust x={58} y={94} scale={0.42} skin={SKIN.bram} hair="bob" tone="blond" lash shirt={[PAL.sky, PAL.skyShade]} expr="pleased" bold />
      {/* The low table with a puzzle and blocks */}
      <rect x="8" y="86" width="108" height="8" rx="1.5" fill={PAL.wood} />
      <rect x="8" y="92" width="108" height="3" fill={PAL.woodShade} />
      <rect x="16" y="95" width="5" height="12" fill={PAL.woodShade} />
      <rect x="99" y="95" width="5" height="12" fill={PAL.woodShade} />
      <rect x="32" y="80" width="12" height="7" rx="1" fill={PAL.red} />
      <rect x="44" y="80" width="12" height="7" rx="1" fill={PAL.yellow} />
      <rect x="60" y="76" width="9" height="11" rx="1" fill={PAL.sky} />
      <rect x="69" y="80" width="9" height="7" rx="1" fill={PAL.green} />
    </g>
  ),

  // "de gastouder": the childminder — under the roof of a house with a heart in its gable, a woman
  // (Jada) at her kitchen table with two small children: care in someone's own home.
  'w.gastouder': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The house: the wall behind, the roof over it */}
      <rect x="16" y="44" width="88" height="62" rx="1.5" fill={PAL.paper} />
      <rect x="84" y="44" width="20" height="62" fill={PAL.paperShade} />
      <path d="M8 48L60 12L112 48Z" fill={PAL.clay} stroke={PAL.clay} strokeWidth="5" />
      <path d="M60 12L112 48H60Z" fill={PAL.clayShade} stroke={PAL.clayShade} strokeWidth="5" />
      <path d="M60 41Q49 33 52 27Q56 22 60 28Q64 22 68 27Q71 33 60 41Z" fill={PAL.red} />
      {/* Jada and two toddlers at the table */}
      <Bust who="jada" x={60} y={96} scale={0.48} expr="pleased" bold />
      <ChildBust x={30} y={96} scale={0.36} age="toddler" skin={SKIN.henk} hair="tails" tone="blond" lash shirt={[PAL.purple, PAL.purpleShade]} expr="joy" bold />
      <ChildBust x={90} y={96} scale={0.36} age="toddler" skin={SKIN.amina} hair="short" tone="dark" shirt={[PAL.sky, PAL.skyShade]} expr="pleased" bold />
      {/* The kitchen table */}
      <rect x="14" y="90" width="92" height="7" rx="1.5" fill={PAL.wood} />
      <rect x="14" y="95" width="92" height="2" fill={PAL.woodShade} />
      <rect x="20" y="97" width="5" height="9" fill={PAL.woodShade} />
      <rect x="95" y="97" width="5" height="9" fill={PAL.woodShade} />
      <rect x="52" y="84" width="8" height="7" rx="1" fill={PAL.white} />
      <rect x="57" y="84" width="3" height="7" fill={PAL.paperShade} />
    </g>
  ),

  // "de schoolvakantie": the school holidays — the school gate shut with a chain and a padlock on the
  // left; on the right the sun and a beach umbrella in the sand.
  'w.schoolvakantie': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={52} ry={4} />
      {/* The sand on the right */}
      <path d="M58 106Q60 96 76 95H104Q112 96 112 106Z" fill={PAL.cardLight} />
      {/* The sun */}
      <circle cx="96" cy="22" r="11" fill={PAL.yellow} />
      <path d="M96 5V8M96 36V39M79 22H82M110 22H113M84 10L86 12M106 32L108 34M108 10L106 12M86 32L84 34" stroke={PAL.yellow} strokeWidth="2.6" />
      {/* The beach umbrella */}
      <path d="M86 98L80 50" stroke={PAL.steelDark} strokeWidth="2.6" />
      <path d="M56 56Q60 36 80 34Q100 34 106 52Q99 48 93 52Q87 47 81 51Q74 47 68 52Q62 50 56 56Z" fill={PAL.red} />
      <path d="M80 34Q86 44 81 51Q74 47 68 52Q73 40 80 34Z" fill={PAL.yellow} />
      <path d="M80 34Q96 38 106 52Q99 48 93 52Q90 42 80 34Z" fill={PAL.yellow} />
      {/* The gate: two posts, the bars, the chain and the padlock */}
      <rect x="10" y="34" width="7" height="72" rx="1" fill={PAL.slate} />
      <rect x="51" y="34" width="7" height="72" rx="1" fill={PAL.slate} />
      <path d="M17 42H51M17 98H51" stroke={PAL.steelDark} strokeWidth="3" />
      <path d="M23 40V100M29 40V100M35 40V100M41 40V100M46 40V100" stroke={PAL.steelDark} strokeWidth="2.6" />
      <path d="M17 66Q34 76 51 66" fill="none" stroke={PAL.steel} strokeWidth="2.8" />
      <path d="M30 70V65Q30 60 35 60Q40 60 40 65V70" fill="none" stroke={PAL.steel} strokeWidth="2.8" />
      <rect x="27" y="69" width="16" height="13" rx="2" fill={PAL.yellow} />
      <rect x="37" y="69" width="6" height="13" fill={PAL.yellowShade} />
      <circle cx="35" cy="75" r="1.8" fill={PAL.ink} />
    </g>
  ),

  // "de leerplicht": compulsory schooling — a child with a school bag walks to the school door;
  // above, a calendar with every weekday ticked (the weekend left free).
  'w.leerplicht': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={50} ry={4} />
      {/* The school's front with its open door */}
      <Shade color={PAL.yellowShade} opacity={1} at={[112, 70, 10, 50]}>
        <rect x="80" y="36" width="32" height="70" rx="1.5" fill={PAL.yellow} />
      </Shade>
      <rect x="77" y="30" width="38" height="8" rx="2" fill={PAL.sky} />
      <rect x="86" y="62" width="20" height="44" rx="1.5" fill={PAL.slate} />
      <path d="M86 62L80 66V106L86 106Z" fill={PAL.red} />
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
      <Child x={50} y={104.4} s={1.05} step={0.6} skin={SKIN.henk} hair="short" tone="red" expr="pleased"
        top={[PAL.green, PAL.greenShade]} legs={[PAL.navy, PAL.navyShade]} shoes={PAL.slateDark}>
        <path d="M-12.2 -42.4H-4.6V-27.6H-12.2Q-14 -27.6 -14 -29.4V-40.6Q-14 -42.4 -12.2 -42.4Z" fill={PAL.orange} />
        <path d="M-14 -33.4H-4.6V-27.6H-12.2Q-14 -27.6 -14 -29.4Z" fill={PAL.orangeShade} />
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
      {/* Henk behind the desk */}
      <Bust who="henk" x={66} y={96} scale={0.68} expr="pleased" bold />
      {/* The desk */}
      <rect x="6" y="84" width="108" height="8" rx="1.5" fill={PAL.woodShade} />
      <rect x="10" y="92" width="100" height="16" fill={PAL.wood} />
      <rect x="84" y="92" width="26" height="16" fill={PAL.woodShade} />
      <Shine d="M10 86H50" width={2} opacity={0.35} />
      {/* The nameplate: a dark block with a brass plate, no text */}
      <path d="M20 84L23 72H47L50 84Z" fill={PAL.slate} />
      <rect x="25" y="75" width="20" height="6" rx="1" fill={PAL.brass} />
      {/* A pen holder */}
      <rect x="92" y="72" width="10" height="12" rx="1.5" fill={PAL.slate} />
      <path d="M95 72L93 64M99 72L101 63" stroke={PAL.red} strokeWidth="2.4" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
