import { Onderarm } from '../mens/hand';
import { JADA } from '../vak/delen';
import { Armen, KindPlaats, KindSchrijft, Plaats } from '../echt/tafelmens';
import { kleedvlak, tafelvlak } from '../echt/aantafel';
import { meetpost } from '../echt/figspul2';
import { leeslamp, schrift } from '../echt/veilig';
import { klasKinderen, schoolbord } from '../echt/achter';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { Child, ChildBust } from '../child';
import { Arrow } from '../kitMeer';
import { Ground, PAL, r1, Shine, SKIN } from '../kit';
import { Film } from '../film';
import { zacht } from '../gang';

export default {
  // "het oudergesprek": the talk between parent and teacher — a mother (Jada) and the teacher (Henk)
  // sit across a small table on its legs; the child's report
  // (a blue folder, lines and a star) lies open between them.
  'w.oudergesprek': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Plaats who="jada" x={31} k={0.56}>
        <Bust who="jada" x={31} y={84} scale={0.56} expr="pleased" talk bold />
      </Plaats>
      <Plaats who="henk" x={89} k={0.56}>
        <Bust who="henk" x={89} y={84} scale={0.56} expr="pleased" flip bold />
      </Plaats>
      {tafelvlak()}
      <Armen who="jada" x={31} k={0.56} />
      <Armen who="henk" x={89} k={0.56} />
      {/* The child's report: an open blue folder with lines and a gold star */}
      <g transform="translate(6 40) scale(.9)">
      <path d="M40 70H80L84 80H36Z" fill={PAL.blueShade} />
      <path d="M42 68H59.4V78H38.6Z" fill={PAL.white} />
      <path d="M60.6 68H78L81.4 78H60.6Z" fill={PAL.paperShade} />
      <path d="M43 71.4H56M42 74.6H55" stroke={PAL.line} strokeWidth="1.4" />
      <path d="M70.4 69.6L71.6 72.2L74.4 72.4L72.3 74.2L73 77L70.4 75.4L67.8 77L68.5 74.2L66.4 72.4L69.2 72.2Z" fill={PAL.yellow} />
      </g>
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
      <KindPlaats x={68} k={0.8} y={82} kleur={PAL.red}>
        <ChildBust x={68} y={82} scale={0.8} skin={SKIN.bram} hair="short" tone="brown" look={[-0.2, 1]} shirt={[PAL.red, PAL.redShade]} />
      </KindPlaats>
      {kleedvlak()}
      <g transform="translate(-4 24) scale(.86)">{leeslamp()}</g>
      <g transform="translate(4 29.400) scale(1 .85)">{schrift()}</g>
      <KindSchrijft x={68} k={0.8} y={82} skin={SKIN.bram} sleeve={[PAL.red, PAL.redShade]} />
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
    const row = (t: number, begin: number, y: number, moved: number, k: string) => {
      const out = [];
      for (let i = 0; i < 10; i++) {
        // One bead after another goes to the left: that is how you count
        const u = i < moved ? zacht(t, begin + i * 0.12, begin + i * 0.12 + 0.1) : 0;
        const cx = r1(99.6 - (9 - i) * 7.6 - u * 10.8);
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
        <Film ms={4400} draw={(t) => {
          // A fingertip pushes each bead: on the upper rod from above, on the lower one from below
          const boven = t < 0.7;
          const [begin, y, n] = boven ? [0.06, 44, 5] : [0.72, 70, 2];
          const i = Math.max(0, Math.min(n - 1, Math.floor((t - begin) / 0.12)));
          const cx = 99.6 - (9 - i) * 7.6 - 10.8 * zacht(t, begin + i * 0.12, begin + i * 0.12 + 0.1) + 4;
          return <>{row(t, 0.06, 44, 5, 'a')}{row(t, 0.72, 70, 2, 'b')}{t < 1 && (boven
            ? <Onderarm v="wijs" x={r1(cx + 0.2)} y={y - 30.8} rotate={190} scale={0.5} el={[r1(cx + 14), -90]} {...JADA} />
            : <Onderarm v="wijs" x={r1(cx - 0.2)} y={y + 30.8} rotate={10} scale={0.5} el={[r1(cx + 14), 200]} {...JADA} />)}</>;
        }} />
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
      {meetpost()}
      <Child x={44} y={105} s={1.16} skin={SKIN.jada} hair="tails" tone="dark" lash top={[PAL.orange, PAL.orangeShade]} />
      {/* The rising arrow */}
      <Arrow from={[86, 92]} to={[98, 30]} color={PAL.ok} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
