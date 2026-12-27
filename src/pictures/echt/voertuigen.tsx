import type { CSSProperties, JSX } from 'react';
import { Move } from '../kit';
import { bovenop, kijk, maten, voor, zij, type Plek } from './ruimte';
import { Rol } from './bouw';
import { at, blok, daar, r1, teken, tint, type Plane, type Pt, type Teken } from './teken';

/**
 * Vehicles in "Echt licht". `Auto` and `Bus` are blocks for other pictures too (a car on the lift, a van
 * being loaded): they are seen from their front corner, the front to the right, in the 120 box, with the wheels on y 104 and the middle at x 60.
 */

const GLAS = '#54798c';

/** It comes driving in on the intro card (docs/tekenstijl.md, "Beweging"). */
export const rijdt =
  (art: () => JSX.Element, kind: 'from' | 'slow', dx: number, dy = 0) =>
  () => (
    <Move kind={kind} dx={dx} dy={dy} once>
      {art()}
    </Move>
  );

/** The ground under the wheels in the side drawings: everything is measured up from here. */
export const GROND = 416;

/** A wheel on the near side: tyre, rim with spokes, hub. */
function wiel(p: Teken, x: number, y: number, r: number, spaken = 5): void {
  p.e(x, y, r, r, p.rad(x - r * 0.2, y - r * 0.3, r * 1.3, r * 1.3, [0, '#4a5259'], [0.7, '#23292e'], [1, '#101316']));
  p.e(x, y, r * 0.66, r * 0.66, '#0f1214');
  p.e(x, y, r * 0.62, r * 0.62, p.lin(x - r * 0.4, y - r * 0.5, x + r * 0.4, y + r * 0.5, [0, '#f1f4f5'], [0.5, '#b4bec4'], [1, '#76828a']));
  p.los(
    <g transform={daar(p.plek, x, y)}>
      <Rol>
        {Array.from({ length: spaken }, (_, i) => (
          <path key={i} d={`M${r1(-r * 0.13)} ${r1(-r * 0.2)}L${r1(-r * 0.2)} ${r1(-r * 0.54)}Q0 ${r1(-r * 0.62)} ${r1(r * 0.2)} ${r1(-r * 0.54)}L${r1(r * 0.13)} ${r1(-r * 0.2)}Z`} transform={`rotate(${r1((360 / spaken) * (i + 0.5))})`} fill="#2a3137" opacity=".85" />
        ))}
      </Rol>
    </g>,
  );
  p.e(x, y, r * 0.15, r * 0.15, '#dfe5e8').e(x, y, r * 0.08, r * 0.08, '#6a757c');
}
/** The wheels: the tread behind the near face, as far as the arch shows it, so a tyre has its width. `kant` -1: the front is on the left. */
export function wielen(p: Teken, r: Plek, xs: number[], y: number, straal: number, spaken?: number, kant: 1 | -1 = 1): void {
  for (const x of xs) {
    const q = r.recht?.(x) ?? r;
    p.op(zij(q, GROND), () =>
      p.in(`M${x - 47} 387C${x - 50} 318 ${x + 50} 318 ${x + 47} 387H${x + 110 * kant}V440H${x - 60 * kant}V387${kant < 0 ? `H${x - 47}` : ''}Z`, () => {
        for (const [diep, c] of [
          [40, '#14181b'],
          [28, '#1a1f23'],
          [14, '#22282d'],
        ] as const)
          p.op(
            (u, v) => [u + diep * 0.62 * kant, v - diep * 0.12],
            () => p.e(x, y, straal, straal, c),
          );
      }),
    );
    p.op(zij(q, GROND, 1), () => wiel(p, x, y, straal, spaken));
  }
}
const glas = (p: Teken, d: string, y0: number, y1: number): void => {
  p.p(d, p.lin(0, y0, 0, y1, [0, '#d3e8f1'], [0.5, '#86adbf'], [0.52, '#6c97ab'], [1, GLAS]));
};
/** The shadow under a thing with this footprint. */
export const schaduw = (p: Teken, r: Plek, l: number, b: number): void => {
  const [mx, my] = r(l / 2, b / 2, 0);
  p.grond(mx, my + 6, 226, 46, 0.5);
};
/** A strip across the body between two lines of the side drawing: the bonnet, the windscreen, the front. */
export function strook(r: Plek, b: number, inset: (x: number, z: number) => number, lijn: Pt[]): string {
  const pt = ([x, y]: Pt, ver: boolean) => {
    const i = inset(x, GROND - y);
    return at(r(x, ver ? b - i : i, GROND - y));
  };
  return `M${lijn.map((q) => pt(q, false)).join('L')}L${[...lijn]
    .reverse()
    .map((q) => pt(q, true))
    .join('L')}Z`;
}
/** A curve of the side drawing as points. */
export function bocht(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n = 10): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const k = 1 - t;
    return [0, 1].map((j) => k * k * k * p0[j] + 3 * k * k * t * p1[j] + 3 * k * t * t * p2[j] + t * t * t * p3[j]) as Pt;
  });
}

export const AUTO_B = 186;
/** The cabin leans in above the belt line, the sills go under, the tail is rounded. */
const autoInset = (x: number, z: number): number => 2 + Math.max(0, z - 110) * 0.42 + Math.max(0, 62 - z) * 0.14 + (x < 72 ? ((72 - x) / 50) ** 2 * 26 : 0) + (z > 110 && x < 140 ? ((140 - x) / 48) ** 2 * 16 * Math.min(1, (z - 110) / 40) : 0);
export const autoKijk = (): Plek => kijk(476, AUTO_B, 152, { hoek: 36, neer: 10, ver: 2300 });
const DAK = bocht([92, 257], [132, 246], [196, 244], [264, 258]);
/** A place across the body: `u` from the near side (0) to the far side (100). */
const dwars = (i: number, u: number): number => i + ((AUTO_B - 2 * i) * u) / 100;
const bol = (u: number): number => 1 - ((u - 50) / 50) ** 2;
/** The nose or the tail of a vehicle: where it starts to go round, how far out it comes and how much more halfway down, its upper edge and its lower one. */
interface Neus {
  b: number;
  van: number;
  uit: number;
  buik: number;
  boven: (x: number) => number;
  onder: number;
  inset: (x: number, z: number) => number;
  /** It leans back higher up. */
  leun?: (z: number) => number;
}
const NEUS: Neus = { b: AUTO_B, van: 401, uit: 37, buik: 19, boven: (x) => 104 - 19 * Math.max(0, (x - 330) / 110) ** 2.2, onder: 24, inset: autoInset };
const STAART: Neus = { ...NEUS, van: 74, uit: -36, buik: -16, boven: () => 118 };
/** The face that goes round the corner of a vehicle in one curve, from one wheel to the other.
 *  (0..100 round, 0..100 down); past the last place that we see it stays there. */
function ronding(r: Plek, { b, van, uit, buik, boven, onder, inset, leun = () => 0 }: Neus): Plane {
  const ruw = (u: number, v: number): Pt => {
    const h = ((u - 50) / 50) * (Math.PI / 2);
    const x = van + Math.cos(h) ** 0.62 * (uit + buik * Math.sin(Math.PI * (0.16 + v * 0.008)));
    const z = boven(x) + ((onder - boven(x)) * v) / 100;
    return r(x - leun(z), b / 2 + Math.sign(h) * Math.abs(Math.sin(h)) ** 0.78 * (b / 2 - inset(200, z)), z);
  };
  const rand: Record<string, number> = {};
  return (u, v) => {
    const ver = (rand[v] ??= [...Array(26).keys()].reduce((a, i) => (ruw(50 + i * 2, v)[0] > ruw(a, v)[0] ? 50 + i * 2 : a), 50));
    return ruw(Math.min(u, ver), v);
  };
}
/** The whole of a curved face as an outline on the card. */
const heel = (F: Plane): string => {
  const n = [...Array(21).keys()].map((i) => i * 5);
  return `M${[...n.map((u) => F(u, 0)), ...n.map((v) => F(100, v)), ...n.map((u) => F(100 - u, 100)), ...n.map((v) => F(0, 100 - v))].map(at).join('L')}Z`;
};
/** From one curve across the body to the next one. */
const tussen =
  (a: (u: number) => Pt, b: (u: number) => Pt): Plane =>
  (u, v) => {
    const [p, q] = [a(u), b(u)];
    return [p[0] + ((q[0] - p[0]) * v) / 100, p[1] + ((q[1] - p[1]) * v) / 100];
  };
