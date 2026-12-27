import type { CSSProperties, ReactNode } from 'react';
import { Move } from '../kit';
import { zij, type Plek } from './ruimte';
import { at, daar, r1, rond, tint, type Pt, type Teken } from './teken';

/** Parts of things that are built in space (./ruimte): tubes, wheels, sheets. */
export type Punt = [number, number, number];

/** A tube along these places, `w` thick, lit from the left above. `rond` rounds its corners. */
export function stang(p: Teken, r: Plek, punten: Punt[], w: number, kleur: string, hoek = 0): void {
  const q = punten.map((a) => r(...a));
  let d = `M${at(q[0])}`;
  for (let i = 1; i < q.length; i++) {
    const [a, b, c] = [q[i - 1], q[i], q[i + 1]];
    if (!c || !hoek) d += `L${at(b)}`;
    else {
      const naar = (t: Pt): string => {
        const l = Math.hypot(t[0] - b[0], t[1] - b[1]);
        const k = Math.min(hoek, l / 2) / l;
        return at([b[0] + (t[0] - b[0]) * k, b[1] + (t[1] - b[1]) * k]);
      };
      d += `L${naar(a)}Q${at(b)} ${naar(c)}`;
    }
  }
  p.l(d, tint(kleur, -0.42), w).l(d, kleur, r1(w * 0.72), { t: `translate(${r1(-w * 0.1)} ${r1(-w * 0.1)})` }).l(d, tint(kleur, 0.55), r1(w * 0.24), { t: `translate(${r1(-w * 0.17)} ${r1(-w * 0.17)})`, o: 0.85 });
}
/** A flat sheet between these places. */
export const vel = (p: Teken, r: Plek, punten: Punt[], vulling: string, o?: number): Teken => p.p(`M${punten.map((a) => at(r(...a))).join('L')}Z`, vulling, { o });

export interface Wiel {
  /** How thick it is, away from us. */
  dik?: number;
  /** How wide the tyre is. */
  band?: number;
  /** Thin spokes (a bike) instead of a solid hub. */
  spaken?: number;
  /** The colour of the hub. */
  naaf?: string;
  /** Turns by this much as it rolls in (./kit, Move). */
  draait?: number;
}
/**
 * What turns in a wheel, drawn round (0, 0). On the intro card it rolls about three quarters of a turn while the picture
 * slides (`Move kind="from"`), the way it slides: `atan2` makes some 90 degrees of any `--mv-dx`, with its sign. Without
 * a slide it stands still. `--rol` is -3 on a mirrored vehicle.
 */
