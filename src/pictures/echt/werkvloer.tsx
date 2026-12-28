import type { ReactNode } from 'react';
import { Waarschuwing } from './borden';
import { Move, PAL, r1 } from '../kit';
import { doos } from './doos';
import { stang, vel } from './bouw';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { at, blok, teken, tint, type Pt, type Teken } from './teken';

/** The conveyor belt, loads that hang from a crane, a tower crane, stairs, from their front corner (25 December 2026). */

const STAAL = '#8d99a1';
const HOUT = '#c08a4e';
const GEEL = '#eeb21e';

/* ---- The conveyor belt ---- */

const [L, B, Z] = [440, 120, 104];
const R = kijk(L, B, 210, { hoek: 26, neer: 15, ver: 2200 }, [10, 470, 424]);
const band = teken('lopendeband', (p) => {
  const [mx, my] = R(L / 2, B / 2, 0);
  p.grond(mx, my + 4, 238, 44, 0.42);
  for (const y of [B - 8, 6])
    for (const x of [44, 220, 396]) {
      stang(p, R, [[x, y, 0], [x, y, 84]], 13, y > 20 ? tint(STAAL, -0.35) : STAAL);
      if (y < 20) p.e(...R(x, y, 0), 12, 5, '#30383e');
    }
  stang(p, R, [[44, 6, 26], [396, 6, 26]], 8, STAAL);
  for (const x of [44, 396]) stang(p, R, [[x, 6, 26], [x, B - 8, 26]], 7, tint(STAAL, -0.25));
  // The belt over the rollers, its round ends, the side rail
  const S = zij(R, Z, 0);
  p.op(voor(R, Z, L), () => p.p(blok(0, 0, B, 30, 3), p.lin(0, 0, 0, 30, [0, '#4a545b'], [0.4, '#2a3238'], [1, '#0f1316'])));
  p.op(bovenop(R, Z), () => {
    p.p(blok(6, 0, L - 12, B), p.lin(0, 0, L, 0, [0, '#39434a'], [0.6, '#4d5860'], [1, '#2b343a']));
    p.p(blok(0, 0, L, 7), '#b9c4ca').p(blok(0, B - 7, L, 7), '#8d99a1');
  });
  p.op(S, () => {
    p.p(blok(0, 0, L, 30, 14), p.lin(0, 0, 0, 30, [0, '#c5ced4'], [0.35, '#97a3ab'], [1, '#56626a']));
    for (const x of [15, L - 15]) p.e(x, 15, 10, 10, p.rad(x - 3, 11, 12, 12, [0, '#ffffff'], [0.6, '#a9b5bc'], [1, '#56626a'])).e(x, 15, 3.4, 3.4, '#30383e');
    for (let x = 60; x < L - 40; x += 40) p.e(x, 15, 3.4, 3.4, '#4d5860');
  });
});
const opBand = (id: string, plekken: number[], h = 74) => teken(id, (p) => plekken.forEach((x) => doos(p, R, x, 24, Z, 92, 72, h)));
export const tweeDozen = opBand('banddozen', [56, 230]);
/** The belt with what lies on it, `d` along: its seams, the marks on its end rollers and the load all go as far. */
export function Lopend({ d = 0, children }: { d?: number; children?: ReactNode }) {
  const op = (x: number, y: number, z: number): string => { const q = R(x, y, z); return `${r1(q[0] / 4)} ${r1(q[1] / 4)}`; };
  const [a, b] = [R(L / 2 + d, B / 2, Z), R(L / 2, B / 2, Z)];
  const [c, s] = [7 * Math.cos(d / 10), 7 * Math.sin(d / 10)];
  let naden = '';
  for (let x = 10 + (((d % 34) + 34) % 34); x < L - 8; x += 34) naden += `M${op(x, 8, Z)}L${op(x, B - 8, Z)}`;
  return (
    <g>
      {band()}
      <path d={naden} stroke="#1b2125" strokeWidth=".7" opacity=".8" />
      <path d={[15, L - 15].map((x) => `M${op(x - c, 0, Z - 15 + s)}L${op(x + c, 0, Z - 15 - s)}`).join('')} stroke="#39434a" strokeWidth="1.1" strokeLinecap="round" />
      <g transform={`translate(${r1((a[0] - b[0]) / 4)} ${r1((a[1] - b[1]) / 4)})`}>{children}</g>
    </g>
  );
}
/** A jar on the belt at `x`. */
const pot = (p: Teken, x: number) => {
  const [mx, my] = R(x, 58, Z);
  p.e(mx, my + 1, 24, 8, '#000000', { o: 0.35 });
  p.p(`M${mx - 21} ${my - 52}Q${mx - 22} ${my - 62} ${mx - 13} ${my - 66}H${mx + 13}Q${mx + 22} ${my - 62} ${mx + 21} ${my - 52}V${my - 3}Q${mx} ${my + 9} ${mx - 21} ${my - 3}Z`, p.buis('#c9402c', mx - 21, 0, mx + 21, 0));
  p.p(`M${mx - 21} ${my - 42}Q${mx} ${my - 33} ${mx + 21} ${my - 42}V${my - 14}Q${mx} ${my - 5} ${mx - 21} ${my - 14}Z`, p.buis('#f4eedf', mx - 21, 0, mx + 21, 0));
  p.e(mx, my - 22, 7, 7, '#d5382c').p(`M${mx - 16} ${my - 80}V${my - 65}Q${mx} ${my - 58} ${mx + 16} ${my - 65}V${my - 80}Z`, p.buis(GEEL, mx - 16, 0, mx + 16, 0)).e(mx, my - 80, 16, 5, tint(GEEL, 0.45));
};
export const potten = teken('bandpotten', (p) => [238, 316, 394].forEach((x) => pot(p, x)));
/** The machine at the start of the line: a cabinet over the belt with its opening, a screen and lamps. */
export const machine = teken('bandmachine', (p) => {
  doos(p, R, 10, -8, Z - 4, 168, B + 16, 178, '#3b78b0', false);
  p.op(voor(R, Z + 174, 178), () => {
    p.p(blok(12, 92, B - 24, 82), '#10161a');
    for (let y = 16; y < B - 16; y += 16) p.l(`M${y + 4} 92V150`, '#39434a', 9, { cap: 'butt', o: 0.9 });
  });
  p.op(zij(R, Z + 174, -8), () => {
    p.p(blok(28, 22, 84, 56, 5), '#1b2227').p(blok(33, 27, 74, 46, 3), p.lin(33, 27, 107, 73, [0, '#bfe0ee'], [1, '#4b86a3']));
    p.l('M42 60L56 48L68 54L96 36', '#1f7a4a', 5);
    p.e(134, 34, 9, 9, '#4bb563').e(134, 60, 9, 9, '#e0ab23');
    p.p(blok(28, 98, 128, 58, 4), tint('#3b78b0', -0.2)).l('M44 112H140M44 126H140M44 140H140', tint('#3b78b0', -0.5), 4);
  });
});