/** The colours of paint from the shoulder down to the sill: across the line from `a` to `b`, `h` down. */
function lak(p: Teken, kleur: string, a: Pt, b: Pt, h: number): string {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const k = (h * dx) / (dx * dx + dy * dy);
  return p.lin(a[0], a[1], r1(a[0] - dy * k), r1(a[1] + dx * k), [0, tint(kleur, 0.34)], [0.16, tint(kleur, 0.16)], [0.42, kleur], [0.62, tint(kleur, -0.16)], [0.8, tint(kleur, -0.3)], [1, tint(kleur, -0.55)]);
}
const RUIT = '#161c20';
/** The number plate: it reads the same when the vehicle is mirrored (`spiegel`). */
const KENTEKEN = 'VT-00-TV';
/** The near side of the hatchback, with its wheels and its mirror; `kant` -1: the front is on the left. */
function autoZij(p: Teken, r: Plek, kleur: string, op?: (p: Teken) => void, kant: 1 | -1 = 1): void {
  const naad = tint(kleur, -0.5);
  const verf = lak(p, kleur, r(100, 0, 112), r(380, 0, 112), Math.abs(r(240, 0, 20)[1] - r(240, 0, 112)[1]));
  const S = zij(r, GROND, autoInset);
  p.op(S, () => {
    const boven = `L${DAK.map(at).join('L')}L334 312C362 313 384 316 403 319V392`;
    const d = kant > 0 ? `M34 392C24 380 20 362 21 342C22 318 28 304 42 298${boven}Z` : `M73 392V298${boven}Z`;
    p.v(d, verf, () => {
      op?.(p);
      // The crease under the door handles, and the light that the door catches under it
      p.p('M24 330C140 322 280 326 392 341C280 331 140 328 24 336Z', tint(kleur, -0.45), { o: 0.35 });
      p.p('M24 336C140 328 280 331 392 343C280 340 140 338 24 346Z', tint(kleur, 0.6), { o: 0.22 });
      p.l('M204 258V376Q204 380 199 380H160C156 352 140 334 112 330C96 326 92 312 100 300M204 380H308C318 362 322 336 318 306', naad, 1.8);
      p.l('M42 299C140 300 240 304 334 313', naad, 1.4, { o: 0.6 });
    });
    p.p('M62 299C74 282 90 266 110 260C150 252 200 251 220 253C240 254 254 258 264 265L322 310C240 302 150 300 62 299Z', RUIT);
    const ruit = (d: string) => p.p(d, p.lin(0, 256, 0, 308, [0, '#c4dce7'], [0.45, '#7fa5b7'], [1, '#456879']));
    ruit('M70 296C80 282 92 270 104 265L100 297Z');
    ruit('M107 297L111 264C140 257 174 256 197 256V300Z');
    ruit('M207 256C234 256 248 260 258 267L308 306C270 303 240 301 207 300Z');
    p.p('M128 298L148 258H168L146 299ZM226 301L244 258L256 266L240 302Z', '#ffffff', { o: 0.18 });
    for (const x of [172, 272]) p.p(blok(x, 313, 24, 6, 3), tint(kleur, 0.3)).l(`M${x + 1} 319.5H${x + 23}`, naad, 1.6);
    if (kant > 0) p.p('M21 312C32 306 42 306 50 309L44 326Q32 332 21 332Z', p.lin(21, 0, 50, 0, [0, '#8e1712'], [1, '#d5312a']));
    // The arches stand out a little
    for (const x of [112, 360]) p.p(`M${x - 42} 393C${x - 47} 326 ${x + 47} 326 ${x + 42} 393Z`, '#0b0e10').l(`M${x - 42} 391C${x - 47} 326 ${x + 47} 326 ${x + 42} 391`, tint(kleur, 0.12), 2.6);
  });
  wielen(p, r, [112, 360], 381, 35, undefined, kant);
  p.op(zij(r, GROND, -12), () => p.p('M288 296C290 286 304 284 312 288Q318 292 316 302Q302 308 290 304Q287 301 288 296Z', p.lin(0, 284, 0, 306, [0, tint(kleur, 0.35)], [1, tint(kleur, -0.4)])));
}
/** The dark floor between the wheels, the wheel on the far side. */
function onderkant(p: Teken, r: Plek, x: number): void {
  p.p(`M${[r(96, 20, 14), r(398, 20, 14), r(398, AUTO_B - 20, 14), r(398, AUTO_B - 20, 60), r(96, AUTO_B - 20, 60), r(96, 20, 60)].map(at).join('L')}Z`, '#0c0f11');
  p.op(zij(r, GROND, AUTO_B - 30), () => p.e(x, 381, 35, 35, '#0d1012'));
}
/** The roof across the body at each place of its line `lijn`: a little round, its ends too. */
function dakbogen(r: Plek, lijn: Pt[], b: number, inset: Neus['inset'], [achter, voor]: Pt): ((u: number) => Pt)[] {
  return lijn.map(([x, y], n) => (u) => {
    const i = inset(x, GROND - y);
    return r(x + (n ? (n < lijn.length - 1 ? 0 : voor) : achter) * bol(u), i + ((b - 2 * i) * u) / 100, GROND - y + 5 * bol(u));
  });
}
function dakvlak(p: Teken, bogen: ((u: number) => Pt)[], kleur: string, k0 = 0.12, k1 = 0.42): void {
  // What holds all its places: the crown shows where it is higher than the edges
  const q = bogen.flatMap((f) => [...Array(11).keys()].map((i) => f(i * 10))).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const rand = (rij: Pt[]) => {
    const uit: Pt[] = [];
    for (const c of rij) {
      for (let a, b; (a = uit.at(-2)) && (b = uit.at(-1)) && (b[0] - a[0]) * (c[1] - a[1]) <= (b[1] - a[1]) * (c[0] - a[0]); ) uit.pop();
      uit.push(c);
    }
    return uit;
  };
  const m = bogen[bogen.length >> 1];
  p.p(`M${[...rand(q), ...rand(q.reverse())].map(at).join('L')}Z`, p.lin(m(0)[0], m(60)[1] - 4, m(0)[0], m(0)[1] + 4, [0, tint(kleur, k0)], [1, tint(kleur, k1)]));
}
const autoDak = (r: Plek) => dakbogen(r, DAK, AUTO_B, autoInset, [-10, 12]);
/** The windscreen between two curves across the body: the seats behind it, a shine, the wipers. */
function voorruit(p: Teken, W: Plane): void {
  p.p(heel(W), RUIT);
  p.op(W, () => {
    p.p('M5 6C30 5 70 5 95 6L97 92C70 95 30 95 3 92Z', p.lin(0, 5, 0, 95, [0, '#cfe5ee'], [0.5, '#7ea6b8'], [1, '#3e6072']));
    p.p('M14 60C14 40 34 40 34 60V93H12ZM62 60C62 40 82 40 82 60V93H60Z', '#22313b', { o: 0.4 });
    p.p('M20 5H44L30 94H4Z', '#ffffff', { o: 0.2 });
    p.p(blok(44, 6, 12, 12, 4), RUIT).l('M18 91L50 83M54 91L84 83', RUIT, 2);
  });
}
/** Paint, light and shade on the nose or the tail; `op` draws what is on it. */
function rondom(p: Teken, F: Plane, kleur: string, op: () => void): void {
  p.v(heel(F), lak(p, kleur, F(4, 0), F(60, 0), Math.abs(F(30, 100)[1] - F(30, 0)[1])), () => {
    p.op(F, () => {
      p.p('M0 0H100V100H0Z', p.lin(0, 50, 86, 50, [0, '#ffffff', 0], [0.22, '#ffffff', 0.16], [0.45, '#000000', 0], [1, '#0a0c1c', 0.34]), { stroke: 'none' });
      op();
    });
  });
}
/** The number plate, flat on the curve. */
function plaatje(p: Teken, x: number, y: number, w: number, h: number, leeg = false): void {
  const [l, o] = [x - w / 2, y - h / 2];
  p.p(blok(l, o, w, h, 1.5), '#f6c21c', { stroke: '#22292e', sw: 1.4 }).p(blok(l, o, w * 0.1, h), '#1f56a8');
  if (!leeg)
    p.op(
      (u, v) => [l + (w * u) / 100, o + (h * v) / 24],
      () => p.text(55, 19, 19, KENTEKEN, '#1b1b1b', {}, 'middle', 76),
    );
}
/** A shape and its mirror image on the far side. */
const twee = (d: (x: (u: number) => number) => void): void => {
  d((u) => u);
  d((u) => 100 - u);
};
/** Under the open bonnet: the dark bay with the engine, the battery and the tank for the washer. */
function motorruim(p: Teken, r: Plek): void {
  p.op(
    (u, v) => r(336 + 0.9 * v, 20 + 1.46 * u, 103 - 0.0026 * v * v),
    () => {
      p.p('M0 0H100L96 92H4Z', '#0f1316');
      p.p(blok(26, 14, 46, 58, 5), p.lin(26, 14, 72, 72, [0, '#c9d1d6'], [1, '#6b777f'])).l('M34 24H64M34 36H64M34 48H64M34 60H64', '#4a555c', 4);
      p.e(38, 78, 5, 6, '#f2c21c');
      p.p(blok(78, 12, 16, 34, 3), '#2f3a41').p(blok(80, 15, 5, 7, 1), '#d5312a').p(blok(88, 15, 5, 7, 1), '#2f78b4');
      p.p(blok(6, 44, 14, 32, 3), '#e8f0f3').p(blok(9, 40, 8, 8, 2), '#2f78b4');
    },
  );
}
/** A hatchback from its front corner; `op` is painted on the side. */
function auto(p: Teken, kleur: string, op?: (p: Teken) => void, dak?: (p: Teken, r: Plek) => void, los = false, open = false): void {
  const r = autoKijk();
  if (!los) schaduw(p, r, 476, AUTO_B);
  onderkant(p, r, 360);
  const dakrand = autoDak(r);
  dakvlak(p, dakrand, kleur);
  const F = ronding(r, NEUS);
  // The bonnet, from under the windscreen to the curve of the nose
  const voet = (u: number): Pt => r(332 + 16 * bol(u), dwars(3, u), 104 + 5 * bol(u));
  const K = tussen(voet, (u) => F(u, 0));
  const [k0, k1] = [K(20, 0), K(60, 100)];
  p.p(heel(K), p.lin(k0[0], k0[1], k1[0], k1[1], [0, tint(kleur, 0.22)], [0.5, tint(kleur, 0.46)], [1, tint(kleur, 0.24)]));
  if (open) motorruim(p, r);
  else p.op(K, () => p.l('M22 6C24 40 26 70 30 96M78 6C76 40 74 70 70 96', tint(kleur, -0.2), 1.8, { o: 0.5 }));
  voorruit(p, tussen(dakrand[DAK.length - 1], voet));
  rondom(p, F, kleur, () => {
    // The grille between the lamps, the plate, the air intake in the bumper
    p.p('M33 25C44 27 56 27 67 25L64 38C56 40 44 40 36 38Z', '#14181b').l('M35 31C45 33 55 33 65 31', '#8b979f', 1.6).e(50, 29, 3, 6, '#e6ebee');
    p.p('M22 68C40 72 60 72 78 68L74 88C60 91 40 91 26 88Z', '#14181b').l('M25 78C42 81 58 81 75 78', '#3a444b', 1.6);
    plaatje(p, 50, 54, 22, 13, los);
    twee((x) => {
      p.p(`M${x(5)} 14C${x(14)} 15 ${x(24)} 19 ${x(32)} 26L${x(31)} 38C${x(24)} 40 ${x(16)} 38 ${x(11)} 33C${x(8)} 28 ${x(6)} 20 ${x(5)} 14Z`, p.lin(x(5), 14, x(32), 38, [0, '#ffffff'], [1, '#9fb3bd']), { stroke: '#323b41', sw: 1.6 });
      p.e(x(18.5), 27, 3.6, 7, '#33424b').e(x(18.2), 26, 2.2, 4.5, '#ffffff').e(x(26), 31, 2.4, 4.5, '#dfe9ee');
      p.p(`M${x(9)} 70C${x(13)} 70 ${x(16)} 71 ${x(18)} 72L${x(17)} 82C${x(14)} 82 ${x(12)} 80 ${x(10)} 78Z`, '#1b2125').e(x(13.5), 76, 1.8, 3.4, '#f3f6f7');
    });
    p.l('M0 93C30 95 70 95 100 93', '#14181b', 5);
  });
  autoZij(p, r, kleur, op);
  dak?.(p, r);
}

