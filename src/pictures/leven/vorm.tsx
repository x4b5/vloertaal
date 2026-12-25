import { r1, type Pt } from '../kit';

/**
 * The shapes of a limb with more life: a curve along its joints, its shade and its folds. Apart from
 * the bodies (./lijf.tsx), because the busts of the path's banners need them on the first screen.
 */

export type Profile = [number, number][];
const wAt = (p: Profile, t: number) => {
  for (let i = 1; i < p.length; i++) {
    if (t <= p[i][0]) {
      const [a, b] = [p[i - 1], p[i]];
      const u = (t - a[0]) / (b[0] - a[0]);
      return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u);
    }
  }
  return p[p.length - 1][1];
};
export const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** Points along the bend p-q-s: straight, round the joint (`soft`: rounder where the limb folds far), straight; t is 0 to 0.5 at the joint, 1 at the end. */
export function line([p, q, s]: [Pt, Pt, Pt], soft = 0.25 + 0.14 * Math.min(1, Math.max(0, 0.4 - ((q[0] - p[0]) * (s[0] - q[0]) + (q[1] - p[1]) * (s[1] - q[1])) / ((dist(p, q) || 1) * (dist(q, s) || 1))))) {
  const a = mix(q, p, soft);
  const b = mix(q, s, soft);
  const out: { at: Pt; t: number }[] = [];
  for (const u of [0, 0.33, 0.66]) out.push({ at: mix(p, a, u), t: u * (1 - soft) * 0.5 });
  for (const u of [0, 0.25, 0.5, 0.75, 1]) out.push({ at: mix(mix(a, q, u), mix(q, b, u), u), t: 0.5 * (1 - soft) + u * soft });
  for (const u of [0.34, 0.67, 1]) out.push({ at: mix(b, s, u), t: 0.5 * (1 + soft) + u * 0.5 * (1 - soft) });
  return out;
}

const curve = (pts: Pt[]) => {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d;
};

/** The shape along a bend. `from`/`to` (-1 to 1) take only a strip of its width; `t0`/`t1` a piece of its length. */
export function tube(joints: [Pt, Pt, Pt], w: Profile, { from = -1, to = 1, t0 = 0, t1 = 1, calf = 0, round = false }: { from?: number; to?: number; t0?: number; t1?: number; calf?: number; round?: boolean } = {}) {
  const pts = line(joints).filter(({ t }) => t >= t0 - 0.001 && t <= t1 + 0.001);
  const strip = from === -1 && to === 1 ? 0 : to === 1 ? 1 : -1;
  // The bone of the elbow or the knee stands out a little on the outside of the bend
  const [p, q, s] = joints;
  const bocht = ((q[0] - p[0]) * (s[1] - q[1]) - (q[1] - p[1]) * (s[0] - q[0])) / ((dist(p, q) || 1) * (dist(q, s) || 1));
  const side = (k: number): Pt[] => pts.map(({ at, t }, i) => {
    const a = (pts[i - 1] ?? pts[i]).at;
    const b = (pts[i + 1] ?? pts[i]).at;
    const l = dist(a, b) || 1;
    const n: Pt = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    // A shade strip runs out to a point at its upper end
    const e = strip ? strip + (k - strip) * Math.min(1, (t - t0) / 0.22) : k;
    // Cloth and skin are never quite even: the edge gives a little along the way, each side its own
    const off = ((e * wAt(w, t)) / 2) * (1 + 0.045 * Math.sin(t * 21 + k * 1.7)) + (k > 0 ? calf * Math.max(0, Math.sin((t - 0.5) * 2 * Math.PI)) : 0) - (k * bocht < 0 ? k * Math.abs(bocht) * -0.1 * wAt(w, 0.5) * Math.exp(-(((t - 0.5) / 0.07) ** 2)) : 0);
    return [at[0] + n[0] * off, at[1] + n[1] * off];
  });
  const L = side(to);
  const R = side(from).reverse();
  const r = r1(wAt(w, t0) / 2);
  return `M${r1(L[0][0])} ${r1(L[0][1])}${curve(L)}L${r1(R[0][0])} ${r1(R[0][1])}${curve(R)}${round ? `A${r} ${r} 0 0 0 ${r1(L[0][0])} ${r1(L[0][1])}` : ''}Z`;
}

/** Which side of a limb lies in the shade (light from the top left): the strip's two edges. */
export const dark = ([p, , s]: [Pt, Pt, Pt]): [number, number] => {
  const l = dist(p, s) || 1;
  const n = [-(s[1] - p[1]) / l, (s[0] - p[0]) / l];
  return n[0] * 0.8 + n[1] > 0 ? [0.35, 1] : [-1, -0.35];
};

export const fold = (d: string, c: string, w = 0.9) => <path className="pic-fine" d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />;

/** The shade along the dark side of a limb: a full strip at the edge, running out over a wider, lighter one. */
export function rand(joints: [Pt, Pt, Pt], w: Profile, c: string, t0 = 0, t1 = 1, o = 0.6) {
  const [a, b] = dark(joints);
  return (
    <>
      <path d={tube(joints, w, { from: a > 0 ? 0 : a, to: a > 0 ? b : 0, t0, t1 })} fill={c} opacity={o * 0.45} />
      <path d={tube(joints, w, { from: a > 0 ? 0.5 : a, to: a > 0 ? b : -0.5, t0, t1 })} fill={c} opacity={o * 0.7} />
    </>
  );
}

/** A fold of cloth: a wedge that starts wide at `a` and runs out at `b`, bent by `buig`. */
export const plooi = (a: Pt, b: Pt, dik: number, buig = 0): string => {
  const l = dist(a, b) || 1;
  const n: Pt = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
  const m = mix(a, b, 0.5);
  const p = (q: Pt, k: number) => `${r1(q[0] + n[0] * k)} ${r1(q[1] + n[1] * k)}`;
  return `M${p(a, dik / 2)}Q${p(m, buig + dik * 0.4)} ${p(b, 0)}Q${p(m, buig - dik * 0.25)} ${p(a, -dik / 2)}Z`;
};

/** A crease on the inside of a bend, fanning out. */
export function crease([p, q, s]: [Pt, Pt, Pt], w: number, c: string, width?: number) {
  const a = mix(q, p, 0.3);
  const b = mix(q, s, 0.3);
  const m = mix(a, b, 0.5);
  const bend = dist(m, q);
  if (bend < 0.7) return null;
  const inn: Pt = [(m[0] - q[0]) / bend, (m[1] - q[1]) / bend];
  const e: Pt = [q[0] + inn[0] * (w / 2 + bend * 0.4), q[1] + inn[1] * (w / 2 + bend * 0.4)];
  // Three folds out of the inside of the bend, over the limb: up, across and down
  const naar = (o: Pt, k: number): Pt => mix(e, o, k);
  const dik = (width ?? 0.9) * 1.7;
  return <path className="pic-fine" d={plooi(e, naar(mix(q, p, 0.34), 0.95), dik, dik * 0.5) + plooi(e, naar(q, 0.7), dik * 0.8) + plooi(e, naar(mix(q, s, 0.36), 0.9), dik, -dik * 0.5)} fill={c} opacity=".8" />;
}
