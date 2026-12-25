import { vel } from './bouw';
import { kijk, voor, zij } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** Shapes, measuring and places at work: solids, a corner, a floor area, a dock door, doors, steps (25 December 2026), in "Echt licht". */

type Plek = ReturnType<typeof kijk>;
/** A painted wooden block, with worn light edges and a soft shine. */
function hout(p: Teken, r: Plek, l: number, b: number, h: number, k: string): void {
  const [gx, gy] = r(l / 2, b / 2, 0); p.grond(gx, gy + 12, (l + b) * 0.5, b * 0.2);
  const kant = (w: number, d: number) => { p.p(blok(0, 0, w, h), p.lin(0, 0, w, h, [0, tint(k, d + 0.16)], [1, tint(k, d - 0.18)])); for (let i = 1; i < 6; i++) p.l(`M4 ${(h * i) / 6}C${w * 0.3} ${(h * i) / 6 - 5} ${w * 0.6} ${(h * i) / 6 + 6} ${w - 4} ${(h * i) / 6 - 1}`, tint(k, d - 0.3), 1.4, { o: 0.3 }); p.p(`M${w * 0.08} 0H${w * 0.3}L${w * 0.12} ${h}H0V${h * 0.3}Z`, '#ffffff', { o: 0.08 }); };
  p.op(voor(r, h, l), () => kant(b, -0.26)); p.op(zij(r, h, 0), () => kant(l, 0));
  vel(p, r, [[0, 0, h], [l, 0, h], [l, b, h], [0, b, h]], tint(k, 0.4)); vel(p, r, [[l * 0.08, b * 0.2, h], [l * 0.5, b * 0.2, h], [l * 0.3, b * 0.8, h], [l * 0.05, b * 0.8, h]], '#ffffff', 0.14);
  const s = (a: readonly number[], c: readonly number[], w: number, o: number) => p.l(`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`, tint(k, 0.75), w, { o });
  s(r(0, 0, h), r(l, 0, h), 4, 0.9); s(r(l, 0, h), r(l, b, h), 3, 0.7); s(r(l, 0, 0), r(l, 0, h), 3.4, 0.8);
}
export const kubus = teken('kubus', (p) => hout(p, kijk(200, 200, 200, { hoek: 33, neer: 24, ver: 1500 }, [92, 392, 404]), 200, 200, 200, '#2f74b5'));
export const balk = teken('balk', (p) => hout(p, kijk(300, 120, 110, { hoek: 27, neer: 26, ver: 1500 }, [58, 424, 356]), 300, 120, 110, '#edb21f'));
export const cilinder = teken('cilinder', (p) => {
  p.grond(248, 392, 128, 22);
  const d = 'M130 122V362C130 410 350 410 350 362V122Z';
  p.p(d, p.lin(130, 0, 350, 0, [0, '#b32a1f'], [0.22, '#ea6a5c'], [0.5, '#d5392d'], [0.86, '#7a140d'], [1, '#a8281f'])); p.v(d, 'none', () => { for (let i = 0; i < 9; i++) p.l(`M${146 + i * 24} 120C${142 + i * 24} 220 ${152 + i * 24} 300 ${147 + i * 24} 410`, '#5c0e08', 1.4, { o: 0.25 }); });
  p.e(240, 122, 110, 38, '#8f1d14').e(240, 119, 110, 38, p.lin(130, 80, 350, 160, [0, '#ffc2b8'], [0.5, '#f08a7c'], [1, '#d5493c'])).e(240, 119, 106, 35, 'none', { stroke: '#ffe0da', sw: 2.4, o: 0.8 }).l('M162 170V352', '#ffffff', 7, { o: 0.3 });
});

