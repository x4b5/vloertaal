import { Fingers } from './samen';
import { JAS } from './leven/vreemde';
import type { JSX, ReactNode } from 'react';
import { Bust, Figure } from './bust';
import { Arrow, Cross } from './kitMeer';
import { Box, Motion, Sparkle, Ground, Hand, Move, PAL, SKIN, Shade, Shine, r1 } from './kit';

/**
 * Word pictures, group 46 (keyed by word id). See docs/tekenstijl.md and ./kit.tsx.
 *
 * The sector lessons of 14 November 2026: Winkel (u.shop: l.shophelp, l.shoptrouble).
 *
 *  - "Helping a customer" (l.shophelp), six silhouettes and six main colours:
 *    the special offer (a brown pack of coffee on a shelf edge under a big red star-burst), the
 *    discount (a green tag with a percent sign drawn as shapes, and a blue arrow going down: the
 *    yellow tag with the euro is "het prijskaartje"), sold out (a grey shop shelf with nothing on
 *    it and a red cross: "het schap" is full), the stockroom (a doorway with a rolled-up door and
 *    racks with boxes behind it: "de stelling" is the bare rack, "de voorraad" a heap of boxes),
 *    the bag (one purple shopping bag with rope handles: "de zak" is a see-through carrier bag
 *    with food in it) and to order (a finger taps the button on a phone, an arrow goes to a box:
 *    "de bestelling" is the waiter's notepad).
 *  - "Difficult moments" (l.shoptrouble): two people, two acts, a sound and money.
 *    The store manager (Amina with a name badge, holding up the key of the shop: "de baas" is
 *    Henk above his team), the security guard (Henk in a grey jacket with yellow shoulder bands,
 *    a yellow badge and an earpiece; no cap, so not "de agent"), the thief (the stranger
 *    pulls a wallet out of a handbag on a bench), to steal (a hand takes a tin off a shop shelf, a red cross on it:
 *    a shelf, not a coat), to shout (Jada, mouth wide open, three big red jagged lines) and money
 *    back (a green banknote on an open hand, under a blue arrow that turns round and comes back:
 *    "het wisselgeld" is coins falling into a hand).
 */

/** A tin with a paper band: (x, y) is its top-left corner. */
function Tin({ x, y, w = 16, h = 22, color = PAL.red, shade = PAL.redShade }: { x: number; y: number; w?: number; h?: number; color?: string; shade?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill={color} />
      <rect x={x + w * 0.66} y={y} width={w * 0.34} height={h} rx="3" fill={shade} />
      <rect x={x} y={y + h * 0.32} width={w} height={h * 0.36} fill={PAL.paper} />
      <rect x={x + w * 0.66} y={y + h * 0.32} width={w * 0.34} height={h * 0.36} fill={PAL.paperShade} />
      <rect x={x} y={y} width={w} height="3" rx="1.5" fill={PAL.mist} />
    </g>
  );
}

/** A shelf board of a shop gondola seen from the front, with white price strips on its edge. */
function ShelfBoard({ x, y, w, strips = 3 }: { x: number; y: number; w: number; strips?: number }) {
  const gap = w / strips;
  return (
    <g>
      <rect x={x} y={y} width={w} height="9" rx="2" fill={PAL.steel} />
      <rect x={x} y={y} width={w} height="3" rx="1.5" fill={PAL.line} />
      {Array.from({ length: strips }, (_, i) => (
        <rect key={i} x={r1(x + gap * i + gap / 2 - 7)} y={y + 3.4} width="14" height="4.6" rx="1.2" fill={PAL.white} />
      ))}
    </g>
  );
}

/** A star-burst (an offer sign): `n` points round (cx, cy). */
function Burst({ cx, cy, r, n = 12, fill }: { cx: number; cy: number; r: number; n?: number; fill: string }) {
  const points = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i * Math.PI) / n - Math.PI / 2;
    const k = i % 2 === 0 ? r : r * 0.74;
    return `${r1(cx + Math.cos(a) * k)} ${r1(cy + Math.sin(a) * k)}`;
  }).join(' ');
  return <polygon points={points} fill={fill} stroke={fill} strokeWidth="2" strokeLinejoin="round" />;
}

