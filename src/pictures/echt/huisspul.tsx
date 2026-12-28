import { tomatenblad } from './gewas';
import { bovenop, kijk, voor, zij } from './ruimte';
import { teken, type Teken } from './teken';
import { grond, kist } from './werkplaats';

/** Things of the house and the garden in "Echt licht": a plank, a tile, broken glass, snow, a puddle, a flower bed, soap, a cake, a torch. */

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;

export const houtplank = teken('houtplank', (p) => {
  const r = kijk(480, 120, 34, { hoek: 34, neer: 26, ver: 1500 }, [12, 468, 392]);
  grond(p, r, 480, 120, 226, 44);
  kist(p, r, [0, 0, 0], 480, 120, 34, '#cf9a5e');
  p.op(bovenop(r, 34.5), () => {
    for (let i = 0; i < 9; i++) { const y = 9 + i * 13; const b = i === 3 ? -9 : i === 4 ? -13 : i === 5 ? 13 : i === 6 ? 9 : 3; p.l(`M2 ${y}C70 ${y + 4} 90 ${y + b} 150 ${y + b}C210 ${y + b} 230 ${y + 2} 290 ${y - 2}C360 ${y - 5} 420 ${y + 5} 478 ${y}`, i % 2 ? '#8a5a2c' : '#a87340', i % 3 ? 1.8 : 3, { o: 0.55 }); }
    p.p('M126 60C132 50 168 50 174 60C168 71 132 71 126 60Z', '#6b3f1a').p('M136 60C140 54 160 54 164 60C160 66 140 66 136 60Z', '#3f220c');
    p.p('M372 26C376 20 396 20 400 26C396 32 376 32 372 26Z', '#6b3f1a', { o: 0.85 });
  });
  p.op(voor(r, 34, 480), () => p.l('M0 30Q60 -6 120 30M10 34Q60 4 110 34M26 34Q60 14 94 34', '#5a3416', 1.8, { o: 0.6 }));
  p.op(zij(r, 34, 0), () => p.l('M4 10C140 14 280 6 476 11M4 22C160 19 300 26 476 21', '#7a4c20', 1.6, { o: 0.5 }));
});

/** Two floor tiles: one flat, one leaning on it, so its thickness and its rough back edge show. */
export const vloertegel = teken('vloertegel', (p) => {
  const r = kijk(330, 330, 26, { hoek: 36, neer: 30, ver: 1600 }, [14, 466, 412]);
  grond(p, r, 330, 330, 226, 78);
  kist(p, r, [0, 0, 0], 330, 330, 22, '#b9a68c');
  p.op(bovenop(r, 23), () => {
    p.p('M4 4H326V326H4Z', p.lin(0, 0, 330, 330, [0, '#e9e1d3'], [0.5, '#d8ccb8'], [1, '#c2b39b']));
    for (let i = 0; i < 16; i++) { const [x, y] = [10 + los(i, 260), 10 + los(i + 30, 290)]; p.l(`M${x} ${y}Q${x + 20 + los(i, 30)} ${y - 14 + los(i + 9, 20)} ${x + 40 + los(i + 4, 20)} ${y + los(i + 3, 14)}`, i % 2 ? '#a8957a' : '#f7f2e8', 3 + los(i, 3), { o: 0.32 }); }
    p.l('M4 4H326V326H4Z', '#fbf8f1', 3, { o: 0.9 });
    p.p('M60 326L170 4H230L120 326Z', '#ffffff', { o: 0.34 }).p('M150 326L260 4H276L166 326Z', '#ffffff', { o: 0.3 });
  });
});

/** Pieces of a broken drinking glass on the floor: clear, with a green edge where it broke. */
export const glasscherven = teken('glasscherven', (p) => {
  p.grond(246, 412, 214, 34, 0.32);
  const stuk = (d: string, rand: string, licht: string) => p.p(d, '#5d8f8c', { t: 'translate(5 9)', o: 0.85 }).p(d, p.lin(120, 80, 360, 420, [0, '#f4fcfd', 0.96], [0.45, '#c4e2e4', 0.9], [1, '#e8f7f7', 0.95]), { stroke: '#7fb0ae', sw: 2.4 }).l(rand, '#ffffff', 3.4, { o: 0.95 }).p(licht, '#ffffff', { o: 0.62 });
  // The big one, standing up: part of the wall of the glass with its rim
  stuk('M116 368L96 148C132 170 206 176 268 154L286 238L250 262L276 306L212 330L190 388Z', 'M97 149C132 171 206 177 267 155', 'M126 180L150 186L166 350L138 362Z');
  p.p('M96 148C100 132 246 120 268 154C230 142 136 142 96 148Z', '#dff2f3', { o: 0.75, stroke: '#7fb0ae', sw: 2 });
  stuk('M298 392L330 288L408 268L444 340L396 402Z', 'M299 391L331 289L407 269', 'M344 304L364 298L340 392L318 392Z');
  stuk('M206 424L246 384L300 414L270 440Z', 'M207 423L246 385L299 414', 'M234 410L248 396L262 404L246 422Z');
  stuk('M60 408L104 388L126 420L84 434Z', 'M61 407L104 389L125 419', 'M84 406L98 400L104 414L92 420Z');
  for (const [x, y, k] of [[162, 422, 1], [336, 426, 1.2], [420, 420, 0.8], [36, 390, 0.7], [452, 388, 0.8]]) p.g(`translate(${x} ${y}) scale(${k})`, () => p.p('M-12 6L2 -10L14 4L4 10Z', '#cfe8ea', { stroke: '#6fa3a1', sw: 2 }));
});

