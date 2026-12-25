import { metselwerk } from './steen';
import { vel } from './bouw';
import { kijk, voor, zij } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** Plastic crates, an oil filter, a church and a holiday house (25 December 2026), in "Echt licht". */

const [L, B, H] = [300, 200, 170];
const R = kijk(L, B, H, { hoek: 27, neer: 24, ver: 1500 }, [44, 440, 424]);
/** A crate wall with ribs, slots and a hand grip. */
function wand(p: Teken, w: number, k: string, donker: boolean): void {
  const g = donker ? -0.3 : 0;
  p.p(blok(0, 0, w, H), p.lin(0, 0, w, H, [0, tint(k, g + 0.2)], [0.6, tint(k, g)], [1, tint(k, g - 0.22)]));
  p.p(blok(w / 2 - 38, 24, 76, 22, 10), tint(k, -0.72)).l(`M${w / 2 - 30} 46H${w / 2 + 30}`, tint(k, 0.4), 3, { o: donker ? 0.3 : 0.7 });
  const n = Math.round(w / 34); const s = (w - 20) / n;
  for (let i = 0; i < n; i++) for (const y of [66, 112]) { const x = 10 + i * s; p.p(blok(x + 5, y, s - 10, 36, 4), tint(k, -0.66)).l(`M${x + 6} ${y + 37}H${x + s - 6}`, tint(k, 0.35), 2.4, { o: donker ? 0.25 : 0.6 }); }
  for (let i = 0; i <= n; i++) p.l(`M${10 + i * s} 60V${H - 12}`, tint(k, 0.35), 2.4, { o: donker ? 0.2 : 0.5 });
  p.p(blok(0, 0, w, 15), tint(k, g + 0.14)).l(`M0 15H${w}`, tint(k, -0.5), 2.6, { o: 0.7 }).l(`M0 1H${w}`, tint(k, 0.6), 2.4, { o: donker ? 0.3 : 0.8 }).p(blok(0, H - 11, w, 11), tint(k, g - 0.16));
}
const kratAchter = (id: string, k: string) => teken(`krat-a-${id}`, (p) => {
  const [x, y] = R(L / 2, B / 2, 0); p.grond(x, y + 10, 196, 40);
  vel(p, R, [[0, 0, 0], [L, 0, 0], [L, B, 0], [0, B, 0]], tint(k, -0.7));
  vel(p, R, [[0, B, 0], [L, B, 0], [L, B, H], [0, B, H]], p.lin(0, R(0, B, H)[1], 0, R(0, B, 0)[1], [0, tint(k, -0.3)], [1, tint(k, -0.66)]));
  vel(p, R, [[0, 0, 0], [0, B, 0], [0, B, H], [0, 0, H]], p.lin(0, R(0, B, H)[1], 0, R(0, 0, 0)[1], [0, tint(k, -0.42)], [1, tint(k, -0.72)]));
  p.op(zij(R, H, B), () => { for (let i = 0; i < 8; i++) p.p(blok(16 + i * 36, 22, 24, 40, 4), tint(k, -0.76), { o: 0.7 }); });
  vel(p, R, [[0, B - 9, H], [L, B - 9, H], [L, B, H], [0, B, H]], tint(k, 0.3)); vel(p, R, [[0, 0, H], [9, 0, H], [9, B, H], [0, B, H]], tint(k, 0.24));
});
const kratVoor = (id: string, k: string) => teken(`krat-v-${id}`, (p) => {
  p.op(voor(R, H, L), () => wand(p, B, k, true)); p.op(zij(R, H, 0), () => wand(p, L, k, false));
  vel(p, R, [[0, 0, H], [L, 0, H], [L, 9, H], [0, 9, H]], tint(k, 0.42)); vel(p, R, [[L - 9, 0, H], [L, 0, H], [L, B, H], [L - 9, B, H]], tint(k, 0.3));
});
export const kratGroenAchter = kratAchter('groen', '#2f8a4e');
export const kratGroenVoor = kratVoor('groen', '#2f8a4e');
export const kratRoodAchter = kratAchter('rood', '#cf3a2f');
export const kratRoodVoor = kratVoor('rood', '#cf3a2f');
export const kratBlauwAchter = kratAchter('blauw', '#2c6fa8');
export const kratBlauwVoor = kratVoor('blauw', '#2c6fa8');

