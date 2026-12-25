import { blok, plane, teken, tint, type Teken } from './teken';

/** Measuring, bolts and bricks (25 December 2026), in "Echt licht": things with their real material instead of plain blocks. */
const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;

/** The timber block of lengte, breedte and hoogte: front 56 to 320 by 196 to 356, going back 96 to the right and 72 up. The grain runs along it, the rings show on its end. */
export const houtblok = teken('houtblok', (p) => {
  p.grond(256, 362, 196, 22);
  p.v('M56 196H320V356H56Z', '#c98f50', () => {
    p.p('M56 196H320V356H56Z', p.lin(56, 196, 320, 356, [0, '#e3b174'], [0.6, '#c98f50'], [1, '#a06a34']));
    for (let i = 0; i < 9; i++) { const y = 206 + i * 18 + los(i, 7); p.l(`M50 ${y}C120 ${y - 7 + los(i + 3, 12)} 210 ${y + 8 - los(i + 5, 12)} 326 ${y - 2 + los(i + 9, 6)}`, i % 3 ? '#a06a34' : '#7d4e24', 1.6 + los(i + 2, 1.6), { o: 0.5 }); }
    p.p('M150 262C158 252 178 252 188 262C178 274 158 274 150 262Z', '#8a5a30', { o: 0.75 }).l('M138 262C152 240 186 240 202 262C186 286 152 286 138 262', '#8a5a30', 2, { o: 0.5 });
  });
  p.p('M56 196L152 124H416L320 196Z', p.lin(152, 124, 300, 196, [0, '#f4d3a4'], [1, '#e0b17a']));
  p.l('M80 186L170 184L366 160M126 158L240 152L392 140M150 136H400M96 176C180 170 260 178 340 178', '#b98247', 1.8, { o: 0.5 });
  const kop = plane([320, 196], [416, 124], [416, 284], [320, 356]);
  p.p('M320 196L416 124V284L320 356Z', p.lin(320, 200, 416, 300, [0, '#c08a50'], [1, '#82522a']));
  p.v('M320 196L416 124V284L320 356Z', 'none', () => p.op(kop, () => { for (let i = 1; i < 7; i++) p.e(0.38, 0.62, i * 0.13, i * 0.14, 'none', { stroke: '#6b4020', sw: 1.8, o: 0.55 }); }));
  p.l('M57 197H319L415 125', '#ffffff', 2.4, { o: 0.45 }).l('M320 198V355', '#ffffff', 2, { o: 0.25 });
});

