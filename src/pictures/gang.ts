import type { Pt } from './kit';

/*
 * How a body moves, for the films (./film.tsx): walking, a knee or an elbow between two places, a value along moments.
 */

/** Where `t` is between `a` and `b` (0..1), with a soft start and end. */
export const zacht = (t: number, a = 0, b = 1): number => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
/** The same, evenly. */
export const recht = (t: number, a = 0, b = 1): number => Math.min(1, Math.max(0, (t - a) / (b - a)));

/** The joint (a knee) between `a` and `b`, for bones `l1` and `l2`; `kant` 1 bends to the front (right), -1 to the back. */
export function gewricht(a: Pt, b: Pt, l1: number, l2: number, kant: 1 | -1 = 1): Pt {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const d = Math.hypot(dx, dy) || 1;
  const k = Math.min(d, l1 + l2);
  const u = Math.max(-l1, Math.min(l1, (l1 * l1 - l2 * l2 + k * k) / (2 * k))) * (d / k);
  const h = Math.sqrt(Math.max(0, l1 * l1 - u * u)) * kant;
  return [a[0] + (dx * u + dy * h) / d, a[1] + (dy * u - dx * h) / d];
}

type Getal = number | Getal[];
/** Every number of a pose in one row, and back. */
const plat = (v: Getal): number[] => (Array.isArray(v) ? v.flatMap(plat) : [v]);
/**
 * Poses at moments, `[moment, pose]`: every number of the pose goes along. It flows through a moment in between (a
 * body does not stop at every point it passes); it only stands still at the ends, where it turns and where two are alike.
 */
export function pose<P extends Record<string, Getal>>(t: number, ...momenten: [number, P][]): P {
  let i = 0;
  while (i < momenten.length - 2 && t > momenten[i + 1][0]) i++;
  const [[a, p], [b, q]] = [momenten[i], momenten[i + 1]];
  const u = recht(t, a, b);
  const kant = (k: string, j: number) => plat(momenten[Math.max(0, Math.min(momenten.length - 1, j))][1][k]);
  /** How fast each number goes at moment `j` (Fritsch and Carlson: never past its neighbours). */
  const vaart = (k: string, j: number) => {
    const [t0, t1, t2] = [j - 1, j, j + 1].map((n) => momenten[n]?.[0]);
    if (t0 === undefined || t2 === undefined) return kant(k, j).map(() => 0);
    const [v0, v1, v2] = [kant(k, j - 1), kant(k, j), kant(k, j + 1)];
    return v1.map((v, n) => {
      const [d0, d1] = [(v - v0[n]) / (t1 - t0), (v2[n] - v) / (t2 - t1)];
      return d0 * d1 <= 0 ? 0 : (2 * d0 * d1) / (d0 + d1);
    });
  };
  return Object.fromEntries(Object.keys(p).map((k) => {
    const [v0, v1, m0, m1] = [plat(p[k]), plat(q[k]), vaart(k, i), vaart(k, i + 1)];
    const l = b - a;
    const uit = v0.map((v, n) => v + (v1[n] - v) * u * u * (3 - 2 * u) + l * u * (1 - u) * (m0[n] * (1 - u) - m1[n] * u));
    const terug = (w: Getal): Getal => (Array.isArray(w) ? w.map(terug) : uit.shift()!);
    return [k, terug(p[k])];
  })) as P;
}

/**
 * Numbers that follow where they should be (`doel`) as parts of a body do: heavy or loose, each with its own `hz` (how
 * quickly it follows) and `demp` (under 1 it swings on a little and settles). At t = 1 they are at `doel(1)`.
 */
export function veren(doel: (t: number) => number[], ms: number, hz: number[], demp: number[]): (t: number) => number[] {
  const N = 480;
  const dt = ms / 1000 / N;
  let p = doel(0);
  const v = p.map(() => 0);
  const rij = [p];
  for (let i = 1; i <= N; i++) {
    const d = doel(i / N);
    p = p.map((x, n) => {
      const w = 2 * Math.PI * hz[n];
      v[n] += (w * w * (d[n] - x) - 2 * demp[n] * w * v[n]) * dt;
      return x + v[n] * dt;
    });
    rij.push(p);
  }
  const rest = doel(1).map((x, n) => x - p[n]);
  return (t) => {
    const f = recht(t) * N;
    const i = Math.min(N - 1, Math.floor(f));
    return rij[i].map((x, n) => x + (rij[i + 1][n] - x) * (f - i) + rest[n] * zacht(t, 0.5, 1));
  };
}

/** The legs of a walking `Figure` (its prop `gang`), in its own units. */
export interface Gang { near: [Pt, Pt]; far: [Pt, Pt]; nearTurn: number; farTurn: number; arm: number; hop: number; /** The body leans along with each step, in degrees. */ wieg: number }

/**
 * A `Figure` that walks up to where it is drawn: `n` steps in `t` 0..1. The foot on the floor stays where it is while
 * the body goes over it; the other one comes off its toe, swings and lands on its heel. At t = 1 it is the figure
 * as drawn (`step`), at `x`.
 */
