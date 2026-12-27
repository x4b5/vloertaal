import { Voorkant } from '../zitten';
import { Box } from '../kit';
import { Biljet } from '../echt/biljet';
import { MuntStapel } from '../echt/vast';
import type { JSX } from 'react';
import { Arrow, CurveArrow } from '../kitMeer';
import { QuestionMark, Ground, PAL, r1 } from '../kit';
import { HardHat } from '../kitMeer';
import { Bust } from '../bust';

/** A euro banknote, top-left (x, y), rotated about its centre (as in "het loon", group13). */
function Note({ x, y, w = 52, h = 30, color, rot = 0 }: { x: number; y: number; w?: number; h?: number; color: string; shade?: string; rot?: number }) {
  return <Biljet cx={x + w / 2} cy={y + h / 2} w={w} rot={rot} kleur={color === PAL.orange ? 'oranje' : color === PAL.green ? 'groen' : 'blauw'} />;
}

/** A wooden workbench, its top from x to x + w at height y, standing on y `to`. */
function Bench({ x, y, w, to = 114 }: { x: number; y: number; w: number; to?: number }) {
  return (
    <g>
      <rect x={x + 5} y={y + 7} width={w - 10} height={to - y - 7} rx="1" fill={PAL.woodShade} />
      <rect x={x} y={y} width={w} height="9" rx="1.5" fill={PAL.wood} />
      <rect x={x} y={y + 6.4} width={w} height="2.6" rx="1" fill={PAL.cardDark} />
    </g>
  );
}

/** A loaf of bread from the side, the middle of its bottom on (x, y): a brown crust with three cuts. */
function Loaf({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-15 0Q-19 -5 -15 -10Q-10 -16 0 -16Q10 -16 15 -10Q19 -5 15 0Z" fill={PAL.cardShade} />
      <path d="M-14 -3Q-16 -7 -12 -10.6Q-7 -14.6 0 -14.6Q7 -14.6 11 -10.6Q13 -7 10 -3Z" fill={PAL.card} />
      <path d="M-8 -5L-4.4 -12M-1.4 -5L2.2 -12.4M5.4 -5L8.4 -11" stroke={PAL.tape} strokeWidth="2.6" />
    </g>
  );
}

