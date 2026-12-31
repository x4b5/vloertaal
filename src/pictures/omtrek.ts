import { allMatches } from '../lib/matches';

/**
 * The outline of a shape as points, worked out from its own numbers. The browser can tell the same
 * (`getPointAtLength`), but lays out the whole page for each question: up to a second for one picture.
 */
export type Punt = [number, number];

const getallen = (s: string): number[] => (s.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) ?? []).map(Number);
const TELT: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };

/** The numbers of an arc: its two flags may be written against what follows ("a5 5 0 014 3"). */
function boogGetallen(s: string): number[] {
  const uit: number[] = [];
  const re = /\s*,?\s*(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/giy;
  const vlag = /\s*,?\s*([01])/y;
  let i = 0;
  while (i < s.length) {
    const r = uit.length % 7 === 3 || uit.length % 7 === 4 ? vlag : re;
    r.lastIndex = i;
    const m = r.exec(s);
    if (!m) break;
    uit.push(Number(m[1]));
    i = r.lastIndex;
  }
  return uit;
}

function boog(uit: Punt[], [x0, y0]: Punt, [rx, ry, draai, groot, om, x, y]: number[]): void {
  if (!rx || !ry || (x === x0 && y === y0)) { uit.push([x, y]); return; }
  const f = (draai * Math.PI) / 180;
  const [c, s] = [Math.cos(f), Math.sin(f)];
  const [dx, dy] = [(x0 - x) / 2, (y0 - y) / 2];
  const [px, py] = [c * dx + s * dy, c * dy - s * dx];
  let [a, b] = [Math.abs(rx), Math.abs(ry)];
  const te = (px / a) ** 2 + (py / b) ** 2;
  if (te > 1) { a *= Math.sqrt(te); b *= Math.sqrt(te); }
  const n = (a * py) ** 2 + (b * px) ** 2;
  const k = (groot === om ? -1 : 1) * Math.sqrt(Math.max(0, ((a * b) ** 2 - n) / n));
  const [qx, qy] = [(k * a * py) / b, (-k * b * px) / a];
  const [cx, cy] = [c * qx - s * qy + (x0 + x) / 2, s * qx + c * qy + (y0 + y) / 2];
  const van = Math.atan2((py - qy) / b, (px - qx) / a);
  let ver = Math.atan2((-py - qy) / b, (-px - qx) / a) - van;
  if (om && ver < 0) ver += 2 * Math.PI;
  if (!om && ver > 0) ver -= 2 * Math.PI;
  const m = Math.max(3, Math.ceil(Math.abs(ver) * 5));
  for (let i = 1; i <= m; i++) {
    const h = van + (ver * i) / m;
    uit.push([cx + a * Math.cos(h) * c - b * Math.sin(h) * s, cy + a * Math.cos(h) * s + b * Math.sin(h) * c]);
  }
}

/** A path's stretches (one for each M), every curve in short straight pieces. */
export function pad(d: string): Punt[][] {
  const delen: Punt[][] = [];
  let uit: Punt[] = [];
  let [x, y, sx, sy] = [0, 0, 0, 0];
  let vorig: Punt | undefined;
  let soort = '';
  const begin = (): void => { if (!uit.length) { uit = [[x, y]]; delen.push(uit); } };
  for (const [, letter, rest] of allMatches(d, /([mlhvcsqtaz])([^mlhvcsqtaz]*)/gi)) {
    const l = letter.toLowerCase();
    const rel = letter === l;
    const g = l === 'a' ? boogGetallen(rest) : getallen(rest);
    const n = TELT[l];
    if (l === 'z') { if (uit.length) uit.push([sx, sy]); [x, y] = [sx, sy]; uit = []; soort = l; continue; }
    for (let i = 0; i + n <= g.length; i += n) {
      const q = g.slice(i, i + n);
      if (rel) {
        if (l === 'h') q[0] += x;
        else if (l === 'v') q[0] += y;
        else if (l === 'a') { q[5] += x; q[6] += y; }
        else for (let j = 0; j < n; j++) q[j] += j % 2 ? y : x;
      }
      if (l === 'm' && i === 0) { [x, y] = [sx, sy] = [q[0], q[1]]; uit = []; soort = l; continue; }
      begin();
      if (l === 'a') { boog(uit, [x, y], q); [x, y] = [q[5], q[6]]; soort = l; continue; }
      if (l === 'h') q.push(y);
      if (l === 'v') q.unshift(x);
      const eind: Punt = [q[q.length - 2], q[q.length - 1]];
      if ('lmhv'.includes(l)) uit.push(eind);
      else {
        // The point across from the last one, for S and T
        const over: Punt = vorig && ('cs'.includes(l) ? 'cs' : 'qt').includes(soort) ? [2 * x - vorig[0], 2 * y - vorig[1]] : [x, y];
        const p: Punt[] = l === 'c' ? [[q[0], q[1]], [q[2], q[3]]] : l === 's' ? [over, [q[0], q[1]]] : l === 'q' ? [[q[0], q[1]]] : [over];
        for (let j = 1; j <= 14; j++) {
          const t = j / 14;
          const r = 1 - t;
          const som = (k: 0 | 1, b: number): number => p.length === 2
            ? r * r * r * b + 3 * r * r * t * p[0][k] + 3 * r * t * t * p[1][k] + t * t * t * eind[k]
            : r * r * b + 2 * r * t * p[0][k] + t * t * eind[k];
          uit.push([som(0, x), som(1, y)]);
        }
        vorig = p[p.length - 1];
      }
      [x, y] = eind;
      soort = l;
    }
  }
  return delen.filter((p) => p.length > 1);
}

/** Any basic shape. Empty for one that cannot be worked out. */
export function omtrek(el: Element): Punt[][] {
  const v = (k: string): number => parseFloat(el.getAttribute(k) ?? '0') || 0;
  const rond = (cx: number, cy: number, rx: number, ry: number): string => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z`;
  switch (el.tagName) {
    case 'path': return pad(el.getAttribute('d') ?? '');
    case 'circle': return pad(rond(v('cx'), v('cy'), v('r'), v('r')));
    case 'ellipse': return pad(rond(v('cx'), v('cy'), v('rx'), v('ry')));
    case 'line': return [[[v('x1'), v('y1')], [v('x2'), v('y2')]]];
    case 'rect': {
      const [x, y, w, h] = ['x', 'y', 'width', 'height'].map(v);
      const rx = Math.min(w / 2, el.hasAttribute('rx') ? v('rx') : v('ry'));
      const ry = Math.min(h / 2, el.hasAttribute('ry') ? v('ry') : v('rx'));
      const a = (nx: number, ny: number): string => (rx && ry ? `A${rx} ${ry} 0 0 1 ${nx} ${ny}` : `L${nx} ${ny}`);
      return pad(`M${x + rx} ${y}H${x + w - rx}${a(x + w, y + ry)}V${y + h - ry}${a(x + w - rx, y + h)}H${x + rx}${a(x, y + h - ry)}V${y + ry}${a(x + rx, y)}Z`);
    }
    default: {
      const g = getallen(el.getAttribute('points') ?? '');
      const p = Array.from({ length: g.length >> 1 }, (_, i): Punt => [g[2 * i], g[2 * i + 1]]);
      return p.length > 1 ? [el.tagName === 'polygon' ? [...p, p[0]] : p] : [];
    }
  }
}

export const lengte = (p: Punt[]): number => p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);

/** The same line with its points about `stap` apart. */
export function gelijk(p: Punt[], stap: number): Punt[] {
  const len = lengte(p);
  const n = Math.max(6, Math.ceil(len / stap));
  const uit: Punt[] = [p[0]];
  let [i, af] = [1, 0];
  for (let k = 1; k < n; k++) {
    const doel = (len * k) / n;
    for (;;) {
      const stuk = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      if (af + stuk >= doel || i === p.length - 1) {
        const f = stuk ? (doel - af) / stuk : 0;
        uit.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f]);
        break;
      }
      af += stuk;
      i++;
    }
  }
  uit.push(p[p.length - 1]);
  return uit;
}