export function loop(t: number, { x, s, step = 1, n = 4, left = false }: { x: number; s: number; step?: number; n?: number; left?: boolean }): { x: number; gang?: Gang } {
  if (t >= 1) return { x };
  // The last steps go slower: somebody who walks up comes to a stop
  const rem = 0.55;
  const v = 2 / (1 + rem);
  const weg = n * (t < rem ? 1 - v * t : (v * (1 - t) ** 2) / (2 * (1 - rem)));
  const vaart = t < rem ? 1 : (1 - t) / (1 - rem);
  const A = 12 * step;
  const voet = (f: number, y0: number): [Pt, number] => {
    const p = f - Math.floor(f);
    if (p < 0.5) {
      const los = zacht(p, 0.3, 0.5);
      return [[A - 4 * A * p, y0 - 2.4 * step * los], (-4 + 4 * recht(p, 0, 0.08)) * step + 20 * step * los];
    }
    const u = (p - 0.5) * 2;
    return [[-A + 2 * A * zacht(u), y0 - 2.4 * step * (1 - u) - 5 * step * Math.sin(Math.PI * u)], (20 + 14 * Math.sin(Math.PI * Math.min(1, u * 1.6)) * (1 - u) - 24 * zacht(u, 0.2, 1)) * step];
  };
  const fase = -weg / 2;
  const hop = 1.2 * step * Math.sin(Math.PI * (weg % 1)) ** 2;
  const [[nx, ny], nearTurn] = voet(fase, -4.6 + hop);
  const [[fx, fy], farTurn] = voet(fase + 0.5, -4.6 + hop);
  const [na, fa]: Pt[] = [[nx + 3, ny], [fx - 3, fy]];
  return {
    x: x - (left ? -1 : 1) * weg * 2 * A * s,
    gang: { near: [gewricht([-2, -46], na, 24.2, 20.5), na], far: [gewricht([1.6, -46], fa, 22, 20.5), fa], nearTurn, farTurn, arm: Math.cos(2 * Math.PI * fase - 0.45 * vaart) * step, hop: hop * s, wieg: vaart * step * (1.6 + 1.5 * Math.cos(2 * Math.PI * (weg + 0.15))) },
  };
}

/**
 * A leg from the hip at `heup` to the foot at `voet`. Its bones are those of the still pose `[knee, foot]` at `u` = 1;
 * before that long enough to stand on (a bent leg is often drawn a little short).
 */
export function been(heup: Pt, [knie, stil]: [Pt, Pt], voet: Pt, u: number): [Pt, Pt] {
  const l1 = Math.hypot(knie[0] - heup[0], knie[1] - heup[1]);
  const l2 = Math.hypot(stil[0] - knie[0], stil[1] - knie[1]);
  const lang = Math.max(1, 41.6 / (l1 + l2));
  const m = lang + (1 - lang) * u;
  return [gewricht(heup, voet, l1 * m, l2 * m), voet];
}

/**
 * The feet of a posed figure that takes `n` steps in `t` 0..1 and ends with its near foot at `voor` and its far foot
 * at `achter` (a place and a turn, from the hip). `x` is how far the body still has to go, in the same units.
 */
export function stappen(t: number, n: number, voor: [Pt, number], achter: [Pt, number]): { x: number; near: [Pt, number]; far: [Pt, number] } {
  const weg = (1 - Math.min(1, t)) * n;
  const [[[vx, vy], vt], [[ax, ay], at]] = [voor, achter];
  const waar = (f: number): [Pt, number] => {
    const p = f - Math.floor(f);
    if (p < 0.5) {
      const los = zacht(p, 0.28, 0.5);
      return [[vx + (ax - vx) * p * 2, vy + (ay - vy) * los], vt + (at - vt) * los];
    }
    const u = zacht(p, 0.5, 1);
    return [[ax + (vx - ax) * u, ay + (vy - ay) * u - 5 * Math.sin(Math.PI * u)], at + (vt - at) * u + 14 * Math.sin(Math.PI * Math.min(1, u * 1.6)) * (1 - u)];
  };
  return { x: weg * (ax - vx), near: waar(-weg / 2), far: waar(0.5 - weg / 2) };
}

/** A stroke done `n` times: how far the hand still has to go (1..0) and how far it is off the surface (0..1). */
export function slag(t: number, n: number): [number, number] {
  if (t >= 1) return [0, 0];
  // The way back takes a third of a round; the last stroke ends on the still picture
  const r = t * (n - 0.34);
  const p = r - Math.floor(r);
  if (p < 0.66) return [1 - zacht(p, 0, 0.66), 0];
  const u = (p - 0.66) / 0.34;
  return [zacht(u), Math.sin(Math.PI * u)];
}

/**
 * A blow or a chop done `n` times, how high the tool is (1..0): up slowly, down fast, a moment in the wood. No two are
 * quite as high, as with a real hand. It starts lifted.
 */
export function klap(t: number, n: number): number {
  if (t >= 1) return 0;
  const r = 0.5 + t * (n - 0.5);
  const i = Math.floor(r);
  const p = r - i;
  const hoog = 1 - 0.3 * Math.abs(Math.sin(i * 2.4));
  return hoog * (p < 0.55 ? zacht(p, 0.08, 0.55) : Math.max(0, 1 - recht(p, 0.55, 0.86) ** 2));
}