/** A claw hammer, the grip in the hand on (x, y), its head at the top. */
function Hammer({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(10) scale(0.86)`}>
      <rect x="-2.4" y="-22" width="4.8" height="36" rx="1.2" fill={PAL.orange} />
      <path d="M-8 -28H9V-20.4H-3Q-7 -21 -11 -18Q-11 -25 -8 -28Z" fill={PAL.steelDark} />
      <rect x="8" y="-29.4" width="4.6" height="10.4" rx="1" fill={PAL.steel} />
    </g>
  );
}

const starPath = (x: number, y: number, r: number) =>
  `M${Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const q = i % 2 ? r * 0.46 : r;
    return `${r1(x + Math.cos(a) * q)} ${r1(y + Math.sin(a) * q)}`;
  }).join('L')}Z`;

export default {
  // "de jobcoach": the job coach — Bram does his work (he packs a box on his table), and right beside
  // him stands Amina, who cheers him on (a thumb up in her speech bubble): she helps him at his new work. A memory picture
  // ('hook'). Not "de begeleiding" (Henk points at the scanner) or "de stagebegeleider" (the school badge).
  'w.jobcoach': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The coach stands beside him, her thumb up */}
      <Bust who="amina" x={88} y={104} scale={0.66} bold expr="pleased" talk flip reach={[{ side: 'l', mirror: true, pose: 'thumb', x: 66, y: 47, scale: 0.44, elbow: [62, 76] }]} />
      <Bust who="bram" x={36} y={106} scale={0.7} bold expr="pleased" gaze={[0.7, 0.8]} reach={[
        { side: 'l', pose: 'rand', mirror: true, x: 14, y: 101, rotate: 8, scale: 0.5, elbow: [10, 106], hold: <Box x={15} y={82} w={34} h={18} depth={9} /> },
        { side: 'r', pose: 'rand', x: 58.500, y: 99, rotate: -8, scale: 0.5, elbow: [63, 106] },
      ]} />
      <Voorkant x0={-6} x1={126} y={106} floor={130} />
      <Bench x={-6} y={101} w={132} to={118} />
    </g>
  ),

  // "de werkervaringsplek": the work experience place — Jada learns at a workbench: she drives a nail
  // into a plank with a hammer; her colleague Henk stands next to her. Above them a star: her
  // experience grows. No money: usually there is no wage. A memory picture ('hook').
  'w.werkervaringsplek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={starPath(62, 21, 17)} fill={PAL.yellowShade} transform="translate(1.4 2)" />
      <path d={starPath(62, 21, 17)} fill={PAL.yellow} />
      <g transform="translate(-7 -13) scale(1.12)">
        <Bust who="henk" x={89} y={110} scale={0.56} bold expr="pleased" flip />
        <Bust who="jada" x={33} y={112} scale={0.6} bold expr="pleased" reach={[{ side: 'r', pose: 'grip', x: 62, y: 84, rotate: 6, scale: 0.43, elbow: [55, 102], keep: true, hold: <Hammer x={63} y={77} /> }]} />
        <Voorkant x0={6} x1={114} y={103} floor={128} />
        <Bench x={3} y={97} w={114} />
        {/* The plank with the nail */}
        <rect x="58" y="91" width="50" height="6.4" rx="1" fill={PAL.cardLight} />
        <rect x="58" y="95" width="50" height="2.4" rx="1" fill={PAL.cardShade} />
        <path d="M77 91V84M74.4 83.8H79.6" stroke={PAL.steelDark} strokeWidth="2.2" />
      </g>
    </g>
  ),

  // "de proefplaatsing": the trial placement — Amina, in a baker's apron, holds a tray of fresh loaves:
  // she shows in a real bakery what she can do; an arrow runs to a contract that is still empty at the
  // bottom, with a question mark: perhaps a job after it. A memory picture ('hook'). Not "de proefdag"
  // (one day on the calendar) or "de proeftijd" (a signed contract).
  'w.proefplaatsing': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Bust
        who="amina" x={43} y={111} scale={0.66} bold expr="pleased"
        wear={(
          <g>
            <path d="M40 90L46 108M80 90L74 108" stroke={PAL.paperShade} strokeWidth="4.4" />
            <path d="M42 106H78V120H96V150H24V120H42Z" fill={PAL.paper} />
          </g>
        )}
        reach={[
        { side: 'r', pose: 'pinch', samen: true, mirror: true, x: 81, y: 110, rotate: -66, scale: 0.44, elbow: [86, 128] },
        { side: 'l', pose: 'pinch', samen: true, x: 1, y: 110, rotate: 66, scale: 0.44, elbow: [-4, 128], keep: true, hold: (
            <>
              <Loaf x={23} y={99} s={0.78} />
              <Loaf x={59} y={99} s={0.78} />
              <Loaf x={41} y={101} s={0.94} />
              <path d="M4 99H78L75 107H7Z" fill={PAL.steelDark} />
              <path d="M4 99H78L77.2 101.6H4.8Z" fill={PAL.steel} />
            </>
          ) },
      ]}
      />
      {/* The way to a possible contract */}
      <CurveArrow from={[85, 90]} to={[97, 68]} bend={-7} color={PAL.green} width={5.4} head={9} />
      <g transform="rotate(4 92 34)">
        <rect x="74" y="9" width="38" height="50" rx="1.6" fill={PAL.mist} transform="translate(1.4 2)" />
        <rect x="74" y="9" width="38" height="50" rx="1.6" fill={PAL.white} />
        <path d="M80 17H97" stroke={PAL.navy} strokeWidth="3.6" />
        <path d="M80 51.6H105" stroke={PAL.line} strokeWidth="2.2" />
      </g>
      <QuestionMark x={92} y={36} size={24} color={PAL.sky} />
    </g>
  ),

  // "bijverdienen": to earn something extra — a big pile of notes and coins, a green plus, and next to
  // it a small extra pile under a hard hat: a little more, from work. A memory picture ('hook').
  // Not "de toeslag" (one coin with a plus and the moon).
  'w.bijverdienen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={34} cy={104} rx={32} ry={4} />
      <Ground cx={100} cy={104} rx={16} ry={3.4} />
      <Note x={4} y={34} w={50} h={28} rot={-14} color={PAL.sky} shade={PAL.skyShade} />
      <Note x={10} y={46} w={50} h={28} rot={-4} color={PAL.green} shade={PAL.greenShade} />
      <MuntStapel step={6} cx={18} base={104} n={3} rx={14} />
      <MuntStapel step={6} cx={47} base={105} n={5} rx={14} />
      <path d="M77.4 64V82M68.4 73H86.4" stroke={PAL.green} strokeWidth="6.8" />
      <MuntStapel step={6} cx={101} base={104} n={2} rx={13} />
      <Arrow from={[101, 60]} to={[101, 76]} color={PAL.green} width={4.6} head={8} />
      <HardHat x={99} y={48} s={0.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
