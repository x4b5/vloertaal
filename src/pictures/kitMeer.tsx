/**
 * The part of the picture kit that only the word pictures use: boxes, bubbles, arrows, clocks, marks. Apart from
 * ./kit, which the app needs at the start (the figures), so the start stays small.
 */
import type { ReactNode } from 'react';
import { Move, PAL, Shade, Shine, r1, type Pt } from './kit';

/** The shadow of a thing on the ground (`d` its footprint), soft at its edge: dark under the thing, gone a little further out. */
export function Slag({ d }: { d: string }) {
  return (
    <g fill="#1c2a33" stroke="#1c2a33" strokeLinejoin="round">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((w) => (
        <path key={w} d={d} strokeWidth={w} opacity="0.03" />
      ))}
    </g>
  );
}

/** Three "talking" dots for inside a bubble, centred on (cx, cy). */
export function Dots({ cx = 49, cy = 37, color = PAL.line, gap = 13, r = 4.5 }: { cx?: number; cy?: number; color?: string; gap?: number; r?: number }) {
  return (
    <g fill={color}>
      <circle cx={cx - gap} cy={cy} r={r} />
      <circle cx={cx} cy={cy} r={r} />
      <circle cx={cx + gap} cy={cy} r={r} />
    </g>
  );
}

/**
 * An arrow as one shape along a quadratic curve: the shaft starts slim and widens to the head, and the head has
 * swept back corners. No thick bar with a triangle on it (drawing review, 25 December 2026).
 */
function pijl(from: Pt, c: Pt, to: Pt, width: number, head: number, n: number): string {
  const l = Math.hypot(to[0] - c[0], to[1] - c[1]) || 1;
  const [ux, uy] = [(to[0] - c[0]) / l, (to[1] - c[1]) / l];
  const hoek = (terug: number, opzij: number): Pt => [to[0] - ux * terug - uy * opzij, to[1] - uy * terug + ux * opzij];
  const eind = hoek(head * 0.86, 0);
  const kanten: [Pt[], Pt[]] = [[], []];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * from[0] + 2 * t * (1 - t) * c[0] + t * t * eind[0];
    const y = (1 - t) ** 2 * from[1] + 2 * t * (1 - t) * c[1] + t * t * eind[1];
    const [dx, dy] = [(1 - t) * (c[0] - from[0]) + t * (eind[0] - c[0]), (1 - t) * (c[1] - from[1]) + t * (eind[1] - c[1])];
    const m = Math.hypot(dx, dy) || 1;
    const h = width * (0.24 + 0.16 * t);
    kanten[0].push([x - (dy / m) * h, y + (dx / m) * h]);
    kanten[1].unshift([x + (dy / m) * h, y - (dx / m) * h]);
  }
  const hart = hoek(head, 0);
  const vleugel = (z: number): Pt => [hart[0] - ux * head * 0.12 - uy * head * 0.78 * z, hart[1] - uy * head * 0.12 + ux * head * 0.78 * z];
  return `M${[...kanten[0], vleugel(1), to, vleugel(-1), ...kanten[1]].map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}Z`;
}

/** A straight arrow from `from` to `to` (the point of the head). */
export function Arrow({ from, to, color = PAL.sky, width = 9, head = 14 }: { from: Pt; to: Pt; color?: string; width?: number; head?: number }) {
  return <path d={pijl(from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], to, width, head, 1)} fill={color} stroke={color} strokeWidth="2" strokeLinejoin="round" />;
}

/** A curved arrow: a quadratic curve bent `bend` units to the left of the travel direction. */
export function CurveArrow({ from, to, bend = 20, color = PAL.sky, width = 8, head = 13 }: {
  from: Pt; to: Pt; bend?: number; color?: string; width?: number; head?: number;
}) {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const c: Pt = [(from[0] + to[0]) / 2 + ((to[1] - from[1]) / len) * bend, (from[1] + to[1]) / 2 - ((to[0] - from[0]) / len) * bend];
  return <path d={pijl(from, c, to, width, head, 12)} fill={color} stroke={color} strokeWidth="2" strokeLinejoin="round" />;
}

