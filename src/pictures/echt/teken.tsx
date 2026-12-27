import { cloneElement, type JSX, type ReactNode } from 'react';
import { allMatches } from '../../lib/matches';

/**
 * Drawings in the realistic style "Echt licht" (docs/tekenstijl.md): real proportions, light from the top
 * left as soft gradients, the material you can recognise (steel, wood, leather, glass), no outline.
 *
 * A drawing is a function that puts shapes on a `Teken`, in a box of 480 x 480 (four times the 120 box
 * of the other pictures, so there are few decimals). `teken` makes the picture of it, once.
 */

/** Light, colour, shade: `[offset, colour, opacity?]`. */
export type Stop = [number, string, number?];
export interface Opt {
  /** Opacity. */
  o?: number;
  /** Transform. */
  t?: string;
  dash?: string;
  cap?: 'round' | 'butt';
  stroke?: string;
  sw?: number;
}
export type Pt = [number, number];
/** A place on a flat plane seen in perspective: (0..1, 0..1) to the card. */
export type Plane = (u: number, v: number) => Pt;

export const r1 = (v: number): number => Math.round(v * 10) / 10;
/** A place as text in a path. */
export const at = (p: Pt): string => `${r1(p[0])} ${r1(p[1])}`;

/** A colour a step toward white (k > 0) or toward a dark blue (k < 0): the light and the shade of a material. */
export function tint(hex: string, k: number): string {
  const to = k > 0 ? [255, 250, 238] : [16, 18, 38];
  const a = Math.abs(k);
  return `#${[1, 3, 5]
    .map((i, j) =>
      Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - a) + to[j] * a)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

/** The plane with its corners top left, top right, bottom right and bottom left at these places. */
export function plane([x0, y0]: Pt, [x1, y1]: Pt, [x2, y2]: Pt, [x3, y3]: Pt): Plane {
  const [dx1, dx2, dy1, dy2] = [x1 - x2, x3 - x2, y1 - y2, y3 - y2];
  const [sx, sy, det] = [x0 - x1 + x2 - x3, y0 - y1 + y2 - y3, dx1 * dy2 - dx2 * dy1];
  const g = (sx * dy2 - dx2 * sy) / det;
  const h = (dx1 * sy - sx * dy1) / det;
  return (u, v) => {
    const w = g * u + h * v + 1;
    return [((x1 - x0 + g * x1) * u + (x3 - x0 + h * x3) * v + x0) / w, ((y1 - y0 + g * y1) * u + (y3 - y0 + h * y3) * v + y0) / w];
  };
}

/** A rectangle on a plane, with corners of `ru` by `rv`. */
export function vak(m: Plane, u0: number, v0: number, u1: number, v1: number, ru = 0, rv = ru): string {
  const p = (u: number, v: number) => at(m(u, v));
  if (!ru) return `M${p(u0, v0)}L${p(u1, v0)}L${p(u1, v1)}L${p(u0, v1)}Z`;
  return `M${p(u0 + ru, v0)}L${p(u1 - ru, v0)}Q${p(u1, v0)} ${p(u1, v0 + rv)}L${p(u1, v1 - rv)}Q${p(u1, v1)} ${p(u1 - ru, v1)}L${p(u0 + ru, v1)}Q${p(u0, v1)} ${p(u0, v1 - rv)}L${p(u0, v0 + rv)}Q${p(u0, v0)} ${p(u0 + ru, v0)}Z`;
}

/** An ellipse (or a part of one) on a plane. */
export function rond(m: Plane, cu: number, cv: number, ru: number, rv: number, n = 24, from = 0, to = 2 * Math.PI): string {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = from + ((to - from) * i) / n;
    d += (i ? 'L' : 'M') + at(m(cu + ru * Math.cos(a), cv + rv * Math.sin(a)));
  }
  return `${d}Z`;
}

/** A rectangle with round corners. */
export const blok = (x: number, y: number, w: number, h: number, r = 0): string =>
  r
    ? `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`
    : `M${x} ${y}H${x + w}V${y + h}H${x}Z`;

/** Every place in a path through a map: absolute M, L, H, V, C, Q and Z only. */
export function overVlak(d: string, m: Plane): string {
  let [x, y] = [0, 0];
  return d.replace(/([MLHVCQZ])([^MLHVCQZ]*)/g, (_, c: string, rest: string) => {
    if (c === 'Z') return 'Z';
    const n = (rest.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
    if (c === 'H') return n.map((v) => `L${at(m((x = v), y))}`).join('');
    if (c === 'V') return n.map((v) => `L${at(m(x, (y = v)))}`).join('');
    const q: string[] = [];
    for (let i = 0; i < n.length; i += 2) q.push(at(m((x = n[i]), (y = n[i + 1]))));
    return c + q.join(' ');
  });
}
/** What the map does around one place, as an SVG matrix: for text and round gradients. */
export function daar(m: Plane, x: number, y: number, e = 6): string {
  const [a, b, c] = [m(x, y), m(x + e, y), m(x, y + e)];
  return `matrix(${[(b[0] - a[0]) / e, (b[1] - a[1]) / e, (c[0] - a[0]) / e, (c[1] - a[1]) / e].map((v) => Math.round(v * 1000) / 1000).join(' ')} ${at(a)})`;
}
/** The transforms `translate`, `rotate` and `scale` as a map. */
function draai(t: string): Plane {
  const stap = allMatches(t, /(\w+)\(([^)]*)\)/g).map(([, f, a]) => ({ f, n: a.split(/[\s,]+/).map(Number) }));
  return (x, y) => {
    let p: Pt = [x, y];
    for (const { f, n } of [...stap].reverse()) {
      if (f === 'translate') p = [p[0] + n[0], p[1] + (n[1] ?? 0)];
      else if (f === 'scale') p = [p[0] * n[0], p[1] * (n[1] ?? n[0])];
      else {
        const [a, cx, cy] = [(n[0] * Math.PI) / 180, n[1] ?? 0, n[2] ?? 0];
        const [dx, dy] = [p[0] - cx, p[1] - cy];
        p = [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
      }
    }
    return p;
  };
}

export class Teken {
  /** The face of a solid thing that is being drawn on (`op`). */
  private vlak?: Plane;
  private defs: ReactNode[] = [];
  private layers: ReactNode[][] = [[]];
  private n = 0;
  constructor(private id: string) {}

  private def(make: (id: string) => JSX.Element): string {
    const id = `echt-${this.id}-${this.n++}`;
    this.defs.push(cloneElement(make(id), { key: id }));
    return id;
  }
  private add(el: JSX.Element): this {
    const top = this.layers[this.layers.length - 1];
    top.push(cloneElement(el, { key: top.length }));
    return this;
  }
  /**
   * Draw a flat drawing on a face of a solid thing: every place goes through the map, so what is
   * round on the side of a van is an ellipse on the card.
   */
  op(m: Plane, draw: () => void): this {
    const was = this.vlak;
    this.vlak = was ? (x, y) => was(...m(x, y)) : m;
    draw();
    this.vlak = was;
    return this;
  }
  /** The plane it draws on now. */
  get plek(): Plane {
    return this.vlak ?? ((x, y) => [x, y]);
  }
  /** The path as it comes on the card. */
  private d(d: string, t?: string): string {
    const m = this.vlak;
    if (!m) return d;
    const q = t && draai(t);
    return overVlak(d, q ? (x, y) => m(...q(x, y)) : m);
  }
  private t(t?: string): string | undefined {
    return this.vlak ? undefined : t;
  }
  private stops(st: Stop[]) {
    return st.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a} />);
  }

  /** A run of colours from one point to another. */
  lin(x1: number, y1: number, x2: number, y2: number, ...st: Stop[]): string {
    if (this.vlak) {
      [x1, y1] = this.vlak(x1, y1).map(r1);
      [x2, y2] = this.vlak(x2, y2).map(r1);
    }
    return `url(#${this.def((id) => (
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
        {this.stops(st)}
      </linearGradient>
    ))})`;
  }
  /** A run of colours out from the middle of an ellipse. */
  rad(cx: number, cy: number, rx: number, ry: number, ...st: Stop[]): string {
    const plek = this.vlak ? daar(this.vlak, cx, cy) : `translate(${cx} ${cy})`;
    return `url(#${this.def((id) => (
      <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={1} gradientTransform={`${plek} scale(${rx} ${ry})`}>
        {this.stops(st)}
      </radialGradient>
    ))})`;
  }
  /** A colour with its own light and shade, from the light side (x1, y1) to the shade side. */
  vol(hex: string, x1: number, y1: number, x2: number, y2: number, k = 1): string {
    return this.lin(x1, y1, x2, y2, [0, tint(hex, 0.3 * k)], [0.45, hex], [1, tint(hex, -0.4 * k)]);
  }
  /** Something round and shiny seen from the side (a tube, a tin): across from edge to edge. */
  buis(hex: string, x1: number, y1: number, x2: number, y2: number): string {
    return this.lin(x1, y1, x2, y2, [0, tint(hex, -0.25)], [0.22, tint(hex, 0.5)], [0.42, tint(hex, 0.1)], [0.78, tint(hex, -0.32)], [1, tint(hex, -0.12)]);
  }

  /** A filled shape. */
  p(d: string, fill: string, { o, t, stroke, sw }: Opt = {}): this {
    return this.add(<path d={this.d(d, t)} fill={fill} opacity={o} transform={this.t(t)} stroke={stroke} strokeWidth={sw} strokeLinejoin={stroke ? 'round' : undefined} />);
  }
  /** A line. */
  l(d: string, c: string, w: number, { o, t, dash, cap = 'round' }: Opt = {}): this {
    return this.add(<path d={this.d(d, t)} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" opacity={o} transform={this.t(t)} strokeDasharray={dash} />);
  }
  /** An ellipse. */
  e(cx: number, cy: number, rx: number, ry: number, fill: string, { o, t, stroke, sw }: Opt = {}): this {
    if (this.vlak) {
      const [a, b] = [rx * 0.5523, ry * 0.5523];
      return this.p(
        `M${cx - rx} ${cy}C${cx - rx} ${cy - b} ${cx - a} ${cy - ry} ${cx} ${cy - ry}C${cx + a} ${cy - ry} ${cx + rx} ${cy - b} ${cx + rx} ${cy}C${cx + rx} ${cy + b} ${cx + a} ${cy + ry} ${cx} ${cy + ry}C${cx - a} ${cy + ry} ${cx - rx} ${cy + b} ${cx - rx} ${cy}Z`,
        fill,
        { o, t, stroke, sw },
      );
    }
    return this.add(<ellipse cx={r1(cx)} cy={r1(cy)} rx={rx} ry={ry} fill={fill} opacity={o} transform={t} stroke={stroke} strokeWidth={sw} />);
  }
  /** A soft spot of light or shade. */
  gloed(cx: number, cy: number, rx: number, ry: number, c: string, o = 0.6, t?: string): this {
    return this.e(cx, cy, rx, ry, this.rad(cx, cy, rx, ry, [0, c, o], [1, c, 0]), { t });
  }
  /** The soft shadow on the ground. Not part of the thing itself (class pic-ground). */
  grond(cx: number, cy: number, rx: number, ry: number, o = 0.36): this {
    const fill = this.rad(cx, cy, rx, ry, [0, '#000000', o], [0.55, '#000000', o * 0.6], [1, '#000000', 0]);
    return this.add(<ellipse className="pic-ground" cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} />);
  }
  /** Text that is on the real thing (a display, a label). */
  text(x: number, y: number, size: number, s: string, fill: string, { t, o }: Opt = {}, anchor: 'start' | 'middle' | 'end' = 'middle', width?: number): this {
    const vlak = this.vlak;
    return this.add(
      <text
        x={vlak ? 0 : x}
        y={vlak ? 0 : y}
        fontSize={size}
        textAnchor={anchor}
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight={700}
        fill={fill}
        transform={vlak ? daar(vlak, x, y, 30) : t}
        opacity={o}
        textLength={width}
        lengthAdjust={width ? 'spacingAndGlyphs' : undefined}
      >
        {s}
      </text>,
    );
  }
  /** Shapes together, turned or moved. */
  g(t: string | undefined, draw: () => void, o?: number): this {
    if (this.vlak && t) return this.op(draai(t), draw);
    this.layers.push([]);
    draw();
    const inner = this.layers.pop();
    return this.add(
      <g transform={t} opacity={o}>
        {inner}
      </g>,
    );
  }
  /** Shapes that stay inside an outline. */
  in(d: string, draw: () => void): this {
    const clip = this.def((id) => (
      <clipPath id={id}>
        <path d={this.d(d)} />
      </clipPath>
    ));
    this.layers.push([]);
    draw();
    const inner = this.layers.pop();
    return this.add(<g clipPath={`url(#${clip})`}>{inner}</g>);
  }
  /** A filled shape with details that stay inside it. */
  v(d: string, fill: string, draw: () => void): this {
    return this.p(d, fill).in(d, draw);
  }
  /** Something ready-made, such as a part that moves. */
  los(el: JSX.Element): this {
    return this.add(el);
  }
  art(): JSX.Element {
    return (
      <g className="echt" transform="scale(.25)">
        <defs>{this.defs}</defs>
        {this.layers[0]}
      </g>
    );
  }
}

/** The picture of a drawing; `id` names its gradients, so it must be its own. */
export function teken(id: string, draw: (p: Teken) => void): () => JSX.Element {
  let made: JSX.Element | undefined;
  return () => {
    if (!made) {
      const p = new Teken(id);
      draw(p);
      made = p.art();
    }
    return made;
  };
}
