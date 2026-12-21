import type { JSX } from 'react';
import { Bust } from '../bust';
import { Child, ChildBust } from '../child';
import { Arrow, Bubble, Dots, Ground, Hand, PAL, SKIN, Shade, Shine, limb } from '../kit';

/** Hair colours for a child seen from the back (as child.tsx's HAIR, with the rim of the dark ones). */
const BACK_HAIR = {
  dark: ['#2e201a', '#21160f', '#7a5a48'],
  brown: [PAL.brown, '#55311a', '#94633f'],
  blond: ['#d6a548', '#b8872c', undefined],
  red: [PAL.clayShade, '#8f4329', undefined],
} as const;

/**
 * A school child seen from the back, sitting at a desk: the back of the head (hair, the ears at the
 * sides) on narrow shoulders. (x, y) is the middle of the bottom of the shoulders; at s = 1 it is 40
 * wide and about 46 tall.
 */
function BackKid({ x, y, s = 1, hair, skin, shirt, tails = false }: {
  x: number; y: number; s?: number; hair: keyof typeof BACK_HAIR; skin: [string, string]; shirt: [string, string]; tails?: boolean;
}) {
  const [hc, hs, rim] = BACK_HAIR[hair];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* The shoulders */}
      <Shade color={shirt[1]} opacity={1} at={[20, 0, 8, 16]}>
        <path d="M-20 0L-19 -8Q-18 -14 -10 -16L-4 -18H4L10 -16Q18 -14 19 -8L20 0Z" fill={shirt[0]} />
      </Shade>
      {/* The neck */}
      <rect x="-4" y="-24" width="8" height="8" fill={skin[1]} />
      {/* The ears */}
      <rect x="-15.4" y="-36" width="5" height="9" rx="2.2" fill={skin[0]} />
      <rect x="10.4" y="-36" width="5" height="9" rx="2.2" fill={skin[1]} />
      {tails && <path d="M-12 -34Q-21 -34 -21 -26Q-21 -21 -17 -19Q-18 -26 -12 -28ZM12 -34Q21 -34 21 -26Q21 -21 17 -19Q18 -26 12 -28Z" fill={hc} />}
      {/* The back of the head, all hair */}
      <Shade color={hs} opacity={1} at={[14, -34, 6, 16]}>
        <path d="M-13 -26Q-14 -46 0 -47Q14 -46 13 -26Q8 -21 0 -21Q-8 -21 -13 -26Z" fill={hc} stroke={rim ?? 'none'} strokeWidth="1.6" paintOrder="stroke" />
      </Shade>
      {tails && <path d="M-14 -34L-11 -36L-10 -31L-13 -30ZM14 -34L11 -36L10 -31L13 -30Z" fill={PAL.red} />}
    </g>
  );
}

/** A school desk seen from behind, between the children: the top and its front edge. */
const Desk = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="1.2" fill={PAL.card} />
    <rect x={x} y={y + h * 0.6} width={w} height={h * 0.4} rx="1" fill={PAL.cardShade} />
  </g>
);

