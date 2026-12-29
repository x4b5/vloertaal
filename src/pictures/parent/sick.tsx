import { loep, loepglans } from '../echt/veertiende';
import { rugtasRood } from '../echt/bijmensen';
import { huisraam } from '../echt/figspul';
import { kamerdeur } from '../echt/vakdingen';
import { achterhoofd, luis, luizenkam } from '../echt/kinder';
import { boeketje } from '../echt/klusspul';
import { Zon } from '../echt/vast';
import { prentenboek } from '../echt/boek';
import type { JSX } from 'react';
import { Bust } from '../bust';
import { ChildBust, ChildHeadArt } from '../child';
import { Ground, PAL, SKIN, Shade, Hand } from '../kit';
import { Reikt } from '../reikt';
import { Strijkt } from '../film';

/** A germ: a green blob with short round-tipped spikes. */
function Germ({ x, y, r }: { x: number; y: number; r: number }) {
  const n = 7;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i * 2 * Math.PI) / n + 0.3;
        return <path key={i} d={`M${x + Math.cos(a) * r * 0.6} ${y + Math.sin(a) * r * 0.6}L${x + Math.cos(a) * r * 1.45} ${y + Math.sin(a) * r * 1.45}`} stroke={PAL.greenShade} strokeWidth={r * 0.42} strokeLinecap="round" />;
      })}
      <circle cx={x} cy={y} r={r} fill={PAL.green} />
      <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.28} fill={PAL.lime} opacity=".8" />
    </g>
  );
}

