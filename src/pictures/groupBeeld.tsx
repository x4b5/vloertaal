import { Voorkant } from './zitten';
import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';
import { Arrow, Cross, CurveArrow, ExclaimMark, Tick } from './kitMeer';
import { Box, Motion, Sparkle, Ground, Hand, Move, PAL, SKIN, Shade, Shine } from './kit';
import { Bust } from './bust';
import { LostBoy } from './child';
import group13 from './group13';
import group14 from './group14';
import brandweer from './beveiliging/brandweer';

/**
 * More words with a picture (the owner, 9 December 2026: "more words get a picture, unless it only
 * causes more confusion"). Words that had none (`picture: false`) but do have one plain scene.
 * Two of them explain the word on their own (de hulpdiensten, uitvallen); the others are memory
 * pictures (`picture: 'hook'`, docs/tekenstijl.md "Geheugenplaatjes"), shown on the intro card only,
 * because a word of the same lesson looks too much like them in a picture choice (de meetlat and
 * "groot genoeg", de stroom and "onder spanning") or because the picture needs the gloss.
 * Where it fits they reuse the drawings of the app (the train, the ambulance, the door mat), so
 * the same thing looks the same everywhere.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;

/** The same drawing standing still: a moving part (Move) drawn where it ends, as a plain group. */
function still(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return Children.map(node, still);
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode }>;
  if (el.type === Move) return <g>{still(el.props.children)}</g>;
  return el.props.children === undefined ? el : cloneElement(el, undefined, still(el.props.children));
}

/**
 * Another word's drawing, moved and scaled, and standing still: its own movement belongs on its own
 * intro card (tests/motionPictures.test.ts: only the words chosen move).
 */
function Reuse({ draw, x, y, s }: { draw: () => JSX.Element; x: number; y: number; s: number }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{still(draw())}</g>;
}

function EuroSign({ cx, cy, s, color, width }: { cx: number; cy: number; s: number; color: string; width?: number }) {
  const w = width ?? Math.max(2.4, s * 0.32);
  const ox = cx + s * 0.2;
  const a = (55 * Math.PI) / 180;
  const sx = r1(ox + Math.cos(a) * s);
  const sy = Math.sin(a) * s;
  return (
    <path
      d={`M${sx} ${r1(cy - sy)}A${s} ${s} 0 1 0 ${sx} ${r1(cy + sy)}M${r1(ox - s * 1.35)} ${r1(cy - s * 0.24)}H${r1(ox + s * 0.15)}M${r1(ox - s * 1.35)} ${r1(cy + s * 0.24)}H${r1(ox + s * 0.05)}`}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
}

/** A gold euro coin seen from the front, centred on (cx, cy) (as in group34). */
function Coin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.14} r={r} fill={PAL.yellowShade} />
      <Shade color={PAL.yellowShade} opacity={0.8} at={[cx + r * 1.15, cy, r * 0.5, r * 1.3]}>
        <circle cx={cx} cy={cy} r={r} fill={PAL.yellow} />
      </Shade>
      <EuroSign cx={cx} cy={cy} s={r * 0.44} color={PAL.yellowShade} />
      <Shine d={`M${r1(cx - r * 0.62)} ${r1(cy - r * 0.18)}A${r * 0.66} ${r * 0.66} 0 0 1 ${r1(cx - r * 0.18)} ${r1(cy - r * 0.62)}`} color={PAL.yellowShine} width={Math.max(2.4, r * 0.14)} opacity={0.9} />
    </g>
  );
}

/** A smartphone seen from the front; the screen is x+4..x+w-4, y+7..y+h-7 (as in group11). */
function Phone({ x, y, w, h, screen = PAL.sky, children }: { x: number; y: number; w: number; h: number; screen?: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx="8" fill={PAL.slateDark} />
      <rect x={x} y={y} width={w} height={h} rx="8" fill={PAL.slate} />
      <rect x={x + 4} y={y + 7} width={w - 8} height={h - 14} rx="4" fill={screen} />
      <rect x={x + w / 2 - 5} y={y + 2.4} width="10" height="2.4" rx="1.2" fill={PAL.slateDark} />
      {children}
    </g>
  );
}