/** The sheet of a wall calendar: a spiral along the top, a coloured band, the grid of days, the months behind it. */
export function KalenderBlad({ x, y, w, h, kop = 20, header = PAL.red, cols = 7, rows = 5 }: { x: number; y: number; w: number; h: number; kop?: number; header?: string; cols?: number; rows?: number }) {
  const n = Math.round(w / 7.5);
  const [l, t, b, d] = [x + 4, y + kop + 3, w - 8, h - kop - 6];
  const grid = [
    ...Array.from({ length: cols + 1 }, (_, i) => `M${r1(l + (b * i) / cols)} ${r1(t)}v${r1(d)}`),
    ...Array.from({ length: rows + 1 }, (_, i) => `M${l} ${r1(t + (d * i) / rows)}h${b}`),
  ];
  return (
    <g>
      <path d={`M${x + 1} ${y + 2}H${x + w + 1.2}V${y + h + 2.2}H${x + 1}Z`} fill={PAL.steel} data-dik="1.2" />
      <path d={`M${x} ${y + 1}H${x + w + 0.4}V${y + h + 1}H${x}Z`} fill={PAL.mist} />
      <rect x={x} y={y} width={w} height={h} fill={PAL.white} />
      <rect x={x} y={y} width={w} height={kop} fill={header} />
      <path d={`M${x + w * 0.36} ${y + kop * 0.62}h${w * 0.28}`} stroke={PAL.white} strokeWidth={kop * 0.2} />
      {cols > 0 && <path d={grid.join('')} stroke={PAL.mist} strokeWidth=".8" />}
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${r1(x + (w * (i + 0.5)) / n)} ${y + 3.4}v-4.4q0 -2.4 1.7 -1.8q1 .6 .7 2.6`} fill="none" stroke={PAL.slate} strokeWidth="1.3" />
      ))}
    </g>
  );
}

/** A wall-calendar page: red header with rings, a grid of days, one day ringed. */
export function Calendar({ x = 24, y = 22, w = 72, h = 76, mark = 9, header = PAL.red }: {
  x?: number; y?: number; w?: number; h?: number;
  /** Which cell (0-11) is marked; -1 for none. */
  mark?: number;
  header?: string;
}) {
  const cw = (w - 16) / 4;
  const ch = (h - 30) / 3;
  return (
    <g>
      <KalenderBlad x={x} y={y} w={w} h={h} header={header} cols={4} rows={3} />
      {Array.from({ length: 12 }, (_, i) => {
        const cx = x + 4 + ((w - 8) / 4) * ((i % 4) + 0.5);
        const cy = y + 23 + ((h - 26) / 3) * (Math.floor(i / 4) + 0.5);
        return i === mark ? (
          <circle key={i} cx={cx} cy={cy} r={Math.min(cw, ch) * 0.46} fill={header} />
        ) : (
          null
        );
      })}
    </g>
  );
}

export function Tick({ x = 60, y = 60, r = 30, color = PAL.blue, shade = PAL.blueShade }: { x?: number; y?: number; r?: number; color?: string; shade?: string }) {
  return (
    <g>
      <circle cx={x} cy={y + r * 0.1} r={r} fill={shade} />
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - r * 0.42} ${y + r * 0.02}L${x - r * 0.1} ${y + r * 0.34}L${x + r * 0.46} ${y - r * 0.3}`} fill="none" stroke={PAL.white} strokeWidth={r * 0.24} strokeLinecap="round" strokeLinejoin="round" />
      <Shine d={`M${x - r * 0.66} ${y - r * 0.32}A${r * 0.74} ${r * 0.74} 0 0 1 ${x - r * 0.28} ${y - r * 0.68}`} width={r * 0.12} opacity={0.45} />
    </g>
  );
}