/** One baked brick. `kop`: seen at its short end. Speckled, worn at its edges, with the maker's hollow on top. */
function steen(p: Teken, [x, y]: [number, number], w: number, h: number, [dx, dy]: [number, number], n: number, kopLicht = false): void {
  const voor = `M${x + 3} ${y}H${x + w}V${y + h}H${x + 4}L${x} ${y + h - 4}V${y + 4}Z`;
  const top = `M${x + 3} ${y}L${x + dx + 2} ${y - dy}H${x + w + dx - 3}L${x + w} ${y}Z`;
  const zij = `M${x + w} ${y}L${x + w + dx - 3} ${y - dy}L${x + w + dx} ${y - dy + 4}V${y + h - dy - 4}L${x + w} ${y + h}Z`;
  const k = '#b5573a';
  p.grond(x + (w + dx) / 2, y + h + 2, (w + dx) * 0.56, 20);
  const vlek = (d: string, basis: string, bx: number, by: number, bw: number, bh: number, scheef: number, seed: number) => p.v(d, 'none', () => {
    for (let i = 0; i < 46; i++) { const v = los(seed + i * 3, 1); const c = [bx + los(seed + i, bw) + scheef * v, by + v * bh] as const; p.e(c[0], c[1], 1.4 + los(seed + i * 5, 5), 1 + los(seed + i * 7, 2.6), i % 3 === 0 ? tint(basis, 0.35) : tint(basis, -0.4), { o: 0.5 }); }
  });
  p.p(voor, p.lin(x, y, x + w, y + h, [0, tint(k, kopLicht ? 0.32 : 0.16)], [0.6, tint(k, kopLicht ? 0.12 : 0)], [1, tint(k, -0.2)]));
  vlek(voor, k, x, y, w, h, 0, n);
  p.p(top, p.lin(x, y - dy, x + w, y, [0, tint(k, 0.42)], [1, tint(k, 0.24)]));
  vlek(top, tint(k, 0.3), x + dx, y - dy, w, dy, -dx, n + 200);
  p.p(zij, p.lin(x + w, y, x + w + dx, y + h, [0, tint(k, -0.24)], [1, tint(k, -0.5)]));
  vlek(zij, tint(k, -0.35), x + w, y - dy, dx, h + dy, 0, n + 400);
  p.l(`M${x + 6} ${y + 1}H${x + w - 4}`, '#ffd9c0', 2.6, { o: 0.6 }).l(`M${x + w} ${y + 4}V${y + h - 4}`, tint(k, 0.3), 1.8, { o: 0.45 });
  p.p(`M${x + w * 0.16} ${y + h}L${x + w * 0.19} ${y + h - 7}L${x + w * 0.25} ${y + h}ZM${x + w - 1} ${y + h * 0.4}L${x + w - 8} ${y + h * 0.46}L${x + w - 1} ${y + h * 0.56}Z`, tint(k, -0.45), { o: 0.7 });
}
export const baksteen = teken('baksteen', (p) => steen(p, [40, 236], 300, 96, [96, 72], 11));
export const strekSteen = teken('streksteen', (p) => steen(p, [40, 196], 296, 94, [100, 74], 23));
export const kopSteen = teken('kopsteen', (p) => steen(p, [140, 268], 164, 104, [130, 176], 37, true));

/** A piece of a wooden folding rule, millimetres and centimetres marked, no figures. The two long marks at 176 and 304 are one centimetre apart. */
export const duimstok = teken('duimstok', (p) => {
  p.grond(240, 352, 190, 14, 0.24);
  p.p(blok(40, 232, 400, 112, 5), '#8f6a1c').p(blok(40, 228, 400, 108, 5), p.lin(40, 228, 440, 336, [0, '#ffe08a'], [0.5, '#f4c33c'], [1, '#c8921a']));
  for (let i = 0; i < 31; i++) { const x = 48 + i * 12.8; const m = i % 10 === 0 ? 74 : i % 5 === 0 ? 48 : 28; p.l(`M${x} 229V${229 + m}`, '#1f1a10', i % 10 === 0 ? 5.4 : i % 5 === 0 ? 4 : 2.4, { cap: 'butt' }); }
  p.l('M48 324C140 318 250 328 434 320M52 312C180 306 300 316 432 308', '#a87a18', 1.8, { o: 0.4 }).l('M44 231H436', '#ffffff', 2.4, { o: 0.6 });
  p.e(420, 312, 11, 11, p.rad(416, 308, 12, 12, [0, '#fff3c4'], [0.6, '#c39a3a'], [1, '#6b5010']));
});

/** The set square with its protractor: clear plastic, the scale along the long side and round the half circle, the small grip. */
export const geo = teken('geodriehoek', (p) => {
  const c: [number, number] = [240, 356];
  p.p('M34 366L240 160L446 366Z', '#2d5a78', { o: 0.22, t: 'translate(6 10)' });
  p.p('M34 362L240 156L446 362Z', p.lin(100, 200, 400, 380, [0, '#e6f6ff', 0.92], [0.5, '#bfe4f7', 0.85], [1, '#86c2e2', 0.9]), { stroke: '#4f94ba', sw: 3 });
  for (let a = 10; a <= 170; a += 5) { const r = (a * Math.PI) / 180; const [u, v] = [Math.cos(r), -Math.sin(r)]; const b = a % 45 === 0 ? 26 : a % 10 === 0 ? 17 : 10; p.l(`M${(c[0] + u * 132).toFixed(1)} ${(c[1] + v * 132).toFixed(1)}L${(c[0] + u * (132 - b)).toFixed(1)} ${(c[1] + v * (132 - b)).toFixed(1)}`, '#1d3f56', a % 10 ? 1.6 : 2.6); }
  p.l('M108 356A132 132 0 0 1 372 356', '#1d3f56', 2.4).l('M240 356V250M240 356L165 281M240 356L315 281', '#c9372c', 2.2);
  for (let i = -28; i <= 28; i++) p.l(`M${240 + i * 6.4} 361V${361 - (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8)}`, '#1d3f56', i % 5 ? 1.3 : 2.2);
  p.p('M34 362L240 156L250 166L62 354Z', '#ffffff', { o: 0.5 });
  p.p('M214 326C214 318 266 318 266 326L262 344H218Z', p.lin(214, 318, 266, 346, [0, '#ffffff'], [1, '#8fb9cf'])).l('M222 326H258', '#ffffff', 3);
});