/** A grey power cable coming in from the left, its end at (x, y) with three bare copper wires. */
function CableEnd({ x, y }: { x: number; y: number }) {
  return (
    <g strokeLinecap="round">
      <path d={`M-4 ${y + 22}C${x - 50} ${y + 22} ${x - 40} ${y} ${x - 14} ${y}`} fill="none" stroke={PAL.slateDark} strokeWidth="13" />
      <path d={`M-4 ${y + 22}C${x - 50} ${y + 22} ${x - 40} ${y} ${x - 14} ${y}`} fill="none" stroke={PAL.steelDark} strokeWidth="9" />
      <path d={`M${x - 60} ${y + 15}C${x - 44} ${y + 8} ${x - 36} ${y - 2} ${x - 18} ${y - 2.6}`} fill="none" stroke={PAL.white} strokeWidth="2" opacity=".35" />
      {/* The three wires: brown, blue, green-yellow, with their copper ends */}
      <path d={`M${x - 15} ${y - 3}L${x} ${y - 9}`} stroke="#8a5a32" strokeWidth="4" />
      <path d={`M${x - 15} ${y}L${x + 2} ${y}`} stroke={PAL.blue} strokeWidth="4" />
      <path d={`M${x - 15} ${y + 3}L${x} ${y + 9}`} stroke={PAL.leaf} strokeWidth="4" />
      <path d={`M${x - 15} ${y + 3}L${x} ${y + 9}`} stroke={PAL.yellow} strokeWidth="4" strokeDasharray="3 3" />
      <path d={`M${x} ${y - 9}L${x + 6} ${y - 11}M${x + 2} ${y}H${x + 8}M${x} ${y + 9}L${x + 6} ${y + 11}`} stroke="#d0843a" strokeWidth="2.6" />
    </g>
  );
}

