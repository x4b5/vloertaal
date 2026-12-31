import type { JSX } from 'react';
import { Calendar, CurveArrow } from '../kitMeer';
import { Box, Ground, Hand, Move, PAL, PINCH, type Pt, r1, SKIN } from '../kit';
import { HardHat } from '../kitMeer';
import { Film } from '../film';
import { pose } from '../gang';

/**
 * Word pictures of "Straks en morgen" (u.future): plans and the rota. Five verbs and things of
 * working life, all still (none is a movement word: docs/tekenstijl.md "Beweging").
 */

/** A pack of coffee (a tall blue bag with a yellow label) standing with its bottom middle at (x, y). */
function CoffeePack({ x, y, w = 14, h = 26 }: { x: number; y: number; w?: number; h?: number }) {
  const l = x - w / 2;
  return (
    <g>
      <rect x={l} y={y - h} width={w} height={h} rx="1.4" fill={PAL.blue} />
      <rect x={l + w * 0.64} y={y - h} width={w * 0.36} height={h} rx="1" fill={PAL.blueShade} />
      {/* The folded top */}
      <rect x={l - 0.6} y={y - h - 2.4} width={w + 1.2} height="4" rx="1" fill={PAL.blueShade} />
      <rect x={l + 2} y={y - h * 0.62} width={w - 4} height={h * 0.3} rx="1" fill={PAL.yellowLight} />
    </g>
  );
}

