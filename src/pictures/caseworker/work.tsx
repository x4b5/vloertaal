import { ArmErbij } from '../handen';
import type { JSX } from 'react';
import { Arrow, CurveArrow } from '../kitMeer';
import { QuestionMark, Ground, PAL, SKIN, Shade, r1 } from '../kit';
import { Bubble, HardHat } from '../kitMeer';
import { Bust } from '../bust';
import { ThumbUp } from '../handwerk';

/** The euro sign as a shape, centred on (cx, cy) (the coin of "het loon", group13). */
function EuroSign({ cx, cy, s, color }: { cx: number; cy: number; s: number; color: string }) {
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <path
      d={`M${sx} ${r1(cy - sy)}A${s} ${s} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
      fill="none" stroke={color} strokeWidth={Math.max(1.8, s * 0.32)}
    />
  );
}

/** A stack of coins seen from the side, bottom centred on (cx, base) (as in "het loon", group13). */
function CoinStack({ cx, base, n, rx = 13 }: { cx: number; base: number; n: number; rx?: number }) {
  const ry = rx * 0.38;
  const h = 6;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const y = base - ry - i * h;
        return (
          <g key={i}>
            <path d={`M${cx - rx} ${r1(y - h)}V${r1(y)}A${rx} ${r1(ry)} 0 0 0 ${cx + rx} ${r1(y)}V${r1(y - h)}Z`} fill={PAL.yellowShade} />
            <ellipse cx={cx} cy={r1(y - h)} rx={rx} ry={r1(ry)} fill={PAL.yellow} />
          </g>
        );
      })}
      <ellipse cx={cx} cy={r1(base - ry - n * h)} rx={rx * 0.62} ry={r1(ry * 0.6)} fill="none" stroke={PAL.yellowShade} strokeWidth="1.6" />
    </g>
  );
}

/** A euro banknote, top-left (x, y), rotated about its centre (as in "het loon", group13). */
function Note({ x, y, w = 52, h = 30, color, shade, rot = 0 }: { x: number; y: number; w?: number; h?: number; color: string; shade: string; rot?: number }) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
      <rect x={x} y={y + 3} width={w} height={h} rx="2" fill={shade} />
      <rect x={x} y={y} width={w} height={h} rx="2" fill={color} />
      <circle cx={x + w * 0.5} cy={y + h / 2} r={h * 0.32} fill={PAL.white} opacity=".92" />
      <EuroSign cx={x + w * 0.5} cy={y + h / 2} s={h * 0.16} color={shade} />
    </g>
  );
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
      <g transform="translate(8 0) scale(0.9)">
        <Bubble x={52} y={5} w={46} h={35} naar={[82, 83.9, 68.2]} zak={3}>
          <ThumbUp x={86} y={25} mirror scale={0.5} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={18} />
        </Bubble>
      </g>
      <g transform="translate(-9 -16) scale(1.15)">
        <Bust who="amina" x={90} y={116} scale={0.6} bold expr="pleased" talk flip />
        <Bust who="bram" x={35} y={105} scale={0.6} bold expr="pleased" />
        <Bench x={4} y={98} w={62} to={116} />
        {/* The box he packs, and his hands on it */}
        <path d="M20 84L14 79H29L33 84ZM50 84L56 79H42L38 84Z" fill={PAL.cardLight} />
        <Shade color={PAL.cardShade} opacity={1} at={[54, 94, 9, 20]}>
          <rect x="19" y="83" width="32" height="15" rx="1" fill={PAL.card} />
        </Shade>
        <rect x="32" y="83" width="6" height="7" fill={PAL.tape} />
        <ArmErbij from={[15.5, 88]} elbow={[12, 96]} to={[17, 93]} w={9} rotate={76} scale={0.34} mirror skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
        <ArmErbij from={[54.5, 88]} elbow={[58, 96]} to={[53, 93]} w={9} rotate={-76} scale={0.34} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
      </g>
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
      <CoinStack cx={18} base={104} n={3} rx={14} />
      <CoinStack cx={47} base={105} n={5} rx={14} />
      <path d="M77.4 64V82M68.4 73H86.4" stroke={PAL.green} strokeWidth="6.8" />
      <CoinStack cx={101} base={104} n={2} rx={13} />
      <Arrow from={[101, 60]} to={[101, 76]} color={PAL.green} width={4.6} head={8} />
      <HardHat x={99} y={48} s={0.4} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