export default {
  // "de juf": the (female) primary-school teacher — Jada in front of a small green school board on
  // the right, pointing at the chalk dots on it (cf. de leraar: Henk, the board on the left).
  'w.juf': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The school board on its wooden frame, on the right */}
      <rect x="46" y="14" width="66" height="52" rx="4" fill={PAL.cardDark} />
      <rect x="50" y="18" width="58" height="44" rx="2" fill={PAL.ok} />
      <path d="M86 18H108V62H80Z" fill={PAL.okShade} opacity=".5" />
      <rect x="46" y="64" width="66" height="5" rx="2" fill={PAL.card} />
      {/* Chalk: three dots and two dots, and a wavy line under them */}
      {[64, 74, 84].map((cx) => <circle key={cx} cx={cx} cy="32" r="3.6" fill={PAL.white} opacity=".9" />)}
      {[69, 79].map((cx) => <circle key={cx} cx={cx} cy="44" r="3.6" fill={PAL.white} opacity=".9" />)}
      <path d="M60 54Q65 50 70 54T80 54T90 54T100 54" fill="none" stroke={PAL.white} strokeWidth="2.4" opacity=".75" />
      {/* Jada, pointing at the dots */}
      <Reikt ms={3400} momenten={[[0, { x: 66, y: 68, elbow: [84, 98] }], [0.2, { x: 66, y: 68, elbow: [84, 98] }], [0.34, { x: 76, y: 66, elbow: [88, 98] }], [0.48, { x: 76, y: 66, elbow: [88, 98] }], [0.62, { x: 86, y: 66, elbow: [92, 98] }], [0.76, { x: 86, y: 66, elbow: [92, 98] }]]} who="jada" x={38} y={120} scale={0.74} expr="pleased" bold reach={[{ side: 'r', pose: 'press', x: 76, y: 76, scale: 0.6, elbow: [88, 102] }]} />
    </g>
  ),

  // "de meester": the (male) primary-school teacher — Henk holds up an open picture book for the
  // class, reading aloud; a school counting frame (rekenrek, red and white beads) on the wall.
  'w.meester': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The counting frame on the wall, over the book */}
      <g transform="translate(62 -4)">
      <rect x="10" y="12" width="40" height="30" rx="2.4" fill={PAL.wood} />
      <rect x="14" y="16" width="32" height="22" rx="1" fill={PAL.paper} />
      <path d="M14 22H46M14 32H46" stroke={PAL.steel} strokeWidth="1.6" />
      {[0, 1].map((row) => [0, 1, 2, 3, 4].map((i) => (
        <circle key={`${row}-${i}`} cx={18 + i * 4.6} cy={22 + row * 10} r="2.6" fill={i < 3 ? PAL.red : PAL.white} />
      )))}
      </g>
      {/* Henk with the open book held up */}
      <Bust who="henk" x={40} y={120} scale={0.76} expr="pleased" bold reach={[{ side: 'r', pose: 'vel', x: 88, y: 106, rotate: -4, scale: 0.56, elbow: [94, 128], hold: (
        <g>
          {/* The open book, its pages towards us */}
          <g transform="translate(54.4 28) scale(.58)">{prentenboek()}</g>
        </g>
      ) }]} />
    </g>
  ),

  // "thuisblijven": to stay at home — the child lies on the sofa under a blanket by the window; the
  // school bag stays by the closed front door.
  'w.thuisblijven': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={107} rx={52} ry={3.5} />
      {/* The closed front door on the left */}
      <g transform="translate(-5 0) scale(.72 1)">{kamerdeur()}</g>
      {/* The school bag left at the door */}
      <g transform="translate(34 79) scale(.98)">{rugtasRood()}</g>
      {/* The window with the sky */}
      {huisraam()}
      {/* The sofa: the back, the far arm, the seat */}
      <rect x="44" y="56" width="70" height="36" rx="6" fill={PAL.blue} />
      <rect x="42" y="90" width="74" height="15" rx="3" fill={PAL.blueShade} />
      <rect x="44" y="86" width="70" height="9" rx="3" fill={PAL.blueLight} />
      <rect x="108" y="68" width="10" height="38" rx="4" fill={PAL.blueShade} />
      {/* The child lies on it: the head on a cushion against the arm, the blanket up to the chin */}
      <path d="M47 72Q46 66 52 66.6L68 70Q73 72 72 80L71 88H48Z" fill={PAL.yellow} />
      <g transform="translate(63 74) rotate(-74) scale(0.4) translate(-60 -60)">
        <ChildHeadArt skin={SKIN.jada} hair="curls" tone="dark" emotion="rest" />
      </g>
      <path d="M71 91V76Q72 70 80 69.6Q90 69.6 97 73.6Q102 71 105.6 74Q109 78 108.6 91Z" fill={PAL.orange} />
      <path d="M97 73.6Q102 71 105.6 74Q109 78 108.6 91H98Q100 81 97 73.6Z" fill={PAL.orangeShade} />
      <path d="M71 91V76Q72 70 80 69.6Q76.6 77 78 91Z" fill={PAL.orangeLight} />
      <rect x="40" y="70" width="10" height="36" rx="4" fill={PAL.blueLight} />
    </g>
  ),

  // "besmettelijk": contagious — a child sneezes; little green germs fly across to a second child.
  'w.besmettelijk': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ChildBust x={30} y={114} scale={0.62} skin={SKIN.henk} hair="short" tone="red" shirt={[PAL.yellow, PAL.yellowShade]} emotion="sick" mouth="open" />
      <ChildBust x={92} y={114} scale={0.58} skin={SKIN.amina} hair="tails" tone="dark" lash shirt={[PAL.purple, PAL.purpleShade]} emotion="worried" look={[-1, 0]} />
      {/* The sneeze: spray lines from the mouth, the germs flying over */}
      <path d="M44 74L50 72M44 78L51 79M43 82L49 86" stroke={PAL.sky} strokeWidth="2.6" />
      <Germ x={56} y={66} r={4} />
      <Germ x={64} y={80} r={3.6} />
      <Germ x={72} y={58} r={4.6} />
      <Germ x={78} y={72} r={3.4} />
    </g>
  ),

  // "de luizen": head lice — the back of a child's head, fair hair; a fine metal lice comb drawn
  // through it, and three lice, enlarged, on the hair and the comb.
  'w.luizen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cy={117} rx={48} ry={2} />
      <g transform="translate(-6 -2)">{achterhoofd()}</g>
      <g transform="translate(30 50) rotate(-24 9 9) scale(.13)">{luis()}</g>
      <g transform="translate(64 66) rotate(70 9 9) scale(.13)">{luis()}</g>
      <g transform="translate(26 28) rotate(110 9 9) scale(.12)">{luis()}</g>
      <g transform="translate(52 60) rotate(20 9 9) scale(.13)">{luis()}</g>
      {/* The lice comb goes through the hair; one louse sits between its teeth */}
      <Strijkt n={3} ms={4200} dx={-7} dy={-20} op={[9, -4]}><g transform="translate(18 -18) rotate(-24 60 60)">
        <g transform="translate(29.7 15.7) scale(.72)">{luizenkam()}</g>
        <Hand pose="grip" x={106} y={56} rotate={-90} scale={0.85} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={60} />
      </g></Strijkt>
      <g transform="translate(68 46) rotate(50 9 9) scale(.13)">{luis()}</g>
      {/* One of them under a magnifying glass */}
      {loep()}
      <g transform="translate(5 59.5) rotate(24 21.6 21.6) scale(.36)">{luis()}</g>
      {loepglans()}
    </g>
  ),

  // "beterschap": get well soon — a get-well card with a yellow sun on its front, and a bunch of
  // flowers in paper next to it.
  'w.beterschap': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={62} cy={104} rx={48} ry={4} />
      {/* The card, standing, a little open */}
      <path d="M62 34L100 26V102L62 104Z" fill={PAL.paperShade} />
      <Shade color={PAL.paperShade} opacity={1} at={[110, 66, 10, 40]}>
        <path d="M58 32L96 38V104L58 100Z" fill={PAL.white} />
      </Shade>
      <Zon x={77} y={68} r={12} />
      {boeketje()}
    </g>
  ),
} as Record<string, () => JSX.Element>;
