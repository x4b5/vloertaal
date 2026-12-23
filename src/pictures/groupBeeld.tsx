import { Children, cloneElement, isValidElement, type JSX, type ReactElement, type ReactNode } from 'react';
import { Arrow, Box, Cross, CurveArrow, ExclaimMark, Ground, Hand, Motion, Move, PAL, SKIN, Shade, Shine, Sparkle, Tick } from './kit';
import { Bust } from './bust';
import { LostBoy } from './child';
import group13 from './group13';
import group14 from './group14';
import brandweer from './beveiliging/brandweer';
import deurmat from './schoonmaak2/deurmat';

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
      <rect x="16" y="76" width="7" height="30" rx="1.4" fill={PAL.woodShade} />
      <rect x="97" y="76" width="7" height="30" rx="1.4" fill={PAL.woodShade} />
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
      <Reuse draw={deurmat['w.deurmat']} x={-8} y={10} s={0.8} />
      <Hand pose="open" x={94} y={112} rotate={16} scale={0.82} skin={SKIN.jada} sleeve={[PAL.green, PAL.greenShade]} arm={24} />
      <Motion x={104} y={30} dir={-60} spread={80} n={3} len={10} gap={6} width={3.6} />
    </g>
  ),

  // "onder vier ogen": in private — two colleagues face to face, a closed door behind them: just
  // the two of them.
  'w.ondervierogen': () => (
    <g>
      <rect x="44" y="8" width="32" height="66" rx="2" fill={PAL.woodShade} />
      <rect x="46" y="10" width="28" height="64" rx="1.6" fill={PAL.wood} />
      <circle cx="69" cy="44" r="2.4" fill={PAL.slate} />
      <path d="M38 74H82" stroke={PAL.mist} strokeWidth="3" strokeLinecap="round" />
      <Bust who="henk" x={19.5} y={125.7} scale={0.68} />
      <Bust who="jada" x={100.5} y={125.7} scale={0.68} flip />
    </g>
  ),

  // "uitbetalen": to pay out — coins falling into an open hand.
  'w.uitbetalen': () => (
    <g>
      <Hand pose="open" x={60} y={112} rotate={0} scale={0.8} skin={SKIN.amina} sleeve={[PAL.blue, PAL.blueShade]} arm={18} />
      <Coin cx={44} cy={22} r={11} />
      <Coin cx={72} cy={40} r={11} />
      <Coin cx={54} cy={58} r={11} />
      <path d="M30 8V14M86 24V30M40 44V50" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  ),

  // "de toeslag": the extra pay — a coin, the moon of night work, and a green plus: more money for it.
  'w.toeslag': () => (
    <g>
      <path d="M36 14A22 22 0 1 0 58 44A17 17 0 1 1 36 14Z" fill={PAL.navy} />
      <path d="M36 14A22 22 0 1 0 58 44A17 17 0 1 1 36 14Z" fill={PAL.yellowLight} transform="translate(-2 -2)" />
      <Sparkle x={62} y={16} r={5} color={PAL.yellow} />
      <Coin cx={64} cy={74} r={30} />
      <circle cx="98" cy="40" r="15" fill={PAL.okShade} />
      <circle cx="98" cy="38" r="15" fill={PAL.ok} />
      <path d="M98 30V46M90 38H106" stroke={PAL.white} strokeWidth="5" strokeLinecap="round" />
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
      <g transform="translate(-7.8 -3) scale(1.15)">
        <Bust who="amina" x={52} y={70} scale={0.56} expr="pleased" />
        <Desk />
      </g>
      <Tick x={102} y={26} r={14} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),

  // "afwezig": absent — the same desk, and only a dashed outline where the trainee would sit.
  'w.afwezig': () => (
    <g>
      <g transform="translate(18 36) scale(0.6)">
        <circle cx="60" cy="52" r="24" fill="none" stroke={PAL.line} strokeWidth="4" strokeDasharray="7 6" />
        <path d="M14 116Q16 86 44 80H76Q104 86 106 116" fill="none" stroke={PAL.line} strokeWidth="4" strokeDasharray="7 6" />
      </g>
      <Desk />
    </g>
  ),

  // "een momentje": one moment, please — the raised index finger.
  'w.momentje': () => (
    <g>
      <Hand pose="point" x={56} y={128} rotate={0} scale={1.5} skin={SKIN.bram} sleeve={[PAL.navy, PAL.navyShade]} arm={14} />
    </g>
  ),

  // "op": used up — the buffet tray of "het roerei", empty: only a few crumbs and the spoon.
  'w.op': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 84L18 32H102L112 84Z" fill={PAL.steel} />
      <path d="M8 84H112V92Q112 94 110 94H10Q8 94 8 92Z" fill={PAL.steelDark} />
      <path d="M8 84H112" stroke={PAL.mist} strokeWidth="1.6" />
      <path d="M14 80L22 36H98L106 80Z" fill={PAL.mist} />
      <path d="M22 36H98L99 41H21Z" fill={PAL.steel} opacity=".7" />
      <circle cx="40" cy="70" r="2.4" fill={PAL.yellow} />
      <circle cx="50" cy="74" r="1.8" fill={PAL.yellow} />
      <circle cx="36" cy="58" r="1.6" fill={PAL.yellow} />
      <path d="M58 66L104 18" stroke={PAL.slate} strokeWidth="6.4" />
      <path d="M58 66L104 18" stroke={PAL.steel} strokeWidth="4.4" />
      <Shade color={PAL.steelDark} opacity={0.9} at={[64, 76, 8, 12]}>
        <ellipse cx="54" cy="72" rx="12" ry="8" fill={PAL.white} transform="rotate(-40 54 72)" />
      </Shade>
    </g>
  ),

  // "groot genoeg": tall enough — the height board of "de meetlat", the boy's cap well above its red
  // bar, and a green tick: he may go on the ride.
  'w.groot': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={60} cy={104} rx={40} ry={3.6} />
      <HeightBoard />
      <LostBoy x={46} y={104} s={1.24} />
      <rect x="30" y="46" width="42" height="6" rx="1.4" fill={PAL.redShade} transform="translate(0 2)" />
      <rect x="30" y="46" width="42" height="6" rx="1.4" fill={PAL.red} />
      <Tick x={104} y={22} r={14} color={PAL.ok} shade={PAL.okShade} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