/* ---- What hangs from a crane ---- */

/** A crane hook with its yellow block; the eye of the slings is at (x, y + 96). */
function haak(p: Teken, x: number, y: number): void {
  p.g(`translate(${x} ${y})`, () => {
    p.p('M-26 4Q-26 -4 -18 -4H18Q26 -4 26 4V34Q26 46 14 48H-14Q-26 46 -26 34Z', p.lin(-26, 0, 26, 0, [0, tint(GEEL, 0.35)], [0.5, GEEL], [1, tint(GEEL, -0.45)]));
    p.p('M-26 16H26V25H-26Z', '#20272c').e(0, 34, 7, 7, '#59656d');
    p.l('M0 48V60C0 70 22 72 22 88C22 106 -20 108 -22 86', '#39434a', 17).l('M-1 50V60C-1 70 20 74 20 88C20 102 -16 104 -20 88', '#94a1a9', 6, { o: 0.8 });
    p.l('M-4 62L-20 78', '#c9402c', 4);
  });
}
const KRAT = kijk(220, 130, 116, { hoek: 34, neer: 12, ver: 1600 }, [44, 436, 424]);
/** A wooden crate of planks. */
function krat(p: Teken, r: Plek, l: number, b: number, h: number): void {
  doos(p, r, 0, 0, 0, l, b, h, HOUT, false);
  const vlak = (w: number, licht: number) => {
    for (let i = 1; i < 5; i++) p.l(`M0 ${(h * i) / 5}H${w}`, tint(HOUT, -0.6), 2.6, { cap: 'butt', o: 0.7 });
    const c = tint(HOUT, licht);
    p.p(`M14 ${h - 6}L${w - 26} 12H${w - 8}L30 ${h - 6}Z`, c);
    p.p(blok(0, 0, w, 15), c).p(blok(0, h - 15, w, 15), c).p(blok(0, 0, 17, h), tint(c, 0.12)).p(blok(w - 17, 0, 17, h), tint(c, 0.12));
    for (const x of [8, w - 8]) for (const y of [8, h - 8]) p.e(x, y, 2.6, 2.6, '#4d3a22');
  };
  p.op(zij(r, h, 0), () => vlak(l, 0.18));
  p.op(voor(r, h, l), () => vlak(b, -0.26));
  p.op(bovenop(r, h), () => {
    for (let i = 1; i < 5; i++) p.l(`M0 ${(b * i) / 5}H${l}`, tint(HOUT, -0.5), 2.4, { cap: 'butt', o: 0.6 });
  });
}
/** The load in its slings, the hook over it; `top` is where the cable comes from. */
const lading = teken('kraanlast', (p) => {
  const oog: Pt = [240, 142];
  const [h, l, b] = [116, 220, 130];
  const naar = (x: number, y: number, c: string, w: number) => p.l(`M${at(oog)}L${at(KRAT(x, y, h))}`, c, w);
  for (const [x, y] of [[20, b], [l - 20, b]]) naar(x, y, '#a9531a', 9);
  krat(p, KRAT, l, b, h);
  for (const x of [20, l - 20]) {
    naar(x, 0, '#b95c1c', 11);
    naar(x, 0, '#f08a35', 6);
    vel(p, KRAT, [[x - 7, -1, h], [x + 7, -1, h], [x + 7, -1, 0], [x - 7, -1, 0]], '#ee7f2a');
    vel(p, KRAT, [[x - 7, 0, h + 1], [x + 7, 0, h + 1], [x + 7, b, h + 1], [x - 7, b, h + 1]], '#f59a50');
  }
  p.l('M240 -160V40', '#30383e', 8).l('M238 -160V40', '#94a1a9', 2.4);
  haak(p, 240, 42);
});
export const last = () => <g>{lading()}</g>;
export const Hangend = () => <g transform="translate(-4 16) scale(.76)">{lading()}</g>;