/** What goes to the chemical waste: a paint tin with a dripping rim, a dark bottle, batteries. Between the crate's back and front. */
export const chemisch = teken('chemisch', (p) => {
  p.p('M282 206V136C282 120 296 114 300 102V72H336V102C340 114 354 120 354 136V260H282Z', p.lin(282, 0, 354, 0, [0, '#6c7a84'], [0.3, '#39434a'], [1, '#0f1417'])).p(blok(294, 44, 48, 32, 5), p.lin(294, 0, 342, 0, [0, '#ffd44a'], [1, '#b07a10'])).l('M302 48V72M312 48V72M322 48V72M332 48V72', '#8a5f08', 2, { o: 0.6 });
  p.p(blok(286, 150, 64, 60, 2), '#f2b632').p('M318 158L340 196H296Z', '#ffffff', { stroke: '#cf3228', sw: 4 }).l('M318 170V182', '#171d22', 5).e(318, 189, 3, 3, '#171d22').p('M290 134C290 126 298 122 302 116V250H290Z', '#ffffff', { o: 0.22 });
  p.p('M128 118V270H262V118Z', p.lin(128, 0, 262, 0, [0, '#aab5bc'], [0.25, '#f6f8f9'], [0.55, '#aab5bc'], [1, '#59646c'])).p('M128 160H262V236H128Z', p.lin(128, 0, 262, 0, [0, '#2f74b5'], [0.25, '#6fb0e4'], [0.55, '#2f74b5'], [1, '#143c66']));
  p.e(195, 118, 67, 21, '#77858f').e(195, 116, 67, 21, p.lin(128, 96, 262, 136, [0, '#ffffff'], [1, '#98a5ad'])).e(195, 118, 54, 15, '#59646c').e(195, 121, 50, 12, p.lin(145, 110, 245, 132, [0, '#5fa6de'], [1, '#1f5f94']));
  p.p('M150 128C150 150 148 170 154 176C160 176 158 156 164 154C170 154 168 192 176 194C184 192 180 150 186 134Z', p.lin(150, 0, 186, 0, [0, '#6fb0e4'], [1, '#1f5f94'])).l('M157 140V166', '#d3e8f8', 3, { o: 0.8 });
  for (const [x, y, a] of [[378, 214, 14], [250, 236, -10]]) p.g(`translate(${x} ${y}) rotate(${a})`, () => p.p(blok(-15, -58, 30, 100, 4), p.lin(-15, 0, 15, 0, [0, '#59646c'], [0.3, '#2d373e'], [1, '#0f1417'])).p(blok(-15, -58, 30, 26, 4), p.lin(-15, 0, 15, 0, [0, '#ffc07a'], [0.3, '#e8792a'], [1, '#8f3d08'])).p(blok(-6, -65, 12, 8, 2), '#dfe5e8').l('M-9 -52V36', '#ffffff', 2.6, { o: 0.4 }));
});