/** Art laid over a bust, in the bust's own 120 x 140 box (the same place and scale as the Bust). */
function OnBust({ x, y, scale, children }: { x: number; y: number; scale: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${scale}) translate(-60 -134)`}>{children}</g>;
}

/** The guard's jacket: a step lighter than slate, so it also shows on the dark card. */
const GUARD = '#506170';

export default {
  /* ---------------------------------------------------------------------------------------
   * l.shophelp: helping a customer
   * ------------------------------------------------------------------------------------- */

  // "de aanbieding": the special offer — a pack of coffee on a shelf edge, a big red star-burst on it.
  'w.aanbieding': () => (
    <g>
      {/* The pack of coffee */}
      <path d="M20 40L24 28H60L64 40Z" fill={PAL.cardDark} />
      <Shade color="#4d2c17" opacity={1} at={[70, 64, 14, 40]}>
        <rect x="20" y="38" width="44" height="50" rx="3" fill={PAL.brown} />
      </Shade>
      <rect x="20" y="52" width="44" height="22" fill={PAL.card} />
      <ellipse cx="38" cy="63" rx="6" ry="8" fill={PAL.brown} transform="rotate(24 38 63)" />
      <path d="M36 57Q41 63 39 70" fill="none" stroke={PAL.card} strokeWidth="1.8" strokeLinecap="round" />
      <ShelfBoard x={10} y={88} w={100} />
      {/* The offer sign */}
      <Burst cx={80} cy={43} r={29} fill={PAL.redShade} />
      <Burst cx={80} cy={40} r={29} fill={PAL.red} />
      <Sparkle x={80} y={40} r={15} color={PAL.white} />
      <Shine d="M61 30Q65 21 73 17" width={3} opacity={0.45} />
    </g>
  ),

  // "de korting": the discount — a green tag with a percent sign (a slash and two rings), and an
  // arrow going down: you pay less. On the intro card the arrow goes down.
  // Once and slowly (the price goes down: it happens once).
  'w.korting': () => (
    <g>
      <path d="M44 28Q36 12 46 10Q54 9 52 20" fill="none" stroke={PAL.slate} strokeWidth="3" strokeLinecap="round" />
      <g transform="rotate(-8 44 60)">
        <path d="M18 36L44 14L70 36V98Q70 104 64 104H24Q18 104 18 98Z" fill={PAL.greenShade} transform="translate(0 4)" />
        <Shade color={PAL.greenShade} opacity={1} at={[76, 60, 14, 60]}>
          <path d="M18 36L44 14L70 36V98Q70 104 64 104H24Q18 104 18 98Z" fill={PAL.green} stroke={PAL.green} strokeWidth="2" strokeLinejoin="round" />
        </Shade>
        <circle cx="44" cy="29" r="5" fill={PAL.white} />
        {/* Percent: a shape, not a letter */}
        <path d="M56 50L32 90" stroke={PAL.white} strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="32" cy="56" r="6.5" fill="none" stroke={PAL.white} strokeWidth="5" />
        <circle cx="56" cy="84" r="6.5" fill="none" stroke={PAL.white} strokeWidth="5" />
      </g>
      <Move kind="from" dy={-24} once>
        <Arrow from={[94, 30]} to={[94, 100]} color={PAL.sky} width={10} head={16} />
      </Move>
    </g>
  ),

  // "uitverkocht": sold out — a shop shelf with nothing on it but the price strips, and a red cross.
  'w.uitverkocht': () => (
    <g>
      <Ground cx={60} cy={107} rx={48} ry={4} />
      <rect x="16" y="14" width="88" height="92" rx="3" fill={PAL.mist} />
      <rect x="92" y="14" width="12" height="92" rx="3" fill={PAL.line} opacity=".55" />
      <rect x="12" y="12" width="6" height="95" rx="2" fill={PAL.slate} />
      <rect x="102" y="12" width="6" height="95" rx="2" fill={PAL.slateDark} />
      <ShelfBoard x={14} y={38} w={92} />
      <ShelfBoard x={14} y={68} w={92} />
      <ShelfBoard x={14} y={97} w={92} />
      <Cross x={60} y={56} r={21} />
    </g>
  ),

  // "het magazijn": the stockroom — a doorway with its roller door rolled up; behind it racks with boxes.
  'w.magazijn': () => (
    <g>
      <Ground cx={60} cy={107} rx={52} ry={4} />
      {/* The wall and the dark room behind the doorway */}
      <Shade color={PAL.line} opacity={1} at={[112, 60, 12, 60]}>
        <rect x="10" y="12" width="100" height="95" rx="4" fill={PAL.mist} />
      </Shade>
      <rect x="22" y="22" width="76" height="85" fill={PAL.slate} />
      {/* Racks with boxes */}
      <rect x="35" y="56" width="20" height="16" rx="1.5" fill={PAL.card} />
      <rect x="58" y="60" width="24" height="12" rx="1.5" fill={PAL.cardShade} />
      <rect x="35" y="83" width="24" height="17" rx="1.5" fill={PAL.cardShade} />
      <rect x="62" y="80" width="20" height="20" rx="1.5" fill={PAL.card} />
      <rect x="28" y="48" width="5" height="59" fill={PAL.blue} />
      <rect x="86" y="48" width="5" height="59" fill={PAL.blueShade} />
      <rect x="28" y="72" width="63" height="5.5" rx="1.5" fill={PAL.orange} />
      <rect x="28" y="100" width="63" height="5.5" rx="1.5" fill={PAL.orange} />
      {/* The roller door, rolled up */}
      <rect x="22" y="22" width="76" height="20" fill={PAL.paper} />
      <path d="M22 28.5H98M22 35H98" stroke={PAL.line} strokeWidth="1.8" />
      <rect x="22" y="40" width="76" height="6" rx="1.5" fill={PAL.yellow} />
    </g>
  ),

  // "de tas": the bag — one purple shopping bag with two rope handles.
  'w.tas': () => (
    <g>
      <Ground cx={60} cy={106} rx={40} ry={4.5} />
      <path d="M52 40Q50 12 68 12Q86 12 86 40" fill="none" stroke={PAL.yellowShade} strokeWidth="5" strokeLinecap="round" />
      <path d="M26 46L38 38H98L86 46Z" fill={PAL.slateDark} />
      <path d="M86 46L98 38L100 98L88 105Z" fill={PAL.purpleShade} />
      <path d="M26 46H86L88 105H24Z" fill={PAL.purple} stroke={PAL.purple} strokeWidth="2" strokeLinejoin="round" />
      <path d="M38 48Q36 16 56 16Q76 16 74 48" fill="none" stroke={PAL.yellow} strokeWidth="5" strokeLinecap="round" />
      <circle cx="38" cy="50" r="3.4" fill={PAL.purpleShade} />
      <circle cx="74" cy="50" r="3.4" fill={PAL.purpleShade} />
      <Sparkle x={56} y={78} r={14} color={PAL.purpleLight} />
      <Shine d="M31 54L30 84" width={3.4} opacity={0.35} />
    </g>
  ),

  // "bestellen": to order — a finger taps the button on a phone that shows a box; an arrow goes
  // to the box that will come. On the intro card the finger taps, then the box comes out along the arrow.
  // Once and slowly (it is sent: it happens once).
  'w.bestellen': () => (
    <g>
      <rect x="10" y="12" width="52" height="94" rx="8" fill={PAL.slateDark} />
      <Shade color={PAL.slateDark} opacity={1} at={[66, 60, 8, 60]}>
        <rect x="10" y="10" width="52" height="94" rx="8" fill={PAL.slate} />
      </Shade>
      <rect x="15" y="18" width="42" height="76" rx="3" fill="#e3f5ff" />
      <Box x={22} y={36} w={22} h={18} depth={7} />
      <rect x="20" y="66" width="32" height="15" rx="7.5" fill={PAL.green} />
      <path d="M30 73.5L34.5 78L42 69.5" fill="none" stroke={PAL.white} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* The box that comes */}
      <Arrow from={[68, 40]} to={[82, 40]} color={PAL.sky} width={6} head={9} />
      <Move kind="then" dx={-20} once>
        <Box x={84} y={32} w={18} h={18} depth={6} />
      </Move>
      <Move kind="from" dx={10} dy={18}>
        {/* The index finger on the button, seen from the side (5 December 2026, pose "press") */}
        <Hand pose="press" x={52.2} y={107.8} rotate={-30} scale={0.82} skin={SKIN.jada} sleeve={[PAL.yellow, PAL.yellowShade]} mirror />
      </Move>
    </g>
  ),

  /* ---------------------------------------------------------------------------------------
   * l.shoptrouble: difficult moments
   * ------------------------------------------------------------------------------------- */

  // "de bedrijfsleider": the store manager (round 8, 5 December 2026) — Amina in the shop: shelves
  // with goods behind her, a small till to one side; she holds a clipboard with a list she checks,
  // and wears a yellow star badge on her chest (the one in charge). Before, a big yellow key: it
  // read as "the key" or "the caretaker".
  'w.bedrijfsleider': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The shop behind her: a shelf unit with goods, the till on the right */}
      <rect x="4" y="10" width="54" height="70" rx="2" fill={PAL.mist} />
      <ShelfBoard x={2} y={34} w={58} strips={2} />
      <ShelfBoard x={2} y={62} w={58} strips={2} />
      <Tin x={8} y={16} w={11} h={17} color={PAL.blue} shade={PAL.blueShade} />
      <Tin x={21} y={16} w={11} h={17} color={PAL.blue} shade={PAL.blueShade} />
      <Tin x={8} y={44} w={11} h={17} />
      <Tin x={21} y={44} w={11} h={17} />
      <rect x="88" y="52" width="28" height="24" rx="2" fill={PAL.slate} />
      <rect x="92" y="38" width="18" height="12" rx="1.6" fill={PAL.slateDark} stroke={PAL.steel} strokeWidth="1.6" />
      <rect x="95" y="41" width="12" height="6" rx="1" fill={PAL.lime} />
      {/* The clipboard she holds up, a list of tick boxes on it, her flat hand under it; her arm from
          the shoulder (6 December 2026) */}
      <Bust who="amina" x={52} y={122} scale={0.8} expr="pleased" reach={[{ side: 'r', pose: 'hold', x: 95, y: 117, rotate: -14, scale: 0.6, elbow: [97, 128], keep: true, hold: (
        <g transform="rotate(8 86 88)">
          <rect x="70" y="66" width="32" height="42" rx="2" fill={PAL.wood} />
          <rect x="73" y="70" width="26" height="35" rx="1" fill={PAL.white} />
          <rect x="79" y="64" width="14" height="6" rx="1.4" fill={PAL.steelDark} />
          <g fill={PAL.green}>
            <rect x="76" y="75" width="5" height="5" rx="1" />
            <rect x="76" y="84" width="5" height="5" rx="1" />
          </g>
          <rect x="76" y="93" width="5" height="5" rx="1" fill={PAL.paperShade} />
          <path d="M84 77.5H95M84 86.5H95M84 95.5H93" stroke={PAL.line} strokeWidth="2" />
        </g>
      ) }]} />
      <OnBust x={52} y={122} scale={0.8}>
        {/* The star badge on her chest */}
        <polygon points="40,104 43,110.5 50,111 44.6,115.4 46.4,122 40,118.2 33.6,122 35.4,115.4 30,111 37,110.5" fill={PAL.yellow} stroke={PAL.yellowShade} strokeWidth="1.4" />
      </OnBust>
    </g>
  ),

  // "de beveiliger": the security guard — Henk in a grey jacket with yellow shoulder bands, a
  // yellow badge and an earpiece (no cap: that is "de agent").
  'w.beveiliger': () => (
    <g>
      <Bust who="henk" x={60} y={119} scale={1} expr="neutral" />
      <OnBust x={60} y={119} scale={1}>
        <path d="M25 134L26.5 109Q28.5 96.5 42 93.5H50L60 108L70 93.5H78Q91.5 96.5 93.5 109L95 134Z" fill={GUARD} />
        <path d="M81 94.5Q91.5 97 93.5 109L95 134H84Z" fill={PAL.slate} />
        <path d="M60 108V134" stroke={PAL.slate} strokeWidth="2" />
        {/* Shoulder bands and the badge */}
        <path d="M29 103Q32 96.5 42 94.5L44 101Q36 102.5 33 108Z" fill={PAL.yellow} />
        <path d="M91 103Q88 96.5 78 94.5L76 101Q84 102.5 87 108Z" fill={PAL.yellowShade} />
        <path d="M66 110L74 106.5L82 110V119Q82 125 74 129Q66 125 66 119Z" fill={PAL.yellow} />
        <path d="M74 106.5L82 110V119Q82 125 74 129Z" fill={PAL.yellowShade} />
        {/* Earpiece: a bud in the ear and a curly wire down to the collar */}
        <circle cx="40.6" cy="66" r="3" fill={PAL.slateDark} />
        <path d="M40 68.6Q36.6 72 40 76Q44 80 40.6 84Q38 88 43 95" fill="none" stroke={PAL.line} strokeWidth="2.6" strokeLinecap="round" />
      </OnBust>
    </g>
  ),

  // "de dief": the thief (round 7, 5 December 2026) — the stranger in his dark jacket (a man
  // we do not know) reaches into a red handbag left on a bench and pulls out a brown wallet, motion
  // lines at his hand. His silhouette has a rim in PAL.steel (the figure drawn once more under itself
  // with a stroke), for the dark card. Before, a grey coat with a hand: no person, no deed.
  'w.dief': () => {
    const thief = <Figure who="stranger" x={79} y={105} s={0.98} step={0.35} left trui={JAS} emotion="serious" near={[[20, -57], [27.8, -48]]} far={[[-8, -58], [-6, -46]]} />;
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        <Ground cx={60} cy={105} rx={52} ry={4} />
        {/* The bench */}
        <rect x="10" y="74" width="52" height="6" rx="1" fill={PAL.wood} />
        <rect x="10" y="78" width="52" height="2.4" fill={PAL.woodShade} />
        <rect x="14" y="80" width="5" height="25" fill={PAL.woodShade} />
        <rect x="53" y="80" width="5" height="25" fill={PAL.woodShade} />
        {/* The handbag on it, open at the top, its handles */}
        <path d="M24 50Q24 40 32 40Q40 40 40 50" fill="none" stroke={PAL.redShade} strokeWidth="3" />
        <path d="M18 52H52L56 74H14Z" fill={PAL.red} />
        <path d="M44 52H52L56 74H46Z" fill={PAL.redShade} />
        <path d="M18 52H52L50 56H20Z" fill={PAL.redShade} />
        <Shine d="M20 60L18 70" color={PAL.redLight} width={2.4} opacity={0.8} />
        {/* The wallet, coming out of the bag in his hand */}
        <g transform="translate(3 11) rotate(-14 46 44)">
          <rect x="36" y="36" width="22" height="15" rx="2" fill={PAL.cardDark} />
          <rect x="36" y="36" width="22" height="5" rx="1.5" fill={PAL.brown} />
          <circle cx="54" cy="44" r="1.8" fill={PAL.brass} />
        </g>
        {/* The thief, his near hand in the bag */}
        <g stroke={PAL.steelDark} strokeWidth="1.2">{thief}</g>
        {thief}
        <Motion x={44} y={34} dir={-110} spread={60} n={3} len={8} gap={6} color={PAL.line} width={3} />
      </g>
    );
  },


  // "stelen": to steal (round 8, 5 December 2026) — in the shop the stranger in his dark
  // coat stands at the shelf and slides a red tin into the pocket on his trousers, his eyes to the side (is
  // anyone looking?); up in the corner a camera watches him. Before, a hand took a tin under a red cross:
  // it read as "do not touch".
  // On the intro card the tin slides down into the pocket, once and slowly (it happens once).
  'w.stelen': () => {
    const thief = <Figure who="stranger" x={70} y={112} s={1.04} step={0.15} left near={[[-12, -60], [-7.4, -51.6]]} trui={JAS} emotion="serious" gaze={[-1, 0]} far={[[-13.4, -61], [-7.6, -51]]} />;
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Ground cx={60} cy={105} rx={52} ry={4} />
        {/* The shelf unit with tins */}
        <rect x="4" y="16" width="44" height="89" rx="2" fill={PAL.mist} />
        <Tin x={8} y={26} w={11} h={17} color={PAL.blue} shade={PAL.blueShade} />
        <Tin x={21} y={26} w={11} h={17} color={PAL.blue} shade={PAL.blueShade} />
        <ShelfBoard x={2} y={43} w={48} strips={2} />
        <Tin x={8} y={56} w={11} h={17} />
        <ShelfBoard x={2} y={73} w={48} strips={2} />
        {/* The camera up in the corner, looking down at him */}
        <path d="M114 8V18H106" fill="none" stroke={PAL.steelDark} strokeWidth="3" />
        <g transform="rotate(32 100 20)">
          <rect x="86" y="14" width="22" height="11" rx="2" fill={PAL.slate} stroke={PAL.steel} strokeWidth="1.6" paintOrder="stroke" />
          <rect x="82" y="16" width="5" height="7" rx="1" fill={PAL.slateDark} />
        </g>
        <circle cx="103" cy="23" r="2" fill={PAL.red} />
        {/* The thief, rimmed for the dark card */}
        <g stroke={PAL.steelDark} strokeWidth="1.2">{thief}</g>
        {thief}
        {/* The tin going into his pocket, the pocket's flap over it */}
        <Move kind="from" dy={-16} once>
          <Tin x={72} y={55} w={13} h={18} />
          <Fingers x={78.5} y={57} s={0.5} skin={SKIN.henk} />
        </Move>
        <rect x="70" y="67" width="17" height="10" rx="1.6" fill={PAL.navy} stroke={PAL.navyRim} strokeWidth="1.6" paintOrder="stroke" />
      </g>
    );
  },

  // "schreeuwen": to shout — Jada with her mouth wide open; three big red jagged lines come out.
  // On the intro card the jagged lines shoot out from her mouth.
  'w.schreeuwen': () => (
    <g>
      <Bust who="jada" x={44.4} y={124} scale={0.74} emotion="angry" talk />
      <Move kind="from" dx={-18}>
      <g fill="none" stroke={PAL.red} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M66 64L78 50L82 60L98 40" />
        <path d="M68 80L84 74L86 84L106 78" />
        <path d="M72 94L86 96L84 105L102 108" />
      </g>
      </Move>
    </g>
  ),

  // "geld terug": money back — a banknote on an open hand, under an arrow that turns round and comes back.
  // On the intro card the banknote comes back down onto the open hand.
  // Once and slowly (it is handed back: it happens once).
  'w.geldterug': () => (
    <g>
      {/* The flat hand seen from the side, palm up (5 December 2026, pose "side") */}
      <Hand pose="side" x={8} y={101} rotate={90} scale={1.1} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} mirror />
      {/* The banknote, on the palm */}
      <Move kind="from" dx={36} dy={-44} once>
      <g transform="rotate(-8 44 79)">
        <rect x="18" y="69" width="52" height="26" rx="3" fill={PAL.greenShade} />
        <rect x="18" y="66" width="52" height="26" rx="3" fill={PAL.green} />
        <rect x="22" y="70" width="44" height="18" rx="2" fill="none" stroke={PAL.lime} strokeWidth="2" />
        <circle cx="44" cy="79" r="6" fill={PAL.lime} />
      </g>
      </Move>
      {/* The arrow that turns back */}
      <path d="M28 20H80Q102 20 102 42Q102 56 94 66" fill="none" stroke={PAL.sky} strokeWidth="8" strokeLinecap="round" />
      <polygon points="82 82 86 62 101 74" fill={PAL.sky} stroke={PAL.sky} strokeWidth="4" strokeLinejoin="round" />
    </g>
  ),
} as Record<string, () => JSX.Element>;