/** Snow on the fence, the roof and the ground, with flakes coming down. */
export const sneeuwlucht = teken('sneeuwlucht', (p) => {
  p.v('M36 24H444Q456 24 456 36V428Q456 440 444 440H36Q24 440 24 428V36Q24 24 36 24Z', p.lin(0, 24, 0, 330, [0, '#7f97ab'], [0.6, '#b4c4d0'], [1, '#dfe7ec']), () => {
    p.p('M24 250C90 226 150 244 220 232C300 218 380 240 456 226V320H24Z', '#a9bac6');
    // Bare tree, its boughs loaded
    p.l('M372 330C376 270 370 220 374 150M373 260C400 240 414 220 424 190M374 220C352 206 340 184 334 160M374 180C390 164 398 146 400 124M352 200C340 198 326 192 318 184M410 222C424 222 434 218 442 210', '#4a3a30', 9).l('M368 256C396 236 408 218 418 190M368 218C350 204 338 184 332 158M370 178C386 162 394 146 396 124M348 196C336 194 324 188 316 180', '#ffffff', 5);
    // House with snow on its roof
    p.p('M70 210L150 150L230 210V326H70Z', p.lin(70, 150, 230, 326, [0, '#a8583c'], [1, '#743522'])).p('M128 252H172V326H128Z', '#4a3020').p('M90 236H114V264H90ZM186 236H210V264H186Z', '#f7d98a').p('M50 214C46 200 60 194 66 188L140 132C146 126 154 126 160 132L236 188C244 194 254 202 250 214C244 224 232 220 226 214L150 160L74 216C66 222 54 224 50 214Z', p.lin(50, 130, 250, 224, [0, '#ffffff'], [1, '#c9d8e2']));
    p.p('M24 316C80 292 130 306 190 312C270 320 340 290 456 308V440H24Z', p.lin(0, 300, 0, 440, [0, '#ffffff'], [0.5, '#eef4f8'], [1, '#b9cbd8']));
    p.p('M24 372C100 348 190 372 250 378C320 384 390 360 456 366V440H24Z', '#ffffff', { o: 0.75 });
    // Footprints
    for (let i = 0; i < 6; i++) p.e(168 + i * 24 + (i % 2) * 12, 340 + i * 17, 9 + i * 1.4, 5 + i, '#8fa8ba', { o: 0.75 }).e(170 + i * 24 + (i % 2) * 12, 343 + i * 17, 6 + i, 3 + i * 0.6, '#6f8ba0', { o: 0.5 });
  });
});
export const sneeuwvlokken = teken('sneeuwvlokken', (p) => { for (let i = 0; i < 46; i++) { const [x, y, s] = [36 + los(i, 408), 40 + los(i + 60, 330), 3 + los(i + 20, 5)]; p.gloed(x, y, s * 1.6, s * 1.6, '#ffffff', 1).e(x, y, s * 0.7, s * 0.7, '#ffffff'); } });

/** A puddle on a workshop floor: the grey floor, the thin wet edge, the light of the window in it. */
export const waterplas = teken('waterplas', (p) => {
  p.v('M36 190H444Q456 190 456 202V428Q456 440 444 440H36Q24 440 24 428V202Q24 190 36 190Z', p.lin(0, 190, 0, 440, [0, '#b3b0a8'], [1, '#8b887f']), () => {
    for (let i = 0; i < 70; i++) p.e(30 + los(i, 420), 194 + los(i + 70, 244), 2 + los(i, 3), 1.4 + los(i, 1.4), i % 2 ? '#6b6962' : '#d8d6cf', { o: 0.5 });
    p.l('M24 268H456M200 190L160 440M330 190L372 440', '#6b6962', 2.4, { o: 0.7 });
  });
  const d = 'M70 322C60 292 108 274 156 280C190 262 246 258 282 272C330 262 396 276 412 304C440 322 414 352 372 354C350 384 286 388 250 374C204 398 142 386 128 362C94 360 72 346 70 322Z';
  p.p(d, '#4f4d47', { o: 0.5, t: 'translate(0 -4)' });
  p.v(d, p.lin(100, 270, 380, 390, [0, '#5f7f92'], [0.45, '#a9c6d4'], [1, '#476b80']), () => {
    p.p('M190 262L232 258L252 390L206 396ZM248 258L288 260L314 384L268 390Z', '#f1f8fb', { o: 0.75 }).gloed(120, 330, 50, 30, '#2c4a5c', 0.5).gloed(380, 320, 40, 26, '#2c4a5c', 0.45);
  });
  p.l('M82 340C96 356 112 360 130 360C150 386 204 392 250 372C288 386 344 380 368 352', '#ffffff', 3.4, { o: 0.8 });
});
export const plasKring = teken('plaskring', (p) => {
  p.e(240, 322, 74, 20, 'none', { stroke: '#ffffff', sw: 3, o: 0.75 }).e(240, 322, 44, 12, 'none', { stroke: '#ffffff', sw: 3, o: 0.9 }).e(240, 322, 18, 5, '#ffffff', { o: 0.8 });
});
export const plasDruppel = teken('plasdruppel', (p) => {
  p.p('M240 60C262 96 276 118 276 142C276 164 260 178 240 178C220 178 204 164 204 142C204 118 218 96 240 60Z', p.rad(228, 128, 52, 60, [0, '#eafaff'], [0.5, '#9fd0e6'], [1, '#3f86aa'])).p('M218 146C218 158 226 166 236 168C226 158 224 150 226 138Z', '#ffffff', { o: 0.95 });
});

