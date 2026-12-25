import { klasKinderen, schoolbord } from '../echt/achter';
import { Leunmouw } from '../samen';
import { Voorkant } from '../zitten';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Child, ChildBust } from '../child';
import { Arrow } from '../kitMeer';
import { Ground, PAL, SKIN, Shine, limb } from '../kit';
import { WritingHand } from '../handwerk';

export default {
  // "het oudergesprek": the talk between parent and teacher — a mother (Jada) and the teacher (Henk)
  // sit across a small table on its legs; the child's report
  // (a blue folder, lines and a star) lies open between them.
  'w.oudergesprek': () => (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(-12 -21) scale(1.2)">
      <Ground cx={60} cy={106} rx={44} ry={3.6} />
      <Bust who="jada" x={31} y={85.6} scale={0.5} expr="pleased" talk bold />
      <Bust who="henk" x={89} y={85.6} scale={0.5} expr="pleased" flip bold />
      {/* The small table on its legs */}
      <Voorkant x0={13} x1={107} y={84} floor={106} />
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
      {schoolbord()}
      {klasKinderen()}
    </g>
  ),

  // "het huiswerk": the homework — a child at the kitchen table at home (a red-and-white checked
  // tablecloth), writing in an open exercise book under a desk lamp.
  'w.huiswerk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={64} y={95} scale={0.8} skin={SKIN.bram} hair="short" tone="brown" shirt={[PAL.red, PAL.redShade]} />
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
      <path d="M38 80H94L98 93H34Z" fill={PAL.paperShade} transform="translate(0 2)" />
      <path d="M38 80H94L98 93H34Z" fill={PAL.white} />
      <path d="M66 80V93" stroke={PAL.mist} strokeWidth="1.6" />
      <path d="M41 84H62M40 88H60M70 84H90" stroke={PAL.line} strokeWidth="1.6" />
      {/* His arm from the shoulder, the elbow on the table, his hand writing with the pencil */}
      <Leunmouw c={[PAL.red, PAL.redShade]} d="M80 65.4C91 65 102 71 107.6 79.8C111 85.6 109.8 91.6 104.4 92.6C100 93 97 92 93 91.6L92.6 82.2C94.8 82.6 97.4 82.6 99 81.6C94 78 88 76.4 82 76.6Z" plooi="M99 81.6Q102.6 81.8 105 79.8M100.6 84Q104.6 84.6 107.6 82.4M85 69.6Q91.6 70.8 96 74.6" />
      <WritingHand x={68} y={92} scale={0.44} rotate={-18} skin={SKIN.bram} sleeve={[PAL.red, PAL.redShade]} arm={5} pen={[PAL.yellow, PAL.yellowShade]} tip={PAL.card} end={PAL.redLight} />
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