export interface Achter {
  licht?: boolean;
  /** The number plate: how much bigger than real. */
  plaat?: number;
}
/** The hatchback from its back corner, in the space of `r`. */
export function autoAchter(p: Teken, r: Plek, kleur: string, { licht, plaat = 1 }: Achter = {}): void {
  onderkant(p, r, 112);
  const dakrand = autoDak(r);
  dakvlak(p, dakrand, kleur);
  const F = ronding(r, STAART);
  // The tail door: its window slopes, then the back goes round to the bumper
  const L = tussen(dakrand[0], (u) => F(u, 0));
  p.p(heel(L), tint(kleur, 0.14));
  p.op(L, () => {
    p.p('M8 6C36 3 64 3 92 6L95 82C70 88 30 88 5 82Z', RUIT);
    p.p('M12 11C38 8 62 8 88 11L91 77C68 82 32 82 9 77Z', p.lin(0, 10, 0, 84, [0, '#cfe5ee'], [0.5, '#7ea6b8'], [1, '#3e6072']));
    p.p('M22 10H46L32 80H12Z', '#ffffff', { o: 0.2 }).l('M50 84L74 66', RUIT, 2.4);
  });
  rondom(p, F, kleur, () => {
    p.l('M30 0L31 56C40 60 60 60 69 56L70 0', tint(kleur, -0.55), 1.8, { o: 0.8 });
    p.p('M0 78C30 82 70 82 100 78V100H0Z', '#1d2429').p('M68 88H80V94H68Z', '#8d989f');
    const [w, h] = [26 * plaat, 13 * plaat];
    const y = 36;
    plaatje(p, 50, y, w, h);
    twee((x) => {
      p.p(`M${x(3)} 10C${x(14)} 9 ${x(24)} 11 ${x(30)} 15L${x(28)} 38C${x(22)} 41 ${x(14)} 38 ${x(10)} 32C${x(6)} 26 ${x(4)} 18 ${x(3)} 10Z`, licht ? '#ff3b2e' : p.lin(x(3), 10, x(30), 40, [0, '#e0453c'], [1, '#8e1712']), { stroke: '#4c0c08', sw: 1.4 });
      p.p(`M${x(14)} 26L${x(27)} 27L${x(26)} 33C${x(22)} 34 ${x(18)} 33 ${x(16)} 31Z`, '#ffd9a0');
      if (licht) p.gloed(x(18), 21, 9, 12, '#fff1ee', 0.95);
    });
  });
  autoZij(p, r, kleur, undefined, -1);
}