/** Loose dark soil: a heap with lumps, crumbs round it. */
export function aarde(p: Teken, x: number, y: number, w: number, h: number): void {
  const d = `M${x - w} ${y}C${x - w * 0.8} ${y - h * 0.5} ${x - w * 0.5} ${y - h * 0.7} ${x - w * 0.2} ${y - h}C${x + w * 0.2} ${y - h * 1.1} ${x + w * 0.5} ${y - h * 0.8} ${x + w * 0.7} ${y - h * 0.4}C${x + w * 0.9} ${y - h * 0.3} ${x + w} ${y - 4} ${x + w} ${y}C${x + w * 0.4} ${y + h * 0.2} ${x - w * 0.5} ${y + h * 0.2} ${x - w} ${y}Z`;
  p.gloed(x, y + 4, w * 1.1, h * 0.3, '#2b1a0c', 0.5);
  p.v(d, p.lin(x - w, y - h, x + w, y, [0, '#8a5a34'], [0.5, '#5c3a1e'], [1, '#33200f']), () => { for (let i = 0; i < 60; i++) { const [a, b, s] = [x - w + los(i, w * 2), y - h + los(i + 50, h * 1.2), 3 + los(i + 90, w * 0.08)]; p.e(a + 2, b + 3, s, s * 0.8, '#26170a', { o: 0.6 }).e(a, b, s, s * 0.76, i % 3 ? '#74492a' : '#9c6b42', { o: 0.95 }); } });
  for (let i = 0; i < 9; i++) p.e(x - w * 1.1 + los(i, w * 2.2), y + los(i + 5, h * 0.18), 3 + los(i, 4), 2 + los(i, 3), '#4a2e17');
}
/** Turf seen from above and before with a round hole in it. */
export const grasGat = teken('gras-gat', (p) => {
  p.p('M20 356C14 306 110 276 236 274C370 272 470 304 462 356C456 412 360 436 236 436C112 436 24 408 20 356Z', '#4a2e17', { t: 'translate(0 10)' }).p('M20 356C14 306 110 276 236 274C370 272 470 304 462 356C456 412 360 436 236 436C112 436 24 408 20 356Z', p.lin(60, 280, 420, 436, [0, '#8cbf4e'], [0.6, '#5f9a35'], [1, '#3a6b22']));
  for (let i = 0; i < 150; i++) { const a = los(i, 6.28); const s = 0.62 + los(i + 200, 0.36); const [x, y] = [240 + Math.cos(a) * 214 * s, 358 + Math.sin(a) * 72 * s]; const h = 12 + los(i + 7, 14); p.l(`M${x.toFixed(1)} ${y.toFixed(1)}q${(los(i, 8) - 4).toFixed(1)} ${(-h * 0.6).toFixed(1)} ${(los(i + 3, 14) - 7).toFixed(1)} ${(-h).toFixed(1)}`, ['#3f7a26', '#a5d364', '#6aa83c'][i % 3], 3); }
  p.e(206, 352, 112, 42, '#3a240f').v('M94 352A112 42 0 0 1 318 352A112 42 0 0 1 94 352Z', p.lin(0, 312, 0, 396, [0, '#1c0f05'], [0.5, '#3a220e'], [1, '#7a4f2b']), () => { p.p('M94 344C120 372 290 372 318 344V400H94Z', '#5c3a1e', { o: 0.7 }); for (let i = 0; i < 26; i++) p.e(110 + los(i, 190), 360 + los(i + 5, 34), 4 + los(i, 6), 3 + los(i, 3), i % 2 ? '#8a5a34' : '#33200f'); });
});
export const aardhoop = teken('aardhoop', (p) => aarde(p, 384, 366, 70, 84));
/** A young plant with its root ball, as it comes out of the pot; its ball sits at (206, 342). */
export const plantje = teken('plantje', (p) => {
  p.l('M206 300C200 250 212 210 204 158', '#3f6b28', 11).l('M203 300C197 250 209 210 201 158', '#8cc254', 3.4);
  tomatenblad(p, 206, 262, -160, 0.62, '#4f9a35', 1); tomatenblad(p, 206, 236, -22, 0.64, '#5fae3e', -1); tomatenblad(p, 206, 198, -138, 0.52, '#6cb846', 1); tomatenblad(p, 205, 172, -52, 0.54, '#7cc452', -1);
  p.v('M158 300C180 288 232 288 254 300L244 366C240 380 172 380 168 366Z', p.lin(158, 0, 254, 0, [0, '#8a5a34'], [0.4, '#5c3a1e'], [1, '#2b1a0c']), () => { for (let i = 0; i < 26; i++) p.e(160 + los(i, 92), 296 + los(i + 8, 80), 3 + los(i, 4), 2.6 + los(i, 3), i % 2 ? '#9c6b42' : '#33200f', { o: 0.8 }); p.l('M166 312C190 326 214 316 246 330M170 344C196 336 220 356 244 346M190 300C184 326 200 350 192 374M226 300C234 326 218 350 228 374', '#e3cfa6', 2.6, { o: 0.75 }); });
});

/** A bloom: soft petals, no two alike, each with its own light. */
export function bloei(p: Teken, x: number, y: number, r: number, k: [string, string, string], i: number): void {
  p.g(`translate(${x} ${y}) rotate(${los(i, 60)}) scale(1 .86)`, () => {
    for (let j = 0; j < 9; j++) p.g(`rotate(${j * 40 + los(i + j, 10)}) scale(${0.92 + los(i * 3 + j, 0.2)})`, () => p.p(`M0 0C${-r * 0.42} ${-r * 0.3} ${-r * 0.36} ${-r * 0.96} 0 ${-r}C${r * 0.36} ${-r * 0.96} ${r * 0.42} ${-r * 0.3} 0 0Z`, p.lin(0, -r, 0, 0, [0, k[0]], [0.6, k[1]], [1, k[2]]), { stroke: k[2], sw: 0.8 }));
    p.e(0, 0, r * 0.3, r * 0.3, p.rad(-r * 0.08, -r * 0.08, r * 0.4, r * 0.4, [0, '#ffe28a'], [0.6, '#d99a1c'], [1, '#6b4210']));
    for (let j = 0; j < 7; j++) p.e(Math.cos(j * 0.9) * r * 0.18, Math.sin(j * 0.9) * r * 0.18, r * 0.05, r * 0.05, '#7a4a10');
  });
}
export const bloemperk = teken('bloemperk', (p) => {
  const r = kijk(430, 190, 70, { hoek: 20, neer: 22, ver: 1500 }, [14, 466, 426]);
  grond(p, r, 430, 190, 232, 56);
  kist(p, r, [0, 0, 0], 430, 190, 62, '#8f8a80');
  p.op(zij(r, 62, 0), () => { for (let y = 0; y < 3; y++) for (let x = -1; x < 8; x++) p.p(`M${Math.max(0, x * 60 + (y % 2) * 30 + 2)} ${y * 21 + 1}H${Math.min(430, x * 60 + (y % 2) * 30 + 58)}V${y * 21 + 19}H${Math.max(0, x * 60 + (y % 2) * 30 + 2)}Z`, ['#a59f93', '#8f8a80', '#b5afa3'][(x + y + 4) % 3]); });
  p.op(voor(r, 62, 430), () => { for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) p.p(`M${x * 47 + 2} ${y * 21 + 1}H${x * 47 + 45}V${y * 21 + 19}H${x * 47 + 2}Z`, ['#6f6a61', '#7d776d'][(x + y) % 2]); });
  p.op(bovenop(r, 62.5), () => p.p('M16 14H414V176H16Z', '#3f2812'));
  const K: [string, string, string][] = [['#ff8f7a', '#e0402f', '#8c1d16'], ['#ffe89a', '#f5c02a', '#b8790c'], ['#d9b3f2', '#9a5ac8', '#5a2a85'], ['#ffd0e2', '#ee7fae', '#a83c72'], ['#ffffff', '#efeaf4', '#b3a9c4']];
  for (const [rij, y] of [150, 100, 48].entries()) {
    for (let i = 0; i < 26; i++) { const [bx, by] = r(24 + los(i + rij * 30, 384), y + los(i, 30) - 15, 64); p.p(`M${bx} ${by + 6}q${-16 + los(i, 10)} ${-30 - los(i, 20)} ${los(i + 5, 24) - 12} ${-56 - los(i + 9, 20)}q${10 + los(i, 8)} ${30} ${6 - los(i + 5, 10)} ${60}Z`, ['#3f7a2a', '#5a9a38', '#2b5a1c'][i % 3]); }
    for (let i = 0; i < 6; i++) { const [x, yy] = r(44 + i * 68 + (rij % 2) * 22 + los(i + rij * 7, 14), y, 128 + los(i + rij * 11, 34)); bloei(p, x, yy, 34 - rij * -2, K[(i * 2 + rij) % 5], i + rij * 9); }
  }
});