/** A steel carpenter's square lying on a wooden sheet: the corner between its two legs. */
export const winkelhaak = teken('winkelhaak', (p) => {
  const k = 'M72 64H136V320H416V384H72Z';
  p.p(k, '#12181c', { t: 'translate(7 9)', o: 0.4 }).p(k, '#59646c', { t: 'translate(3 5)' }).p(k, p.lin(72, 64, 416, 384, [0, '#ffffff'], [0.3, '#c4ced4'], [0.55, '#eef3f4'], [1, '#8b98a1'])).l('M75 67H133M75 67V381', '#ffffff', 3);
  let s = ''; for (let i = 0; i < 25; i++) s += `M72 ${84 + i * 11}h${i % 5 ? 12 : 22}M${116 + i * 11.6} 384v-${i % 5 ? 12 : 22}`; p.l(s, '#2d373e', 1.8); p.e(100, 352, 9, 9, '#39434a').e(101, 353, 7, 7, '#fffef8');
});

/** A brushed steel plate with a rolled edge and four bolts, the same on both sides of its middle. */
export const middenplaat = teken('middenplaat', (p) => {
  const d = blok(48, 84, 384, 308, 10);
  p.p(d, '#39434a', { t: 'translate(5 12)' }).p(d, p.lin(48, 84, 432, 392, [0, '#ffffff'], [0.35, '#c4ced4'], [0.6, '#e6ebed'], [1, '#98a5ad'])); p.v(d, 'none', () => { for (let i = 0; i < 30; i++) p.l(`M48 ${90 + i * 10.4}H432`, i % 3 ? '#ffffff' : '#77858f', 1, { o: 0.4 }); }); p.l('M56 88H424', '#ffffff', 3);
  for (const [x, y] of [[82, 118], [398, 118], [82, 358], [398, 358]]) p.e(x + 2, y + 4, 17, 17, '#39434a', { o: 0.5 }).p(`M${x - 15} ${y}L${x - 8} ${y - 13}H${x + 8}L${x + 15} ${y}L${x + 8} ${y + 13}H${x - 8}Z`, p.lin(x - 15, y - 13, x + 15, y + 13, [0, '#ffffff'], [0.5, '#98a5ad'], [1, '#4a555d'])).e(x, y, 6, 6, '#77858f');
});