/** The spin-on oil filter: the seal ring, the plate with its holes and the thread, the lacquered can with grip flutes. */
export const oliefilter = teken('oliefilter', (p) => {
  p.grond(240, 420, 148, 20);
  const w = p.lin(120, 0, 360, 0, [0, '#c85a0c'], [0.18, '#ffb062'], [0.42, '#ee7f1c'], [1, '#8a3a05']);
  p.p('M120 116V366C120 380 124 390 132 398C160 428 320 428 348 398C356 390 360 380 360 366V116Z', w);
  p.p('M120 206C150 238 330 238 360 206V300C330 332 150 332 120 300Z', p.lin(120, 0, 360, 0, [0, '#1d4f80'], [0.18, '#7cb6ea'], [0.42, '#2f74b5'], [1, '#143c66'])).l('M120 206C150 238 330 238 360 206M120 300C150 332 330 332 360 300', '#ffffff', 4, { o: 0.75 });
  p.p('M206 244C206 232 222 220 230 206C238 220 254 232 254 246C254 262 244 270 230 270S206 260 206 244Z', '#ffffff', { o: 0.92, t: 'translate(-6 30)' });
  for (let i = 0; i < 15; i++) { const a = Math.PI * (0.06 + (i / 14) * 0.88); const x = 240 - Math.cos(a) * 118; const y = 340 + Math.sin(a) * 30; p.l(`M${x.toFixed(1)} ${y.toFixed(1)}V${(y + 40).toFixed(1)}`, '#6d2c04', 5, { o: 0.5 }).l(`M${(x + 4).toFixed(1)} ${y.toFixed(1)}V${(y + 40).toFixed(1)}`, '#ffd0a0', 2, { o: 0.5 }); }
  p.e(240, 116, 120, 40, '#59646c').e(240, 111, 120, 40, p.lin(120, 80, 360, 150, [0, '#f3f6f8'], [0.5, '#aab5bc'], [1, '#59646c'])).e(240, 109, 108, 34, '#0f1417').e(240, 106, 106, 33, p.lin(130, 80, 350, 140, [0, '#59646c'], [0.4, '#20282e'], [1, '#12181c'])).e(240, 109, 88, 26, p.lin(150, 84, 330, 134, [0, '#eef2f4'], [0.5, '#b3bec4'], [1, '#77858f']));
  for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.2; p.e(240 + Math.cos(a) * 64, 110 + Math.sin(a) * 18, 9, 5, '#171d22').l(`M${(233 + Math.cos(a) * 64).toFixed(1)} ${(114 + Math.sin(a) * 18).toFixed(1)}h13`, '#ffffff', 1.6, { o: 0.6 }); }
  p.e(240, 111, 38, 13, '#77858f').e(240, 109, 36, 12, p.lin(204, 0, 276, 0, [0, '#ffffff'], [1, '#77858f'])).e(240, 111, 27, 9, '#0f1417');
  for (const k of [0, 4]) p.l(`M214 ${112 + k}C222 ${119 + k} 258 ${119 + k} 266 ${112 + k}`, '#8b98a1', 1.8, { o: 0.8 });
});