export const wandventilator = teken('wandventilator', (p) => {
  p.l('M196 12V96M340 12V96', '#2b343a', 12).l('M193 12V96M337 12V96', '#a5b1b8', 3.4);
  p.p('M268 60C372 62 452 140 452 244C452 350 372 426 262 428L220 420V70Z', p.lin(230, 0, 452, 0, [0, '#59656d'], [0.5, '#39434a'], [1, '#161c20']));
  for (let i = 0; i < 4; i++) p.l(`M${290 + i * 34} ${70 + i * 14}C${378 + i * 12} 150 ${378 + i * 12} 340 ${290 + i * 34} ${420 - i * 14}`, '#7f8c95', 2, { o: 0.5 });
  p.e(220, 246, 186, 186, p.lin(60, 80, 380, 420, [0, '#eef2f4'], [0.5, '#a5b1b8'], [1, '#4b565e'])).e(220, 246, 170, 170, '#59656d').e(220, 246, 164, 164, p.rad(240, 260, 170, 170, [0, '#0d1316'], [0.8, '#1c2429'], [1, '#39434a']));
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + 0.39; p.e(220 + Math.cos(a) * 178, 246 + Math.sin(a) * 178, 4.6, 4.6, '#39434a').e(219 + Math.cos(a) * 178, 245 + Math.sin(a) * 178, 2, 2, '#ffffff'); }
});
/** One turn of blades round (220, 246): twisted, so each has a light and a dark side. */
export const ventilatorBladen = teken('ventilatorbladen', (p) => { for (let i = 0; i < 5; i++) p.g(`translate(220 246) rotate(${i * 72})`, () => p.p('M-14 -22C-40 -70 -58 -118 -36 -146C4 -166 58 -152 76 -122C62 -84 34 -50 16 -20Z', p.lin(-46, -80, 60, -70, [0, '#f4f7f8'], [0.45, '#b4c0c7'], [1, '#4b565e'])).l('M-36 -146C4 -166 58 -152 76 -122', '#ffffff', 3, { o: 0.8 }).l('M8 -26C22 -60 40 -92 60 -128', '#39434a', 2, { o: 0.35 })); });
export const ventilatorRooster = teken('ventilatorrooster', (p) => {
  p.e(220, 246, 36, 36, p.rad(208, 232, 48, 48, [0, '#8d9aa3'], [0.5, '#39434a'], [1, '#12171a']));
  for (const s of [62, 88, 114, 140, 160]) p.e(220, 247, s, s, 'none', { stroke: '#161c20', sw: 2.4, o: 0.75 }).e(219, 245, s, s, 'none', { stroke: '#e3e9ec', sw: 1.8, o: 0.8 });
  p.l('M220 210V80M220 282V412M184 246H56M256 246H384M195 220L102 130M245 272L338 362M245 220L338 130M195 272L102 362', '#dbe2e6', 3.4, { o: 0.85 });
});

/** A sticking plaster: skin-coloured cloth with holes, the pad, one end coming loose. */
export const pleistertje = teken('pleistertje', (p) => p.g('translate(240 244) rotate(-32)', () => {
  p.p('M-196 -6C-198 -46 -176 -62 -146 -62H150C184 -60 202 -36 200 0C200 38 180 62 146 64H-150C-182 62 -196 38 -196 -6Z', '#2b1a10', { o: 0.22, t: 'translate(6 16)' });
  const d = 'M-198 0C-200 -40 -178 -60 -146 -60H146C182 -60 200 -36 200 0C200 38 180 60 146 60H-146C-180 60 -198 40 -198 0Z';
  p.p(d, '#a8744a', { t: 'translate(0 6)' }).v(d, p.lin(0, -60, 0, 60, [0, '#f3cfa6'], [0.5, '#e0ac78'], [1, '#c98f5a']), () => {
    for (let x = -200; x < 204; x += 8) p.l(`M${x} -62V62`, '#a8744a', 1, { o: 0.22 });
    for (let y = -60; y < 62; y += 8) p.l(`M-200 ${y}H202`, '#fbe6cc', 1, { o: 0.3 });
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) p.e(s * (92 + i * 24), -34 + j * 23, 4.4, 4.4, '#8a5a34').e(s * (92 + i * 24) + 1, -32.6 + j * 23, 3, 3, '#5a3416');
  });
  p.p('M-66 -58H66V58H-66Z', '#a8744a', { o: 0.45, t: 'translate(3 4)' }).p('M-66 -56C-30 -61 30 -61 66 -56C70 -20 70 20 66 56C30 61 -30 61 -66 56C-70 20 -70 -20 -66 -56Z', p.lin(-66, -56, 66, 56, [0, '#fbe3c6'], [0.6, '#ecc295'], [1, '#d39c67']));
  p.l('M-180 -40C-160 -54 -140 -54 -120 -54H140', '#ffffff', 4, { o: 0.6 }).l('M-52 -44C-20 -49 20 -49 52 -44', '#ffffff', 3, { o: 0.7 });
}));