export interface BusKleuren {
  /** Windows along the side (a minibus) instead of a closed cargo box. */
  ramen?: boolean;
  /** What is painted on the side. */
  op?: (p: Teken) => void;
  /** What stands on the roof. */
  dak?: (p: Teken, r: Plek) => void;
  /** What is painted on the bonnet: ambulance. */
  neus?: string;
  /** The sliding door open: you see the seats. */
  open?: boolean;
}
const BUS_B = 184;
const BUS_H = 276;
const BUS_DAK: Pt[] = [[40, 143], [70, 141], [180, 140], [280, 142], ...bocht([280, 142], [302, 143], [314, 149], [322, 162], 6)];
/** A van from its front corner. */
function busje(p: Teken, kleur: string, { ramen, op, dak, neus: tekst, open }: BusKleuren = {}): void {
  const r = maten(kijk(462, BUS_B, 224, { hoek: 36, neer: 8, ver: 2600 }), {
    hoog: 0.735,
  });
  schaduw(p, r, 462, BUS_B);
  const inset = (_: number, z: number) => 2 + Math.max(0, z - 170) * 0.13 + Math.max(0, 70 - z) * 0.1;
  const S = zij(r, GROND, inset);
  p.p(`M${[r(60, 20, 20), r(414, 20, 20), r(414, BUS_B - 20, 20), r(414, BUS_B - 20, 60), r(60, 20, 60)].map(at).join('L')}Z`, '#0c0f11');
  p.op(zij(r, GROND, BUS_B - 30), () => p.e(372, 379, 37, 37, '#0d1012'));
  const bogen = dakbogen(r, BUS_DAK, BUS_B, inset, [0, 12]);
  dakvlak(p, bogen, kleur, -0.05, 0.4);
  const F = ronding(r, { b: BUS_B, van: 413, uit: 27, buik: 17, boven: (x) => 176 - 32 * Math.max(0, (x - 362) / 78) ** 2, onder: 28, inset });
  const voet = (u: number): Pt => r(364 + 14 * bol(u), 3 + ((BUS_B - 6) * u) / 100, 176 + 5 * bol(u));
  const K = tussen(voet, (u) => F(u, 0));
  const [k0, k1] = [K(20, 0), K(60, 100)];
  p.p(heel(K), p.lin(k0[0], k0[1], k1[0], k1[1], [0, tint(kleur, 0.16)], [0.5, tint(kleur, 0.38)], [1, tint(kleur, 0.2)]));
  if (tekst)
    p.op(
      (u, v) => K(u, v * 1.6),
      () => p.text(44, 44, 13, tekst, '#1f56a8', {}, 'middle', 46),
    );
  else p.op(K, () => p.l('M20 6L27 94M80 6L73 94', tint(kleur, -0.25), 1.8, { o: 0.5 }));
  voorruit(p, tussen(bogen[bogen.length - 1], voet));
  rondom(p, F, kleur, () => {
    p.p('M33 14C44 16 56 16 67 14L64 34C56 36 44 36 36 34Z', '#14181b').l('M35 21C45 23 55 23 65 21M36 28C45 30 55 30 64 28', '#8b979f', 1.6).e(50, 24, 3.4, 7, '#e6ebee');
    p.p('M0 72C30 75 70 75 100 72V100H0Z', '#20272c').p('M26 80C42 82 58 82 74 80L71 92C58 94 42 94 29 92Z', '#0c0f11');
    plaatje(p, 50, 53, 22, 11);
    twee((x) => {
      p.p(`M${x(5)} 8C${x(14)} 5 ${x(24)} 8 ${x(31)} 13L${x(31)} 35C${x(24)} 38 ${x(15)} 36 ${x(10)} 31C${x(7)} 25 ${x(5)} 16 ${x(5)} 8Z`, p.lin(x(5), 8, x(31), 38, [0, '#ffffff'], [1, '#9fb3bd']), { stroke: '#323b41', sw: 1.6 });
      p.e(x(17.5), 21, 4.2, 8.5, '#33424b').e(x(17.2), 20, 2.6, 5.4, '#ffffff').e(x(25.5), 25, 2.6, 5.4, '#dfe9ee');
      p.e(x(14), 82, 2.4, 3.6, '#f3f6f7', { stroke: '#0c0f11', sw: 2 });
    });
  });
  const verf = lak(p, kleur, r(100, 0, 270), r(380, 0, 270), Math.abs(r(240, 0, 28)[1] - r(240, 0, 270)[1]));
  p.op(S, () => {
    const d = `M28 388C22 384 22 376 22 366V176C22 156 30 144 48 143${BUS_DAK.map((q) => `L${at(q)}`).join('')}L364 240C382 241 400 246 415 254V388Z`;
    p.v(d, verf, () => {
      op?.(p);
      p.p('M20 354H460V390H20Z', '#1c2328', { o: 0.85 });
      p.l('M246 150V354M136 150V354M246 354H350C360 330 356 280 344 244', tint(kleur, -0.5), 2.2, { o: 0.8 });
      p.l('M30 262H244', tint(kleur, -0.4), 2, { o: 0.5 });
    });
    if (ramen)
      for (const [x, w] of [
        [36, 90],
        [146, 90],
      ]) {
        p.p(blok(x, 164, w, 74, 8), '#1b2227');
        glas(p, blok(x + 5, 169, w - 10, 64, 6), 168, 234);
        p.p(`M${x + 30} 233L${x + 48} 169H${x + 62}L${x + 44} 233Z`, '#ffffff', { o: 0.18 });
      }
    if (open)
      p.v('M138 366V160Q138 152 146 152H246V366Z', p.lin(138, 152, 246, 366, [0, '#14191c'], [1, '#39434a']), () => {
        // The bench inside, the light from the other window, the step
        p.p(blok(150, 172, 76, 58, 6), '#7ea6b8').p(blok(150, 172, 76, 58, 6), '#0f1417', { o: 0.35 });
        p.p('M150 330V236Q150 218 168 218H186Q200 218 202 236L206 296H232Q240 298 240 308V330Z', p.lin(150, 218, 240, 330, [0, '#6f8fa6'], [1, '#27394a']));
        p.p(blok(156, 196, 38, 24, 8), '#4f6f86').l('M204 298H236', '#9fbccf', 4, { o: 0.7 });
        p.p(blok(138, 336, 108, 30), '#7f8b93').p(blok(138, 336, 108, 7), '#c3ccd2');
      });
    p.p('M256 164H304C312 166 316 170 320 178L352 244H256Z', '#1b2227');
    glas(p, 'M262 170H303C308 172 311 176 314 182L342 238H262Z', 168, 240);
    p.p('M274 238L292 170H303L284 238Z', '#ffffff', { o: 0.2 });
    p.p(blok(258, 262, 26, 7, 3), '#2a3137').p(blok(216, 262, 24, 7, 3), '#2a3137');
    p.p(blok(22, 262, 9, 58, 4), p.lin(22, 0, 31, 0, [0, '#96201a'], [1, '#e0453c']));
    for (const x of [108, 372]) p.p(`M${x - 43} 389C${x - 48} 322 ${x + 48} 322 ${x + 43} 389Z`, '#0b0e10');
  });
  wielen(p, r, [108, 372], 380, 36);
  if (open)
    p.op(zij(r, GROND, (x, z) => inset(x, z) - 9), () => {
      p.p(blok(24, 151, 108, 206, 8), tint(kleur, -0.55), { t: 'translate(4 3)' }).p(blok(24, 151, 108, 206, 8), p.lin(24, 151, 132, 357, [0, tint(kleur, 0.35)], [1, tint(kleur, -0.14)]));
      p.p(blok(34, 164, 88, 72, 8), '#1b2227');
      glas(p, blok(39, 169, 78, 62, 6), 168, 234);
      p.p(blok(108, 258, 9, 26, 4), '#2a3137');
    });
  p.op(zij(r, GROND, -14), () => p.p('M323 214C323 204 330 202 338 203Q346 205 346 214V238Q345 248 335 248Q323 248 323 240Z', '#20272c').p(blok(326, 209, 8, 34, 4), '#46525a'));
  p.op(zij(r, GROND, BUS_B + 12), () => p.p(blok(336, 206, 20, 40, 7), '#20272c'));
  dak?.(p, r);
}

