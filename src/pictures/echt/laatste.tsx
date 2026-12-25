import { bovenop, kijk, voor, zij } from './ruimte';
import { blok, teken, tint } from './teken';
import { grond, kist } from './werkplaats';

/** The last of the plain ones in "Echt licht": the greenhouse, the way outside, a dial, a seat cover, the scissor lift, waste, a marking gauge. */

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;

/** A greenhouse of glass with rows of tomato plants in it, seen from its corner. */
export const glaskas = teken('glaskas', (p) => {
  const [l, b, h, n] = [300, 210, 96, 44];
  const r = kijk(l, b, h + n, { hoek: 36, neer: 15, ver: 1500 }, [10, 470, 404]);
  const q = (...a: [number, number, number][]) => `M${a.map((k) => r(...k).map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;
  const lijn = (a: [number, number, number], c: [number, number, number], w: number, k = '#eef2f4') => p.l(`M${r(...a).join(' ')}L${r(...c).join(' ')}`, '#6b7a82', w + 1.4).l(`M${r(...a).join(' ')}L${r(...c).join(' ')}`, k, w);
  grond(p, r, l, b, 236, 60);
  p.p(q([0, 0, 0], [l, 0, 0], [l, b, 0], [0, b, 0]), '#8a7a5c');
  // The far walls and roof, then the plants, then the near glass
  p.p(q([0, b, 0], [l, b, 0], [l, b, h], [0, b, h]), '#a9cfdc', { o: 0.7 }).p(q([0, 0, 0], [0, b, 0], [0, b, h], [0, b / 2, h + n], [0, 0, h]), '#b9dbe5', { o: 0.7 });
  for (const y of [b * 0.8, b * 0.5, b * 0.2]) for (let i = 0; i < 9; i++) {
    const x = 22 + i * 32; const [a, c] = r(x, y, 0); const [d, e] = r(x, y, 84);
    p.l(`M${a} ${c}L${d} ${e}`, '#3f6f2a', 3);
    for (let j = 0; j < 15; j++) { const t = j / 14; const [u, v] = [a + (d - a) * t, c + (e - c) * t]; const g = los(i * 15 + j, 360); p.g(`translate(${u.toFixed(1)} ${v.toFixed(1)}) rotate(${g.toFixed(0)})`, () => p.p('M0 0C4 -7 12 -8 18 -2C13 4 5 5 0 0Z', ['#2f6e2a', '#4f963a', '#76b850', '#3d8030'][j % 4])); }
    for (let j = 0; j < 4; j++) { const t = 0.18 + j * 0.19; const [u, v] = [a + (d - a) * t + los(i + j, 14) - 7, c + (e - c) * t]; p.e(u, v, 4.6, 4.6, '#8a1c12').e(u - 1, v - 1, 3.6, 3.6, j === 3 ? '#e8a03a' : '#e0402f').e(u - 2, v - 2, 1.2, 1.2, '#ffffff', { o: 0.8 }); }
  }
  p.p(q([0, 0, 0], [l, 0, 0], [l, 0, h], [0, 0, h]), p.lin(...r(0, 0, h), ...r(l, 0, 0), [0, '#ffffff', 0.5], [0.4, '#bfe0ec', 0.22], [1, '#6fa9c0', 0.34]));
  p.p(q([l, 0, 0], [l, b, 0], [l, b, h], [l, b / 2, h + n], [l, 0, h]), p.lin(...r(l, 0, h), ...r(l, b, 0), [0, '#8fc0d4', 0.4], [1, '#3f7f9a', 0.5]));
  p.p(q([0, 0, h], [l, 0, h], [l, b / 2, h + n], [0, b / 2, h + n]), p.lin(...r(0, b / 2, h + n), ...r(l, 0, h), [0, '#ffffff', 0.85], [0.5, '#cfe8f1', 0.6], [1, '#8fc0d4', 0.65]));
  for (const x of [40, 150, 236]) p.p(q([x, 0, 0], [x + 22, 0, 0], [x + 52, 0, h], [x + 30, 0, h]), '#ffffff', { o: 0.28 });
  for (let i = 0; i <= 6; i++) { const x = i * 50; lijn([x, 0, 0], [x, 0, h], 3); lijn([x, 0, h], [x, b / 2, h + n], 3); }
  for (const z of [h / 2]) lijn([0, 0, z], [l, 0, z], 2.2); lijn([0, b / 4, h + n / 2], [l, b / 4, h + n / 2], 2.2);
  for (const y of [b / 4, b / 2, (b * 3) / 4]) lijn([l, y, 0], [l, y, h + n * (1 - Math.abs(y / b - 0.5) * 2)], 2.6, '#d3dce0');
  lijn([l, 0, h / 2], [l, b, h / 2], 2.2, '#d3dce0'); lijn([l, 0, h], [l, b, h], 2.6, '#d3dce0');
  lijn([l, b, 0], [l, b, h], 3.6, '#d3dce0'); lijn([0, 0, h], [l, 0, h], 4.4); lijn([0, b / 2, h + n], [l, b / 2, h + n], 4.4); lijn([l, 0, h], [l, b / 2, h + n], 4); lijn([l, b / 2, h + n], [l, b, h], 4, '#d3dce0'); lijn([0, 0, 0], [0, 0, h], 4); lijn([l, 0, 0], [l, 0, h], 4.4);
  // An open vent in the roof
  p.p(q([200, b * 0.32, h + n * 0.64], [250, b * 0.32, h + n * 0.64], [250, b / 2 - 60, h + n + 16], [200, b / 2 - 60, h + n + 16]), '#e6f4f8', { o: 0.85 });
  p.p(q([0, 0, 0], [l, 0, 0], [l, 0, 9], [0, 0, 9]), '#c9c4b8').p(q([l, 0, 0], [l, b, 0], [l, b, 9], [l, 0, 9]), '#8d887c');
  // The door in the front wall
  for (const y of [b * 0.36, b * 0.64]) lijn([l, y, 0], [l, y, 70], 4.4, '#4f8a55'); lijn([l, b * 0.36, 70], [l, b * 0.64, 70], 4.4, '#4f8a55');
});

/** A door open to the garden: the hall is dim, outside the sun shines. */
export const deurNaarBuiten = teken('deur-naar-buiten', (p) => {
  p.v(blok(40, 36, 400, 396, 4), p.lin(40, 36, 440, 432, [0, '#d9d2c4'], [1, '#a89f8e']), () => {
    p.p('M40 396H440V432H40Z', '#7a6248').p('M100 396H308L360 432H60Z', '#f2dfae', { o: 0.75 }).p('M40 388H440V398H40Z', '#f3efe6');
  });
  p.p('M88 396V68H320V396Z', '#f7f4ec').l('M88 396V68H320V396', '#8a8272', 2, { o: 0.6 });
  p.v('M104 396V84H304V396Z', p.lin(0, 84, 0, 290, [0, '#4fa3e0'], [0.8, '#cbe8f6'], [1, '#f3fafc']), () => {
    for (const [x, y, s] of [[150, 126, 1], [250, 170, 0.8]]) for (const [a, d, c] of [[-26, 5, 15], [-6, -4, 20], [18, 1, 17]]) p.gloed(x + a * s, y + d * s, c * 1.3 * s, c * s, '#ffffff', 0.95);
    p.gloed(272, 118, 70, 70, '#fff0a0', 0.8).e(272, 118, 19, 19, '#ffe25c');
    for (let x = 98, i = 0; x < 312; x += 14, i++) p.e(x, 272 - los(i, 12), 15, 24, i % 2 ? '#4f8a3c' : '#5f9e46');
    p.p('M104 276C160 266 240 282 304 270V396H104Z', p.lin(0, 270, 0, 396, [0, '#a5d25c'], [1, '#4a8a2c']));
    p.p('M176 396C184 340 214 312 236 278H248C240 316 246 350 270 396Z', '#e3cf9c').p('M176 396C184 340 214 312 236 278H240C222 318 200 344 196 396Z', '#c9ae72', { o: 0.6 });
    p.p('M132 330C136 300 134 270 136 238H148C148 270 150 300 156 330Z', p.lin(132, 0, 156, 0, [0, '#4a3018'], [0.4, '#9a7040'], [1, '#3a2410']));
    for (let i = 0; i < 150; i++) { const a = los(i, 6.28); const d = Math.sqrt(los(i + 70, 1)); const [x, y] = [142 + Math.cos(a) * d * 50, 210 + Math.sin(a) * d * 44]; const s = (x - 142) / 50 + (y - 210) / 44; p.e(x, y, 7, 4.4, s < -0.7 ? '#a3d670' : s < 0 ? '#6fb048' : s < 0.7 ? '#4a8f36' : '#2c6424', { t: `rotate(${los(i, 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})` }); }
    for (let i = 0; i < 70; i++) { const [x, y] = [106 + los(i, 196), 292 + los(i + 5, 100)]; if (x > 178 && x < 268) continue; p.l(`M${x} ${y}l${los(i, 6) - 3} -10`, i % 2 ? '#c9e88a' : '#2f6e22', 1.8); if (i % 5 === 0) p.e(x + 3, y - 10, 3.6, 3, ['#ffffff', '#f3c02c', '#e0564a'][i % 3]); }
  });
  p.p('M96 390H312V402H96Z', p.lin(0, 390, 0, 402, [0, '#c9c2b2'], [1, '#7a7364']));
  // The leaf of the door, swung in towards us
  const d = 'M304 84L412 58V424L304 396Z';
  p.p(d, '#3a2a18', { o: 0.4, t: 'translate(6 4)' }).p(d, p.lin(304, 0, 412, 0, [0, '#1f5a44'], [0.5, '#3f8a6a'], [1, '#2a6a50'])).p('M412 58L422 60V422L412 424Z', '#174534');
  for (const [a, b, c, e] of [[112, 100, 218, 214], [246, 246, 372, 386]]) p.p(`M320 ${a}L394 ${b}V${c}L320 ${e}Z`, '#174534').p(`M324 ${a + 3}L392 ${b + 4}V${c - 3}L324 ${e - 3}Z`, p.lin(324, 0, 392, 0, [0, '#3f8a6a'], [1, '#2f735a']));
  p.p('M390 226h12v34h-12z', '#8d9aa3').l('M396 238H372', '#59656d', 9).l('M396 236H372', '#ffffff', 3);
});

/** The plate and the dial of a machine; the knob with its mark is `draaigreep`, turning round (60, 58). */
export const wijzerplaat = teken('wijzerplaat', (p) => {
  p.p(blok(82, 78, 320, 320, 14), '#39434a', { o: 0.5, t: 'translate(5 8)' }).p(blok(82, 78, 320, 320, 14), p.lin(82, 78, 402, 398, [0, '#f1f5f6'], [0.5, '#c3ced4'], [1, '#8d9aa3'])).l('M96 82H388', '#ffffff', 3);
  for (const [x, y] of [[102, 98], [382, 98], [102, 378], [382, 378]]) p.e(x, y + 1, 9, 9, '#4b565e').e(x, y, 7.4, 7.4, '#dfe5e8').l(`M${x - 5} ${y + 3}L${x + 5} ${y - 3}`, '#4b565e', 2.4);
  for (let i = 0; i < 19; i++) p.g(`translate(240 232) rotate(${-135 + i * 15})`, () => p.p(i % 3 ? 'M-1.6 -132H1.6V-122H-1.6Z' : 'M-3 -136H3V-120H-3Z', i > 14 ? '#c9372c' : '#39434a'));
  p.gloed(248, 244, 128, 126, '#12171a', 0.5).e(240, 232, 112, 112, '#161c20');
});
export const draaigreep = teken('draaigreep', (p) => {
  let d = ''; for (let i = 0; i < 48; i++) { const a = (i / 48) * 6.2832; const r = i % 2 ? 110 : 104; d += `${i ? 'L' : 'M'}${(240 + Math.cos(a) * r).toFixed(1)} ${(232 + Math.sin(a) * r).toFixed(1)}`; }
  p.p(`${d}Z`, p.lin(160, 150, 320, 320, [0, '#7f8c95'], [0.4, '#39434a'], [1, '#12171a'])).e(240, 232, 94, 94, p.lin(170, 160, 310, 310, [0, '#59656d'], [1, '#22292e'])).e(240, 232, 94, 94, 'none', { stroke: '#8d9aa3', sw: 2 });
  p.p(blok(234, 144, 12, 34, 4), '#ffffff');
  p.p(blok(156, 212, 168, 44, 12), '#0d1215', { o: 0.6, t: 'translate(3 6)' }).p(blok(156, 210, 168, 44, 12), p.lin(0, 210, 0, 254, [0, '#8d9aa3'], [0.3, '#4b565e'], [1, '#1a2024'])).l('M168 216H312', '#dfe5e8', 2.6, { o: 0.8 });
});

/** The driver's seat for the cover: rail, cushion and back, the headrest at (344, 56). */
export const zetel = teken('zetel', (p) => {
  p.grond(236, 430, 150, 16, 0.45);
  p.p('M104 408H340V420H104Z', p.lin(0, 408, 0, 420, [0, '#dfe5e8'], [1, '#59656d'])).p('M150 366H172L166 408H144ZM282 366H304L310 408H288Z', '#39434a').p('M124 356H326V370H124Z', '#59656d');
  p.p('M324 90L330 60H338L334 92ZM352 90L356 60H364L362 92Z', '#aab6bd');
  const r = 'M288 330C278 330 270 322 274 308L304 122C308 98 322 88 344 88C370 88 384 100 382 124L364 318C362 334 350 340 334 338Z';
  p.p(r, p.lin(276, 180, 384, 200, [0, '#5f6b73'], [0.3, '#39434a'], [1, '#161c20'])).p('M300 306L326 132C330 114 356 114 356 132L340 312Z', p.lin(300, 200, 356, 210, [0, '#a86a3a'], [0.5, '#8a5028'], [1, '#5c3214'])).l('M314 230C326 236 338 236 348 232M308 268C320 274 334 274 344 270M322 180C332 186 344 186 352 182', '#4a260e', 2.6, { o: 0.7 });
  p.p('M312 58C312 34 324 26 344 26C366 26 378 36 376 60C374 78 366 84 344 84C322 84 312 76 312 58Z', p.lin(312, 26, 376, 84, [0, '#6b7780'], [0.4, '#39434a'], [1, '#161c20'])).l('M322 42C328 34 340 32 352 33', '#aab6bd', 3, { o: 0.6 });
  p.p('M92 326C84 296 96 278 124 274C180 266 240 272 300 282C330 288 340 306 334 328C328 352 310 362 280 362H130C106 362 96 346 92 326Z', p.lin(0, 270, 0, 362, [0, '#59656d'], [0.4, '#2f3a41'], [1, '#12171a'])).p('M120 300C124 286 136 284 152 282C196 278 246 282 286 292C304 296 308 308 298 316C250 324 180 324 134 322C120 320 116 312 120 300Z', p.lin(0, 280, 0, 324, [0, '#b07040'], [1, '#6b3a18'])).l('M176 282C172 296 174 310 180 322M236 284C234 298 236 312 240 322', '#4a260e', 2.6, { o: 0.7 }).l('M106 300C110 288 118 284 130 282', '#aab6bd', 3, { o: 0.6 });
});
/** The clear cover pulled over the back. */
export const zetelhoes = teken('zetelhoes', (p) => {
  const d = 'M290 214C300 150 298 60 314 26C322 10 372 10 384 28C396 60 392 140 378 216C350 230 312 228 290 214Z';
  p.p(d, p.lin(286, 40, 392, 200, [0, '#ffffff', 0.72], [0.35, '#cfe6f0', 0.4], [0.6, '#ffffff', 0.55], [1, '#8fb8c9', 0.6])).l(d, '#7fa9bb', 2.4, { o: 0.9 });
  p.p('M318 34C308 80 308 140 300 200L310 206C318 150 320 90 330 32Z', '#ffffff', { o: 0.8 }).l('M344 22C338 60 346 100 336 150M366 24C376 80 364 130 366 190M322 110C334 120 350 116 372 104M314 170C332 180 350 174 370 166', '#ffffff', 2.6, { o: 0.75 }).l('M348 24C342 62 350 102 340 152M326 114C338 124 352 120 374 108', '#6f98aa', 1.6, { o: 0.6 });
  p.p('M288 210C312 226 352 228 380 212V222C352 238 310 236 286 220Z', '#7fb4cc', { o: 0.75 }).l('M288 213C312 229 352 231 379 215', '#ffffff', 2.4, { o: 0.9 });
});

/* The scissor lift, its deck at z 232; (180, 216) in the box is where the worker's feet are. */
const hoogR = kijk(300, 120, 360, { hoek: 24, neer: 9, ver: 1700 }, [20, 462, 428]);
const HK = '#f0a81c';
export const schaarOnder = teken('schaar-onder', (p) => {
  const r = hoogR;
  grond(p, r, 300, 120, 224, 34);
  const wiel = (x: number, y: number) => { const [a, c] = r(x, y, 24); p.e(a + 7, c - 1, 24, 27, '#12171a').e(a, c, 25, 28, '#22292e').e(a, c, 16, 18, '#7f8c95').e(a - 1, c - 1, 13, 15, '#dfe5e8').e(a, c, 5, 6, '#39434a'); for (let i = 0; i < 5; i++) p.e(a + Math.cos(i * 1.257) * 9, c + Math.sin(i * 1.257) * 10, 1.8, 1.8, '#39434a'); };
  wiel(50, 116); wiel(250, 116);
  kist(p, r, [0, 4, 22], 300, 112, 48, '#d8702a');
  p.op(zij(r, 70, 4), () => p.p('M0 0H300V3H0Z', '#ffd0a0').p('M24 14H120V38H24Z', '#8a3f0c').p('M26 16H118V36H26Z', '#e8843a').p('M170 16H240V20H170ZM170 25H240V29H170Z', '#8a3f0c').p('M0 42H300V48H0Z', '#5c2806'));
  for (let i = 0; i < 14; i++) p.op(zij(r, 70, 4), () => p.p(`M${i * 22} 48L${i * 22 + 8} 42H${i * 22 + 18}L${i * 22 + 10} 48Z`, i < 13 ? '#f6c62c' : '#5c2806'));
  wiel(50, 2); wiel(250, 2);
  // The scissors: two behind, two before
  for (const [y, k] of [[96, '#a87008'], [22, HK]] as const) for (let e = 0; e < 3; e++) {
    const z = 72 + e * 50;
    for (const [a, c] of [[[24, z], [276, z + 50]], [[276, z], [24, z + 50]]] as const) { const [q, s] = [r(a[0], y, a[1]), r(c[0], y, c[1])]; const g = a[0] > c[0]; p.l(`M${q.join(' ')}L${s.join(' ')}`, tint(k, -0.5), 15).l(`M${q.join(' ')}L${s.join(' ')}`, tint(k, g ? 0 : -0.14), 11.6).l(`M${q[0]} ${q[1] - 3}L${s[0]} ${s[1] - 3}`, tint(k, 0.5), 2.6); }
    const [mx, my] = r(150, y, z + 25); p.e(mx, my, 7, 7, '#39434a').e(mx, my, 4.6, 4.6, '#dfe5e8');
    for (const x of [24, 276]) { const [ex, ey] = r(x, y, z + 50); p.e(ex, ey, 7, 7, '#39434a').e(ex, ey, 4.4, 4.4, '#c3ced4'); }
  }
  const [a, c] = [r(110, 60, 80), r(200, 60, 200)]; p.l(`M${a.join(' ')}L${c.join(' ')}`, '#12171a', 15).l(`M${a.join(' ')}L${c.join(' ')}`, '#dfe5e8', 7);
  kist(p, r, [0, 0, 222], 300, 120, 12, '#4b565e');
  // The far rails
  const rail = (x0: number, y0: number, x1: number, y1: number, z: number, w = 6, k = '#b57f08') => { const [q, s] = [r(x0, y0, z), r(x1, y1, z)]; p.l(`M${q.join(' ')}L${s.join(' ')}`, k, w); };
  for (const x of [2, 100, 200, 298]) { const [q, s] = [r(x, 118, 234), r(x, 118, 334)]; p.l(`M${q.join(' ')}L${s.join(' ')}`, '#b57f08', 6); }
  for (const z of [334, 286]) { rail(2, 118, 298, 118, z); rail(2, 2, 2, 118, z); }
});
export const schaarHek = teken('schaar-hek', (p) => {
  const r = hoogR;
  const buis = (a: [number, number, number], c: [number, number, number], w = 9) => { const [q, s] = [r(...a), r(...c)]; p.l(`M${q.join(' ')}L${s.join(' ')}`, '#8a5a04', w + 1.6).l(`M${q.join(' ')}L${s.join(' ')}`, HK, w).l(`M${q[0] - 1.6} ${q[1] - 1.8}L${s[0] - 1.6} ${s[1] - 1.8}`, '#ffe9a8', w * 0.28); };
  p.op(zij(r, 250, 0), () => p.p('M0 0H300V17H0Z', '#d8702a').p('M0 0H300V2.4H0Z', '#ffd0a0')); p.op(voor(r, 250, 300), () => p.p('M0 0H120V17H0Z', '#8a3f0c'));
  buis([298, 2, 334], [298, 118, 334]); buis([298, 2, 286], [298, 118, 286], 7); buis([298, 118, 250], [298, 118, 334]);
  buis([2, 2, 286], [298, 2, 286], 7); for (const x of [2, 100, 200, 298]) buis([x, 2, 250], [x, 2, 334]); buis([2, 2, 334], [298, 2, 334], 10);
  p.op(zij(r, 334, 0), () => p.p('M218 6H252V44H218Z', '#22292e').p('M221 9H249V26H221Z', '#59656d')); const [kx, ky] = r(235, 0, 306); p.e(kx, ky, 5, 5, '#e0402f').e(kx - 1, ky - 1, 2, 2, '#ffffff', { o: 0.7 });
});

/** Shelf waste: a broken jar of jam on the shelf. */
export const plankje = teken('plankje', (p) => { p.p('M22 372H458L470 392H10Z', p.lin(0, 372, 0, 392, [0, '#dfe5e8'], [1, '#aab6bd'])).p('M10 392H470V416H10Z', p.lin(0, 392, 0, 416, [0, '#7f8c95'], [1, '#39434a'])).p('M40 396H120V412H40ZM196 396H276V412H196ZM360 396H440V412H360Z', '#ffffff').p('M48 401H96V404H48ZM204 401H252V404H204ZM368 401H416V404H368Z', '#39434a'); });
export const jampot = teken('jampot', (p) => {
  p.p('M28 384C20 372 50 366 76 366C130 364 180 366 196 376C208 386 176 394 150 392C130 404 118 392 104 394C70 398 36 396 28 384Z', p.lin(0, 364, 0, 398, [0, '#d8301f'], [1, '#7a0f0a'])).l('M60 374C80 368 120 368 140 370', '#ff9a8a', 3, { o: 0.7 });
  // Half of the jar still stands, its edge jagged
  p.p('M58 268L78 284L92 262L112 296L126 276L142 304L160 288V366C160 384 58 384 58 366Z', p.lin(58, 0, 160, 0, [0, '#7a0f0a'], [0.25, '#e0402f'], [0.6, '#b5221a'], [1, '#5c0a06']));
  p.p('M54 236L74 262L90 238L110 280L126 256L144 292L164 270V368C164 388 54 388 54 368Z', p.lin(54, 0, 164, 0, [0, '#dff0f5', 0.55], [0.12, '#ffffff', 0.3], [0.5, '#ffffff', 0.05], [1, '#8fb4c1', 0.5])).l('M54 236L74 262L90 238L110 280L126 256L144 292L164 270', '#ffffff', 3);
  p.p(blok(66, 312, 74, 44, 2), '#fbf6e8').p('M78 322H128V327H78ZM78 334H116V338H78Z', '#a89f8e').e(122, 344, 7, 7, '#d8301f').p('M64 296L70 300V362L64 358Z', '#ffffff', { o: 0.7 });
  for (const [x, y, a, s] of [[186, 356, 20, 1], [32, 360, -30, 0.8], [214, 372, 60, 0.7]]) p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => p.p('M-14 10L-4 -18L16 6Z', '#cfe6ee', { o: 0.85 }).l('M-14 10L-4 -18L16 6Z', '#ffffff', 2));
  p.g('translate(176 334) rotate(-24)', () => p.p('M-34 -4V10C-34 20 34 20 34 10V-4Z', '#a86a0c').e(0, -4, 34, 11, '#f2c04a').e(0, -4, 27, 8, '#d99c22'));
});

/** The marking gauge: a stem with a pin through a block, on a plank with the line it scratches. */
const merkR = kijk(400, 150, 26, { hoek: 26, neer: 34 }, [12, 468, 408]);
export const merkplank = teken('merkplank', (p) => {
  const r = merkR;
  grond(p, r, 400, 150, 220, 60); kist(p, r, [0, 0, 0], 400, 150, 26, '#dcae72');
  p.op(bovenop(r, 26), () => { for (let i = 0; i < 16; i++) p.l(`M0 ${6 + i * 9.4}C100 ${los(i, 12) + i * 9.4} 260 ${12 + i * 9.4 - los(i + 2, 10)} 400 ${6 + i * 9.4}`, '#9a6a34', 1.6, { o: 0.45 }); });
  p.op(zij(r, 26), () => { for (let i = 0; i < 5; i++) p.l(`M0 ${4 + i * 5}C120 ${7 + i * 5} 280 ${2 + i * 5} 400 ${5 + i * 5}`, '#7a4f24', 1.2, { o: 0.4 }); });
  p.op(voor(r, 26, 400), () => { for (let i = 0; i < 6; i++) p.l(`M${i * 26} 26C${20 + i * 26} 10 ${30 + i * 26} 10 ${40 + i * 26} 26`, '#5c3514', 1.4, { o: 0.6 }); });
});
export const merklijn = teken('merklijn', (p) => p.op(bovenop(merkR, 26.4), () => p.p('M4 74H262V77.6H4Z', '#3a2410').p('M4 77.6H262V79H4Z', '#f7e0b8')));
export const merkhout = teken('merkhout', (p) => {
  const r = merkR;
  const [gx, gy] = r(268, 40, 26); p.gloed(gx + 10, gy + 8, 74, 40, '#3a2410', 0.5);
  kist(p, r, [256, -66, 27], 24, 170, 20, '#a8683a');
  p.op(bovenop(r, 47), () => { for (let i = 0; i < 9; i++) p.p(`M256 ${-54 + i * 16}H${i % 2 ? 264 : 268}V${-53 + i * 16}H256Z`, '#4a260e'); });
  kist(p, r, [226, -34, 10], 84, 30, 54, '#8a4a22');
  p.op(zij(r, 64, -34), () => p.p('M226 0H310V2.6H226Z', '#e3a878', { o: 0.7 }).p('M255 16H281V38H255Z', '#3a1c0a', { o: 0.5 }));
  const [x, y] = r(294, -20, 64); p.p(`M${x - 11} ${y}V${y - 13}H${x + 11}V${y}C${x + 11} ${y + 8} ${x - 11} ${y + 8} ${x - 11} ${y}Z`, p.lin(x - 11, 0, x + 11, 0, [0, '#8a5a0c'], [0.35, '#ffe59a'], [1, '#7a4e08'])).e(x, y - 13, 11, 6, '#f0c860');
  const [a, c] = r(268, 76, 47); p.e(a, c, 6, 4, '#39434a').e(a - 1, c - 1, 4, 2.6, '#ffffff');
});

/** A long bench of a changing room, its seat at y 352. */
export const kleedbank = teken('kleedbank', (p) => {
  p.grond(240, 436, 204, 14, 0.35);
  for (const x of [66, 384]) p.p(`M${x} 374H${x + 30}V434H${x}Z`, '#59656d').p(`M${x + 5} 380H${x + 25}V434H${x + 19}V390H${x + 11}V434H${x + 5}Z`, '#22292e').p(`M${x} 374H${x + 4}V434H${x}Z`, '#c3ced4');
  for (let i = 0; i < 3; i++) { const [y, o] = [340 + i * 11, i * 8]; p.p(`M${34 - o} ${y}H${446 + o}L${449 + o} ${y + 9}H${31 - o}Z`, p.lin(0, y, 0, y + 9, [0, '#edc892'], [1, '#cf9c5e'])); }
  p.p('M15 371H465V384H15Z', p.lin(0, 371, 0, 384, [0, '#c08a4c'], [1, '#7a4a1f']));
});