export const zeepstuk = teken('zeepstuk', (p) => {
  p.grond(240, 424, 214, 24, 0.4);
  p.p('M34 338C34 402 122 430 240 430C358 430 446 402 446 338Z', p.lin(34, 0, 446, 0, [0, '#a9b8c0'], [0.3, '#f7fafb'], [1, '#8595a0'])).e(240, 336, 206, 62, p.lin(60, 290, 420, 390, [0, '#ffffff'], [1, '#d3dde2'])).e(240, 340, 176, 46, p.lin(80, 300, 400, 380, [0, '#b9c6cd'], [1, '#eef3f5']));
  p.gloed(250, 352, 150, 28, '#5a6b75', 0.6);
  const d = 'M96 276C92 226 124 204 172 200C230 192 300 196 336 208C378 218 392 246 386 288C384 330 356 350 300 354C240 360 170 360 132 346C104 336 96 314 96 276Z';
  p.p(d, '#8a7a4a', { t: 'translate(2 14)' }).p(d, '#cdbb7e', { t: 'translate(1 7)' }).p(d, p.rad(200, 232, 220, 130, [0, '#fffbe8'], [0.5, '#f6eabf'], [1, '#d9c688']));
  p.p('M140 270C140 240 170 226 240 224C314 224 344 240 344 272C344 308 312 324 240 326C170 326 140 306 140 270Z', 'none', { stroke: '#cbb878', sw: 6, o: 0.9 }).p('M142 273C142 243 172 229 240 227C312 227 342 243 342 275', 'none', { stroke: '#ffffff', sw: 2.4, o: 0.9 });
  p.gloed(178, 222, 60, 13, '#ffffff', 0.95, 'rotate(-8 178 222)');
  for (const [x, y, r] of [[118, 322, 17], [142, 340, 20], [172, 350, 15], [196, 356, 11], [106, 300, 11], [340, 336, 18], [366, 318, 15], [318, 350, 13], [380, 298, 9], [298, 358, 8]] as const) p.e(x, y, r, r, p.rad(x - r * 0.3, y - r * 0.3, r * 1.4, r * 1.4, [0, '#ffffff'], [0.6, '#eef6fa', 0.94], [1, '#a4c4d4'])).e(x - r * 0.35, y - r * 0.4, r * 0.22, r * 0.18, '#ffffff');
});
export const zeepbellen = teken('zeepbellen', (p) => { for (const [x, y, r] of [[172, 140, 36], [246, 82, 28], [312, 148, 42], [380, 76, 20], [98, 86, 18], [226, 160, 12]] as const) p.e(x, y, r, r, p.rad(x, y, r, r, [0, '#ffffff', 0.1], [0.68, '#d6eef8', 0.35], [0.9, '#9fcfe4', 0.75], [1, '#5f9fbe'])).p(`M${x - r * 0.7} ${y - r * 0.06}C${x - r * 0.66} ${y - r * 0.5} ${x - r * 0.3} ${y - r * 0.74} ${x} ${y - r * 0.74}C${x - r * 0.34} ${y - r * 0.54} ${x - r * 0.5} ${y - r * 0.34} ${x - r * 0.7} ${y - r * 0.06}Z`, '#ffffff', { o: 0.95 }).l(`M${x + r * 0.16} ${y + r * 0.76}Q${x + r * 0.64} ${y + r * 0.6} ${x + r * 0.76} ${y + r * 0.1}`, '#f3b9dc', r * 0.12, { o: 0.9 }).l(`M${x - r * 0.1} ${y + r * 0.84}Q${x - r * 0.5} ${y + r * 0.74} ${x - r * 0.7} ${y + r * 0.44}`, '#f7e58a', r * 0.08, { o: 0.9 }); });

/** A dish sponge: yellow foam full of holes, the green scouring layer on top. */
export const vaatspons = teken('vaatspons', (p) => {
  const r = kijk(330, 210, 120, { hoek: 34, neer: 26, ver: 1400 }, [16, 464, 420]);
  grond(p, r, 330, 210, 226, 90);
  kist(p, r, [0, 0, 0], 330, 210, 88, '#f2c53a');
  const gaatjes = (w: number, h: number, n: number, z: number) => { for (let i = 0; i < n; i++) { const [x, y, s] = [8 + los(i + z, w - 16), 6 + los(i + z + 40, h - 12), 2 + los(i + z + 9, 7)]; p.p(`M${x - s} ${y}C${x - s} ${y - s} ${x + s} ${y - s * 1.1} ${x + s * 1.1} ${y}C${x + s} ${y + s * 0.8} ${x - s * 0.8} ${y + s} ${x - s} ${y}Z`, '#a8730f', { o: 0.85 }).l(`M${x - s * 0.8} ${y + s * 0.8}Q${x} ${y + s * 1.3} ${x + s} ${y + s * 0.5}`, '#ffeea6', 1.6, { o: 0.8 }); } };
  p.op(zij(r, 88, 0), () => gaatjes(330, 88, 70, 0));
  p.op(voor(r, 88, 330), () => gaatjes(210, 88, 44, 200));
  kist(p, r, [-2, -2, 88], 334, 214, 26, '#3f8a4a');
  p.op(bovenop(r, 114.5), () => { for (let i = 0; i < 260; i++) { const [x, y] = [2 + los(i, 320), 2 + los(i + 300, 200)]; p.l(`M${x.toFixed(1)} ${y.toFixed(1)}Q${(x + los(i + 1, 14) - 7).toFixed(1)} ${(y + los(i + 2, 14) - 7).toFixed(1)} ${(x + los(i + 3, 24) - 12).toFixed(1)} ${(y + los(i + 4, 24) - 12).toFixed(1)}`, i % 2 ? '#1f5a2c' : '#8cc88f', 1.8, { o: 0.6 }); } });
  p.op(zij(r, 114, -2), () => { for (let i = 0; i < 60; i++) p.l(`M${los(i, 320)} ${4 + los(i + 5, 18)}L${los(i, 320) + 4 + los(i, 6)} ${4 + los(i + 5, 18) + los(i + 8, 6) - 3}`, i % 2 ? '#1a4a24' : '#6fb074', 1.8, { o: 0.7 }); });
});

/** A finger tip, palm side up, with the splinter in it; tweezers take hold of its end. */
export const vingerSplinter = teken('vinger-splinter', (p) => {
  p.g('translate(176 420) rotate(-16)', () => {
    const d = 'M-74 160V-150C-78 -200 -72 -260 -48 -296C-26 -324 26 -324 46 -296C72 -260 78 -200 74 -150V160Z';
    p.v(d, p.lin(-78, 0, 78, 0, [0, '#d8a079'], [0.24, '#f3cba9'], [0.55, '#eebd96'], [1, '#b87c56']), () => {
      p.gloed(-10, -236, 52, 58, '#f7a48c', 0.55).gloed(-22, -270, 24, 20, '#ffffff', 0.45).gloed(-8, -50, 44, 60, '#ffe6d0', 0.5);
      for (let i = 0; i < 6; i++) p.l(`M${-44 + i * 5} ${-190 + i * 3}C${-46 + i * 5} ${-250 + i * 12} ${44 - i * 5} ${-250 + i * 12} ${44 - i * 5} ${-190 + i * 3}`, '#c98a66', 1.7, { o: 0.4 });
      p.l('M-72 -142C-40 -128 30 -130 72 -146M-66 -128C-34 -118 26 -118 64 -132', '#a8683f', 4, { o: 0.65 }).l('M-70 10C-36 24 30 22 72 6M-60 24C-30 34 24 34 60 20', '#a8683f', 3.4, { o: 0.5 });
      p.gloed(12, -212, 36, 32, '#d8402f', 0.7);
      p.l('M12 -212L-16 -196', '#8a4a2c', 8, { o: 0.45 });
    });
    p.e(12, -212, 8, 7, '#8c1d16');
  });
  p.p('M126 214L236 142L242 152L132 224Z', p.lin(180, 170, 188, 184, [0, '#c98f55'], [0.5, '#7a4a20'], [1, '#3f220c'])).l('M132 212L232 148', '#f0c994', 2.4);
});
export const pincet = teken('pincet', (p) => {
  p.p('M214 160C290 128 372 78 456 18L476 44C390 100 300 140 220 166Z', p.lin(330, 70, 346, 104, [0, '#8d9aa3'], [0.5, '#4b565e'], [1, '#2b343a']), { t: 'translate(-8 26)' });
  p.p('M210 134C286 104 368 60 452 2L478 34C392 88 296 122 218 146Z', p.lin(330, 50, 350, 88, [0, '#ffffff'], [0.4, '#c3ced4'], [1, '#6b7881'])).l('M218 138C296 108 372 66 456 10', '#ffffff', 3).l('M330 84L346 100M344 76L360 92M358 68L374 84M372 60L388 76', '#59656d', 2.6, { o: 0.8 });
});