const autos: Record<string, () => JSX.Element> = {};
export interface Plaats {
  kleur?: string;
  x?: number;
  y?: number;
  s?: number;
  /** The front to the left. */
  spiegel?: boolean;
}
const plaats = ({ x = 60, y = 104, s = 1, spiegel }: Plaats): string => `translate(${r1(x - (spiegel ? -60 : 60) * s)} ${r1(y - 104 * s)}) scale(${spiegel ? -s : s} ${s})`;
/** Mirrored, its wheels turn the other way. */
const om = ({ spiegel }: Plaats) => (spiegel ? ({ '--rol': -3 } as CSSProperties) : undefined);
/** A car in this colour; (x, y) is the ground under its middle, `s` its scale (1 = 113 wide, 66 high). */
export function Auto({ kleur = '#2f78b4', ...waar }: Plaats) {
  autos[kleur] ??= teken(`auto${kleur.slice(1)}`, (p) => auto(p, kleur, undefined, undefined, true));
  return <g transform={plaats(waar)} style={om(waar)}>{autos[kleur]()}</g>;
}
/** The red car with its bonnet up; the bonnet is apart, so that it can go up on the intro card. */
export const autoOpen = teken('autoOpen', (p) => auto(p, '#b92a21', undefined, undefined, false, true));
/** The lining of the open bonnet: from its hinge under the windscreen up and forward. */
const kapVlak =
  (r: Plek): Plane =>
  (u, v) =>
    r(340 + 0.42 * v, dwars(8, u), 106 + 0.86 * v - 0.0012 * v * v);
/** The rod that holds the bonnet up. */
export const steun = teken('motorkapsteun', (p) => {
  const r = autoKijk();
  p.l(`M${at(r(412, 160, 90))}L${at(kapVlak(r)(84, 78))}`, '#8d989f', 5);
});
export const motorkap = teken('motorkap', (p) => {
  const r = autoKijk();
  const K = kapVlak(r);
  p.op(K, () => {
    p.p('M0 0H100V94Q98 104 88 105Q50 110 12 105Q2 104 0 94Z', p.lin(0, 0, 0, 104, [0, '#e2574c'], [1, '#f2857b']));
    p.p('M4 3H96V91Q95 99 86 100Q50 104 14 100Q5 99 4 91Z', p.lin(0, 0, 100, 100, [0, '#a5251d'], [1, '#6d120d']));
    p.p('M14 10H44V84L18 88ZM56 10H86L82 88L56 84Z', '#570d09', { o: 0.75 });
  });
});
const bussen: Record<string, () => JSX.Element> = {};
/** A van in this colour, placed as `Auto`. */
export function Bus({ kleur = '#eef2f4', ramen = false, open = false, ...waar }: Plaats & { ramen?: boolean; open?: boolean }) {
  const key = `${kleur}${ramen}${open}`;
  bussen[key] ??= teken(`bus${kleur.slice(1)}${ramen ? 'r' : ''}${open ? 'o' : ''}`, (p) => busje(p, kleur, { ramen, open }));
  return <g transform={plaats(waar)} style={om(waar)}>{bussen[key]()}</g>;
}

/** A blue light bar across the roof, from `x` to `x + l`, at height `z`. */
function zwaailicht(p: Teken, r: Plek, x: number, l: number, y0: number, y1: number, z: number): void {
  const [mx, my] = r(x + l / 2, (y0 + y1) / 2, z + 10);
  p.gloed(mx, my - 6, 92, 44, '#49a8ff', 0.6);
  const hoog = 20;
  p.op(bovenop(r, z), () => p.p(blok(x - 3, y0 - 3, l + 6, y1 - y0 + 6, 3), '#22292e'));
  p.op(bovenop(r, z + hoog), () => p.p(blok(x, y0, l, y1 - y0, 4), '#9dd2ff'));
  p.op(zij(r, z + hoog, y0), () => p.p(blok(x, 0, l, hoog, 2), p.lin(0, 0, 0, hoog, [0, '#6db7fb'], [0.5, '#2478dc'], [1, '#0f4596'])));
  p.op(voor(r, z + hoog, x + l), () => p.p(blok(y0, 0, y1 - y0, hoog, 2), p.lin(0, 0, 0, hoog, [0, '#4a9ef2'], [0.5, '#1c63c4'], [1, '#0c3a80'])));
}
/** The slanted blue and red stripes of the emergency services, between two heights of the side drawing. */
function strepen(p: Teken, y0: number, y1: number, stap: number): void {
  const s = (y1 - y0) * 0.55;
  for (let x = -40; x < 480; x += stap)
    p.p(`M${x} ${y1}L${x + s} ${y0}H${x + s + stap * 0.42}L${x + stap * 0.42} ${y1}Z`, '#1f56a8').p(`M${x + stap * 0.46} ${y1}L${x + s + stap * 0.46} ${y0}H${x + s + stap * 0.7}L${x + stap * 0.7} ${y1}Z`, '#d8352b');
}

/** The police car: white with the blue and red slanted stripes. */
const politieauto = teken('politie', (p) => {
  auto(
    p,
    '#eef1f3',
    (q) => {
      strepen(q, 324, 362, 42);
      q.text(238, 319, 17, 'POLITIE', '#1f56a8', {}, 'middle', 76);
    },
    (q, r) => zwaailicht(q, r, 184, 26, 46, AUTO_B - 46, 172),
  );
});
export const politie = rijdt(politieauto, 'from', -40, -5);

/** The Dutch ambulance: yellow, with the blue and red stripes and the star. */
const ziekenauto = teken('ambulance', (p) => {
  busje(p, '#f5c518', {
    dak: (q, r) => zwaailicht(q, r, 250, 30, 26, BUS_B - 26, BUS_H - 2),
    neus: 'AMBULANCE',
    op: (q) => {
      strepen(q, 292, 352, 52);
      for (const a of [0, 60, 120]) q.p(blok(80, 168, 24, 84, 2), '#1f56a8', { t: `rotate(${a} 92 210)` });
      q.l('M92 182V238M92 192C80 197 104 206 92 210C80 215 104 223 92 228', '#ffffff', 4);
      q.text(192, 254, 21, 'AMBULANCE', '#1f56a8', {}, 'middle', 100);
    },
  });
});
export const ambulance = rijdt(ziekenauto, 'from', -40, -5);
export const personenbusje = rijdt(
  teken('minibus', (p) => busje(p, '#2a8fd0', { ramen: true })),
  'from',
  -40,
  -5,
);
export const bestelbus = rijdt(
  teken('bestelbus', (p) => busje(p, '#eef2f4', { op: (q) => q.p('M20 210H470V226H20Z', '#f2781c') })),
  'from',
  -40,
  -5,
);

