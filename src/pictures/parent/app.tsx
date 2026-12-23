import type { JSX } from 'react';
import { Bust } from '../bust';
import { Child, ChildHead } from '../child';
import { CurveArrow, Ground, Hand, PAL, SKIN, Shade, Shine } from '../kit';

/** A sneaker from the side, toe right, its heel at (x, y) on the floor; `c` is the upper [colour, shade]. */
const sneaker = (x: number, y: number, c: [string, string]) => (
  <g transform={`translate(${x} ${y})`}>
    {/* The upper: heel, ankle opening, laces down to the toe */}
    <path d="M1 -6V-17Q1 -21 5 -21H13Q16 -18 21 -16L33 -12Q42 -10 42 -5V-6Z" fill={c[0]} />
    <path d="M28 -13.6L33 -12Q42 -10 42 -5H30Z" fill={c[1]} />
    <path d="M4 -21Q9 -17.4 14 -20.6" fill="none" stroke={c[1]} strokeWidth="2" />
    <path d="M17 -17.4L20 -13M22 -15.6L25 -11.4M27 -13.8L29.6 -10.2" stroke={PAL.paper} strokeWidth="1.8" />
    {/* The thick sole */}
    <path d="M0 -7H43Q45 -7 44.6 -3.6Q44 0 40 0H3Q0 0 0 -3Z" fill={PAL.paperShade} />
    <path d="M0 -7H43Q44.4 -7 44.6 -5.6H0Z" fill={PAL.paper} />
    <path d="M4 -1H40" stroke={PAL.line} strokeWidth="1.4" />
  </g>
);

/** An open book lying on a table, its spine at (x, y): two pages with lines and the cover under them. */
const book = (x: number, y: number, cover: string) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-17 -1L-15 -11Q-8 -13 0 -10Q8 -13 15 -11L17 -1Q8 -3 0 0Q-8 -3 -17 -1Z" fill={cover} transform="translate(0 2)" />
    <path d="M-16 -2L-14 -12Q-7 -14 0 -11V-1Q-7 -4 -16 -2Z" fill={PAL.white} />
    <path d="M16 -2L14 -12Q7 -14 0 -11V-1Q7 -4 16 -2Z" fill={PAL.paperShade} />
    <path d="M-11 -9.4Q-6 -10.6 -3 -9.2M11 -9.4Q6 -10.6 3 -9.2M-11.6 -6Q-6.4 -7.2 -3 -5.8M11.6 -6Q6.4 -7.2 3 -5.8" stroke={PAL.line} strokeWidth="1.3" />
  </g>
);