/* ---- The tower crane ---- */

const K = kijk(470, 60, 470, { hoek: 26, neer: -4, ver: 1900 }, [8, 472, 438]);
/** A lattice girder: four tubes with diagonals between them, along x or up. */
function vakwerk(p: Teken, van: number, tot: number, o: number, d: number, staand: boolean): void {
  const q = (s: number, a: number, b: number): [number, number, number] => (staand ? [o + a * d, 14 + b * d, s] : [s, 14 + b * d, o + a * d]);
  const stap = staand ? 36 : 34;
  const kruis = (a0: number, b0: number, a1: number, b1: number, c: string) => {
    let t = '';
    for (let s = van, i = 0; s < tot - 1; s += stap, i++) t += `${i ? 'L' : 'M'}${at(K(...q(s, i % 2 ? a1 : a0, i % 2 ? b1 : b0)))}`;
    p.l(t, c, 3.4);
  };
  kruis(0, 1, 1, 1, tint(GEEL, -0.45));
  for (const [a, b] of [[0, 1], [1, 1]] as const) p.l(`M${at(K(...q(van, a, b)))}L${at(K(...q(tot, a, b)))}`, tint(GEEL, -0.4), 5);
  if (staand) kruis(1, 0, 1, 1, tint(GEEL, -0.35));
  kruis(0, 0, 1, 0, GEEL);
  for (const [a, b] of [[0, 0], [1, 0]] as const) p.l(`M${at(K(...q(van, a, b)))}L${at(K(...q(tot, a, b)))}`, tint(GEEL, -0.2), 7).l(`M${at(K(...q(van, a, b)))}L${at(K(...q(tot, a, b)))}`, tint(GEEL, 0.25), 3);
}
const M0 = 318;
export const kraanArt = teken('torenkraan', (p) => {
  const [mx, my] = K(M0 + 16, 30, 0);
  p.grond(mx, my + 4, 84, 16, 0.42);
  doos(p, K, M0 - 26, -4, 0, 84, 68, 18, '#98a3aa', false);
  vakwerk(p, 18, 372, M0, 32, true);
  // The top with its stays
  for (const x of [20, 462]) p.l(`M${at(K(M0 + 16, 30, 462))}L${at(K(x, 30, 404))}`, '#59656d', 3);
  vakwerk(p, 2, 462, 378, 24, false);
  p.p(`M${at(K(M0, 14, 402))}L${at(K(M0 + 16, 30, 466))}L${at(K(M0 + 32, 14, 402))}Z`, 'none', { stroke: tint(GEEL, -0.15), sw: 6 });
  // The counterweights and the cab
  doos(p, K, 408, 8, 334, 50, 44, 62, '#7f8b93', false);
  doos(p, K, M0 - 46, -4, 318, 44, 40, 54, '#e9eef0', false);
  p.op(zij(K, 372, -4), () => p.p(blok(M0 - 42, 8, 26, 28, 3), p.lin(M0 - 42, 8, M0 - 16, 36, [0, '#cfe6ef'], [1, '#5f8ba2'])));
  p.op(voor(K, 372, M0 - 2), () => p.p(blok(2, 8, 32, 28, 3), '#3f6377'));
  // The trolley on the jib
  doos(p, K, 66, 8, 366, 34, 44, 12, '#39434a', false);
});
export const [HX, HY] = K(83, 30, 366);
/** The hook of the crane, a beam load in two slings under it. */
export const kraanlast = teken('kraantakel', (p) => {
  p.l(`M${HX} 282L${HX - 34} 318M${HX} 282L${HX + 34} 318`, '#30383e', 2.6);
  p.p(`M${HX - 62} 318L${HX - 50} 308H${HX + 74}L${HX + 62} 318Z`, '#d9a064').p(`M${HX + 62} 318L${HX + 74} 308V328L${HX + 62} 340Z`, '#6d431c').p(`M${HX - 62} 318H${HX + 62}V340H${HX - 62}Z`, p.lin(0, 318, 0, 340, [0, '#c08a4e'], [1, '#8a5a2c'])).l(`M${HX - 62} 329H${HX + 62}`, '#5f3c1a', 2).l(`M${HX - 34} 316V341M${HX + 34} 316V341`, '#30383e', 3.4);
  p.g(`translate(${HX} 230) scale(.62)`, () => haak(p, 0, 0));
});