export const VRACHT_B = 190;
/** A truck of two axles behind is about 9 m long, 2.55 wide and 3.7 high: its box is longer than its drawing, and lower. */
const LANG = 1.4;
const LAAG = 0.81;
export const VRACHT_LANGER = 300 * (LANG - 1);
export const vrachtMaat = (r: Plek): Plek => maten(r, { hoog: LAAG, van: 14, tot: 314, lang: LANG });
/** On the side of the box: what keeps its own shape there (a logo), about (x, y). */
const recht = (p: Teken, x: number, y: number, draw: () => void): void => {
  p.op((u, v) => [x + (u - x) / LANG, y + (v - y) / LAAG], draw);
};
interface Laadbak {
  /** The colour of the closed box. */
  bak?: string;
  /** On the roof of the box and the cab. */
  dak?: (p: Teken, r: Plek) => void;
  /** Something else than a closed box behind the cab. */
  opbouw?: (p: Teken, r: Plek) => void;
  /** The curtains are drawn, a lamp burns behind them. */
  gordijn?: boolean;
}
/** The near side of the truck: the cab and, with `kist`, its closed box. */
export function vrachtZij(p: Teken, r: Plek, cabine: string, bak: string, kist = true, op?: (p: Teken) => void): void {
  const verf = lak(p, cabine, r(330, 0, 300), r(430, 0, 300), Math.abs(r(380, 0, 32)[1] - r(380, 0, 300)[1]));
  p.op(zij(r, GROND), () => {
    p.v('M326 384V136C326 122 332 116 344 115L409 114L432 206V384Z', verf, () => {
      p.l('M334 150V336M334 336H396C410 330 412 280 408 222', tint(cabine, -0.5), 2.4);
      p.p('M326 322H460V390H326Z', '#20272c');
    });
    p.p('M342 156Q342 149 349 149H396Q402 149 404 155L420 226Q421 234 414 234H350Q342 234 342 226Z', RUIT);
    glas(p, 'M348 160Q348 155 353 155H394Q398 155 399 159L413 223Q414 228 409 228H353Q348 228 348 223Z', 154, 230);
    p.p('M362 228L380 156H394L376 228Z', '#ffffff', { o: 0.2 });
    p.p(blok(350, 254, 28, 8, 3), '#22292e');
    if (kist) {
      p.v(blok(14, 92, 300, 250, 3), p.lin(0, 92, 0, 342, [0, tint(bak, 0.7)], [0.2, tint(bak, 0.25)], [0.75, tint(bak, -0.06)], [1, tint(bak, -0.26)]), () => {
        for (let x = 60; x < 310; x += 50) p.l(`M${x} 100V336`, tint(bak, -0.22), 2, { o: 0.7 });
        op?.(p);
      });
      p.p(blok(14, 92, 300, 8, 2), '#8d989f').p(blok(14, 334, 300, 9, 2), '#8d989f');
    }
    p.p(blok(18, 344, 22, 14, 3), '#c8342b');
    p.p(blok(214, 346, 88, 40, 4), p.lin(0, 346, 0, 386, [0, '#aab4bb'], [1, '#5b666e']));
    for (const x of [78, 160, 386]) p.p(`M${x - 43} 376C${x - 46} 318 ${x + 46} 318 ${x + 43} 376Z`, '#0c0f11');
  });
}
/** A truck with a closed box, from its front corner; `op` is what is on the box, `kop` what is on its front. */
export function vrachtauto(p: Teken, cabine: string, op?: (p: Teken) => void, kop?: (p: Teken, r: Plek) => void, { bak = '#e6ebee', dak, opbouw, gordijn }: Laadbak = {}): void {
  const B = VRACHT_B;
  const H = 324;
  const r = vrachtMaat(kijk(462 + VRACHT_LANGER, B, 278, { hoek: 36, neer: 7, ver: 2800 }));
  schaduw(p, r, 462, B);
  p.p(`M${at(r(22, 14, 26))}L${at(r(446, 14, 26))}L${at(r(446, B - 14, 26))}L${at(r(446, B - 14, 80))}L${at(r(22, 14, 80))}Z`, '#0c0f11');
  p.op(zij(r, GROND, B - 34), () => p.e(386, 376, 40, 40, '#0d1012'));
  p.op(zij(r, GROND, 6), () => p.p('M22 340H440V368H22Z', p.lin(0, 340, 0, 368, [0, '#3f484f'], [1, '#15191c'])));
  // The box: top, front, side
  if (!opbouw) {
    p.op(bovenop(r, H), () => p.p(blok(14, 0, 300, B, 3), tint(bak, 0.6)));
    p.op(voor(r, GROND, 314), () => p.p(blok(0, 92, B, 250, 3), p.lin(0, 0, B, 0, [0, tint(bak, -0.16)], [1, tint(bak, -0.36)])));
  }
  kop?.(p, r);
  // The cab: roof, windscreen, front
  const G = ronding(r, { b: B, van: 431, uit: 20, buik: 5, boven: () => 302, onder: 30, inset: () => 0, leun: (z) => Math.max(0, z - 210) * 0.24 });
  const dakje = tussen((u) => r(328, (B * u) / 100, 301 + 6 * bol(u)), (u) => G(u, 0));
  p.p(heel(dakje), tint(cabine, 0.3));
  /** Across (0..`B`) and down, as on the side. */
  const F: Plane = (u, v) => G((u / B) * 100, (v - 114) / 2.72);
  rondom(p, G, cabine, () => {});
  p.op(F, () => {
    p.p('M13 146C60 140 130 140 177 146L184 236C130 240 60 240 6 236Z', RUIT);
    p.p('M19 152C62 147 128 147 171 152L177 230C128 234 62 234 13 230Z', p.lin(0, 146, 0, 230, [0, '#cfe5ee'], [0.5, '#7ea6b8'], [1, '#3e6072']));
    p.p('M34 200C34 184 62 184 62 200V228H28ZM126 200C126 184 154 184 154 200V228H120Z', '#22313b', { o: 0.45 }).p('M46 147H84L62 229H24Z', '#ffffff', { o: 0.2 });
    if (gordijn) p.p(`M19 148Q${B / 2} 146 ${B - 19} 148L${B - 14} 228Q${B / 2} 230 14 228Z`, p.lin(0, 146, 0, 230, [0, '#8a6bb0'], [1, '#5d4384'])).l('M34 150L30 226M52 149L49 227M70 149L69 228M95 149V228M120 149L121 228M138 149L141 227M156 150L160 226', '#46306a', 3);
    p.l('M34 226L92 214M104 226L160 214', '#171d21', 2.4);
    // The sun visor over the windscreen
    p.p('M12 134C60 127 130 127 178 134L176 156C130 150 60 150 14 156Z', '#20272c');
    p.p('M30 252C60 247 130 247 160 252L150 316C120 320 70 320 40 316Z', '#14181b')
      .l('M36 264C70 260 120 260 154 264M38 278C70 274 120 274 152 278M40 292C70 289 120 289 150 292M42 305C70 303 120 303 148 305', '#59656d', 2.2)
      .p(blok(82, 250, 26, 11, 3), '#dfe5e8');
    p.p('M0 322C40 326 150 326 190 322V390H0Z', '#20272c')
      .p(blok(66, 346, 58, 18, 2), '#f6c21c')
      .text(95, 360, 13, KENTEKEN, '#1b1b1b', {}, 'middle', 50);
    twee((x) => {
      const q = (u: number) => x(u) * 1.9;
      p.p(`M${q(4)} 292C${q(10)} 288 ${q(18)} 292 ${q(22)} 298L${q(23)} 326C${q(18)} 330 ${q(10)} 328 ${q(6)} 322C${q(4)} 312 ${q(4)} 302 ${q(4)} 292Z`, p.lin(q(5), 292, q(22), 328, [0, '#ffffff'], [1, '#9fb3bd']), { stroke: '#323b41', sw: 1.8 });
      p.e(q(14.5), 312, 9, 11, '#33424b').e(q(14.3), 310, 5.6, 7, '#ffffff').e(q(12), 354, 6, 5, '#f3f6f7');
    });
  });
  dak?.(p, r);
  // The near side of the cab and of the box
  vrachtZij(p, r, cabine, bak, !opbouw, op);
  wielen(p, r, [78, 160, 386], 376, 40, 8);
  if (gordijn)
    p.op(zij(r, GROND), () => {
      p.p('M348 156H403L418 228H348Z', p.lin(348, 156, 410, 228, [0, '#ffe9a8'], [1, '#f0b84a']));
      p.p('M374 156H403L418 228H376Z', p.lin(374, 0, 416, 0, [0, '#8a6bb0'], [1, '#5d4384'])).l('M384 158L387 226M394 158L401 226', '#46306a', 3);
    });
  p.op(zij(r, GROND, -14), () => p.p('M418 158Q418 150 428 150Q440 150 440 160V202Q440 210 430 210Q418 210 418 202Z', '#20272c').p(blok(421, 156, 7, 46, 3), '#46525a'));
  opbouw?.(p, r);
  p.op(zij(r, GROND, B + 12), () => p.p(blok(430, 152, 20, 52, 6), '#20272c'));
}
/** The lorry, standing still. */
export const vrachtwagenStil = teken('vrachtwagen', (p) => vrachtauto(p, '#b92a21', (q) => q.p('M14 214H314V232H14Z', '#2f78b4').p('M14 236H314V242H14Z', '#b92a21')));
export const vrachtwagen = rijdt(vrachtwagenStil, 'slow', -44, -5);
const vlok = (p: Teken, x: number, y: number, r: number): void => {
  for (let a = 0; a < 180; a += 60)
    p.l(`M${x} ${y - r}V${y + r}M${x - r * 0.3} ${y - r * 0.85}L${x} ${y - r * 0.55}L${x + r * 0.3} ${y - r * 0.85}M${x - r * 0.3} ${y + r * 0.85}L${x} ${y + r * 0.55}L${x + r * 0.3} ${y + r * 0.85}`, '#2a8fd0', 8, {
      t: `rotate(${a} ${x} ${y})`,
    });
};
/** The refrigerated truck: a snowflake on the box, the cooling unit on its front, above the cab. */
export const koelwagen = teken('koelwagen', (p) =>
  vrachtauto(
    p,
    '#2f78b4',
    (q) => recht(q, 162, 214, () => vlok(q, 162, 214, 66)),
    (q, r) => {
      q.op(bovenop(r, 318), () => q.p(blok(314, 26, 34, 138, 3), '#ffffff'));
      q.op(voor(r, GROND, 348), () => {
        q.p(blok(26, 98, 138, 40, 4), q.lin(26, 0, 164, 0, [0, '#e6ebee'], [1, '#a8b3ba']));
        q.l('M38 108H152M38 117H152', '#5b666e', 4);
      });
      q.op(zij(r, GROND, 26), () => q.p(blok(314, 98, 34, 40, 2), '#eef2f4'));
    },
  ),
);