/** A gabled house in space: front gable at y 0 (l wide, wall height h, ridge at h + n), going back b. */
const RK = kijk(360, 190, 300, { hoek: 26, neer: 9, ver: 1900 }, [14, 466, 424]);
const spits = (x: number, y: number, w: number, h: number) => `M${x} ${y + h}V${y + w * 0.7}C${x} ${y + w * 0.3} ${x + w * 0.3} ${y + w * 0.06} ${x + w / 2} ${y}C${x + w * 0.7} ${y + w * 0.06} ${x + w} ${y + w * 0.3} ${x + w} ${y + w * 0.7}V${y + h}Z`;
const glasInLood = (p: Teken, x: number, y: number, w: number, h: number) => {
  p.p(spits(x - 6, y - 7, w + 12, h + 12), '#e9dfcc').p(spits(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#8fc4e6'], [0.5, '#2f6f9f'], [1, '#1b3f5e']));
  p.l(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.45}H${x + w}M${x} ${y + h * 0.72}H${x + w}`, '#20282e', 2.4);
};
/** A brick village church: nave with a slate roof, square tower with a spire and a cross. */
export const kerk = teken('kerk', (p) => {
  const r = RK; const [x, y] = r(180, 95, 0); p.grond(x, y + 6, 210, 34, 0.4);
  const steen = '#b0573c';
  // the nave: its gable towards us on the right
  const [n0, n1, wh, nok] = [120, 360, 120, 232];
  vel(p, r, [[n1, 0, 0], [n1, 190, 0], [n1, 190, wh], [n1, 0, wh]], '#7a3622');
  p.op(voor(r, wh, n1), () => { metselwerk(p, 0, 0, 190, wh, { sl: 26, sh: 9, voeg: 1.8, kleur: '#7a3622', mortel: '#8f8478' }); for (const u of [26, 86, 146]) glasInLood(p, u, 30, 24, 66); });
  const m = (n0 + n1) / 2;
  vel(p, r, [[n1 + 8, -8, wh - 6], [n1 + 8, 198, wh - 6], [m, 198, nok + 4], [m, -8, nok + 4]], p.lin(...r(m, 0, nok), ...r(n1, 190, wh), [0, '#6c7a84'], [1, '#2d373e']));
  for (let i = 1; i < 8; i++) { const k = i / 8; const [a, c] = [r(m + (n1 + 8 - m) * k, -8, nok + 4 - (nok + 10 - wh) * k), r(m + (n1 + 8 - m) * k, 198, nok + 4 - (nok + 10 - wh) * k)]; p.l(`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`, '#171d22', 1.8, { o: 0.45 }); }
  const q = [r(n0, 0, 0), r(n1, 0, 0), r(n1, 0, wh), r(m, 0, nok), r(n0, 0, wh)]; const gd = `M${q.map((c) => `${c[0]} ${c[1]}`).join('L')}Z`;
  p.v(gd, steen, () => p.op(zij(r, nok, 0), () => metselwerk(p, n0, 0, n1 - n0, nok, { sl: 26, sh: 9, voeg: 1.8, kleur: steen, mortel: '#cbbfae' })));
  p.op(zij(r, nok, 0), () => {
    p.e(m, 78, 27, 27, '#e9dfcc').e(m, 78, 22, 22, p.rad(m - 6, 70, 26, 26, [0, '#a8d6f0'], [1, '#1f4f74'])); for (let i = 0; i < 4; i++) { const a = i * 0.785; p.l(`M${m - Math.cos(a) * 22} ${78 - Math.sin(a) * 22}L${m + Math.cos(a) * 22} ${78 + Math.sin(a) * 22}`, '#20282e', 2.2); }
    for (const u of [178, 216, 270, 310]) if (u !== 216) glasInLood(p, u, 136, 24, 66);
  });
  p.op(zij(r, 300, -8), () => p.p(`M${n0 - 10} ${300 - wh + 8}L${m} ${300 - nok - 10}L${n1 + 10} ${300 - wh + 8}V${300 - wh + 20}L${m} ${300 - nok + 6}L${n0 - 10} ${300 - wh + 20}Z`, p.lin(n0, 60, n1, 190, [0, '#f3f5f6'], [1, '#aab5bc'])));
  // the tower
  const [t0, t1, th] = [30, 128, 196];
  p.op(voor(r, th, t1), () => metselwerk(p, -20, 0, 90, th, { sl: 26, sh: 9, voeg: 1.8, kleur: '#7a3622', mortel: '#8f8478' }));
  p.op(zij(r, th, -20), () => {
    metselwerk(p, t0, 0, t1 - t0, th, { sl: 26, sh: 9, voeg: 1.8, kleur: steen }); p.p(blok(t0 - 4, 66, t1 - t0 + 8, 6), '#e9dfcc');
    p.p(spits(t0 + 34, 16, 30, 40), '#20282e').l(`M${t0 + 36} 32H${t0 + 62}M${t0 + 36} 40H${t0 + 62}M${t0 + 36} 48H${t0 + 62}`, '#8b98a1', 3);
    p.p(spits(t0 + 20, 104, 58, 92), '#e9dfcc').p(spits(t0 + 26, 112, 46, 84), p.lin(0, 112, 0, 196, [0, '#8a5a30'], [1, '#4d2c12'])).l(`M${t0 + 49} 112V196M${t0 + 37} 122V196M${t0 + 61} 122V196`, '#2e1908', 2, { o: 0.7 }).e(t0 + 45, 160, 2.6, 4, '#f2c14a').e(t0 + 53, 160, 2.6, 4, '#f2c14a');
  });
  const top = r((t0 + t1) / 2, 25, 330); const [a, b2, c2] = [r(t0 - 8, -28, th), r(t1 + 8, -28, th), r(t1 + 8, 78, th)];
  p.p(`M${b2[0]} ${b2[1]}L${c2[0]} ${c2[1]}L${top[0]} ${top[1]}Z`, p.lin(b2[0], 0, c2[0], 0, [0, '#39434a'], [1, '#171d22'])).p(`M${a[0]} ${a[1]}L${b2[0]} ${b2[1]}L${top[0]} ${top[1]}Z`, p.lin(a[0], 0, b2[0], 0, [0, '#8b98a1'], [1, '#4b565e']));
  for (let i = 1; i < 8; i++) { const k = i / 8; const f = (s: readonly number[]) => `${(s[0] + (top[0] - s[0]) * k).toFixed(1)} ${(s[1] + (top[1] - s[1]) * k).toFixed(1)}`; p.l(`M${f(a)}L${f(b2)}L${f(c2)}`, '#171d22', 1.8, { o: 0.4 }); }
  p.l(`M${top[0]} ${top[1] + 4}V${top[1] - 44}M${top[0] - 14} ${top[1] - 28}H${top[0] + 14}`, '#8a5f08', 7, { cap: 'butt' }).l(`M${top[0] - 1} ${top[1] + 4}V${top[1] - 44}M${top[0] - 14} ${top[1] - 29}H${top[0] + 14}`, '#f2c14a', 4, { cap: 'butt' });
});

/** The holiday bungalow: boards, a tiled gable roof, a veranda with posts and a deck. */
export const bungalow = teken('bungalow', (p) => {
  const r = kijk(360, 190, 300, { hoek: 26, neer: 9, ver: 1900 }, [58, 458, 412]); const [l, b, h, nok] = [340, 190, 130, 236]; const [gx, gy] = r(l / 2 + 10, 80, 0); p.grond(gx, gy + 8, 214, 40, 0.4);
  vel(p, r, [[l, 0, 0], [l, b, 0], [l, b, h], [l, 0, h]], '#8a5a30');
  p.op(voor(r, h, l), () => { for (let y = 0; y < h; y += 13) p.p(blok(0, y, b, 12), y % 26 ? '#7d5028' : '#8f5f33').l(`M0 ${y + 12}H${b}`, '#3f240e', 1.8, { o: 0.7 }); p.p(blok(66, 36, 66, 54, 1), '#f3f5f6').p(blok(72, 42, 54, 42), p.lin(72, 42, 126, 84, [0, '#a9d0e2'], [1, '#3e6e88'])).l('M99 42V84', '#f3f5f6', 5); });
  const g = [r(0, 0, 0), r(l, 0, 0), r(l, 0, h), r(l / 2, 0, nok), r(0, 0, h)];
  p.v(`M${g.map((c) => `${c[0]} ${c[1]}`).join('L')}Z`, '#c08a50', () => p.op(zij(r, nok, 0), () => { for (let y = 0; y < nok; y += 14) p.p(blok(0, y, l, 13), y % 28 ? '#b9824a' : '#cc985c').l(`M0 ${y + 13}H${l}`, '#6b4020', 2, { o: 0.65 }); }));
  p.op(zij(r, nok, 0), () => {
    p.p(blok(144, 46, 52, 40, 1), '#f3f5f6').p(blok(150, 52, 40, 28), '#7fb4cf').l('M170 52V80', '#f3f5f6', 4);
    p.p(blok(0, 118, l, 14), '#3f240e', { o: 0.35 });
    p.p(blok(52, 134, 70, 102, 1), '#f3f5f6').p(blok(59, 141, 56, 95), p.lin(59, 141, 115, 236, [0, '#4f9d6c'], [1, '#1c4e30'])).p(blok(68, 150, 38, 34, 1), '#a9d0e2').l('M87 150V184', '#4f9d6c', 4).p(blok(68, 194, 38, 32, 1), '#1c4e30', { o: 0.5 }).e(108, 194, 3.6, 3.6, '#f2c14a');
    p.p(blok(166, 138, 134, 64, 1), '#f3f5f6').p(blok(173, 145, 120, 50), p.lin(173, 145, 293, 195, [0, '#cfe9f6'], [0.5, '#7fb4cf'], [1, '#3e6e88'])).p('M173 145H196C194 160 188 176 178 184L173 186ZM293 145H270C272 160 278 176 288 184L293 186Z', '#fbf3e0', { o: 0.95 }).l('M213 145V195M253 145V195', '#f3f5f6', 5);
    p.p(blok(168, 204, 130, 14, 1), '#8a5a30'); for (let i = 0; i < 11; i++) p.e(176 + i * 11.4, 200 - (i % 2) * 5, 7, 7, ['#d9372b', '#e8a53a', '#3f8a4a'][i % 3]);
  });
  // the roof over the gable, tiles on the side we see
  vel(p, r, [[l / 2, -26, nok + 14], [l + 26, -26, h - 14], [l + 26, b + 12, h - 14], [l / 2, b + 12, nok + 14]], p.lin(...r(l / 2, 0, nok), ...r(l, b, h), [0, '#c9694a'], [1, '#7d3322']));
  for (let i = 1; i < 9; i++) { const k = i / 9; const f = (y: number) => r(l / 2 + (l / 2 + 26) * k, y, nok + 14 - (nok + 28 - h) * k); const [s, t] = [f(-26), f(b + 12)]; p.l(`M${s[0]} ${s[1]}L${t[0]} ${t[1]}`, '#4f1d10', 2, { o: 0.5 }); }
  p.op(zij(r, 300, -26), () => p.p(`M-28 ${300 - h + 12}L${l / 2} ${300 - nok - 18}L${l + 28} ${300 - h + 12}V${300 - h + 28}L${l / 2} ${300 - nok}L-28 ${300 - h + 28}Z`, p.lin(0, 40, l, 200, [0, '#d98a68'], [0.5, '#b4533a'], [1, '#8a3a26'])));
  // the deck, the porch roof and its posts
  vel(p, r, [[-10, -64, 14], [l + 10, -64, 14], [l + 10, 0, 14], [-10, 0, 14]], '#d9ab72'); for (let i = 1; i < 6; i++) { const [s, t] = [r(-10, -64 + i * 11, 14), r(l + 10, -64 + i * 11, 14)]; p.l(`M${s[0]} ${s[1]}L${t[0]} ${t[1]}`, '#8a5a30', 1.6, { o: 0.7 }); }
  vel(p, r, [[-10, -64, 0], [l + 10, -64, 0], [l + 10, -64, 14], [-10, -64, 14]], '#a8743c'); vel(p, r, [[l + 10, -64, 0], [l + 10, 0, 0], [l + 10, 0, 14], [l + 10, -64, 14]], '#6b4020');
  for (const u of [-2, l - 10]) { const [s, t] = [r(u, -58, 14), r(u, -58, 122)]; p.p(`M${s[0]} ${s[1]}V${t[1]}H${t[0] + 13}V${s[1]}Z`, p.lin(s[0], 0, s[0] + 13, 0, [0, '#ecc793'], [1, '#a06a34'])); }
  vel(p, r, [[-22, -72, 116], [l + 22, -72, 116], [l + 22, 0, 142], [-22, 0, 142]], p.lin(0, r(0, 0, 142)[1], 0, r(l, -72, 116)[1], [0, '#a04a32'], [1, '#d07a58'])); vel(p, r, [[-22, -72, 106], [l + 22, -72, 106], [l + 22, -72, 116], [-22, -72, 116]], '#7d3322');
});

/** A piece of a brick front with the gutter above it: what hangs on it is drawn on top. x 32 to 448, y 80 to 440. */
export const muurstuk = teken('muurstuk', (p) => {
  metselwerk(p, 32, 84, 416, 356, { sl: 60, sh: 21, voeg: 4 });
  p.p('M12 78H468V98C468 108 460 112 448 112H32C20 112 12 108 12 98Z', p.lin(0, 78, 0, 112, [0, '#dfe5e8'], [0.4, '#98a5ad'], [1, '#4b565e'])).p('M32 112H448V128H32Z', '#1b1a2a', { o: 0.25 }).p('M44 30H436L468 80H12Z', p.lin(0, 30, 0, 80, [0, '#6c7a84'], [1, '#2d373e']));
  for (let i = 0; i < 15; i++) p.l(`M${50 + i * 27} 32L${20 + i * 31} 78`, '#171d22', 2, { o: 0.4 }); p.l('M34 48H446M22 64H458', '#171d22', 2, { o: 0.4 }).l('M16 82H464', '#ffffff', 2.6, { o: 0.7 });
});