/** An empty wooden pallet seen a little from above and from the right: the front's bottom left at (x, y), w wide. */
function Pallet({ x, y, w }: { x: number; y: number; w: number }) {
  const h = w * 0.24;
  const d = w * 0.34;
  const dx = d;
  const dy = -d * 0.62;
  const top = y - h;
  const pts = (p: Pt[]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');
  const boards = 4;
  const bw = w / (boards * 1.45);
  const gap = (w - boards * bw) / (boards - 1);
  return (
    <g strokeLinejoin="round">
      <polygon points={pts([[x + w, top], [x + w + dx, top + dy], [x + w + dx, y + dy], [x + w, y]])} fill={PAL.cardDark} />
      <polygon points={pts([[x, top], [x + w, top], [x + w + dx, top + dy], [x + dx, top + dy]])} fill={PAL.cardShade} />
      {Array.from({ length: boards }, (_, i) => {
        const a = x + i * (bw + gap);
        return <polygon key={i} points={pts([[a, top], [a + bw, top], [a + bw + dx, top + dy], [a + dx, top + dy]])} fill={PAL.cardLight} />;
      })}
      <rect x={x} y={top} width={w} height={h * 0.3} rx="1" fill={PAL.card} />
      <rect x={x} y={top + h * 0.28} width={w} height={h * 0.46} fill={PAL.brown} opacity=".85" />
      {[0, 0.5, 1].map((t) => (
        <rect key={t} x={x + t * (w - w * 0.16)} y={top + h * 0.26} width={w * 0.16} height={h * 0.5} rx="1" fill={PAL.card} />
      ))}
      <rect x={x} y={y - h * 0.3} width={w} height={h * 0.3} rx="1" fill={PAL.card} />
    </g>
  );
}

/** A name chip of the rota: a round token with a small person on it (no letters), centred on (x, y). */
function Chip({ x, y, r = 7, color, shade, skin }: { x: number; y: number; r?: number; color: string; shade: string; skin: string }) {
  const k = r / 7;
  return (
    <g>
      <circle cx={x} cy={y + 0.9 * k} r={r} fill={shade} />
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - 4.6 * k} ${y + 5.2 * k}Q${x} ${y - 1 * k} ${x + 4.6 * k} ${y + 5.2 * k}Z`} fill={shade} />
      <circle cx={x} cy={y - 1.8 * k} r={2.6 * k} fill={skin} />
    </g>
  );
}

/** The day cells of the rota board: 5 days (columns) × 3 people (rows). */
const RC = (c: number) => 16 + c * 18.2;
const RR = (r: number) => 34 + r * 19;
const RW = 16;
const RH = 16;

/** The week strip of the weekend shift: 7 day cells, Monday first. */
const WX = (i: number) => 11 + i * 13.6;
const WW = 11.8;

export default {
  // "aanvullen": to top up, to restock (fill up what has been used) — close up of one shop shelf
  // with a short row of the same coffee packs; a hand puts one more next to them on the half-empty board,
  // and the open carton of stock stands on the floor in front. (Not "vakken vullen", which is
  // Jada at the whole shop gondola.)
  // On the intro card the hand puts the next pack on the shelf.
  'w.aanvullen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Ground cx={38} cy={107} rx={30} ry={3.5} />
      {/* Back panel and the upright */}
      <rect x="8" y="12" width="104" height="60" rx="2" fill={PAL.mist} />
      <rect x="8" y="12" width="5" height="96" rx="1.5" fill={PAL.slate} />
      {/* The row on the shelf: three packs, the fourth going in, the rest of the board still empty */}
      {[24, 40, 56].map((px) => <CoffeePack key={px} x={px} y={66} />)}
      {/* The shelf board and its price strip */}
      <rect x="8" y="66" width="104" height="6" rx="1" fill={PAL.steel} />
      <rect x="8" y="71" width="104" height="5" rx="1" fill={PAL.steelDark} />
      <path d="M18 73.5H26M58 73.5H66" stroke={PAL.white} strokeWidth="1.8" />
      {/* The carton of stock on the floor in front of the shelf, open */}
      <Box x={12} y={88} w={38} h={18} depth={8} open tape={false} />
      <clipPath id="aanvul-doos"><path d="M-10 -10H140V130H58V88H-10Z" /></clipPath>
      {/* The hand with the pack, over the gap */}
      <Film ms={3400} draw={(t) => {
        // Out of the carton, over the row, onto the board
        const [dx, dy] = pose(t, [0, { p: [-40, 44] }], [0.1, { p: [-40, 44] }], [0.42, { p: [-34, -16] }], [0.78, { p: [0, -8] }], [1, { p: [0, 0] }]).p;
        return (
          <g clipPath={t < 0.36 ? 'url(#aanvul-doos)' : undefined}>
            <g transform={`translate(${r1(dx)} ${r1(dy)})`}>
              <CoffeePack x={73} y={62} />
              <Hand pose="rand" x={96} y={58} rotate={-80} scale={0.6} skin={SKIN.amina} sleeve={[PAL.green, PAL.greenShade]} arm={150} />
            </g>
          </g>
        );
      }} />
    </g>
  ),

  // "klaarzetten": to set out, to put ready (for the next job) — three empty pallets set out in a
  // neat row on the warehouse floor, each in its yellow floor bay, ready to be loaded. (No load and
  // no tick: "klaar" is the full pallet with the tick.)
  'w.klaarzetten': () => {
    const row: [number, number][] = [[54, 50], [32, 76], [10, 102]];
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {row.map(([x, y]) => {
          const w = 42;
          const d = w * 0.34;
          const m = 4;
          const fp: Pt[] = [[x - m, y + m * 0.6], [x + w + m, y + m * 0.6], [x + w + d + m, y - d * 0.62 - m * 0.6], [x + d - m, y - d * 0.62 - m * 0.6]];
          return (
            <g key={x}>
              <polygon points={fp.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ')} fill="none" stroke={PAL.yellow} strokeWidth="3" />
              <Pallet x={x} y={y} w={w} />
            </g>
          );
        })}
      </g>
    );
  },

  // "inplannen": to schedule (put someone on the rota) — the rota board, days across and people
  // down, each shift a name chip with a small person (no letters); a hand puts one more chip into
  // the empty, dashed day: that person is now on the rota.
  // On the intro card the hand puts the chip on its day.
  'w.inplannen': () => {
    const chips: [number, number, string, string, string][] = [
      [0, 0, PAL.orange, PAL.orangeShade, SKIN.bram[0]], [1, 0, PAL.orange, PAL.orangeShade, SKIN.bram[0]], [3, 0, PAL.orange, PAL.orangeShade, SKIN.bram[0]],
      [1, 1, PAL.green, PAL.greenShade, SKIN.amina[0]], [2, 1, PAL.green, PAL.greenShade, SKIN.amina[0]],
      [0, 2, PAL.blueLight, PAL.blue, SKIN.jada[0]], [2, 2, PAL.blueLight, PAL.blue, SKIN.jada[0]], [4, 2, PAL.blueLight, PAL.blue, SKIN.jada[0]],
    ];
    // The chip in the hand, just above its place (day 4, the second row)
    const target: Pt = [RC(3) + RW / 2, RR(1) + RH / 2];
    const pin: Pt = [target[0] + 2, target[1] - 3];
    const s = 0.78;
    const rot = -24;
    const a = (rot * Math.PI) / 180;
    const wrist: Pt = [pin[0] - s * (PINCH[0] * Math.cos(a) - PINCH[1] * Math.sin(a)), pin[1] - s * (PINCH[0] * Math.sin(a) + PINCH[1] * Math.cos(a))];
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {/* The board on the wall */}
        <rect x="8" y="16" width="104" height="82" rx="3" fill={PAL.paperShade} transform="translate(0 4)" />
        <rect x="8" y="16" width="104" height="82" rx="3" fill={PAL.white} />
        <path d="M8 19A3 3 0 0 1 11 16H109A3 3 0 0 1 112 19V28H8Z" fill={PAL.slate} />
        {[0, 1, 2, 3, 4].map((c) => <rect key={c} x={RC(c) + 4} y="20" width={RW - 8} height="4" rx="1" fill={PAL.white} opacity=".75" />)}
        {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}${c}`} x={RC(c)} y={RR(r)} width={RW} height={RH} rx="1.6" fill={PAL.paper} />
        )))}
        {chips.map(([c, r, col, sh, sk]) => <Chip key={`${c}${r}`} x={RC(c) + RW / 2} y={RR(r) + RH / 2} color={col} shade={sh} skin={sk} />)}
        {/* The empty day, where the chip goes */}
        <rect x={RC(3) + 0.8} y={RR(1) + 0.8} width={RW - 1.6} height={RH - 1.6} rx="1.4" fill={PAL.white} stroke={PAL.green} strokeWidth="1.8" strokeDasharray="3 2.2" />
        {/* The new chip in the hand */}
        <Move kind="from" dx={16} dy={26} once>
        <Chip x={pin[0]} y={pin[1]} r={7.6} color={PAL.green} shade={PAL.greenShade} skin={SKIN.amina[0]} />
        <Hand pose="pinch" x={wrist[0]} y={wrist[1]} rotate={rot} scale={s} skin={SKIN.henk} sleeve={[PAL.navyLight, PAL.navyShade]} arm={60} />
        </Move>
      </g>
    );
  },

  // "verzetten": to move (an appointment) to another time — the wall calendar: the appointment (a
  // red day with a small clock) was on an early day, now a dashed empty ring; a curved arrow carries
  // it to a later day. (Not "inplannen": no rota board, no people.)
  // On the intro card the appointment goes from the early day to the later one.
  'w.verzetten': () => {
    const cx = (c: number) => 31.5 + c * 19;
    const cy = (r: number) => 57 + r * 18;
    const from: Pt = [cx(0), cy(1)];
    const to: Pt = [cx(3), cy(1)];
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <Calendar x={14} y={22} w={92} h={84} mark={-1} />
        {/* Where it was: an empty dashed ring */}
        <circle cx={from[0]} cy={from[1]} r="8.4" fill={PAL.white} stroke={PAL.red} strokeWidth="2" strokeDasharray="3.2 2.4" />
        {/* Where it is now: the red day with a small clock */}
        <Move kind="slow" dx={from[0] - to[0]} once>
        <circle cx={to[0]} cy={to[1]} r="8.8" fill={PAL.red} />
        <circle cx={to[0]} cy={to[1]} r="5.6" fill={PAL.white} />
        <path d={`M${to[0]} ${to[1] - 3.6}V${to[1]}H${to[0] + 2.8}`} fill="none" stroke={PAL.ink} strokeWidth="1.6" />
        </Move>
        <CurveArrow from={[from[0] + 2, from[1] - 10]} to={[to[0] - 3, to[1] - 11]} bend={26} color={PAL.sky} width={5.4} head={10} />
      </g>
    );
  },

  // "de weekenddienst": the weekend shift — the week strip of the time words: the five working days
  // empty, Saturday and Sunday filled in orange, and under them the hard hat: on those two days you
  // work. (Not "het weekend": no sun and no Bram laughing, free.)
  'w.weekenddienst': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The calendar sheet: white paper, a red top band and two rings */}
      <rect x="6" y="18" width="108" height="46" rx="5" fill={PAL.paperShade} />
      <rect x="6" y="14" width="108" height="46" rx="5" fill={PAL.white} />
      <path d="M6 19A5 5 0 0 1 11 14H109A5 5 0 0 1 114 19V26H6Z" fill={PAL.red} />
      <path d="M82 14H109A5 5 0 0 1 114 19V26H82Z" fill={PAL.redShade} opacity=".6" />
      <rect x="28" y="8" width="6" height="13" rx="1.6" fill={PAL.slate} />
      <rect x="86" y="8" width="6" height="13" rx="1.6" fill={PAL.slate} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={WX(i)} y="31" width={WW} height="24" rx="1.6" fill={PAL.mist} />)}
      {[5, 6].map((i) => (
        <g key={i}>
          <rect x={WX(i)} y="31" width={WW} height="24" rx="1.6" fill={PAL.orangeShade} />
          <rect x={WX(i)} y="31" width={WW} height="21" rx="1.6" fill={PAL.orange} />
        </g>
      ))}
      {/* The bracket from the two days down to the hat */}
      <path d={`M${WX(5) + 1} 66V70H${WX(6) + WW - 1}V66M${(WX(5) + WX(6) + WW) / 2} 70V74`} fill="none" stroke={PAL.orange} strokeWidth="3" />
      <Ground cx={(WX(5) + WX(6) + WW) / 2 - 6} cy={106} rx={32} ry={3.5} />
      <HardHat x={(WX(5) + WX(6) + WW) / 2 - 6} y={101} s={0.56} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