export function Cross({ x = 60, y = 60, r = 30, color = PAL.slate, shade = PAL.slateDark }: { x?: number; y?: number; r?: number; color?: string; shade?: string }) {
  const k = r * 0.34;
  return (
    <g>
      <circle cx={x} cy={y + r * 0.1} r={r} fill={shade} />
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={`M${x - k} ${y - k}L${x + k} ${y + k}M${x + k} ${y - k}L${x - k} ${y + k}`} stroke={PAL.white} strokeWidth={r * 0.24} strokeLinecap="round" />
      <Shine d={`M${x - r * 0.66} ${y - r * 0.32}A${r * 0.74} ${r * 0.74} 0 0 1 ${x - r * 0.28} ${y - r * 0.68}`} width={r * 0.12} opacity={0.45} />
    </g>
  );
}

/** An exclamation mark drawn as a shape, centred on (x, y), `size` tall. */
export function ExclaimMark({ x = 60, y = 60, size = 40, color = PAL.red }: { x?: number; y?: number; size?: number; color?: string }) {
  const s = size / 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -17V4" stroke={color} strokeWidth="8" strokeLinecap="round" />
      <circle cx="0" cy="15" r="4.6" fill={color} />
    </g>
  );
}

/** A wall-calendar page with a 4 x 3 grid of days; `cell(i, cx, cy, r)` may draw a cell itself.
 *  The one of "morgen", "vandaag" and "tot morgen": the same calendar wherever a day is meant. */
export function CalPage({ x = 14, y = 22, w = 92, h = 80, cell }: {
  x?: number; y?: number; w?: number; h?: number;
  cell?: (i: number, cx: number, cy: number, r: number) => ReactNode | null;
}) {
  const cw = (w - 14) / 4;
  const ch = (h - 32) / 3;
  const r = Math.min(cw, ch) * 0.5;
  return (
    <g>
      <KalenderBlad x={x} y={y} w={w} h={h} kop={22} cols={4} rows={3} />
      {Array.from({ length: 12 }, (_, i) => {
        const cx = x + 4 + ((w - 8) / 4) * ((i % 4) + 0.5);
        const cy = y + 25 + ((h - 28) / 3) * (Math.floor(i / 4) + 0.5);
        const own = cell?.(i, cx, cy, r);
        return own ? <g key={i}>{own}</g> : null;
      })}
    </g>
  );
}

const HAT: Record<'yellow' | 'white', [string, string, string, string]> = {
  // [shell, shade side and ribs, centre ridge, highlight]
  yellow: [PAL.yellow, PAL.yellowShade, PAL.yellowLight, PAL.yellowShine],
  white: [PAL.paper, PAL.mist, PAL.white, PAL.white],
};

/**
 * Speech bubble: a box with small rounded corners (style B: radius 4 at most, never a pill), a tail
 * and a darker "depth" edge underneath. Put dots, a mark, a hand or an icon inside as `children`.
 */