/** A cast-iron kettlebell pressing into the floor. */
export const kogelgewicht = teken('kogelgewicht', (p) => {
  p.grond(240, 424, 186, 26, 0.6);
  p.p('M150 176C126 96 158 38 240 36C322 38 354 96 330 176L286 184C306 118 288 84 240 82C192 84 174 118 194 184Z', p.lin(140, 40, 340, 180, [0, '#8d9aa3'], [0.3, '#4b565e'], [0.7, '#1f272c'], [1, '#0d1215'])).l('M160 150C146 90 180 50 240 48', '#ffffff', 5, { o: 0.5 });
  p.p('M194 178C196 150 192 130 206 108C222 90 258 90 274 108C288 130 284 150 286 178Z', '#fffef8');
  p.p('M146 192C156 160 194 150 240 150C286 150 324 160 334 192C378 224 396 268 386 324C378 384 344 424 306 426H174C136 424 102 384 94 324C84 268 102 224 146 192Z', p.rad(190, 236, 210, 220, [0, '#8794a0'], [0.3, '#4b565e'], [0.75, '#222a30'], [1, '#0b0f12']));
  p.gloed(166, 236, 34, 62, '#ffffff', 0.4, 'rotate(24 166 236)').gloed(356, 350, 20, 60, '#8fa3b0', 0.35, 'rotate(24 356 350)');
  p.e(240, 294, 74, 74, '#161c20').e(240, 292, 72, 72, p.lin(180, 230, 300, 360, [0, '#3f4a52'], [1, '#1c2429'])).e(240, 292, 72, 72, 'none', { stroke: '#7f8c95', sw: 3 });
  p.l('M206 322L240 254L274 322M218 300H262', '#c3ced4', 0, { o: 0 }).text(240, 310, 48, 'KG', '#d3dde2');
  // The floor has cracked under it
  p.l('M92 426L62 412L40 424M386 426L414 410L446 426M414 410L424 396M62 412L56 398', '#59656d', 4);
});

/** The beam of the torch. */
export const lichtstraal = teken('lichtstraal', (p) => { p.p('M372 168L476 66V402L372 300Z', p.lin(372, 0, 476, 0, [0, '#ffe68a', 0.95], [0.5, '#ffefb0', 0.55], [1, '#fff6d6', 0])); });
/** A black metal torch on its side with its beam. */
export const staaflamp = teken('staaflamp', (p) => {
  p.gloed(214, 326, 200, 20, '#1c2a33', 0.6);
  const zwart = (y0: number, y1: number) => p.lin(0, y0, 0, y1, [0, '#2b343a'], [0.18, '#a5b1b8'], [0.34, '#4b565e'], [0.75, '#161c20'], [1, '#39434a']);
  p.p('M22 206H40V262H22Q12 260 12 246V222Q12 208 22 206Z', zwart(206, 262)).p('M38 196H234V272H38Z', zwart(196, 272));
  p.v('M52 194H172V274H52Z', '#1c2429', () => { for (let x = 40; x < 180; x += 9) p.l(`M${x} 192L${x + 34} 276M${x + 34} 192L${x} 276`, '#59656d', 1.6); p.p('M52 194H172V214H52Z', '#ffffff', { o: 0.28 }).p('M52 252H172V274H52Z', '#000000', { o: 0.45 }); });
  p.p('M232 192C262 190 272 160 308 152V316C272 308 262 278 232 276Z', zwart(152, 316)).p('M306 146H364Q372 146 372 154V314Q372 322 364 322H306Z', zwart(146, 322));
  for (const x of [316, 330, 344]) p.l(`M${x} 148V320`, '#0d1215', 3.4).l(`M${x + 2.6} 148V320`, '#8d9aa3', 1.4, { o: 0.8 });
  p.p('M196 188C196 176 224 176 224 188V196H196Z', p.lin(0, 176, 0, 196, [0, '#ff8f7a'], [1, '#a82218']));
  p.e(372, 234, 26, 88, p.lin(346, 0, 398, 0, [0, '#4b565e'], [0.5, '#e3e9ec'], [1, '#59656d'])).e(374, 234, 20, 78, p.rad(376, 234, 22, 78, [0, '#ffffff'], [0.35, '#fff3b4'], [0.8, '#f5c84a'], [1, '#a87a22'])).e(376, 234, 6, 18, '#ffffff');
  p.l('M20 224C20 180 -4 176 14 150', '#39434a', 0, { o: 0 });
});