const ROL = { '--mv-turn': 'calc(atan2(var(--mv-dx, 0px), 1px) * var(--rol, 3))', animationTimingFunction: 'cubic-bezier(0.4, 0.3, 0.4, 1)' } as CSSProperties;
export const Rol = ({ children }: { children: ReactNode }) => <g className="mv-turn mv-rol" style={ROL}>{children}</g>;
/** A wheel with its middle at (x, z), its near side at depth y. */
export function wiel(p: Teken, r: Plek, x: number, y: number, z: number, s: number, { dik = s * 0.45, band = s * 0.32, spaken, naaf = '#dfe5e8', draait }: Wiel = {}): void {
  const kant = (d: number) => zij(r, z, y + d);
  const ring = (d: number, uit: number, binnen: number, c: string) => p.p(rond(kant(d), x, 0, uit, uit, 36) + (binnen ? rond(kant(d), x, 0, binnen, binnen, 36, 2 * Math.PI, 0) : ''), c);
  const stap = Math.max(2, Math.ceil(dik / 9));
  for (let i = stap; i > 0; i--) ring((dik * i) / stap, s, spaken ? s - band : 0, i % 2 ? '#1d2327' : '#13181b');
  const m = kant(spaken ? dik / 2 : 0);
  if (spaken) {
    const hart = daar(m, x, 0);
    const lijnen = (
      <g>
        {Array.from({ length: spaken }, (_, i) => {
          const a = (i * 2 * Math.PI) / spaken;
          const b = a + (i % 2 ? 0.5 : -0.5);
          return <path key={i} d={`M${r1(Math.cos(b) * s * 0.09)} ${r1(Math.sin(b) * s * 0.09)}L${r1(Math.cos(a) * (s - band))} ${r1(Math.sin(a) * (s - band))}`} stroke="#9aa6ad" strokeWidth="1.8" />;
        })}
      </g>
    );
    p.los(
      <g transform={hart}>
        {draait ? (
          <Move kind="turn" turn={draait} at={[0, 0]}>
            {lijnen}
          </Move>
        ) : (
          <Rol>{lijnen}</Rol>
        )}
      </g>,
    );
    ring(dik / 2, s - band * 0.7, s - band * 1.4, '#c3ccd2');
  }
  const [a, b] = [m(x - s, -s), m(x + s, s)];
  p.p(rond(kant(0), x, 0, s, s, 36) + (spaken ? rond(kant(0), x, 0, s - band, s - band, 36, 2 * Math.PI, 0) : ''), p.lin(a[0], a[1], b[0], b[1], [0, '#69747b'], [0.35, '#3a4349'], [1, '#14191c']));
  if (!spaken) {
    const n = s - band;
    p.op(kant(0), () => {
      p.e(x, 0, n, n, p.lin(x - n, -n, x + n, n, [0, tint(naaf, 0.3)], [0.5, naaf], [1, tint(naaf, -0.45)]));
      p.e(x, 0, n * 0.72, n * 0.72, p.lin(x - n, -n, x + n, n, [0, tint(naaf, -0.35)], [1, tint(naaf, 0.2)]));
    });
    // Five holes in the rim, so you see it roll
    const naad = tint(naaf, -0.62);
    p.los(
      <g transform={daar(kant(0), x, 0)}>
        <Rol>{[0, 72, 144, 216, 288].map((h) => <ellipse key={h} cy={r1(-n * 0.52)} rx={r1(n * 0.13)} ry={r1(n * 0.12)} transform={`rotate(${h})`} fill={naad} />)}</Rol>
      </g>,
    );
    p.op(kant(0), () => {
      p.e(x, 0, n * 0.3, n * 0.3, '#59646b').e(x - n * 0.06, -n * 0.06, n * 0.16, n * 0.16, '#c9d1d6');
    });
  } else {
    p.op(kant(0), () => p.e(x, 0, s * 0.1, s * 0.1, p.lin(x - s * 0.1, -s * 0.1, x + s * 0.1, s * 0.1, [0, '#eef2f4'], [1, '#6d7981'])));
  }
}

/**
 * A solid thing with the same shape from the near side (depth y0) to the far one (y1): `omtrek` is that
 * shape, clockwise from the left. The faces that look up or to the front are drawn, then the near side.
 */
export function prisma(p: Teken, r: Plek, omtrek: Pt[], y0: number, y1: number, kleur: string, zijde?: string): void {
  const n = omtrek.length;
  omtrek
    .map((a, i) => [a, omtrek[(i + 1) % n]] as const)
    .filter(([a, b]) => {
      const [q, s, t] = [r(a[0], y0, a[1]), r(b[0], y0, b[1]), r(b[0], y1, b[1])];
      return (s[0] - q[0]) * (t[1] - q[1]) - (s[1] - q[1]) * (t[0] - q[0]) < 0;
    })
    .sort(([a, b], [c, d]) => a[0] + b[0] - c[0] - d[0])
    .forEach(([a, b]) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const [op, vooruit] = [(b[0] - a[0]) / l, (a[1] - b[1]) / l];
      const c = tint(kleur, Math.max(-0.5, 0.36 * Math.max(0, op) - 0.34 * Math.max(0, vooruit)));
      p.p(`M${[r(a[0], y0, a[1]), r(b[0], y0, b[1]), r(b[0], y1, b[1]), r(a[0], y1, a[1])].map(at).join('L')}Z`, c, { stroke: c, sw: 1 });
    });
  const zs = omtrek.map((a) => a[1]);
  const x = omtrek[0][0];
  const [boven, onder] = [r(x, y0, Math.max(...zs)), r(x, y0, Math.min(...zs))];
  p.p(`M${omtrek.map(([a, b]) => at(r(a, y0, b))).join('L')}Z`, zijde ?? p.lin(boven[0], boven[1], onder[0], onder[1], [0, tint(kleur, 0.2)], [0.45, kleur], [1, tint(kleur, -0.3)]));
}
/** The points of a curve through a side shape: from a to b by way of the corner c. */
export const hoekje = (a: Pt, c: Pt, b: Pt, n = 5): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [0, 1].map((j) => (1 - t) ** 2 * a[j] + 2 * t * (1 - t) * c[j] + t * t * b[j]) as Pt;
  });