/* ---- The level and the hot pan ---- */

export const waterpasR = kijk(460, 56, 92, { hoek: 20, neer: 16, ver: 2200 }, [10, 470, 312]);
export const waterpasArt = teken('waterpas', (p) => {
  doos(p, waterpasR, 0, 0, 0, 460, 56, 92, '#e8b01c', false);
  p.op(zij(waterpasR, 92, 0), () => {
    p.p(blok(0, 0, 460, 10), '#fbe08a', { o: 0.8 }).p(blok(0, 74, 460, 18), '#8d6a0c', { o: 0.35 });
    p.p(blok(0, 0, 20, 92), '#20272c').p(blok(440, 0, 20, 92), '#20272c');
    p.p(blok(150, 14, 160, 58, 26), '#20272c');
    p.p(blok(164, 24, 132, 38, 18), p.lin(0, 24, 0, 62, [0, '#eef9a8'], [0.4, '#c3e04a'], [1, '#7fa31f']));
    for (const x of [78, 382]) p.e(x, 45, 32, 30, '#20272c').e(x, 45, 24, 23, p.rad(x - 6, 36, 28, 28, [0, '#eef9a8'], [0.6, '#b5d63c'], [1, '#7fa31f'])).e(x, 45, 8, 8, '#fbffe4');
  });
  p.op(voor(waterpasR, 92, 460), () => p.p(blok(0, 0, 56, 92), '#14191c'));
});
export const waterpasLijn = teken('waterpas-lijn', (p) =>
  p.op(zij(waterpasR, 92, 0), () => p.l('M208 25V61M252 25V61', '#1b2227', 4, { cap: 'butt' }).p(blok(172, 28, 116, 7, 3), '#ffffff', { o: 0.55 })),
);
export const waterpasBel = waterpasR(230, 0, 50);


const pan = teken('hetepan', (p) => {
  p.grond(240, 418, 190, 26, 0.45);
  for (const [x, k] of [[76, 1], [404, -1]] as const) p.l(`M${x + 14 * k} 268C${x - 44 * k} 262 ${x - 44 * k} 312 ${x + 18 * k} 306`, '#14181b', 22).l(`M${x + 8 * k} 264C${x - 38 * k} 260 ${x - 40 * k} 300 ${x - 6 * k} 304`, '#6b777f', 5, { o: 0.7 });
  p.p('M84 236V370Q86 420 240 422Q394 420 396 370V236Z', p.buis('#7d8a92', 84, 0, 396, 0));
  p.p('M84 372Q100 412 240 414Q380 412 396 372V382Q386 422 240 424Q94 422 84 382Z', '#2b343a', { o: 0.6 });
  p.e(240, 236, 158, 40, p.lin(82, 0, 398, 0, [0, '#e9eef0'], [0.5, '#a9b5bc'], [1, '#5f6c74'])).e(240, 238, 146, 34, '#2b343a');
  p.e(240, 246, 138, 27, p.rad(220, 240, 140, 30, [0, '#f08a35'], [0.7, '#c9501f'], [1, '#8f2f12']));
  for (const [x, y, s] of [[170, 246, 12], [214, 254, 9], [260, 242, 13], [306, 250, 10], [336, 242, 7]]) p.e(x, y, s, s * 0.45, '#ffc07a', { o: 0.8 });
});
export const heet = () => (
  <g>
    {pan()}
    <Move kind="rise" dy={12}>
      <path d="M40 49Q33 41 40 33Q47 25 40 15M60 47Q53 38 60 29Q67 20 60 9M80 49Q73 41 80 33Q87 25 80 15" fill="none" stroke={PAL.red} strokeWidth="5.2" strokeLinecap="round" />
    </Move>
    <Waarschuwing x={60} y={88} s={0.32} soort="heet" />
  </g>
);
