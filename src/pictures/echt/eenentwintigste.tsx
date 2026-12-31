import { kijk, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Stop, type Teken } from './teken';

/** Things of the seventeenth group of the weaker pictures (26 December 2026). */

const vier = (...q: [number, number][]) => `M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
/** A closed box standing in the room at (x, y, z): the near side, the front (right) and the top. */
function kist(p: Teken, r: Plek, [x, y, z]: number[], [l, b, h]: number[], hex: string): void {
  p.p(vier(r(x, y, z), r(x + l, y, z), r(x + l, y, z + h), r(x, y, z + h)), tint(hex, 0.06));
  p.p(vier(r(x + l, y, z), r(x + l, y + b, z), r(x + l, y + b, z + h), r(x + l, y, z + h)), tint(hex, -0.3));
  p.p(vier(r(x, y, z + h), r(x + l, y, z + h), r(x + l, y + b, z + h), r(x, y + b, z + h)), tint(hex, 0.36));
}

/** A tin of `h` high and 2w wide, its foot at (0, 0). */
const blik = (p: Teken, k: string, w = 17, h = 46) => {
  const M: Stop[] = [[0, '#7e8a93'], [0.25, '#ffffff'], [0.6, '#aab6bd'], [1, '#6b767e']];
  p.p(`M${-w} ${-h}V0C${-w} 6 ${w} 6 ${w} 0V${-h}Z`, p.lin(-w, 0, w, 0, ...M));
  p.p(`M${-w} ${-h + 6}C${-w} ${-h + 12} ${w} ${-h + 12} ${w} ${-h + 6}V-5C${w} 1 ${-w} 1 ${-w} -5Z`, p.lin(-w, 0, w, 0, [0, tint(k, -0.25)], [0.28, tint(k, 0.35)], [0.6, k], [1, tint(k, -0.45)]));
  p.p(`M${-w} ${-h + 20}C${-w} ${-h + 25} ${w} ${-h + 25} ${w} ${-h + 20}V-16C${w} -11 ${-w} -11 ${-w} -16Z`, '#fff6e2', { o: 0.92 }).e(-2, -h / 2 + 3, 6, 6, tint(k, -0.05));
  p.e(0, -h, w, 4.6, '#dfe5e8', { stroke: '#8a969e', sw: 1.4 });
};
/** A bottle of 78 high, its foot at (0, 0). */
const fles = (p: Teken, k: string) => {
  p.p('M-14 0C-14 5 14 5 14 0V-42C14 -52 6 -54 6 -64V-76H-6V-64C-6 -54 -14 -52 -14 -42Z', p.lin(-14, 0, 14, 0, [0, tint(k, -0.35)], [0.28, tint(k, 0.4)], [0.55, k], [1, tint(k, -0.5)]));
  p.p('M-14 -34C-14 -30 14 -30 14 -34V-12C14 -8 -14 -8 -14 -12Z', '#fbf6e6').l('M-8 -24H7', tint(k, -0.2), 4).l('M-8 -17H3', '#98a5ad', 2.4).p(blok(-7, -82, 14, 9, 2), '#c9372c');
};

/** A shop gondola seen from its front corner: three boards full of tins, packs and bottles; with `gat` two places on the middle board are empty. */
const gondel = (naam: string, L: number, plek: [number, number, number], gat = false) => teken(naam, (p) => {
  const [B, H] = [96, 400];
  const r = kijk(L, B, H, { hoek: 24, neer: 9, ver: 1700 }, plek);
  const m = (r(0, 0, 0)[1] - r(0, 0, 100)[1]) / 100;
  const op = (x: number, y: number, z: number, fn: () => void) => { const [a, b] = r(x, y, z); p.g(`translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(${m.toFixed(3)})`, fn); };
  const [mx, my] = r(L / 2, 40, 0); p.grond(mx, my + 6, (r(L, 0, 0)[0] - r(0, 0, 0)[0]) / 2 + 24, 16, 0.42);
  // The back wall, its slots, and the inside of the left end
  p.p(vier(r(0, B, 0), r(L, B, 0), r(L, B, H), r(0, B, H)), p.lin(plek[0], 24, plek[1], plek[2], [0, '#f4f6f7'], [1, '#c3ccd1']));
  p.p(vier(r(0, 0, 0), r(0, B, 0), r(0, B, H), r(0, 0, H)), '#a3afb6');
  const waren = ['#c9402f', '#2f7fb5', '#3f8a47', '#e0a02a', '#7a4a9a'];
  const planken = [22, 146, 270];
  planken.forEach((z, rij) => {
    // The shade of the board above, then the board itself
    p.p(vier(r(0, B, z + 70), r(L, B, z + 70), r(L, B, z + 118), r(0, B, z + 118)), '#4a5962', { o: 0.22 });
    p.p(vier(r(0, 0, z), r(L, 0, z), r(L, B, z), r(0, B, z)), p.lin(0, r(0, B, z)[1], 0, r(0, 0, z)[1], [0, '#aeb9bf'], [1, '#eef1f2']));
    const n = Math.floor((L - 14) / 46); const stap = (L - 10) / n;
    for (const y of [54, 14]) for (let i = 0; i < n; i++) {
      const x = 5 + (i + 0.5) * stap; const soort = (Math.floor(i / 2) + rij) % 3; const k = waren[(Math.floor(i / 2) * 2 + rij * 3) % 5];
      if (gat && rij === 1 && i < 2) continue;
      if (soort === 1) {
        kist(p, r, [x - 17, y, z], [34, 24, 74], k);
        p.op(zij(r, z + 74, y), () => p.p(blok(x - 12, 10, 24, 26, 2), '#fff8e6').e(x, 23, 7, 7, tint(k, 0.2)).l(`M${x - 11} 48H${x + 11}M${x - 11} 57H${x + 4}`, '#ffffff', 4, { o: 0.85 }));
      } else {
        const [a, b] = r(x, y + 12, z); p.gloed(a + 3, b + 1, 24 * m, 7 * m, '#1c2a33', 0.4);
        op(x, y + 12, z, () => { if (soort === 0) { blik(p, k); if (y < 50 || rij < 2) p.g('translate(0 -46)', () => blik(p, k)); } else fles(p, k); });
      }
    }
    // The front edge with its price cards
    p.p(vier(r(0, 0, z), r(L, 0, z), r(L, 0, z - 20), r(0, 0, z - 20)), p.lin(0, r(0, 0, z)[1], 0, r(0, 0, z - 20)[1], [0, '#ffffff'], [0.35, '#c4ced4'], [1, '#7b8a93']));
    p.op(zij(r, z, -1), () => { for (let i = 0; i * 92 + 60 < L; i++) p.p(blok(18 + i * 92, 3, 34, 14, 1.5), '#ffe069').l(`M${22 + i * 92} 10H${36 + i * 92}`, '#39434a', 3.4); });
  });
  // The top edge and the right end panel
  p.p(vier(r(0, 0, H), r(L, 0, H), r(L, B, H), r(0, B, H)), '#dfe5e8', { o: 0 });
  const [ax] = r(L, 0, 0); const [bx] = r(L, B, 0);
  p.p(vier(r(L, 0, 0), r(L, B, 0), r(L, B, H), r(L, 0, H)), p.lin(ax, 0, bx, 0, [0, '#6b7a84'], [1, '#48555e']));
  for (const x of [0, L]) p.l(`M${r(x, 0, 0).map((v) => v.toFixed(1)).join(' ')}L${r(x, 0, H).map((v) => v.toFixed(1)).join(' ')}`, '#2b353c', 11 * m).l(`M${r(x, 0, 0).map((v) => v.toFixed(1)).join(' ')}L${r(x, 0, H).map((v) => v.toFixed(1)).join(' ')}`, '#84939c', 3 * m);
});
export const winkelstelling = gondel('winkelstelling', 420, [18, 462, 424]);
export const winkelstellingGat = gondel('winkelstelling-gat', 236, [206, 474, 426], true);
/** One tin of the shelf, its foot at (0, 0). */
export const blikje = teken('blikje', (p) => blik(p, '#c9402f'));

/** The control panel of a machine: a gauge, a key, two buttons, and in the middle a warning light under its red cap, about (240, 176). */
export const bedieningspaneel = teken('bedieningspaneel', (p) => {
  const r = kijk(420, 120, 330, { hoek: 16, neer: 14, ver: 1700 }, [16, 464, 424]);
  const [mx, my] = r(210, 60, 0); p.grond(mx, my + 8, 216, 18, 0.42);
  kist(p, r, [0, 0, 0], [420, 120, 330], '#93a1aa');
  p.op(zij(r, 330), () => {
    p.p(blok(14, 14, 392, 302, 12), p.lin(14, 14, 406, 316, [0, '#c8d1d6'], [0.5, '#a9b5bc'], [1, '#83919a'])).p(blok(14, 14, 392, 302, 12), 'none', { stroke: '#e9eef0', sw: 3, o: 0.8 });
    for (const x of [32, 388]) for (const y of [32, 298]) p.e(x, y, 7, 7, '#5f6d76').l(`M${x - 4} ${y - 3}L${x + 4} ${y + 3}`, '#28323a', 2.4);
    // The lamps in a row: two off, the middle one large
    for (const [x, k] of [[82, '#3f7a4a'], [338, '#8a6d1c']] as const) p.e(x, 104, 27, 27, '#39454d').e(x, 102, 20, 20, p.rad(x - 6, 94, 26, 26, [0, tint(k, 0.45)], [0.5, k], [1, tint(k, -0.4)])).e(x - 6, 94, 6, 4, '#ffffff', { o: 0.6 });
    // Below: a gauge, two push buttons and a key
    p.e(92, 236, 46, 46, '#2f3b43').e(92, 236, 38, 38, p.rad(80, 222, 54, 54, [0, '#ffffff'], [1, '#d3dbdf']));
    let g = ''; for (let i = 0; i < 9; i++) { const a = -2.36 + i * 0.59 - Math.PI / 2; g += `M${(92 + 32 * Math.cos(a)).toFixed(1)} ${(236 + 32 * Math.sin(a)).toFixed(1)}L${(92 + 25 * Math.cos(a)).toFixed(1)} ${(236 + 25 * Math.sin(a)).toFixed(1)}`; }
    p.l(g, '#39454d', 3).l('M92 236L114 218', '#d8322a', 4.6).e(92, 236, 5.4, 5.4, '#39454d');
    for (const [x, k] of [[190, '#2f8a4e'], [262, '#c9302a']] as const) p.e(x, 240, 29, 29, '#4a5760').e(x, 242, 23, 23, tint(k, -0.5)).e(x, 236, 23, 23, p.rad(x - 8, 226, 30, 30, [0, tint(k, 0.5)], [0.55, k], [1, tint(k, -0.2)]));
    p.e(342, 238, 26, 26, '#4a5760').e(342, 236, 20, 20, p.rad(334, 226, 28, 28, [0, '#ffffff'], [1, '#8a98a1'])).p(blok(337, 214, 10, 44, 4), '#28323a');
  });
  // The light: a steel ring and a ribbed red cap, lit
  const [x, y] = r(210, -8, 226);
  p.gloed(x, y, 104, 104, '#ff4a34', 0.75);
  p.e(x, y + 6, 52, 52, '#2b353c').e(x, y, 50, 50, p.lin(x - 50, y - 50, x + 50, y + 50, [0, '#ffffff'], [0.4, '#9daab2'], [1, '#4c5a63']));
  p.e(x, y - 2, 40, 40, p.rad(x - 6, y - 8, 46, 46, [0, '#fff3c4'], [0.3, '#ff9a72'], [0.65, '#ee3a28'], [1, '#a81710']));
  p.e(x, y - 2, 28, 28, 'none', { stroke: '#ffd2c0', sw: 2, o: 0.5 }).e(x, y - 2, 16, 16, 'none', { stroke: '#ffffff', sw: 2, o: 0.55 }).p(`M${x - 28} ${y - 14}C${x - 24} ${y - 30} ${x - 6} ${y - 36} ${x + 6} ${y - 33}C${x - 8} ${y - 28} ${x - 18} ${y - 22} ${x - 28} ${y - 14}Z`, '#ffffff', { o: 0.75 });
});

/** A germ seen very close: a round body with little feelers and darker spots, about (0, 0), 30 across. */
export const ziektekiem = teken('ziektekiem', (p) => {
  let v = ''; for (let i = 0; i < 12; i++) { const a = i * 0.5236; const [c, s] = [Math.cos(a), Math.sin(a)]; v += `M${(11 * c).toFixed(1)} ${(11 * s).toFixed(1)}L${(18 * c).toFixed(1)} ${(18 * s).toFixed(1)}`; p.e(+(19 * c).toFixed(1), +(19 * s).toFixed(1), 2.6, 2.6, '#5d2f86'); }
  p.l(v, '#5d2f86', 2.6).e(0, 0, 13, 13, p.rad(-4, -5, 17, 17, [0, '#d3a6f2'], [0.5, '#9a5cc9'], [1, '#5d2f86'])).e(4, 3, 3.4, 2.8, '#4a2270', { o: 0.7 }).e(-5, 5, 2.4, 2, '#4a2270', { o: 0.7 }).e(3, -6, 2, 1.8, '#4a2270', { o: 0.7 }).e(-5, -6, 3.4, 2.2, '#ffffff', { o: 0.65 });
});

/** The harvest in the orchard: apples on the summer tree, and two full crates come before it. */
export const appelsInDeBoom = teken('appels-in-de-boom', (p) => {
  for (const [x, y, s] of [[96, 196, 1], [138, 140, 0.9], [176, 92, 0.85], [196, 176, 1], [236, 58, 0.8], [252, 128, 1], [292, 88, 0.9], [318, 168, 1], [340, 118, 0.9], [382, 176, 1], [410, 132, 0.85], [136, 224, 1], [272, 196, 0.95], [402, 232, 1], [60, 214, 0.85]]) p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.p('M0 -9C5 -16 17 -14 17 -1C17 11 8 17 0 14C-8 17 -17 11 -17 -1C-17 -14 -5 -16 0 -9Z', p.rad(-5, -5, 21, 22, [0, '#ff9a86'], [0.4, '#dd3a2c'], [1, '#8f1812'])).l('M0 -8C0 -13 2 -17 5 -19', '#4b3420', 2.6).p('M3 -15C9 -22 17 -21 20 -17C14 -12 8 -11 3 -15Z', '#4f9a3c').e(-7, -5, 3.6, 2.6, '#ffffff', { o: 0.65 });
  });
});

/** A thick steel floor seen from its corner, its top about y 372: nothing goes below it. */
export const ondergrens = teken('ondergrens', (p) => {
  const r = kijk(430, 150, 46, { hoek: 12, neer: 18, ver: 1700 }, [14, 466, 436]);
  const [mx, my] = r(215, 60, 0); p.grond(mx, my + 14, 214, 16, 0.4);
  kist(p, r, [0, 0, 0], [430, 150, 46], '#8a98a1');
  p.op(zij(r, 46), () => { let d = ''; for (let i = 0; i < 12; i++) d += `M${10 + i * 36} 40L${28 + i * 36} 6H${42 + i * 36}L${24 + i * 36} 40Z`; p.p(blok(0, 6, 430, 34), '#f2c230').p(d, '#20282e'); });
});