/** The refrigerated truck as a block, placed as `Auto`. */
export const Koelauto = (waar: Plaats) => <g transform={plaats(waar)} style={om(waar)}>{koelwagen()}</g>;

/** The fire engine: roller shutters along the side, the yellow band, the ladder and the blue lights on top. */
export const brandweer = rijdt(
  teken('brandweer', (p) =>
    vrachtauto(
      p,
      '#bb231a',
      (q) => {
        for (const x of [28, 124, 220]) {
          q.p(blok(x, 116, 86, 142, 5), '#7e8a92').p(blok(x + 4, 120, 78, 134, 3), q.lin(0, 120, 0, 254, [0, '#f4f7f8'], [0.5, '#c5ced4'], [1, '#939ea6']));
          for (let y = 132; y < 250; y += 12) q.l(`M${x + 4} ${y}H${x + 82}`, '#8b979f', 1.8, { o: 0.8 });
          q.p(blok(x + 32, 238, 22, 7, 2), '#39434a');
        }
        q.p('M14 272H314V298H14Z', '#f6d21c').p('M14 304H314V312H14Z', '#ffffff');
      },
      undefined,
      {
        bak: '#bb231a',
        dak: (q, r) => {
          zwaailicht(q, r, 352, 26, 20, 170, 304);
          q.op(zij(r, 352, 40), () => {
            q.l('M20 6H306M20 24H306', '#dfe6ea', 6);
            for (let x = 34; x < 304; x += 24) q.l(`M${x} 6V24`, '#aab5bc', 4);
          });
        },
      },
    ),
  ),
  'from',
  -40,
  -5,
);

/** The bin lorry: a green body with the loading hopper at the back and an orange beacon. */
const vuilnisauto = teken('vuilniswagen', (p) =>
  vrachtauto(
    p,
    '#e8edf0',
    (q) => {
      q.p('M14 268H314V286H14Z', '#f6d21c');
      q.p('M14 92H66L46 342H14Z', '#2b343a').p('M14 130H58L42 330H14Z', q.lin(14, 0, 58, 0, [0, '#0f1316'], [1, '#3a454c']));
      recht(q, 200, 192, () => {
        q.p(blok(158, 150, 84, 84, 6), '#ffffff', { o: 0.92 });
        // Three arrows round: waste that is used again
        for (const a of [0, 120, 240])
          q.p('M-10 -32H12V-40L30 -26L12 -12V-20H-10Z', '#2f8a4a', {
            t: `translate(200 192) rotate(${a})`,
          });
      });
    },
    undefined,
    {
      bak: '#3c9a57',
      dak: (q, r) => {
        const [x, y] = r(372, 60, 306);
        q.gloed(x, y - 14, 46, 32, '#ffb03a', 0.65);
        q.p(`M${x - 15} ${y}V${y - 14}Q${x - 14} ${y - 27} ${x} ${y - 27}Q${x + 14} ${y - 27} ${x + 15} ${y - 14}V${y}Z`, q.lin(x - 14, 0, x + 14, 0, [0, '#ffc062'], [0.5, '#f58a1a'], [1, '#b85a06']));
      },
    },
  ),
);
export const vuilniswagen = rijdt(vuilnisauto, 'slow', -40, -5);
export const Vuilnisauto = (waar: Plaats) => <g transform={plaats(waar)} style={om(waar)}>{vuilnisauto()}</g>;