export default {
  // "het oudergesprek": the talk between parent and teacher — a mother (Jada) and the teacher (Henk)
  // sit across a small table on its legs, each with a speech bubble over the head; the child's report
  // (a blue folder, lines and a star) lies open between them.
  'w.oudergesprek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={106} rx={44} ry={3.6} />
      {/* One speech bubble each */}
      <Bubble x={8} y={6} w={42} h={20} tail="right">
        <Dots cx={29} cy={16} gap={9.4} r={3.2} />
      </Bubble>
      <Bubble x={70} y={6} w={42} h={20} tail="left" fill={PAL.yellowShine} depth={PAL.yellowLight}>
        <Dots cx={91} cy={16} gap={9.4} r={3.2} color={PAL.yellowShade} />
      </Bubble>
      <Bust who="jada" x={31} y={85.6} scale={0.5} expr="pleased" talk bold />
      <Bust who="henk" x={89} y={85.6} scale={0.5} expr="pleased" flip bold />
      {/* The small table on its legs */}
      <rect x="18" y="84" width="6" height="22" fill={PAL.woodShade} />
      <rect x="96" y="84" width="6" height="22" fill={PAL.woodShade} />
      <rect x="8" y="78" width="104" height="9" rx="1.6" fill={PAL.wood} />
      <rect x="8" y="83.6" width="104" height="3.4" rx="1" fill={PAL.woodShade} />
      {/* The child's report: an open blue folder with lines and a gold star */}
      <path d="M40 70H80L84 80H36Z" fill={PAL.blueShade} />
      <path d="M42 68H59.4V78H38.6Z" fill={PAL.white} />
      <path d="M60.6 68H78L81.4 78H60.6Z" fill={PAL.paperShade} />
      <path d="M43 71.4H56M42 74.6H55" stroke={PAL.line} strokeWidth="1.4" />
      <path d="M70.4 69.6L71.6 72.2L74.4 72.4L72.3 74.2L73 77L70.4 75.4L67.8 77L68.5 74.2L66.4 72.4L69.2 72.2Z" fill={PAL.yellow} />
    </g>
  ),

  // "de klas": the class (the classroom) — seen from the back of the room: two rows of small desks
  // with the backs of the children's heads, and the green board in front.
  'w.klas': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The board on its wooden frame, chalk shapes on it */}
      <rect x="26" y="10" width="68" height="36" rx="2.4" fill={PAL.cardDark} />
      <rect x="29.6" y="13.6" width="60.8" height="28.8" rx="1.4" fill={PAL.ok} />
      <path d="M64 13.6H90.4V42.4H56Z" fill={PAL.okShade} opacity=".5" />
      <path d="M38 36L44 22L50 36Z" fill="none" stroke={PAL.white} strokeWidth="2" opacity=".9" />
      <circle cx="62" cy="28" r="6" fill="none" stroke={PAL.white} strokeWidth="2" opacity=".9" />
      <path d="M72 24H84M72 31H82" stroke={PAL.white} strokeWidth="2" opacity=".75" />
      {/* The far row: desks and three children */}
      <Desk x={14} y={60} w={92} h={6} />
      <BackKid x={32} y={70} s={0.56} hair="blond" skin={SKIN.henk} shirt={[PAL.red, PAL.redShade]} tails />
      <BackKid x={60} y={70} s={0.56} hair="dark" skin={SKIN.jada} shirt={[PAL.yellow, PAL.yellowShade]} />
      <BackKid x={88} y={70} s={0.56} hair="brown" skin={SKIN.bram} shirt={[PAL.green, PAL.greenShade]} />
      {/* The near row: desks and two children, bigger */}
      <Desk x={8} y={84} w={104} h={8} />
      <BackKid x={38} y={108} s={0.82} hair="red" skin={SKIN.bram} shirt={[PAL.sky, PAL.skyShade]} />
      <BackKid x={82} y={108} s={0.82} hair="dark" skin={SKIN.amina} shirt={[PAL.purple, PAL.purpleShade]} tails />
    </g>
  ),

  // "het huiswerk": the homework — a child at the kitchen table at home (a red-and-white checked
  // tablecloth), writing in an open exercise book under a desk lamp.
  'w.huiswerk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={66} y={102} scale={0.8} skin={SKIN.bram} hair="short" tone="brown" shirt={[PAL.red, PAL.redShade]} />
      {/* The checked tablecloth */}
      <rect x="8" y="86" width="104" height="20" rx="2" fill={PAL.white} />
      {[8, 24, 40, 56, 72, 88, 104].map((x) => <rect key={x} x={x} y="86" width="8" height="20" fill={PAL.red} opacity=".55" />)}
      <rect x="8" y="91" width="104" height="5" fill={PAL.red} opacity=".55" />
      <rect x="8" y="101" width="104" height="5" fill={PAL.red} opacity=".55" />
      <rect x="8" y="102" width="104" height="4" rx="1" fill={PAL.redShade} opacity=".5" />
      {/* The desk lamp: foot, arm, and the shade with its light bulb, turned to the book */}
      <rect x="10" y="80" width="20" height="5" rx="1.4" fill={PAL.slate} />
      <path d={limb([20, 81], [16, 52], 3.4, 3)} fill={PAL.slateDark} />
      <path d={limb([16, 52], [28, 40], 3, 3)} fill={PAL.slateDark} />
      <path d="M22 32L38 38L30 50L18 42Z" fill={PAL.sky} />
      <path d="M30 50L18 42L24 46Z" fill={PAL.skyShade} />
      <ellipse cx="24.5" cy="46.4" rx="5.4" ry="2" transform="rotate(34 24.5 46.4)" fill={PAL.yellowLight} />
      {/* The exercise book */}
      <path d="M38 76H94L98 92H34Z" fill={PAL.paperShade} transform="translate(0 2)" />
      <path d="M38 76H94L98 92H34Z" fill={PAL.white} />
      <path d="M66 76V92" stroke={PAL.mist} strokeWidth="1.6" />
      <path d="M41 81H62M40 86H60M70 81H90" stroke={PAL.line} strokeWidth="1.6" />
      {/* The pencil in his hand */}
      <path d={limb([88, 78], [106, 74], 8, 7)} fill={PAL.redShade} />
      <g transform="rotate(14 77 86)">
        <path d="M97 62L77 86" stroke={PAL.yellow} strokeWidth="5" />
        <path d="M77 86L74 91L80 88Z" fill={PAL.ink} />
        <path d="M97 62L100 58" stroke={PAL.redLight} strokeWidth="5" />
        <Hand pose="pinch" x={96.9} y={69.6} rotate={-140} scale={0.5} skin={SKIN.bram} sleeve={[PAL.red, PAL.redShade]} arm={22} />
      </g>
    </g>
  ),

  // "rekenen": doing sums — a wooden counting frame (rekenrek) with two rods of red and white beads;
  // a finger pushes three red beads over to the left (no digits).
  'w.rekenen': () => {
    const bead = (cx: number, cy: number, red: boolean, k: string) => (
      <g key={k}>
        <ellipse cx={cx} cy={cy} rx="3.8" ry="6.4" fill={red ? PAL.red : PAL.paper} />
        <path d={`M${cx + 1.2} ${cy - 6}A3.8 6.4 0 0 1 ${cx + 1.2} ${cy + 6}A2.6 5.4 0 0 0 ${cx + 1.2} ${cy - 6}Z`} fill={red ? PAL.redShade : PAL.paperShade} />
        <ellipse cx={cx} cy={cy} rx="3.8" ry="6.4" fill="none" stroke={red ? PAL.redShade : PAL.line} strokeWidth="1.2" />
      </g>
    );
    const row = (y: number, moved: number, k: string) => {
      const out = [];
      for (let i = 0; i < 10; i++) {
        const left = i < moved;
        const cx = left ? 20.4 + i * 7.6 : 99.6 - (9 - i) * 7.6;
        out.push(bead(cx, y, i < 5, `${k}${i}`));
      }
      return out;
    };
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={104} rx={50} ry={3.6} />
        {/* The frame */}
        <rect x="10" y="26" width="6" height="76" rx="1.6" fill={PAL.wood} />
        <rect x="104" y="26" width="6" height="76" rx="1.6" fill={PAL.woodShade} />
        <rect x="6" y="98" width="14" height="5" rx="1.4" fill={PAL.woodShade} />
        <rect x="100" y="98" width="14" height="5" rx="1.4" fill={PAL.woodShade} />
        {/* Two rods with ten beads each: five red, five white */}
        <path d="M16 44H104M16 70H104" stroke={PAL.steel} strokeWidth="2" />
        {row(44, 5, 'a')}
        {row(70, 2, 'b')}
        <Shine d="M13 30V52" width={2} opacity={0.7} />
      </g>
    );
  },

  // "meedoen": to join in — a memory picture: three children in a circle round a ball on the grass,
  // and one more child runs up with a hand raised, to join in.
  'w.meedoen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="58" cy="94" rx="54" ry="15" fill={PAL.leaf} />
      <path d="M4 94A54 15 0 0 0 112 94A54 12 0 0 1 4 94Z" fill={PAL.leafShade} />
      {/* The circle: two children behind the ball, one in front at the left */}
      <Child x={44} y={86} s={0.74} skin={SKIN.jada} hair="curls" tone="dark" top={[PAL.yellow, PAL.yellowShade]} />
      <Child x={74} y={86} s={0.74} left skin={SKIN.amina} hair="short" tone="dark" top={[PAL.green, PAL.greenShade]} />
      {/* The ball in the middle */}
      <ellipse cx="59" cy="96" rx="8" ry="2" fill="#000" opacity=".16" />
      <circle cx="59" cy="88" r="8" fill={PAL.red} />
      <path d="M51 88Q59 92 67 88M59 80Q55 88 59 96" fill="none" stroke={PAL.redShade} strokeWidth="1.6" />
      <Shine d="M54 84Q55.6 81.6 58 81.4" width={2.4} />
      <Child x={24} y={104} s={0.9} skin={SKIN.henk} hair="bob" tone="blond" lash top={[PAL.purple, PAL.purpleShade]} />
      {/* The child who joins in, running up with a raised hand */}
      <Child x={98} y={104} s={0.9} left step={0.8} skin={SKIN.bram} hair="short" tone="red" top={[PAL.sky, PAL.skyShade]} near={[[10, -50], [12, -62]]} nearHand="open" />
    </g>
  ),

  // "de ontwikkeling": the development (how a child grows and learns) — a memory picture: a child stands
  // against the door frame at home, with the pencil marks of earlier, lower heights on it, and an
  // arrow rising beside them.
  'w.ontwikkeling': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={52} cy={105} rx={30} ry={3.4} />
      {/* The door frame */}
      <rect x="60" y="10" width="12" height="96" fill={PAL.wood} />
      <rect x="68" y="10" width="4" height="96" fill={PAL.woodShade} />
      {/* The marks of earlier heights, and the newest at the head */}
      <path d="M56 82H72M56 66H72M56 50H72" stroke={PAL.ink} strokeWidth="2.4" />
      <path d="M40 32H72" stroke={PAL.red} strokeWidth="2.6" />
      <Child x={44} y={105} s={1.16} skin={SKIN.jada} hair="tails" tone="dark" lash top={[PAL.orange, PAL.orangeShade]} />
      {/* The rising arrow */}
      <Arrow from={[86, 92]} to={[98, 30]} color={PAL.ok} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