/** A protractor with two arms at 45 degrees and the wedge between them. The point is at (92, 392). */
export const gradenboog = teken('gradenboog', (p) => {
  const [x, y] = [92, 388];
  const op = (r: number, a: number) => `${(x + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(y - r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
  p.p(`M${x} ${y}L${op(300, 0)}A300 300 0 0 0 ${op(300, 90)}Z`, '#2d5a78', { o: 0.2, t: 'translate(5 9)' });
  p.p(`M${x} ${y}L${op(300, 0)}A300 300 0 0 0 ${op(300, 90)}Z`, p.lin(92, 90, 390, 388, [0, '#f0faff'], [1, '#a5d3ea']), { stroke: '#4f94ba', sw: 3 });
  p.p(`M${x} ${y}L${op(236, 0)}A236 236 0 0 0 ${op(236, 45)}Z`, p.lin(92, 220, 320, 388, [0, '#ffb45e'], [1, '#ea7a1e']), { o: 0.9 });
  for (let a = 1; a < 90; a++) p.l(`M${op(296, a)}L${op(a % 10 === 0 ? 262 : a % 5 === 0 ? 274 : 284, a)}`, '#1d3f56', a % 10 === 0 ? 3.2 : a % 5 === 0 ? 2.4 : 1.3);
  p.l(`M${op(250, 1)}A250 250 0 0 0 ${op(250, 89)}`, '#1d3f56', 1.8, { o: 0.7 });
  p.l(`M${x} ${y}L${op(340, 0)}`, '#2d373e', 9).l(`M${x} ${y}L${op(340, 45)}`, '#c9372c', 9).e(x, y, 13, 13, p.rad(x - 4, y - 4, 14, 14, [0, '#c4ced4'], [1, '#39434a'])).e(x, y, 4, 4, '#171d22');
});

/** The threaded end of a bolt standing upright: middle `cx`, from `y0` down to `y1`, half as wide as `r`. */
function draad(p: Teken, cx: number, y0: number, y1: number, r: number): void {
  const staal = p.lin(cx - r, 0, cx + r, 0, [0, '#6c7882'], [0.22, '#eef2f4'], [0.5, '#aab5bc'], [1, '#39434a']);
  p.p(`M${cx - r} ${y0}C${cx - r} ${y0 - r * 0.34} ${cx + r} ${y0 - r * 0.34} ${cx + r} ${y0}V${y1}C${cx + r} ${y1 + r * 0.42} ${cx - r} ${y1 + r * 0.42} ${cx - r} ${y1}Z`, staal);
  for (let y = y0 + 8; y < y1 - 2; y += 10) {
    p.l(`M${cx - r - 1} ${y}C${cx - r * 0.6} ${y + r * 0.42} ${cx + r * 0.6} ${y + r * 0.34} ${cx + r + 1} ${y - 5}`, '#2d373e', 3.4, { o: 0.75 });
    p.l(`M${cx - r} ${y + 4}C${cx - r * 0.6} ${y + 4 + r * 0.42} ${cx} ${y + 4 + r * 0.42} ${cx + r * 0.3} ${y + 3 + r * 0.36}`, '#ffffff', 1.8, { o: 0.6 });
  }
}
/** The hex nut on a bolt's end: bevelled corners, a bright chamfer ring. */
export const moerOpBout = teken('moeropbout', (p) => {
  p.grond(240, 408, 168, 24);
  p.p('M72 232C80 224 96 222 108 226L156 300V396C146 398 138 394 132 386L78 318C72 312 72 306 72 300Z', p.lin(72, 230, 156, 390, [0, '#c4ced4'], [1, '#77858f']));
  p.p('M156 300C200 292 280 292 324 300V396C280 404 200 404 156 396Z', p.lin(156, 0, 324, 0, [0, '#dfe5e8'], [0.4, '#a5b1b8'], [1, '#7a8790']));
  p.p('M324 300L372 226C384 222 400 224 408 232V300C408 306 408 312 402 318L348 386C342 394 334 398 324 396Z', p.lin(324, 240, 408, 390, [0, '#69767f'], [1, '#2d373e']));
  p.p('M72 232L150 158C158 152 164 150 176 150H304C316 150 322 152 330 158L408 232C400 252 350 296 324 304C280 296 200 296 156 304C130 296 80 252 72 232Z', p.lin(110, 150, 380, 300, [0, '#f6f8f9'], [0.5, '#c4ced4'], [1, '#8b98a1']));
  p.e(240, 226, 132, 62, p.lin(110, 170, 370, 290, [0, '#ffffff'], [0.5, '#d5dde1'], [1, '#98a5ad'])).e(240, 226, 132, 62, 'none', { stroke: '#8b98a1', sw: 2, o: 0.7 });
  p.e(240, 230, 76, 38, p.lin(164, 0, 316, 0, [0, '#59646c'], [1, '#171d22']));
  draad(p, 240, 78, 232, 58);
  p.e(240, 78, 48, 15, p.lin(190, 66, 290, 92, [0, '#ffffff'], [1, '#aab5bc']));
  p.l('M158 304C200 297 280 297 322 304', '#ffffff', 2.6, { o: 0.7 }).l('M156 306V392M324 306V392', '#ffffff', 1.8, { o: 0.3 });
});
/** A flat washer on the ground and the bolt that goes through it. */
export const ringEnBout = teken('ringenbout', (p) => {
  p.grond(240, 404, 176, 24);
  p.p('M72 306V326C72 366 148 396 240 396S408 366 408 326V306Z', p.lin(72, 0, 408, 0, [0, '#8b98a1'], [0.3, '#dfe5e8'], [0.6, '#8b98a1'], [1, '#39434a']));
  p.e(240, 306, 168, 74, p.lin(90, 240, 390, 370, [0, '#ffffff'], [0.45, '#cfd8dc'], [1, '#93a1a9']));
  for (const [rx, o] of [[158, 0.5], [140, 0.25], [118, 0.25], [92, 0.3]]) p.e(240, 306, rx, rx * 0.44, 'none', { stroke: '#7a8790', sw: 1.6, o });
  p.e(240, 306, 62, 28, '#171d22').l('M180 310C188 326 214 334 240 334S292 326 300 310', '#dfe5e8', 4, { o: 0.8 });
  draad(p, 240, 176, 312, 36);
  p.p('M204 120H276V182H204Z', p.lin(204, 0, 276, 0, [0, '#6c7882'], [0.22, '#eef2f4'], [0.5, '#aab5bc'], [1, '#39434a']));
  p.p('M170 62L206 50H274L310 62V104L274 118H206L170 104Z', '#59646c');
  p.p('M170 62L206 72V120L170 106Z', p.lin(170, 0, 206, 0, [0, '#aab5bc'], [1, '#dfe5e8'])).p('M206 72H274V120H206Z', p.lin(206, 0, 274, 0, [0, '#f3f6f8'], [1, '#98a5ad'])).p('M274 72L310 62V106L274 120Z', p.lin(274, 0, 310, 0, [0, '#59646c'], [1, '#2d373e']));
  p.p('M170 62L206 50H274L310 62L274 72H206Z', p.lin(170, 50, 310, 72, [0, '#ffffff'], [1, '#aab5bc'])).e(240, 61, 44, 8.6, '#ffffff', { o: 0.5 });
});

/** The brake disc on its hub, seen a little from the side, with holes, the wear marks and the red caliper with its bolts. */
export const remschijf = teken('remschijf', (p) => {
  p.g('translate(240 248) rotate(-8)', () => {
    p.e(22, 4, 172, 186, p.lin(0, -186, 0, 186, [0, '#59646c'], [1, '#1f272d']));
    p.e(0, 0, 172, 186, p.lin(-150, -150, 150, 170, [0, '#f0f3f4'], [0.45, '#b3bec4'], [0.55, '#dfe5e8'], [1, '#77858f']));
    for (let r = 104; r < 170; r += 8) p.e(0, 0, r, r * 1.081, 'none', { stroke: '#77858f', sw: 1.2, o: 0.35 });
    p.e(0, 0, 166, 180, 'none', { stroke: '#59646c', sw: 2.4, o: 0.5 });
    for (let i = 0; i < 15; i++) for (const r of [112, 134, 154]) { const a = i * 0.4189 + (r - 112) * 0.006; p.e(Math.cos(a) * r, Math.sin(a) * r * 1.081, 5.4, 6, '#2d373e').l(`M${(Math.cos(a) * r - 3).toFixed(1)} ${(Math.sin(a) * r * 1.081 + 6).toFixed(1)}h6`, '#ffffff', 1.4, { o: 0.6 }); }
    p.e(2, 2, 92, 99, '#39434a', { o: 0.6 }).e(0, 0, 90, 97, p.lin(-70, -80, 80, 90, [0, '#8b98a1'], [0.5, '#4b565e'], [1, '#20282e']));
    p.e(-12, -2, 58, 62, p.lin(-60, -50, 40, 60, [0, '#c4ced4'], [0.5, '#77858f'], [1, '#2d373e'])).e(-16, -2, 34, 37, '#1f272d').e(-20, -4, 28, 31, p.rad(-28, -14, 34, 36, [0, '#aab5bc'], [1, '#39434a']));
    for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 0.6; const [u, v] = [Math.cos(a) * 73, Math.sin(a) * 79]; p.e(u + 3, v + 3, 11, 12, '#12181c').e(u, v, 10, 11, p.rad(u - 3, v - 3, 11, 12, [0, '#f3f6f8'], [1, '#77858f'])).e(u, v, 4.4, 5, '#39434a'); }
  });
  p.p('M330 84C376 92 424 142 436 206C442 240 440 268 432 296C426 312 408 318 392 312L356 296C344 290 342 280 346 268C354 238 340 190 312 168C300 158 298 146 302 134L312 102C316 88 322 82 330 84Z', '#5e100b', { t: 'translate(10 8)' });
  p.p('M330 84C376 92 424 142 436 206C442 240 440 268 432 296C426 312 408 318 392 312L356 296C344 290 342 280 346 268C354 238 340 190 312 168C300 158 298 146 302 134L312 102C316 88 322 82 330 84Z', p.lin(310, 90, 440, 300, [0, '#f0685c'], [0.45, '#cf3228'], [1, '#86170f']));
  p.p('M346 122C376 136 400 172 404 212C406 232 404 250 398 266L380 258C386 226 372 178 340 152C334 146 334 138 338 130Z', '#86170f', { o: 0.55 });
  p.l('M330 92C372 102 414 148 426 206', '#ffffff', 4, { o: 0.5 });
  for (const [u, v] of [[332, 112], [408, 284]]) p.e(u, v, 13, 13, '#5e100b').e(u - 1, v - 1, 10, 10, p.rad(u - 4, v - 4, 12, 12, [0, '#f3f6f8'], [1, '#69767f'])).p(blok(u - 5, v - 5, 8, 8, 1), '#2d373e');
});