export function Bubble({ x = 14, y = 14, w = 70, h = 46, tail = 'left', naar, zak = 0, fill = '#e3f5ff', depth = PAL.ice, children }: {
  x?: number; y?: number; w?: number; h?: number;
  tail?: 'left' | 'right' | 'none';
  /** The tail bends to the one who speaks: the mouth it points at and where it leaves the lower edge (clear of a hat's rim). */
  naar?: [number, number, number];
  /** The bubble with all in it this much lower: close above the head of who speaks. */
  zak?: number;
  /** Light tint by default, so the bubble also shows on a white card. */
  fill?: string; depth?: string;
  children?: ReactNode;
}) {
  const r = Math.min(4, h / 4);
  const tx = tail === 'left' ? x + w * 0.26 : x + w * 0.74;
  const tip = tail === 'left' ? tx - 7 : tx + 7;
  // A short tail (25 December 2026, the owner: "niet mooi als die zo lang is"): it points at the mouth, it does not go there
  const [mx, mondY, bx] = naar ? [naar[0], naar[1] - zak, naar[2]] : [0, 0, 0];
  const b = Math.min(4.6, w * 0.12);
  // A mouth beside the bubble: the tail leaves the side
  const kant = naar && mondY < y + h ? (mx < x ? x : x + w) : undefined;
  const my = Math.min(Math.max(mondY, y + r + 5), y + h - r - 5);
  const [vx, vy] = kant === undefined ? [bx, y + h] : [kant, my];
  // Never flat along the edge: the tail goes down at least as much as it goes aside
  const [zx, zy] = [mx - vx, kant === undefined ? Math.max(mondY - vy, Math.abs(mx - vx)) : mondY - vy];
  const ver = Math.hypot(zx, zy) || 1;
  const punt = Math.min(11, ver - 1) / ver;
  const [px, py] = [vx + zx * punt, vy + zy * punt];
  const zij = kant === undefined ? '' : px < x ? `V${r1(my + b)}L${r1(px)} ${r1(py)}L${x} ${r1(my - b)}` : `V${r1(my - b)}L${r1(px)} ${r1(py)}L${x + w} ${r1(my + b)}`;
  const bottom = tail === 'none' || kant !== undefined ? ''
    : naar ? `H${r1(bx + b)}Q${r1(bx + b * 0.5)} ${r1(vy + (py - vy) * 0.5)} ${r1(px)} ${r1(py)}Q${r1(bx - b * 0.6)} ${r1(vy + (py - vy) * 0.6)} ${r1(bx - b)} ${y + h}`
      : `H${r1(tx + 7)}L${r1(tip)} ${y + h + 10}L${r1(tx - 5)} ${y + h}`;
  const d = `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}${kant === x + w ? zij : ''}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}` +
    `${bottom}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}${kant === x ? zij : ''}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
  return (
    <g strokeLinejoin="round" transform={zak ? `translate(0 ${zak})` : undefined}>
      <path d={d} fill={depth} stroke={depth} strokeWidth="1.2" transform="translate(0 3)" />
      <path d={d} fill={fill} stroke={fill} strokeWidth="1.2" />
      {children}
    </g>
  );
}

/**
 * A clock face. `hour` (0-12, fractions allowed) and `minute` set the hands; `bells` turns it
 * into an alarm clock with two bells and feet. `face` is drawn on the dial, under the hands. With
 * `ran` (minutes), the hands run on the intro card from `ran` minutes earlier to the time (Move).
 * Style B: a slim case round a big dial, twelve hour marks (only the four main ones on a small
 * clock) and tapered hands, like a real wall clock.
 */
export function Clock({ cx = 60, cy = 60, r = 36, hour = 10, minute = 10, rim = '#4d5a63', rimShade = '#1d262c', bells = false, face, ran }: {
  cx?: number; cy?: number; r?: number; hour?: number; minute?: number; rim?: string; rimShade?: string; bells?: boolean; face?: ReactNode; ran?: number;
}) {
  /** A tapered hand from the centre, `len` long, `w` wide at the hub (a little tail behind it). */
  const hand = (turns: number, len: number, w: number) => {
    const a = turns * 2 * Math.PI - Math.PI / 2;
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    const tail = w * 1.2;
    const p = (along: number, side: number) => `${r1(cx + ux * along - uy * side)} ${r1(cy + uy * along + ux * side)}`;
    return `M${p(-tail, -w / 2)}L${p(len, -w * 0.22)}L${p(len, w * 0.22)}L${p(-tail, w / 2)}Z`;
  };
  const n = r >= 20 ? 12 : 4;
  const marks = Array.from({ length: n }, (_, i) => {
    const main = n === 4 || i % 3 === 0;
    const a = (i / n) * 2 * Math.PI;
    const r0 = r * (main ? 0.7 : 0.76);
    return { d: `M${r1(cx + Math.cos(a) * r0)} ${r1(cy + Math.sin(a) * r0)}L${r1(cx + Math.cos(a) * r * 0.83)} ${r1(cy + Math.sin(a) * r * 0.83)}`, main };
  });
  return (
    <g>
      {bells && (
        <>
          <path d={`M${cx - r * 0.55} ${cy + r * 0.8}L${cx - r * 0.8} ${cy + r * 1.08}M${cx + r * 0.55} ${cy + r * 0.8}L${cx + r * 0.8} ${cy + r * 1.08}`} stroke={rimShade} strokeWidth={r * 0.12} strokeLinecap="round" />
          <path d={`M${cx - r * 1.05} ${cy - r * 0.55}A${r * 0.42} ${r * 0.42} 0 0 1 ${cx - r * 0.5} ${cy - r * 1.02}Z`} fill={rim} transform={`rotate(-8 ${cx} ${cy})`} />
          <path d={`M${cx + r * 0.5} ${cy - r * 1.02}A${r * 0.42} ${r * 0.42} 0 0 1 ${cx + r * 1.05} ${cy - r * 0.55}Z`} fill={rimShade} transform={`rotate(8 ${cx} ${cy})`} />
          <rect x={cx - 3} y={cy - r - 7} width="6" height="8" rx="1" fill={rimShade} />
        </>
      )}
      <Shade color={rimShade} opacity={1} at={[cx + r * 1.25, cy, r * 0.6, r * 1.4]}>
        <circle cx={cx} cy={cy} r={r} fill={rim} />
      </Shade>
      {/* The bevel of the rim, lit at the top left; the dial lies a little deeper, in its shade */}
      <circle cx={cx} cy={cy} r={r * 0.96} fill="none" stroke="#fff" strokeWidth={r * 0.025} opacity=".4" />
      <circle cx={cx} cy={cy} r={r * 0.91} fill={rimShade} />
      <Shade color={PAL.paperShade} opacity={1} at={[cx + r * 1.12, cy, r * 0.55, r * 1.2]}>
        <circle cx={cx} cy={cy} r={r * 0.89} fill="#fdfcf8" />
      </Shade>
      <path d={`M${r1(cx - r * 0.89)} ${r1(cy)}A${r1(r * 0.89)} ${r1(r * 0.89)} 0 0 1 ${r1(cx + r * 0.63)} ${r1(cy - r * 0.63)}A${r1(r * 0.98)} ${r1(r * 0.98)} 0 0 0 ${r1(cx - r * 0.89)} ${r1(cy)}Z`} fill={PAL.slateDark} opacity=".22" />
      {r >= 26 && <circle className="pic-fine" cx={cx} cy={cy} r={r1(r * 0.81)} fill="none" stroke={PAL.steel} strokeWidth={r1(r * 0.045)} strokeDasharray={`.7 ${((r1(r * 0.81) * Math.PI * 2) / 60 - 0.7).toFixed(3)}`} strokeDashoffset=".35" />}
      {face}
      <path d={marks.filter((m) => m.main).map((m) => m.d).join('')} stroke={PAL.steelDark} strokeWidth={Math.max(2, r * 0.062)} />
      {marks.some((m) => !m.main) && <path d={marks.filter((m) => !m.main).map((m) => m.d).join('')} stroke={PAL.line} strokeWidth={Math.max(1.2, r * 0.04)} />}
      {[
        [((hour % 12) + minute / 60) / 12, r * 0.48, Math.max(3, r * 0.115), (ran ?? 0) / 2],
        [minute / 60, r * 0.74, Math.max(2.4, r * 0.08), (ran ?? 0) * 6],
      ].map(([turns, len, width, back], i) => {
        const path = <path key={i} d={hand(turns, len, width)} fill={PAL.ink} stroke={PAL.ink} strokeWidth=".6" strokeLinejoin="round" />;
        return ran ? <Move key={i} kind="turn" turn={-back} at={[cx, cy]}>{path}</Move> : path;
      })}
      <circle cx={cx} cy={cy} r={Math.max(2, r * 0.075)} fill={PAL.ink} />
      <circle cx={cx - r * 0.012} cy={cy - r * 0.012} r={Math.max(0.9, r * 0.035)} fill={PAL.steel} />
      <Shine d={`M${cx - r * 0.74} ${cy - r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 1 ${cx - r * 0.3} ${cy - r * 0.74}`} width={Math.max(1.8, r * 0.05)} opacity={0.4} />
    </g>
  );
}

/**
 * A hard hat seen from the front and a little from below: a shell with a raised centre ridge, two
 * side ribs and vents, a brim with a rain gutter, and under it the harness with its ratchet knob
 * (what makes it a helmet and not a cap). About 94 wide at s = 1; (x, y) is the middle of the brim.
 * `strap` adds the chin strap with its buckle; `worn` leaves out harness and strap (a head is in it).
 */
export function HardHat({ x = 60, y = 78, s = 1, rotate = 0, strap = false, worn = false, color = 'yellow' }: {
  x?: number; y?: number; s?: number; rotate?: number; strap?: boolean; worn?: boolean; color?: 'yellow' | 'white';
}) {
  const [base, shade, light, shine] = HAT[color];
  const fine = s >= 0.4;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})${rotate ? ` rotate(${rotate})` : ''} scale(${s}) translate(-60 -78)`}>
      {strap && !worn && (
        <>
          <path d="M34 80Q37 99 60 99Q83 99 86 80" fill="none" stroke={PAL.steel} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="69" y="95" width="7" height="6" rx="1.2" fill={PAL.steel} />
        </>
      )}
      {!worn && (
        <>
          {/* The harness (sweatband) under the brim, and the ratchet knob at the back */}
          <path d="M29 79Q60 86 91 79L89.5 86Q60 92 30.5 86Z" fill={PAL.coatShade} />
          {fine && <circle cx="91" cy="86" r="5.6" fill={PAL.coat} />}
          {fine && <circle cx="91" cy="86" r="2.2" fill={PAL.mist} />}
        </>
      )}
      {/* Shell, shade side, raised centre ridge */}
      <path d="M22 74C22 50 31 32 60 30C89 32 98 50 98 74Z" fill={base} />
      <path d="M76 33.4C91 39 98 52 98 74H82C83 58 81 44 76 33.4Z" fill={shade} />
      <path d="M55.5 30.3Q60 29.6 64.5 30.3V74H55.5Z" fill={light} />
      {fine && (
        <g fill="none" stroke={shade} strokeLinecap="round">
          <path d="M55.5 31V74M64.5 31V74" strokeWidth="1.3" />
          <path d="M46.5 33.5Q40.5 50 40.5 74M73.5 33.5Q79.5 50 79.5 74" strokeWidth="1.4" />
        </g>
      )}
      {fine && (
        <g fill={shade}>
          {/* Vents, and the slot for ear defenders */}
          <rect x="46.5" y="41" width="4" height="10" rx="1.4" transform="rotate(14 48.5 49)" />
          <rect x="69.5" y="41" width="4" height="10" rx="1.4" transform="rotate(-14 71.5 49)" />
          <rect x="25.5" y="66" width="7" height="4.2" rx="1" />
        </g>
      )}
      <Shine d="M30 62Q31 47 42 39" color={shine} width={3.4} opacity={0.95} />
      {/* The brim, its shaded right end and its underside */}
      <path d="M14 73.5Q60 69.5 106 73.5Q108 74.5 107 76.5L102 79Q60 85.5 18 79L13 76.5Q12 74.5 14 73.5Z" fill={base} />
      <path d="M82 72.3Q95 72.8 106 73.5Q108 74.5 107 76.5L102 79Q92 81.2 82 82Z" fill={shade} />
      <path d="M18 79Q60 85.5 102 79L100 81.5Q60 88 20 81.5Z" fill={shade} />
      {fine && <path d="M16 75Q60 71.2 104 75" fill="none" stroke={light} strokeWidth="1.3" strokeLinecap="round" />}
    </g>
  );
}