export default {
  // "de schoolapp": the school app — a phone with the school's app open: the school (a low yellow
  // building with a red door) in the app's header, two chat messages under it, and a red dot for
  // the new message. (Not "de ouderapp" of the day-care, with the photo of the child and the heart.)
  'w.schoolapp': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={108} rx={30} ry={3} />
      <g transform="rotate(6 60 60)">
        {/* The phone */}
        <rect x="31" y="9" width="58" height="98" rx="9" fill={PAL.slateDark} transform="translate(3 2)" />
        <rect x="31" y="9" width="58" height="98" rx="9" fill={PAL.slate} />
        <rect x="36" y="17" width="48" height="82" rx="4" fill={PAL.paper} />
        {/* The app's header with the school */}
        <path d="M36 21Q36 17 40 17H80Q84 17 84 21V52H36Z" fill={PAL.ice} />
        <rect x="45" y="30" width="30" height="20" rx="1" fill={PAL.yellow} />
        <rect x="66" y="30" width="9" height="20" fill={PAL.yellowShade} />
        <rect x="42" y="25" width="36" height="6" rx="1.5" fill={PAL.sky} />
        <rect x="56" y="38" width="8" height="12" rx="1" fill={PAL.red} />
        <rect x="48" y="35" width="6" height="6" rx="1" fill={PAL.white} />
        <rect x="66" y="35" width="6" height="6" rx="1" fill={PAL.white} />
        <rect x="36" y="50" width="48" height="2.4" fill={PAL.leaf} />
        {/* Two chat messages */}
        <path d="M40 60Q40 57 43 57H68Q71 57 71 60V68Q71 71 68 71H47L41 75V60Z" fill={PAL.mist} />
        <path d="M45 62H66M45 66.4H59" stroke={PAL.steel} strokeWidth="2" />
        <path d="M80 81Q80 78 77 78H52Q49 78 49 81V89Q49 92 52 92H73L79 96V81Z" fill={PAL.blueLight} />
        <path d="M54 83H75M54 87.4H68" stroke={PAL.white} strokeWidth="2" />
        <rect x="52" y="12" width="16" height="2.4" rx="1.2" fill={PAL.slateDark} />
        <Shine d="M33.6 24V42" width={2.6} opacity={0.4} />
        {/* The red dot of the new message */}
        <circle cx="87" cy="12" r="8" fill={PAL.red} />
        <circle cx="87" cy="12" r="3" fill={PAL.white} />
      </g>
    </g>
  ),

  // "de nieuwsbrief": the newsletter — a folded paper newsletter lying open like a booklet: a blue
  // header bar across the top of both pages, a photo block (a sun over a green hill) and columns of
  // lines; the fold in the middle. (Not "de brief" in its envelope, not the phone of the school app.)
  'w.nieuwsbrief': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={104} rx={50} ry={4} />
      {/* The depth edge of the paper */}
      <path d="M10 28L60 22L110 28V98L60 104L10 98Z" fill={PAL.mist} transform="translate(0 3)" />
      {/* The two pages, the right one in shade */}
      <path d="M10 28L60 22V102L10 96Z" fill={PAL.white} />
      <path d="M110 28L60 22V102L110 96Z" fill={PAL.paperShade} />
      {/* The header bar across the top */}
      <path d="M14 31L60 25.6V37.6L14 43Z" fill={PAL.sky} />
      <path d="M106 31L60 25.6V37.6L106 43Z" fill={PAL.skyShade} />
      {/* The photo block on the left page */}
      <path d="M16 50L54 45.6V71.6L16 76Z" fill={PAL.ice} />
      <circle cx="44" cy="54" r="4.6" fill={PAL.yellow} />
      <path d="M16 76V68Q28 58 40 64Q48 60 54 63V71.6Z" fill={PAL.leaf} />
      {/* The lines */}
      <path d="M17 84L53 79.8M17 91L46 87.6" stroke={PAL.line} strokeWidth="2.4" />
      <path d="M67 47L102 51M67 54L102 58M67 61L102 65M67 68L94 71.2M67 80L102 84M67 87L96 90.6" stroke={PAL.steel} strokeWidth="2.4" />
      {/* The fold */}
      <path d="M60 22V102" stroke={PAL.mist} strokeWidth="1.6" />
      <Shine d="M14 50V70" width={2.4} opacity={0.5} />
    </g>
  ),

  // "de studiedag": the study day (no school for the children, the teachers learn) — the row of the
  // children's coat hooks with their coloured name tags hangs empty; under it two teachers (Henk and
  // Jada) sit at a table, each with an open book. A hook picture for the intro card.
  'w.studiedag': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The coat rail with the empty hooks and the coloured name tags */}
      <rect x="10" y="12" width="100" height="8" rx="2" fill={PAL.wood} />
      <rect x="10" y="17" width="100" height="3" fill={PAL.woodShade} />
      {[20, 40, 60, 80, 100].map((hx, i) => (
        <g key={hx}>
          <rect x={hx - 5} y="5" width="10" height="6" rx="1" fill={[PAL.red, PAL.leaf, PAL.orange, PAL.purpleLight, PAL.sky][i]} />
          <path d={`M${hx} 19V27Q${hx} 31 ${hx + 4} 30`} fill="none" stroke={PAL.steel} strokeWidth="3" />
        </g>
      ))}
      <g transform="translate(-10.8 -19.44) scale(1.18)">
        {/* The two teachers */}
        <Bust who="henk" x={36} y={100} scale={0.52} expr="thinking" bold />
        <Bust who="jada" x={84} y={100} scale={0.52} expr="pleased" flip bold />
        {/* The table with the open books */}
        <rect x="6" y="90" width="108" height="16" rx="3" fill={PAL.card} />
        <rect x="6" y="100" width="108" height="6" rx="2" fill={PAL.cardShade} />
        {book(36, 94, PAL.red)}
        {book(84, 94, PAL.blue)}
      </g>
    </g>
  ),

  // "het schoolreisje": the school trip — a blue coach from the side with the children's heads in
  // all its windows, a yellow stripe and the luggage doors; the sun and a tree: a day out.
  // (Not "de bus", the red city bus with its route number.)
  'w.schoolreisje': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sun and the tree */}
      <circle cx="20" cy="18" r="8" fill={PAL.yellow} />
      <path d="M20 5V7.6M7 18H9.6M10.8 8.8L12.6 10.6M29.2 8.8L27.4 10.6" stroke={PAL.yellow} strokeWidth="2.6" />
      <rect x="101" y="52" width="5" height="40" rx="1" fill={PAL.woodShade} />
      <circle cx="103" cy="42" r="13" fill={PAL.leafShade} />
      <circle cx="99" cy="38" r="10" fill={PAL.leaf} />
      <Ground cx={58} cy={104} rx={52} ry={4} />
      {/* The coach */}
      <rect x="8" y="32" width="92" height="62" rx="8" fill={PAL.blueShade} transform="translate(0 2)" />
      <Shade color={PAL.blueShade} opacity={1} at={[54, 100, 70, 16]}>
        <rect x="8" y="32" width="92" height="62" rx="8" fill={PAL.blue} />
      </Shade>
      {/* Windscreen at the front (left) */}
      <path d="M9 44Q9 37 16 37H20V66H9Z" fill={PAL.ice} />
      {/* The side windows with the children */}
      <rect x="24" y="37" width="72" height="29" rx="3" fill={PAL.ice} />
      <ChildHead x={33} y={66} s={0.25} skin={SKIN.jada} hair="curls" tone="dark" expr="joy" bold />
      <ChildHead x={51} y={66} s={0.25} skin={SKIN.bram} hair="tails" tone="blond" lash expr="joy" bold />
      <ChildHead x={69} y={66} s={0.25} skin={SKIN.amina} hair="short" tone="dark" expr="joy" bold />
      <ChildHead x={87} y={66} s={0.25} skin={SKIN.henk} hair="bob" tone="red" lash expr="joy" bold />
      <path d="M42 37V66M60 37V66M78 37V66" stroke={PAL.blue} strokeWidth="3" />
      <rect x="22" y="64" width="76" height="4" fill={PAL.blue} />
      {/* The yellow stripe and the luggage doors */}
      <rect x="8" y="70" width="92" height="5" fill={PAL.yellow} />
      <path d="M42 78V90M64 78V90" stroke={PAL.blueShade} strokeWidth="1.8" />
      <rect x="9" y="80" width="7" height="5" rx="1.5" fill={PAL.yellowLight} />
      {/* The wheels */}
      <circle cx="28" cy="93" r="10" fill={PAL.tyre} />
      <circle cx="28" cy="93" r="4" fill={PAL.steel} />
      <circle cx="82" cy="93" r="10" fill={PAL.tyre} />
      <circle cx="82" cy="93" r="4" fill={PAL.steel} />
      <Shine d="M14 40H18" width={2.4} opacity={0.8} />
    </g>
  ),

  // "de gymspullen": the gym things (for PE at school) — a red drawstring gym bag with its cords,
  // and next to it what goes in it: a T-shirt, shorts and a pair of sneakers.
  'w.gymspullen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={60} cy={105} rx={52} ry={4} />
      {/* The drawstring bag: the cords make the carrying loop above it and run down its sides to the corners */}
      <path d="M32 12L16 36L12 94M32 12L48 36L52 94" fill="none" stroke={PAL.slate} strokeWidth="2.6" />
      <Shade color={PAL.redShade} opacity={1} at={[56, 66, 12, 40]}>
        <path d="M18 36Q32 32 46 36L51 92Q51 96 47 96H17Q13 96 13 92Z" fill={PAL.red} />
      </Shade>
      <path d="M16 38Q24 30 32 32Q40 30 48 38Q40 34 32 36Q24 34 16 38Z" fill={PAL.redShade} />
      <circle cx="16" cy="37" r="2.6" fill={PAL.slate} />
      <circle cx="48" cy="37" r="2.6" fill={PAL.slate} />
      <Shine d="M20 46V62" width={2.6} opacity={0.4} />
      {/* The T-shirt */}
      <path d="M70 12L77 10Q83 14.6 89 10L96 12L107 22L101.6 28.4L97 25V46H69V25L64.4 28.4L59 22Z" fill={PAL.sky} />
      <path d="M89 10L96 12L107 22L101.6 28.4L97 25V46H89Z" fill={PAL.skyShade} />
      <path d="M77 10Q83 15.6 89 10" fill="none" stroke={PAL.skyShade} strokeWidth="2.4" />
      {/* The shorts */}
      <path d="M68 52H98L102 74H86L83 62L80 74H64Z" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="1.4" />
      <rect x="68" y="50" width="30" height="5" rx="1" fill={PAL.navyLight} />
      {/* The sneakers */}
      {sneaker(56, 100, [PAL.orangeLight, PAL.orange])}
      {sneaker(64, 105, [PAL.orange, PAL.orangeShade])}
    </g>
  ),

  // "meegeven": to give (something) to take along — at the front door a parent's hand holds out the
  // lunch box to the child with the school bag, who reaches for it; an arrow from the parent to the
  // child. A hook picture for the intro card.
  'w.meegeven': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={74} cy={105} rx={38} ry={4} />
      {/* The open front door behind the child */}
      <rect x="62" y="12" width="48" height="93" rx="3" fill={PAL.mist} />
      <rect x="67" y="17" width="38" height="88" fill="#e3f5ff" />
      {/* The child with the school bag, turned to the parent, reaching for the box */}
      <rect x="88" y="52" width="16" height="22" rx="3" fill={PAL.orangeShade} />
      <Child
        x={88} y={104} s={1.3} left skin={SKIN.jada} hair="short" tone="dark"
        top={[PAL.green, PAL.greenShade]} legs={[PAL.navy, PAL.navyShade]} expr="joy" bold
        near={[[11, -33], [18, -33]]}
      />
      {/* The parent's hand from the left, the lunch box on the palm */}
      <Hand pose="side" x={10} y={78} rotate={90} scale={0.86} skin={SKIN.jada} sleeve={[PAL.purple, PAL.purpleShade]} arm={60} mirror />
      <g transform="translate(0 5)">
        <rect x="28" y="46" width="34" height="20" rx="3" fill={PAL.blueShade} transform="translate(2 2)" />
        <rect x="28" y="46" width="34" height="20" rx="3" fill={PAL.blue} />
        <rect x="28" y="46" width="34" height="6" rx="2" fill={PAL.blueLight} />
        <rect x="40" y="56" width="10" height="4" rx="1.5" fill={PAL.blueShade} />
      </g>
      <CurveArrow from={[22, 34]} to={[60, 30]} bend={-10} color={PAL.sky} width={7} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