/** The drum is drawn flat, over the frame from x 14 to 314: this puts it there. */
const trommel = (r: Plek): Plane => {
  const [a, b, c] = [r(24, 95, 88), r(314, 95, 88), r(24, 95, 330)];
  return (u, v) => {
    const [i, j] = [(u - 30) / 262, (326 - v) / 250];
    return [a[0] + (b[0] - a[0]) * i + (c[0] - a[0]) * j, a[1] + (b[1] - a[1]) * i + (c[1] - a[1]) * j];
  };
};
/** The concrete mixer: the drum with its spiral stripes lies tilted on the truck. */
const mixer = teken('betonmixer', (p) =>
  vrachtauto(p, '#2f78b4', undefined, undefined, {
    opbouw: (q, r) =>
      q.op(trommel(r), () => {
        const d = 'M60 91L136 76C170 69 205 74 228 85L275 111C302 126 317 142 312 162C308 190 300 215 288 233C272 252 246 255 226 251L172 243C148 238 120 220 98 199L44 141Z';
        // The frame under the drum: a leg at the cab, two at the back with the roller the drum turns on, the water tank
        q.p('M20 304H310V352H20Z', '#1f262b').p('M236 304L252 226H292L304 304Z', q.lin(0, 226, 0, 304, [0, '#5b676f'], [1, '#262e33']));
        q.l('M84 308L108 196L142 308M94 262H128', '#39434a', 11).p(blok(158, 258, 66, 38, 17), q.lin(0, 258, 0, 296, [0, '#f4f7f8'], [0.45, '#a9b5bc'], [1, '#4c575e'])).l('M176 259V295M206 259V295', '#59656d', 3);
        q.v(d, q.lin(196, 70, 164, 250, [0, '#ffffff'], [0.4, '#eceff0'], [0.75, '#b3bcc1'], [1, '#6d777d']), () => {
          // Two bands run round the drum in a spiral, from the mouth to the cab
          const op = (x: number, y: number) => `${(52 + x * 0.951 - y * 0.309).toFixed(1)} ${(116 + x * 0.309 + y * 0.951).toFixed(1)}`;
          const band = q.lin(196, 70, 164, 250, [0, '#ff9f45'], [0.4, '#ee7a22'], [1, '#8f3d06']);
          for (const x of [-6, 56, 120, 184, 246]) q.p(`M${op(x, -110)}C${op(x + 46, -50)} ${op(x + 40, 56)} ${op(x - 22, 110)}L${op(x + 6, 110)}C${op(x + 68, 56)} ${op(x + 72, -50)} ${op(x + 24, -110)}Z`, band);
          q.gloed(170, 104, 110, 15, '#ffffff', 0.75, 'rotate(4 170 104)');
        });
        // The track for the rollers, the mouth, the funnel over it and the spout under it
        q.l('M108 80C126 112 122 160 92 193', '#59656d', 9).l('M106 82C122 112 118 158 90 190', '#c4ced4', 3).p(blok(98, 194, 24, 15, 6), '#14181b');
        q.e(52, 116, 9, 26, '#14181b', { t: 'rotate(18 52 116)' });
        q.p('M18 52L84 62L66 104L42 98Z', q.lin(18, 0, 84, 0, [0, '#c4ced4'], [1, '#59656d'])).p('M18 52L84 62L80 70L22 61Z', '#eef2f4');
        q.p('M28 128L64 146L54 192L30 188Z', q.lin(26, 0, 64, 0, [0, '#c4ced4'], [1, '#4c575e'])).l('M66 306V150M84 306V158M66 176L84 180M66 202L84 206M66 228L84 232M66 254L84 258M66 280L84 284', '#7d8a92', 3.6);
      }),
  }),
);
export const Betonmixer = (waar: Plaats) => <g transform={plaats(waar)} style={om(waar)}>{mixer()}</g>;

/** The city bus, line 12 to the station; its doors are on the right, as here. */
const grotebus = (id: string, lijn: string, bord: string) => teken(id, (p) => {
  const [B, rood] = [182, '#b8352a'];
  const inset = (_: number, z: number) => 1 + Math.max(0, z - 100) * 0.05;
  const r = kijk(846, B, 220, { hoek: 60, neer: 7, ver: 1500 }, [10, 456, 400]);
  p.grond(236, 380, 216, 32, 0.45);
  p.p(`M${[r(30, 16, 14), r(816, 16, 14), r(816, B - 16, 14), r(816, B - 16, 60), r(30, 16, 60)].map(at).join('L')}Z`, '#0c0f11');
  p.op(zij(r, GROND, B - 30), () => p.e(640, 382, 34, 34, '#0d1012'));
  const lijnen = dakbogen(r, [[16, 209], [34, 204], [420, 203], [780, 204], [812, 206]], B, inset, [0, 12]);
  dakvlak(p, lijnen, rood, 0.1, 0.4);
  // The air conditioning on the roof
  p.op(zij(r, 236, 50), () => p.p('M300 6Q304 0 316 0H560Q572 0 578 6L590 30H288Z', p.lin(0, 0, 0, 30, [0, '#eef1f3'], [1, '#a9b1b7'])));
  const ruit = (d: string) => p.p(d, p.lin(0, 232, 0, 322, [0, '#a9cddd'], [0.5, '#5f8ba2'], [1, '#2f5468']));
  const F = ronding(r, { b: B, van: 811, uit: 18, buik: 8, boven: () => 210, onder: 24, inset });
  rondom(p, F, rood, () => {
    p.p('M0 74C30 77 70 77 100 74V100H0Z', '#2a3137');
    p.p('M3 6C30 1 70 1 97 6L98 60C70 65 30 65 2 60Z', RUIT);
    p.p('M6 21C30 18 70 18 94 21L95 57C70 61 30 61 5 57Z', p.lin(0, 18, 0, 60, [0, '#cfe6ef'], [0.5, '#7ea6b8'], [1, '#38596a']));
    p.p('M18 60C18 44 24 42 27 40C24 32 36 32 34 40C38 42 44 44 44 60Z', '#22313b', { o: 0.7 }).p('M24 20H44L28 60H9Z', '#ffffff', { o: 0.2 }).l('M22 60L46 44M56 61L80 45', RUIT, 2.4);
    p.op(
      (u, v) => [9 + u * 0.135, 7 + v * 0.13],
      () => p.text(10, 76, 88, lijn, '#ffb52e', {}, 'start').text(lijn ? 150 : 40, 76, 88, bord, '#ffb52e', {}, 'start', lijn ? 330 : 420),
    );
    twee((x) => {
      p.p(`M${x(5)} 70C${x(12)} 66 ${x(22)} 68 ${x(27)} 73L${x(26)} 82C${x(18)} 85 ${x(10)} 84 ${x(7)} 80Z`, '#14181b');
      p.e(x(12), 75.5, 3.4, 4.4, '#f0a33a').e(x(20), 76.5, 4, 5, '#fdf6d8');
    });
    plaatje(p, 50, 88, 24, 8, true);
  });
  const verf = lak(p, rood, r(100, 0, 208), r(780, 0, 208), Math.abs(r(500, 0, 24)[1] - r(500, 0, 208)[1]));
  p.op(zij(r, GROND, inset), () => {
    p.p('M12 392V222Q12 210 24 207L120 204H420H780L812 206V392Z', verf);
    p.p('M12 372H812V392H12Z', '#2a3137').p('M12 334H812V341H12Z', '#f3ece2');
    p.p('M26 230H812V326H26Q20 326 20 320V236Q20 230 26 230Z', RUIT);
    for (const [x, w] of [[28, 112], [146, 112], [264, 112], [500, 104], [610, 104]]) {
      ruit(blok(x, 236, w, 84, 5));
      for (const u of [30, 74]) p.p(`M${x + u - 16} 320C${x + u - 16} 300 ${x + u - 8} 298 ${x + u - 5} 294C${x + u - 12} 278 ${x + u + 12} 278 ${x + u + 5} 294C${x + u + 8} 298 ${x + u + 16} 300 ${x + u + 16} 320Z`, '#22313b', { o: 0.7 });
      p.p(`M${x + 20} 320L${x + 44} 236H${x + 64}L${x + 40} 320Z`, '#ffffff', { o: 0.14 });
    }
    for (const x of [386, 724]) {
      p.p(blok(x, 226, 106, 160, 5), RUIT);
      for (const d of [5, 55]) {
        ruit(blok(x + d, 234, 46, 142, 4));
        p.l(`M${x + (d < 9 ? 44 : 62)} 290V336`, '#e8b72c', 2.4);
      }
    }
    for (const x of [190, 640]) p.p(`M${x - 41} 392C${x - 46} 330 ${x + 46} 330 ${x + 41} 392Z`, '#0b0e10');
  });
  wielen(p, r, [190, 640], 382, 34, 8);
  // The mirrors hang from the corners of the roof
  for (const y of [-14, B + 12]) p.op(voor(r, GROND, y < 0 ? 842 : 826), () => p.l(`M${y < 0 ? 8 : B - 12} 212Q${y} 206 ${y} 226`, '#1a2025', 4).p(blok(y - 9, 224, 18, 44, 7), '#1f262b'));
});
const stadsbus = grotebus('stadsbus', '12', 'Station');
export const schoolbus = grotebus('schoolreisbus', '', 'Dierentuin');
export const bus = rijdt(stadsbus, 'slow', -40, -8);
