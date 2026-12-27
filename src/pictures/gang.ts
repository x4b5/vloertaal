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
const meng = (a: Getal, b: Getal, u: number): Getal => (Array.isArray(a) ? a.map((v, i) => meng(v, (b as Getal[])[i], u)) : a + ((b as number) - a) * u);
/** Poses at moments, `[moment, pose]`, with a soft way from one to the next: every number of the pose goes along. */
export function pose<P extends Record<string, Getal>>(t: number, ...momenten: [number, P][]): P {
  let i = 0;
  while (i < momenten.length - 2 && t > momenten[i + 1][0]) i++;
  const [[a, p], [b, q]] = [momenten[i], momenten[i + 1]];
  const u = zacht(t, a, b);
  return Object.fromEntries(Object.keys(p).map((k) => [k, meng(p[k], q[k], u)])) as P;
}

/** The legs of a walking `Figure` (its prop `gang`), in its own units. */
export interface Gang { near: [Pt, Pt]; far: [Pt, Pt]; nearTurn: number; farTurn: number; arm: number; hop: number }

/**
 * A `Figure` that walks up to where it is drawn: `n` steps in `t` 0..1. The foot on the floor stays where it is while
 * the body goes over it; the other one comes off its toe, swings and lands on its heel. At t = 1 it is the figure
 * as drawn (`step`), at `x`.
 */
export function loop(t: number, { x, s, step = 1, n = 4, left = false }: { x: number; s: number; step?: number; n?: number; left?: boolean }): { x: number; gang?: Gang } {
  if (t >= 1) return { x };
  const weg = (1 - t) * n;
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
    gang: { near: [gewricht([-2, -46], na, 24.2, 20.5), na], far: [gewricht([1.6, -46], fa, 22, 20.5), fa], nearTurn, farTurn, arm: Math.cos(2 * Math.PI * fase) * step, hop: hop * s },
  };
}