/** A floor of wooden planks seen from above at a slant, its whole surface tinted and hatched blue. */
const [VL, VB] = [330, 250];
const F = kijk(VL, VB, 14, { hoek: 28, neer: 38, ver: 1500 }, [30, 432, 356]);
export const vloervlak = teken('vloervlak', (p) => {
  const pt = (x: number, y: number) => F(x, y, 14).join(' ');
  vel(p, F, [[0, 0, 0], [VL, 0, 0], [VL, 0, 14], [0, 0, 14]], '#7d5028'); vel(p, F, [[VL, 0, 0], [VL, VB, 0], [VL, VB, 14], [VL, 0, 14]], '#5c3a1c');
  vel(p, F, [[0, 0, 14], [VL, 0, 14], [VL, VB, 14], [0, VB, 14]], '#d6a566');
  for (let r = 0; r < 7; r++) { const y = (VB * r) / 7; for (let i = -1; i < 3; i++) { const a = Math.max(0, i * 140 + (r % 3) * 47); const b = Math.min(VL, i * 140 + 138 + (r % 3) * 47); if (b > a) vel(p, F, [[a, y, 14], [b, y, 14], [b, y + VB / 7 - 1.6, 14], [a, y + VB / 7 - 1.6, 14]], ['#dcae74', '#cf9a5a', '#e4bd88', '#c58f4f'][(r * 2 + i + 1) % 4]); } }
  vel(p, F, [[0, 0, 14], [VL, 0, 14], [VL, VB, 14], [0, VB, 14]], '#2a8fd6', 0.3); let h = ''; for (let i = 1; i < 14; i++) { const k = (i * (VL + VB)) / 14; h += `M${pt(Math.min(VL, k), Math.max(0, k - VL))}L${pt(Math.max(0, k - VB), Math.min(VB, k))}`; } p.l(h, '#1f6fae', 3.4, { o: 0.75 }).l(`M${pt(0, 0)}L${pt(VL, 0)}L${pt(VL, VB)}L${pt(0, VB)}Z`, '#174b72', 6);
  const maat = (a: readonly number[], b: readonly number[]) => { const [dx, dy] = [b[0] - a[0], b[1] - a[1]]; const n = Math.hypot(dx, dy); const [u, v] = [dx / n, dy / n]; const kop = (q: readonly number[], s: number) => `M${q[0] + s * u * 20 - v * 12} ${q[1] + s * v * 20 + u * 12}L${q[0]} ${q[1]}L${q[0] + s * u * 20 + v * 12} ${q[1] + s * v * 20 - u * 12}`; p.l(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}${kop(a, 1)}${kop(b, -1)}`, '#2d373e', 9); };
  const w = F(0, 0, 0); const o = F(VL, 0, 0); const r = F(VL, VB, 0); maat([w[0] - 6, w[1] + 40], [o[0] - 12, o[1] + 40]); maat([o[0] + 24, o[1] + 34], [r[0] + 20, r[1] + 28]);
});

/** A glass tube with steel ends; what fills it goes between `buis` and `buisglas`. */
export const buis = teken('buis', (p) => { p.grond(240, 330, 190, 12); p.p(blok(40, 190, 400, 100, 50), p.lin(0, 190, 0, 290, [0, '#dfe5e8'], [0.5, '#aab5bc'], [1, '#59646c'])).p(blok(54, 204, 372, 72, 36), p.lin(0, 204, 0, 276, [0, '#5c6a72'], [0.4, '#c4ced4'], [1, '#eef3f4'])); });
export const buisvulling = teken('buisvulling', (p) => { p.p('M90 206H352C366 206 368 274 352 274H90C44 274 44 206 90 206Z', p.lin(0, 206, 0, 274, [0, '#b9560c'], [0.3, '#ffa24d'], [0.6, '#ea7a1e'], [1, '#8f3f06'])).e(356, 240, 11, 33, '#ffc68a'); for (const [x, y, r] of [[300, 222, 5], [322, 252, 4], [276, 258, 3], [230, 226, 3]]) p.e(x, y, r, r, '#ffe0ba', { o: 0.8 }); });
export const buisglas = teken('buisglas', (p) => { p.l('M92 216H390', '#ffffff', 9, { o: 0.65 }).l('M110 266H372', '#ffffff', 3, { o: 0.35 }); });

/** A dock of a warehouse: a panelled wall, a blue sectional door in a black rubber seal, bumpers, a light and a lamp. */
export const dock = teken('dock', (p) => {
  p.grond(240, 432, 214, 12); p.p(blok(30, 44, 420, 384, 3), p.lin(30, 44, 450, 428, [0, '#f6f8f9'], [0.6, '#cdd6da'], [1, '#98a5ad'])); let g = ''; for (let x = 52; x < 450; x += 22) g += `M${x} 44V428`; p.l(g, '#77858f', 1.6, { o: 0.45 }).p(blok(24, 34, 432, 16, 3), '#59646c').l('M26 36H454', '#c4ced4', 2);
  p.p('M92 76H388V318H92Z', p.lin(92, 0, 388, 0, [0, '#39434a'], [0.1, '#12181c'], [0.9, '#12181c'], [1, '#2d373e'])).p('M92 76H388L362 104H118Z', '#2d373e').p('M92 104L104 108V316H92ZM388 104L376 108V316H388Z', '#f2b632');
  p.v(blok(118, 104, 244, 200), '#2f74b5', () => { for (let i = 0; i < 4; i++) { const y = 104 + i * 50; p.p(blok(118, y, 244, 49), p.lin(0, y, 0, y + 50, [0, '#6cb0e0'], [0.14, '#3f86c4'], [1, '#235a8c'])).l(`M118 ${y + 49}H362`, '#12334f', 2.4); if (i !== 1) for (const x of [128, 246]) p.p(blok(x, y + 11, 106, 28, 3), 'none', { stroke: '#1d4d78', sw: 2, o: 0.6 }); } for (let i = 0; i < 4; i++) p.p(blok(134 + i * 56, 164, 44, 26, 5), '#12334f').p(blok(137 + i * 56, 167, 38, 20, 4), p.lin(0, 167, 0, 187, [0, '#eaf6fb'], [1, '#8fc4de'])); p.p('M118 104H362V116H118Z', '#07090b', { o: 0.35 }); });
  p.p(blok(216, 286, 48, 8, 4), '#dfe5e8');
  p.p('M92 304H388V326H92Z', '#f2b632'); for (let i = 0; i < 9; i++) p.p(`M${100 + i * 33} 304H${116 + i * 33}L${102 + i * 33} 326H${86 + i * 33}Z`, '#20282e'); p.p(blok(30, 326, 420, 102), p.lin(0, 326, 0, 428, [0, '#c4ced4'], [1, '#8b98a1'])).l('M30 328H450', '#eef3f4', 3); for (const x of [72, 368]) p.p(blok(x, 318, 40, 72, 5), '#07090b').p(blok(x, 316, 36, 70, 5), p.lin(x, 0, x + 40, 0, [0, '#59646c'], [1, '#1b2126'])).e(x + 18, 332, 5, 5, '#98a5ad').e(x + 18, 370, 5, 5, '#98a5ad');
  p.p(blok(42, 116, 38, 80, 6), '#20282e').e(61, 137, 13, 13, '#ff5a4a').gloed(61, 137, 30, 30, '#ff5a4a', 0.5).e(61, 174, 13, 13, '#1f5a31');
  p.l('M420 190V130L396 112', '#39434a', 9).p('M356 92L402 104L392 134L346 116Z', p.lin(356, 92, 392, 134, [0, '#f2b632'], [1, '#c68f12'])).p('M346 116L392 134L388 140L342 122Z', '#fff6c8').p(blok(410, 180, 22, 30, 3), '#59646c');
});

/** An oak room door in a white frame, closed; and the same frame open on a dark room, with its leaf apart. */
const nerf = (p: Teken, x: number, y: number, w: number, h: number) => { for (let i = 0; i < 9; i++) p.l(`M${x + 8 + (i * (w - 16)) / 8} ${y + 4}C${x + 2 + (i * (w - 16)) / 8} ${y + h * 0.35} ${x + 14 + (i * (w - 16)) / 8} ${y + h * 0.6} ${x + 7 + (i * (w - 16)) / 8} ${y + h - 4}`, '#7d5028', 1.6, { o: 0.35 }); };
const lijst = (p: Teken, x: number, y: number, w: number, h: number) => p.p(blok(x - 20, y - 20, w + 40, h + 20, 2), '#77858f', { t: 'translate(6 3)' }).p(blok(x - 20, y - 20, w + 40, h + 20, 2), p.lin(x - 20, 0, x + w + 20, 0, [0, '#ffffff'], [0.7, '#e6ebed'], [1, '#c4ced4'])).l(`M${x - 8} ${y + h}V${y - 8}H${x + w + 8}V${y + h}`, '#aab5bc', 2.4);
export const kamerdeur = teken('kamerdeur', (p) => {
  p.grond(170, 426, 136, 12); lijst(p, 72, 76, 180, 348);
  p.p(blok(72, 76, 180, 348), p.lin(72, 76, 252, 424, [0, '#e4bd88'], [0.5, '#cf9a5a'], [1, '#a5713e'])); nerf(p, 72, 76, 180, 348); p.l('M250 78V424', '#5c3a1c', 4, { o: 0.6 }).l('M74 78H250', '#5c3a1c', 4, { o: 0.4 }).p(blok(72, 392, 180, 32), p.lin(0, 392, 0, 424, [0, '#eef3f4'], [1, '#8b98a1']));
  p.p(blok(218, 232, 20, 64, 8), p.lin(218, 0, 238, 0, [0, '#ffffff'], [1, '#77858f'])).e(228, 282, 4, 4, '#20282e').l('M228 254H186', '#39434a', 12, { t: 'translate(1 4)', o: 0.5 }).l('M228 252H186', '#c4ced4', 11).l('M226 249H188', '#ffffff', 3);
  for (const y of [112, 356]) p.p(blok(68, y, 8, 30, 2), '#98a5ad');
});
export const deurgat = teken('deurgat', (p) => {
  p.grond(212, 426, 156, 12); lijst(p, 120, 96, 184, 328);
  p.p(blok(120, 96, 184, 328), p.lin(120, 0, 304, 0, [0, '#07090b'], [1, '#2d373e'])).p('M120 424L176 364H304V424Z', p.lin(0, 364, 0, 424, [0, '#39434a'], [1, '#77858f'])).p('M176 96H304V364H176Z', '#1b2126').p('M212 176H276V262H212Z', '#24344a').l('M244 176V262M212 218H276', '#0f1418', 5).p('M120 424L140 402H304V424Z', '#ffffff', { o: 0.08 });
  p.p(blok(296, 236, 10, 44, 2), '#c4ced4').p(blok(298, 246, 6, 14), '#12181c');
});
export const deurblad = teken('deurblad', (p) => {
  p.v('M120 96L198 62V452L120 424Z', p.lin(120, 0, 198, 0, [0, '#a5713e'], [1, '#e4bd88']), () => nerf(p, 120, 70, 78, 384)); p.p('M198 62L208 66V446L198 452Z', '#7d5028').l('M122 98L197 65', '#f7dfb8', 3, { o: 0.8 }).p('M174 232L190 230V298L174 294Z', '#dfe5e8').l('M182 254L150 256', '#59646c', 10).l('M182 252L150 254', '#eef3f4', 6).p(blok(198, 246, 9, 44, 2), '#c4ced4').p(blok(200, 258, 5, 14), '#20282e');
});

/** Four concrete steps up to the right with a yellow strip on each nose; and three painted ones. */
function treden(p: Teken, st: { x: number; w: number; y: number; k: string }[], [dx, dy]: [number, number], strook: boolean): void {
  const n = st[st.length - 1]; p.grond(256, 428, 216, 14); p.p(`M${n.x + n.w} ${n.y}L${n.x + n.w + dx} ${n.y + dy}V${424 + dy}L${n.x + n.w} 424Z`, p.lin(0, n.y, 0, 424, [0, tint(n.k, -0.25)], [1, tint(n.k, -0.5)]));
  st.forEach(({ x, w, y, k }, i) => {
    p.p(`M${x} ${y}H${x + w}L${x + w + dx} ${y + dy}H${x + dx}Z`, p.lin(x, y, x + w, y + dy, [0, tint(k, 0.62)], [1, tint(k, 0.36)])).p(blok(x, y, w, 424 - y), p.lin(x, y, x + w, 424, [0, tint(k, 0.24)], [0.5, k], [1, tint(k, -0.24)]));
    if (strook) { p.p(`M${x} ${y}H${x + w}L${x + w + dx * 0.24} ${y + dy * 0.24}H${x + dx * 0.24}Z`, '#f2b632').p(blok(x, y, w, 8), '#c68f12'); for (let j = 0; j < 16; j++) p.e(x + 6 + ((j * 37) % (w - 12)), y + 18 + ((j * 53) % (400 - y)), 1.8, 1.4, j % 2 ? '#4a555d' : '#ffffff', { o: 0.45 }); } else p.l(`M${x + 2} ${y + 2}H${x + w - 2}`, tint(k, 0.7), 4).l(`M${x + 6} ${(y + 424) / 2}C${x + w * 0.4} ${(y + 424) / 2 - 5} ${x + w * 0.7} ${(y + 424) / 2 + 6} ${x + w - 4} ${(y + 424) / 2}`, tint(k, -0.35), 1.8, { o: 0.4 });
    if (i) p.p(`M${x} ${y + 8}V${st[i - 1].y}L${x - 10} ${st[i - 1].y}Z`, '#07090b', { o: 0.18 });
  });
}
export const betontrap = teken('betontrap', (p) => treden(p, [0, 1, 2, 3].map((i) => ({ x: 32 + i * 96, w: 96, y: 368 - i * 68, k: '#98a5ad' })), [36, -25], true));
export const fasetrap = teken('fasetrap', (p) => treden(p, [['#2f74b5', 352], ['#ea7a1e', 296], ['#c4ced4', 240]].map(([k, y], i) => ({ x: 24 + i * 134, w: 134, y: +y, k: String(k) })), [36, -24], false));