/** A lightning bolt (the drawing of "de stroom"), its box 66 x 104 moved to (x, y) and scaled. */
function Bolt({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-28 -8)`}>
      <Shade color={PAL.yellowShade} opacity={1} at={[96, 60, 22, 70]}>
        <path d="M70 8L28 66H56L44 112L94 46H66L80 8Z" fill={PAL.yellow} stroke={PAL.yellow} strokeWidth="5" strokeLinejoin="round" />
      </Shade>
      <Shine d="M64 18L44 48" color={PAL.yellowShine} width={4} opacity={0.8} />
    </g>
  );
}

/** The height board of "de meetlat" (hotel/meetlat), without the child. */
function HeightBoard() {
  return (
    <g>
      <rect x="62" y="100" width="34" height="5" rx="1.4" fill={PAL.steelDark} />
      <rect x="70" y="12" width="18" height="90" rx="2" fill={PAL.yellow} />
      {[20, 38, 56, 74, 92].map((y) => <rect key={y} x="70" y={y} width="18" height="9" fill={PAL.sky} />)}
      <rect x="82" y="12" width="6" height="90" fill="#000" opacity=".12" />
      <path d="M70 29.5H76M70 47.5H76M70 65.5H76M70 83.5H76" stroke={PAL.ink} strokeWidth="1.6" />
    </g>
  );
}

/** A desk seen from the front, a little from above, its top at y 70. */
function Desk() {
  return (
    <g>
      <Voorkant x0={14} x1={106} y={76} floor={105} />
      <path d="M12 70H108L104 64H16Z" fill={PAL.cardLight} />
      <rect x="10" y="70" width="100" height="8" rx="1.6" fill={PAL.wood} />
      <Shine d="M20 67H70" color={PAL.white} width={2} opacity={0.5} />
    </g>
  );
}

/** A shelf seen from its side: three boxes in a row, the front one nearest (left, low, big), the back one far (right, high, small). `pick`: the box the arrow points at. */
function ShelfRow({ pick }: { pick: 'front' | 'back' }) {
  const boxes = [
    { x: 84, y: 50, w: 20, h: 17, d: 7 },
    { x: 62, y: 61, w: 25, h: 21, d: 9 },
    { x: 34, y: 74, w: 31, h: 26, d: 11 },
  ];
  const target = pick === 'front' ? boxes[2] : boxes[0];
  return (
    <g strokeLinejoin="round">
      {/* The shelf board, going back to the top right */}
      <path d="M24 104L110 60L118 63L32 108Z" fill={PAL.steel} />
      <path d="M24 104L32 108V112L24 108Z" fill={PAL.steelDark} />
      <path d="M32 108L118 63V67L32 112Z" fill={PAL.steelDark} />
      {boxes.map((b) => (
        <g key={b.x} opacity={b === target ? 1 : 0.55}>
          <Box x={b.x} y={b.y} w={b.w} h={b.h} depth={b.d} tape={b === target} />
        </g>
      ))}
      <Arrow from={[target.x + target.w / 2 + 4, target.y - 34]} to={[target.x + target.w / 2 + 4, target.y - 12]} color={PAL.sky} width={7} head={12} />
      {/* The one in front of the shelf, looking in: so it is clear where the front is */}
      <Bust who="bram" x={18} y={128} scale={0.46} flip />
    </g>
  );
}

export default {
  // "de hulpdiensten": the emergency services — the three that 112 sends: the fire engine and the
  // police car at the back, the ambulance in front (the drawings of those words, smaller).
  'w.hulpdiensten': () => (
    <g>
      <Ground cx={60} cy={108} rx={52} ry={4} />
      <Reuse draw={brandweer['w.brandweer']} x={-2} y={8} s={0.52} />
      <Reuse draw={group13['w.politie']} x={58} y={6} s={0.52} />
      <Reuse draw={group13['w.ambulance']} x={24} y={44} s={0.6} />
    </g>
  ),

  // "uitvallen": to be cancelled — the train of "de trein", and a red cross: it does not go.
  'w.uitvallen': () => (
    <g>
      <Reuse draw={group14['w.trein']} x={4} y={14} s={0.84} />
      <Cross x={92} y={30} r={20} />
    </g>
  ),

  // "welkom": welcome — the door mat in front of the open door, and a hand waving hello.
    'w.welkom': () => (
    <g>
      {/* The front door wide open, warm light inside, and Jada in it who waves (24 December 2026) */}
      <path d="M16 120V12Q16 8 20 8H74Q78 8 78 12V120Z" fill={PAL.paperShade} />
      <rect x="22" y="14" width="50" height="106" fill={PAL.yellowLight} />
      <path d="M22 14L6 20V120H22Z" fill={PAL.blue} />
      <Bust who="jada" x={48} y={122} scale={0.68} expr="joy" bold reach={[{ side: 'r', pose: 'open', x: 94, y: 72, rotate: 12, scale: 0.6, elbow: [88, 104] }]} />
      <Motion x={104} y={30} dir={-60} spread={80} n={3} len={8} gap={4} width={3.4} color={PAL.sky} />
    </g>
  ),
  // "onder vier ogen": in private — two colleagues face to face, a closed door behind them: just
  // the two of them.
  'w.ondervierogen': () => (
    <g>
      <rect x="44" y="8" width="32" height="114" rx="2" fill={PAL.woodShade} />
      <rect x="46" y="10" width="28" height="112" rx="1.6" fill={PAL.wood} />
      <circle cx="69" cy="62" r="2.4" fill={PAL.slate} />
      <Bust who="henk" x={20} y={126} scale={0.68} />
      <Bust who="jada" x={100} y={126} scale={0.68} flip />
    </g>
  ),

  // "uitbetalen": to pay out — coins falling into an open hand.
  'w.uitbetalen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The money goes from one hand into the other */}
      <Hand pose="side" x={16} y={90} rotate={82} scale={0.92} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={30} mirror />
      <Coin cx={58} cy={74} r={11} />
      <Coin cx={58} cy={64} r={11} />
      <Hand pose="pinch" x={107} y={19} rotate={-118} scale={0.86} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navy]} arm={30} />
      <g transform="rotate(-12 70 36)">
        <rect x="42" y="26" width="48" height="25" rx="2" fill={PAL.okShade} transform="translate(-3 5)" />
        <rect x="42" y="26" width="48" height="25" rx="2" fill={'#8fc48a'} />
        <circle cx="66" cy="38.5" r="7.4" fill={PAL.green} />
      </g>
      <Hand pose="knijp" x={107} y={19} rotate={-118} scale={0.86} skin={SKIN.henk} />
    </g>
  ),

  // "de toeslag": the extra pay — a coin, the moon of night work, and a green plus: more money for it.
  'w.toeslag': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The wage, plus the extra for the night */}
      <Coin cx={34} cy={82} r={23} />
      <Coin cx={34} cy={66} r={23} />
      <Coin cx={34} cy={50} r={23} />
      <path d="M69 53V75M58 64H80" stroke={PAL.ok} strokeWidth="8" />
      <Coin cx={99} cy={76} r={15} />
      <path d="M101 18A15 15 0 1 0 112 41A12.6 12.6 0 0 1 101 18Z" fill={PAL.yellowLight} />
      <Sparkle x={82} y={18} r={5} color={PAL.yellow} />
    </g>
  ),

  // "het ontslag": the dismissal — a box with your own things (a plant, a mug) goes out through the
  // door of the workplace.
  'w.ontslag': () => (
    <g>
      <Ground cx={52} cy={108} rx={44} ry={4} />
      <rect x="78" y="14" width="34" height="94" rx="2" fill={PAL.slate} />
      <rect x="82" y="18" width="26" height="90" rx="1.4" fill={PAL.slateDark} />
      <path d="M82 18L100 24V102L82 108Z" fill={PAL.steel} />
      <Box x={14} y={64} w={46} h={38} depth={14} open />
      {/* The plant and the mug in the open box */}
      <path d="M26 66Q16 44 24 32Q34 48 32 66Z" fill={PAL.leaf} />
      <path d="M32 66Q34 40 46 34Q48 52 38 66Z" fill={PAL.green} />
      <rect x="44" y="48" width="14" height="16" rx="2" fill={PAL.white} />
      <rect x="44" y="48" width="14" height="4" rx="1" fill={PAL.red} />
      <path d="M58 53Q65 55 58 61" fill="none" stroke={PAL.white} strokeWidth="2.6" />
      <path d="M14 64H60L56 70H18Z" fill={PAL.card} />
      <CurveArrow from={[50, 30]} to={[76, 40]} bend={-12} color={PAL.sky} width={6} head={11} />
    </g>
  ),

  // "de reisplanner": the journey planner — a phone with a route: from the dot, past a stop, to the pin.
  'w.reisplanner': () => (
    <g>
      <Ground cy={110} rx={28} ry={4} />
      <Phone x={30} y={6} w={60} h={100} screen={PAL.paper}>
        <path d="M46 86V64Q46 56 54 56H66Q74 56 74 48V28" fill="none" stroke={PAL.sky} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 8" />
        <circle cx="46" cy="88" r="6" fill={PAL.sky} />
        <circle cx="46" cy="88" r="2.6" fill={PAL.white} />
        <rect x="52" y="50" width="16" height="12" rx="3" fill={PAL.yellow} />
        <rect x="55" y="53" width="10" height="4" rx="1" fill={PAL.slate} />
        <path d="M74 32C66 32 64 24 64 21A10 10 0 0 1 84 21C84 24 82 32 74 32Z" fill={PAL.red} />
        <circle cx="74" cy="21" r="3.6" fill={PAL.white} />
      </Phone>
    </g>
  ),

  // "achteraan": at the back — a shelf seen from the side, the arrow at the box at the back.
  'w.achteraan': () => <ShelfRow pick="back" />,
  // "vooraan": at the front — the same shelf, the arrow at the box at the front.
  'w.vooraan': () => <ShelfRow pick="front" />,

  // "klaarleggen": to put ready — the tools laid out side by side on the bench, and a tick: ready.
  'w.klaarleggen': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 96L22 60H98L114 96Z" fill={PAL.cardLight} />
      <path d="M6 96H114V104H6Z" fill={PAL.wood} />
      {/* A hammer, a screwdriver, a spanner */}
      <path d="M34 90L44 66" stroke={PAL.woodShade} strokeWidth="6" />
      <rect x="36" y="58" width="20" height="9" rx="1.6" fill={PAL.steelDark} transform="rotate(22 46 62)" />
      <path d="M60 90L62 74" stroke={PAL.red} strokeWidth="7" />
      <path d="M62 74L64 62" stroke={PAL.steel} strokeWidth="3" />
      <path d="M80 90L88 68" stroke={PAL.steel} strokeWidth="6" />
      <circle cx="89" cy="65" r="6" fill="none" stroke={PAL.steel} strokeWidth="4.4" />
      <Tick x={96} y={26} r={16} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),

  // "onder spanning": live — the bare end of a cable, and the bolt of "de stroom" with a warning:
  // the power is still on it.
  'w.onderspanning': () => (
    <g>
      <CableEnd x={58} y={80} />
      <Bolt x={78} y={8} s={0.5} />
      <Motion x={72} y={80} dir={0} spread={90} n={3} len={7} gap={5} color={PAL.yellowShade} />
      <ExclaimMark x={26} y={28} size={34} />
    </g>
  ),

  // "spanningsloos": dead, safe — the same cable end, no bolt, and a green tick: safe to touch.
  'w.spanningsloos': () => (
    <g>
      <CableEnd x={58} y={80} />
      <Tick x={88} y={34} r={20} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),

  // "de millimeter": the millimetre — a ruler seen very close: two arrows point at the space between
  // two of its smallest marks.
  'w.millimeter': () => (
    <g strokeLinecap="round">
      <rect x="4" y="54" width="112" height="40" rx="2" fill={PAL.yellowShade} />
      <rect x="4" y="50" width="112" height="40" rx="2" fill={PAL.yellow} />
      {Array.from({ length: 11 }, (_, i) => 10 + i * 10).map((x, i) => (
        <path key={x} d={`M${x} 50V${i % 5 === 0 ? 74 : 64}`} stroke={PAL.ink} strokeWidth="2" />
      ))}
      <path d="M50 50V64M60 50V64" stroke={PAL.red} strokeWidth="2.6" />
      <Arrow from={[28, 30]} to={[48, 44]} color={PAL.red} width={5} head={9} />
      <Arrow from={[82, 30]} to={[62, 44]} color={PAL.red} width={5} head={9} />
    </g>
  ),

  // "aanwezig": present — the trainee at the desk.
  'w.aanwezig': () => (
    <g>
      <g transform="translate(-8 -3) scale(1.15)">
        <Bust who="amina" x={52} y={70} scale={0.56} expr="pleased" />
        <Desk />
      </g>
      <Tick x={102} y={26} r={14} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),

  // "afwezig": absent — the same desk, and only a dashed outline where the trainee would sit.
  'w.afwezig': () => (
    <g>
      {/* As "aanwezig", but nobody behind the desk: only the outline of who should be there */}
      <g transform="translate(-8 -3) scale(1.15)">
        <path d="M22 72Q22 56 40 53L45 50V46Q38 40 38 29A14.5 15.5 0 0 1 67 29Q67 40 60 46V50L65 53Q83 56 83 72Z" fill={PAL.mist} opacity=".55" />
        <path d="M22 72Q22 56 40 53L45 50V46Q38 40 38 29A14.5 15.5 0 0 1 67 29Q67 40 60 46V50L65 53Q79 55 81.6 62" fill="none" stroke={PAL.steel} strokeWidth="2.8" strokeDasharray="5.4 4.6" strokeLinecap="round" />
        <Desk />
      </g>
      <Cross x={102} y={26} r={14} />
    </g>
  ),

  // "een momentje": one moment, please — the raised index finger.
  'w.momentje': () => (
    <g>
      <Hand pose="point" x={60} y={98} rotate={0} scale={1.24} skin={SKIN.bram} sleeve={[PAL.navy, PAL.navyShade]} arm={40} />
    </g>
  ),

  // "op": used up — the buffet tray of "het roerei", empty: only a few crumbs and the spoon.
  'w.op': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* The holder on the wall, and on it the bare cardboard roll: only a last torn scrap left */}
      <g transform="translate(0 6)">
      <rect x="10" y="22" width="16" height="42" rx="4" fill={PAL.steelDark} />
      <path d="M22 43H108" stroke={PAL.steel} strokeWidth="8" />
      <path d="M44 58H78V72L73 68L67 76L60 69L53 75L44 68Z" fill={PAL.white} />
      <Shade color={PAL.cardDark} opacity={0.6} at={[64, 66, 40, 9]}>
        <path d="M38 24H90A7 19 0 0 1 90 62H38A7 19 0 0 1 38 24Z" fill={PAL.card} />
      </Shade>
      <ellipse cx="90" cy="43" rx="7.4" ry="19" fill={PAL.cardLight} />
      <ellipse cx="90.6" cy="43" rx="5" ry="15" fill={PAL.ink} />
      <path d="M90 43H108" stroke={PAL.steel} strokeWidth="8" />
      <path d="M52 24.6Q47 43 52 61.4M70 24.6Q65 43 70 61.4" fill="none" stroke={PAL.cardShade} strokeWidth="2.4" />
      </g>
      <Cross x={92} y={86} r={17} />
    </g>
  ),

  // "groot genoeg": tall enough — the height board of "de meetlat", the boy's cap well above its red
  // bar, and a green tick: he may go on the ride.
  'w.groot': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={40} ry={3.6} />
      <HeightBoard />
      <rect x="57" y="46" width="15" height="6" rx="1.4" fill={PAL.redShade} transform="translate(0 2)" />
      <rect x="57" y="46" width="15" height="6" rx="1.4" fill={PAL.red} />
      <LostBoy x={40} y={104} s={1.24} />
      <Tick x={104} y={22} r={14} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