/** A gold ring with a stone, and a steel watch with a leather strap lying behind it. */
export const ringEnHorloge = teken('ring-en-horloge', (p) => {
  p.grond(146, 420, 120, 20, 0.4).grond(360, 424, 80, 18, 0.4);
  // The watch
  p.p('M322 170L330 44C334 26 386 26 390 44L398 170ZM322 300L328 408C332 430 388 430 392 408L398 300Z', p.lin(322, 0, 398, 0, [0, '#4a2812'], [0.3, '#9c6238'], [0.6, '#74431f'], [1, '#33190a'])).l('M334 60L330 166M386 60L390 166M332 306L336 398M388 306L384 398', '#e0b888', 2.4, { o: 0.75, dash: '7 6' });
  for (const y of [342, 362, 382]) p.e(360, y, 4, 5, '#1c0d04');
  p.p('M344 32H376V46H344Z', '#c3ced4');
  p.e(360, 236, 88, 88, p.lin(280, 150, 440, 320, [0, '#ffffff'], [0.4, '#a5b1b8'], [0.6, '#e9eef0'], [1, '#4b565e'])).p('M446 226H460V246H446Z', p.lin(0, 226, 0, 246, [0, '#ffffff'], [1, '#59656d']));
  p.e(360, 236, 74, 74, '#59656d').e(360, 236, 71, 71, p.rad(340, 210, 110, 110, [0, '#ffffff'], [1, '#dbe2e6']));
  for (let i = 0; i < 12; i++) p.l('M0 -64V-52', '#1c2429', i % 3 ? 3 : 6, { t: `translate(360 236) rotate(${i * 30})` });
  p.l('M360 236L336 204', '#1c2429', 7).l('M360 236L396 214', '#1c2429', 5).l('M352 250L372 184', '#c8332a', 2).e(360, 236, 5, 5, '#1c2429').p('M306 206C318 180 340 170 360 170C348 190 326 206 306 206Z', '#ffffff', { o: 0.5 });
  // The ring, a band with an inside and an outside
  p.p('M146 184C214 184 262 234 262 300C262 368 214 418 146 418C78 418 30 368 30 300C30 234 78 184 146 184ZM150 206C96 206 56 246 56 300C56 354 96 396 150 396C202 396 240 354 240 300C240 246 202 206 150 206Z', p.lin(30, 200, 262, 410, [0, '#fff0b4'], [0.25, '#e0a92e'], [0.5, '#8a5a0c'], [0.62, '#f6d46a'], [1, '#9c6a10']), { t: '' });
  p.l('M150 207C97 207 57 247 57 300C57 354 97 395 150 395', '#6b4208', 6, { o: 0.75 }).l('M146 188C80 188 34 238 34 300', '#ffffff', 4, { o: 0.75 });
  p.p('M112 188L124 158L146 176L168 158L180 188L160 200H132Z', p.lin(112, 160, 180, 200, [0, '#fff0b4'], [1, '#a87412']));
  p.p('M100 134L122 104H170L192 134L146 190Z', p.lin(100, 104, 192, 190, [0, '#eafaff'], [0.5, '#9fd8f2'], [1, '#3f94c4'])).p('M122 104L132 134H100ZM170 104L160 134H192Z', '#ffffff', { o: 0.7 }).p('M132 134H160L146 190Z', '#d6f2fc').p('M132 134L146 106L160 134Z', '#7fc4e4').l('M100 134H192M122 104L132 134L146 190L160 134L170 104', '#ffffff', 2.4, { o: 0.9 });
});

/** An oil can with its long spout over a gear wheel. */
export const smeertand = teken('smeertand', (p) => {
  let d = ''; const n = 11;
  for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832; const q = (s: number, h: number) => `${(Math.cos(a + h) * s).toFixed(1)} ${(Math.sin(a + h) * s).toFixed(1)}`; d += `${i ? 'L' : 'M'}${q(64, -0.2)}L${q(84, -0.12)}L${q(84, 0.12)}L${q(64, 0.2)}`; }
  p.p(`${d}Z`, '#39434a', { t: 'translate(13 -5)' }).p(`${d}Z`, '#59656d', { t: 'translate(6 -2)' }).p(`${d}Z`, p.lin(-80, -80, 80, 80, [0, '#f1f4f5'], [0.45, '#a5b1b8'], [1, '#59656d']));
  p.e(0, 0, 50, 50, 'none', { stroke: '#6b7881', sw: 3 }).e(0, 0, 25, 25, '#39434a').e(4, -2, 20, 21, '#fffef8').p('M-6 -30H8V-18H-6Z', '#39434a');
});
export const oliekan = teken('oliekan', (p) => {
  p.g('translate(148 214) rotate(24)', () => {
    p.l('M-60 -46C-124 -76 -146 6 -92 58', '#1c2429', 20).l('M-62 -50C-120 -78 -144 4 -96 50', '#7f8c95', 5);
    p.p('M-20 -118L-14 -150H14L20 -118Z', p.lin(-20, 0, 20, 0, [0, '#59656d'], [0.35, '#ffffff'], [1, '#39434a']));
    p.p('M8 -146L238 -128L236 -118L10 -128Z', p.lin(0, -146, 0, -118, [0, '#ffffff'], [0.4, '#c3ced4'], [1, '#59656d']));
    p.p('M-78 -46C-70 -84 -40 -118 -22 -122H22C40 -118 70 -84 78 -46Z', p.lin(-78, 0, 78, 0, [0, '#8c1d16'], [0.28, '#f08a78'], [0.5, '#d03a2c'], [1, '#5c100c']));
    p.p('M-80 -48H80L84 82C84 96 -84 96 -84 82Z', p.lin(-84, 0, 84, 0, [0, '#8c1d16'], [0.24, '#f39a88'], [0.45, '#d63f30'], [0.8, '#a3261b'], [1, '#54100b'])).l('M-81 -47C-40 -40 40 -40 81 -47M-84 80C-40 90 40 90 84 80', '#54100b', 4, { o: 0.7 });
    p.p('M-52 -18H52V52H-52Z', '#f7efdc').p('M0 -10C14 8 22 18 22 28C22 40 12 46 0 46C-12 46 -22 40 -22 28C-22 18 -14 8 0 -10Z', p.lin(-20, 0, 20, 40, [0, '#f3c44a'], [1, '#8a5a0c']));
  });
});
/** Prunings on a heap: cut twigs with their leaves. */
export const snoeihoop = teken('snoeihoop', (p) => {
  p.grond(240, 420, 214, 30, 0.42);
  p.p('M60 414C76 356 150 300 240 296C330 300 408 356 424 414C350 432 130 432 60 414Z', p.lin(0, 240, 0, 430, [0, '#3a6b22'], [1, '#17300d']));
  const twijg = (x: number, y: number, a: number, l: number, i: number) => p.g(`translate(${x} ${y}) rotate(${a})`, () => {
    p.l(`M0 0C${l * 0.3} -8 ${l * 0.6} 8 ${l} 0`, '#3a240f', 11).l(`M0 -2C${l * 0.3} -10 ${l * 0.6} 6 ${l} -2`, '#94663a', 6).e(0, 0, 4, 6.4, '#f0d9ae').e(0, 0, 2, 3.4, '#c99a5c');
    for (let j = 0; j < 5; j++) { const b = l * (0.36 + j * 0.15); p.l(`M${b} 0l${8} ${j % 2 ? 14 : -14}`, '#5c3a1e', 3); p.g(`translate(${b + 7} ${j % 2 ? 12 : -12}) rotate(${(j % 2 ? 48 : -48) + los(i * 5 + j, 24)}) scale(${0.9 + los(i + j * 3, 0.5)})`, () => p.p('M0 0C10 -18 36 -18 52 0C36 14 12 14 0 0Z', p.lin(0, -14, 0, 12, [0, ['#a5d364', '#7cb544', '#8cc254'][(i + j) % 3]], [1, ['#4f8a2a', '#2f6b1c', '#3f7a26'][(i + j) % 3]])).l('M2 0H46', '#dff0b4', 1.6, { o: 0.8 })); }
  });
  for (const [i, [x, y, a, l]] of ([[60, 400, -34, 200], [420, 404, -146, 200], [120, 402, -62, 200], [340, 410, -112, 220], [70, 372, -12, 220], [430, 370, -170, 210], [180, 420, -48, 210], [300, 420, -140, 200], [96, 416, -20, 200], [396, 418, -160, 210], [220, 424, -78, 190]] as const).entries()) twijg(x, y, a, l, i);
  for (const [x, y, a] of [[26, 424, 10], [452, 426, 170], [250, 436, 4]] as const) p.g(`translate(${x} ${y}) rotate(${a}) scale(.7)`, () => p.p('M0 0C10 -18 36 -18 52 0C36 14 12 14 0 0Z', '#6aa83c'));
});

function aardbei(p: Teken, x: number, y: number, k: number, a: number): void {
  p.g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, () => {
    p.gloed(4, 26, 28, 9, '#8a5a4a', 0.55);
    p.p('M-24 -8C-24 -26 -10 -30 0 -28C12 -30 25 -24 24 -6C22 12 10 26 0 32C-12 26 -23 10 -24 -8Z', p.rad(-8, -10, 38, 44, [0, '#ff7a66'], [0.45, '#dc2f24'], [1, '#8c140f']));
    for (const [a1, b] of [[-14, -10], [-4, -14], [8, -12], [16, -4], [-16, 2], [-6, -1], [5, 0], [14, 8], [-9, 11], [1, 12], [8, 18], [-2, 22]]) p.p(`M${a1} ${b - 3}Q${a1 + 2.4} ${b} ${a1} ${b + 2.6}Q${a1 - 2.4} ${b} ${a1} ${b - 3}Z`, '#f8d98a');
    p.gloed(-10, -14, 8, 5, '#ffffff', 0.8);
    p.p('M0 -27C-10 -22 -20 -24 -27 -18C-20 -34 -8 -36 -2 -34L-4 -44H4L3 -34C12 -37 22 -32 28 -19C20 -24 10 -22 0 -27Z', p.lin(0, -44, 0, -18, [0, '#7cc452'], [1, '#2f6b1c']));
  });
}
/** A cream cake with a slice out of it: sponge, cream and jam. */
export const roomtaart = teken('roomtaart', (p) => {
  p.grond(240, 424, 212, 24, 0.45);
  p.p('M24 372C24 412 120 434 240 434C360 434 456 412 456 372Z', '#9aa8b0').e(240, 370, 216, 52, p.lin(40, 330, 440, 410, [0, '#ffffff'], [1, '#d3dde2'])).e(240, 368, 186, 40, '#e3e9ec').gloed(240, 380, 180, 36, '#5a6b75', 0.45);
  const wand = 'M72 190V338C72 366 140 390 206 392V240L240 192L364 240V372C392 364 408 352 408 338V190Z';
  p.p(wand, p.lin(72, 0, 408, 0, [0, '#d8cdbb'], [0.2, '#ffffff'], [0.6, '#f7f1e6'], [1, '#c2b49c']));
  // The cut faces
  const lagen = (d: string, x0: number, y0: number, x1: number, y1: number, donker: number) => p.v(d, donker ? '#d29a55' : '#eabf78', () => {
    const lijn = (h: number, w: number, k: string) => p.l(`M${x0} ${y0 + h}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + h + 3} ${x1} ${y1 + h}`, k, w);
    for (let i = 0; i < 60; i++) { const f = los(i, 1); p.e(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + los(i + 30, 160), 2 + los(i, 3), 1.6 + los(i, 2), i % 2 ? '#a8702f' : '#fbe0a8', { o: 0.7 }); }
    lijn(4, 22, '#fffaf0'); lijn(52, 13, '#fffaf0'); lijn(60, 7, '#c22a2a'); lijn(104, 13, '#fffaf0'); lijn(112, 7, '#c22a2a');
  });
  lagen('M240 192L206 240V392L240 344Z', 240, 192, 206, 240, 1); lagen('M240 192L364 240V376L240 336Z', 240, 192, 364, 240, 0);
  p.p('M240 340L364 374C330 390 270 396 206 392Z', '#b9c6cd');
  // The top with its piped edge
  p.p('M240 192L206 240C130 236 72 216 72 190C72 158 146 136 240 136C334 136 408 158 408 190C408 210 392 228 364 240Z', p.lin(90, 140, 390, 240, [0, '#ffffff'], [0.6, '#fbf6ec'], [1, '#ddd0ba']));
  const toef = (x: number, y: number, s: number) => { p.g(`translate(${x} ${y}) scale(${s})`, () => { p.gloed(3, 12, 26, 9, '#a8987c', 0.6).p('M-24 8C-26 -4 -16 -8 -12 -10C-12 -20 -2 -22 2 -32C6 -22 14 -18 12 -9C22 -6 26 4 22 10C12 18 -14 18 -24 8Z', p.lin(-20, -30, 20, 14, [0, '#ffffff'], [0.6, '#f7f1e6'], [1, '#cbbda4'])).l('M-20 6C-8 12 10 8 14 -4M-10 -8C-2 -4 6 -8 6 -16', '#c2b49c', 2.4, { o: 0.8 }); }); };
  for (let i = 0; i < 15; i++) { const a = 2.75 + i * 0.262; toef(240 + Math.cos(a) * 146, 188 + Math.sin(a) * 42, 0.86 + Math.sin(a) * 0.08); }
  toef(110, 214, 0.95); toef(152, 228, 0.98); toef(192, 234, 1); toef(384, 214, 0.95);
  aardbei(p, 156, 176, 0.92, -14); aardbei(p, 216, 160, 0.86, 8); aardbei(p, 280, 162, 0.86, -8); aardbei(p, 338, 182, 0.92, 14); aardbei(p, 188, 200, 1, 4);
});
/** The near lip of the hole with its grass, over the root ball. */
export const gatRand = teken('gat-rand', (p) => {
  p.p('M92 356C104 402 308 402 320 356C330 384 300 416 206 416C112 416 82 384 92 356Z', p.lin(0, 356, 0, 416, [0, '#7a4f2b'], [0.45, '#6aa83c'], [1, '#5f9a35']));
  for (let i = 0; i < 40; i++) { const a = 0.2 + los(i, 2.74); const [x, y] = [206 + Math.cos(a) * 114, 362 + Math.sin(a) * 36]; p.l(`M${x.toFixed(1)} ${(y + 8).toFixed(1)}q${(los(i, 8) - 4).toFixed(1)} -8 ${(los(i + 3, 14) - 7).toFixed(1)} -20`, ['#3f7a26', '#a5d364', '#6aa83c'][i % 3], 3); }
});
