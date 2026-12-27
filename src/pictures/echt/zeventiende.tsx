import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Stop, type Teken } from './teken';

/** Things of the thirteenth group of the weaker pictures (26 December 2026). */

const STAAL: Stop[] = [[0, '#7b8a93'], [0.3, '#f6f8f9'], [0.65, '#aab6bc'], [1, '#59656c']];
const vier = (...q: [number, number][]) => `M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
/** A closed box standing in the room at (x, y, z): the near side, the front (right) and the top. */
function kist(p: Teken, r: Plek, [x, y, z]: number[], [l, b, h]: number[], hex: string): void {
  p.p(vier(r(x, y, z), r(x + l, y, z), r(x + l, y, z + h), r(x, y, z + h)), tint(hex, 0.06));
  p.p(vier(r(x + l, y, z), r(x + l, y + b, z), r(x + l, y + b, z + h), r(x + l, y, z + h)), tint(hex, -0.3));
  p.p(vier(r(x, y, z + h), r(x + l, y, z + h), r(x + l, y + b, z + h), r(x, y + b, z + h)), tint(hex, 0.36));
}
/** A cardboard box with its tape and a label. */
function doos(p: Teken, r: Plek, [x, y, z]: number[], [l, b, h]: number[], hex = '#cf9a5c'): void {
  kist(p, r, [x, y, z], [l, b, h], hex);
  p.op(zij(r, z + h, y), () => p.p(blok(x + l / 2 - 5, 0, 10, h * 0.24), '#efe0c2', { o: 0.9 }).p(blok(x + 6, h * 0.72, l * 0.24, h * 0.17), '#ffffff', { o: 0.85 }));
  p.op(bovenop(r, z + h), () => p.p(blok(x + l / 2 - 5, y, 10, b), '#f3e6cc', { o: 0.75 }));
}

/** A warehouse rack with full places and one that is marked: this is the location. The pin comes over it. */
export const stellingplek = teken('stellingplek', (p) => {
  const r = kijk(400, 120, 390, { hoek: 26, neer: 7, ver: 1500 }, [14, 462, 424]);
  p.p(vier(r(-10, -8, 0), r(410, -8, 0), r(410, 124, 0), r(-10, 124, 0)), '#000000', { o: 0.16 });
  const staander = (x: number, y: number) => { kist(p, r, [x, y, 0], [13, 10, 390], '#2f78ae'); p.op(zij(r, 390, y), () => { for (let v = 12; v < 380; v += 17) p.e(x + 6.5, v, 2.4, 3.4, '#123a5c'); }); };
  staander(0, 108); staander(194, 108); staander(387, 108);
  for (const [k, z] of [14, 144, 274].entries()) {
    kist(p, r, [0, 106, z], [400, 8, 18], '#d9691a'); p.p(vier(r(6, 6, z + 16), r(394, 6, z + 16), r(394, 110, z + 16), r(6, 110, z + 16)), '#c3cdd2');
    for (const v of [0, 1]) {
      const x = 22 + v * 194; if (k === 1 && v === 1) continue;
      for (const u of [0, 66, 132]) kist(p, r, [x + u, 12, z + 16], [16, 88, 8], '#a8743f'); kist(p, r, [x, 12, z + 24], [148, 88, 4], '#c9975a');
      doos(p, r, [x + 2, 14, z + 28], [70, 80, 62], (k + v) % 2 ? '#c48f52' : '#d3a066'); doos(p, r, [x + 76, 14, z + 28], [70, 80, (k + v) % 2 ? 78 : 50], '#cf9a5c');
    }
    // The place that is meant: an empty place, lit up
    if (k === 1) p.p(vier(r(207, 8, z + 17), r(387, 8, z + 17), r(387, 108, z + 17), r(207, 108, z + 17)), '#ffd84a').l(vier(r(207, 4, z + 17), r(387, 4, z + 17), r(387, 4, z + 128), r(207, 4, z + 128)), '#ffb820', 6);
    kist(p, r, [0, 0, z], [400, 8, 18], '#ee7d22');
    p.op(zij(r, z + 18, 0), () => { for (const x of [84, 278]) { p.p(blok(x, 2, 46, 14, 1), '#ffffff'); for (let i = 0; i < 9; i++) p.p(blok(x + 4 + i * 2.7, 4, i % 3 ? 1 : 1.8, 10), '#14191c'); p.p(blok(x + 31, 5, 11, 3), '#59656c').p(blok(x + 31, 10, 8, 3), '#59656c'); } });
  }
  staander(0, 0); staander(194, 0); staander(387, 0);
  // The pin, its point in the marked place
  const [a, b] = r(297, 50, 162);
  p.e(a, b, 26, 8, '#5b3a08', { o: 0.45 }).p(`M${a} ${b}C${a - 12} ${b - 40} ${a - 46} ${b - 62} ${a - 46} ${b - 102}A46 46 0 0 1 ${a + 46} ${b - 102}C${a + 46} ${b - 62} ${a + 12} ${b - 40} ${a} ${b}Z`, p.lin(a - 46, b - 150, a + 46, b, [0, '#ff7a63'], [0.5, '#d8352a'], [1, '#8e1912'])).e(a, b - 102, 19, 19, p.lin(a - 14, b - 120, a + 14, b - 84, [0, '#ffffff'], [1, '#d5dfe4'])).l(`M${a - 34} ${b - 108}C${a - 30} ${b - 128} ${a - 16} ${b - 136} ${a - 6} ${b - 138}`, '#ffd2c8', 5, { o: 0.8 });
});

/** Building material on a pallet: planks, bricks and bags of cement, with a bucket beside it. */
export const bouwmateriaal = teken('bouwmateriaal', (p) => {
  const r = kijk(440, 210, 230, { hoek: 28, neer: 17, ver: 1400 }, [12, 468, 424]);
  p.p(vier(r(-6, -6, 0), r(446, -6, 0), r(446, 212, 0), r(-6, 212, 0)), '#000000', { o: 0.2 });
  for (const x of [0, 205, 410]) kist(p, r, [x, 0, 0], [30, 210, 18], '#9a6836'); for (let y = 0; y < 210; y += 44) kist(p, r, [0, 210 - 34 - y, 18], [440, 34, 6], '#c9975a');
  // The bags at the back
  for (const [k, z] of [24, 58, 92, 126].entries()) { const x = 10 + (k % 2) * 5; const h = 32; p.p(vier(r(x, 118, z), r(x + 170, 118, z), r(x + 170, 118, z + h), r(x, 118, z + h)), p.lin(...r(x, 118, z + h), ...r(x, 118, z), [0, '#f1ece0'], [0.5, '#d3cab6'], [1, '#948a74'])).p(vier(r(x + 170, 118, z), r(x + 170, 204, z), r(x + 170, 204, z + h), r(x + 170, 118, z + h)), '#8b826d').p(vier(r(x, 118, z + h), r(x + 170, 118, z + h), r(x + 170, 204, z + h), r(x, 204, z + h)), '#f6f2e8'); p.op(zij(r, z + h, 118), () => p.p(blok(x + 44, 7, 80, 18), '#2f78ae').l(`M${x + 54} 16H${x + 112}`, '#ffffff', 4)); }
  // The bricks: a stack in bond
  for (let k = 0; k < 7; k++) for (let y = 156; y >= 108; y -= 48) for (let q = 0; q < 4; q++) { const x = 226 + q * 49 + (k % 2 ? 6 : 0); kist(p, r, [x, y, 24 + k * 23], [46, 46, 21], ['#b8604a', '#c46e52', '#a9553f', '#bd6850'][(q + k * 3 + (y > 120 ? 1 : 0)) % 4]); }
  // Planks along the front
  for (let k = 0; k < 4; k++) for (let y = 52; y >= 4; y -= 48) { const x = (k * 7) % 12; kist(p, r, [x, y, 24 + k * 16], [420, 44, 14], ['#dcae6e', '#cf9d5c', '#e2b87c', '#d3a263'][(k + (y ? 1 : 0)) % 4]); p.op(voor(r, 38 + k * 16, x + 420), () => { p.e(y + 22, 7, 16, 5, 'none', { stroke: '#7a4f26', sw: 1.6, o: 0.8 }).e(y + 22, 7, 8, 2.6, 'none', { stroke: '#7a4f26', sw: 1.4, o: 0.8 }); }); }
  p.op(zij(r, 86, 4), () => { for (const [x, y, w] of [[30, 8, 120], [190, 10, 90], [60, 24, 160], [260, 26, 110], [40, 41, 90], [180, 40, 180], [90, 56, 140], [280, 57, 90]]) p.l(`M${x} ${y}Q${x + w / 2} ${y - 5} ${x + w} ${y + 1}`, '#8a5a2c', 1.8, { o: 0.6 }); });
  for (const x of [96, 330]) p.p(vier(r(x, 3, 22), r(x + 12, 3, 22), r(x + 12, 3, 88), r(x, 3, 88)), '#2b3338').p(vier(r(x, 3, 88), r(x + 12, 3, 88), r(x + 12, 96, 88), r(x, 96, 88)), '#59656c');
});

/** The panel of a machine in a tile works with its half-round speed dial. The needle turns over it. */
export const snelheidspaneel = teken('snelheidspaneel', (p) => {
  p.p('M70 52L94 34H420L398 52Z', '#e6edf0').p('M398 52L420 34V248L398 268Z', '#39434b').p(blok(70, 52, 328, 216, 12), p.lin(70, 52, 398, 268, [0, '#8b99a1'], [0.5, '#59656c'], [1, '#39434b'])).p(blok(82, 64, 304, 192, 8), 'none', { stroke: '#aab6bc', sw: 2, o: 0.6 });
  for (const [x, y] of [[92, 74], [376, 74], [92, 246], [376, 246]]) p.e(x, y, 5, 5, '#c3cdd2').l(`M${x - 3} ${y - 2}L${x + 3} ${y + 2}`, '#2b3338', 1.8);
  const at = (h: number, s: number) => `${(236 + Math.cos((h * Math.PI) / 180) * s).toFixed(1)} ${(222 + Math.sin((h * Math.PI) / 180) * s).toFixed(1)}`;
  p.p('M88 230A148 148 0 0 1 384 230L380 240H92Z', p.lin(90, 80, 380, 240, [0, '#ffffff'], [0.5, '#8b99a1'], [1, '#dfe6e9'])).p('M98 230A138 138 0 0 1 374 230Z', '#14191c').p('M103 230A133 133 0 0 1 369 230Z', p.lin(110, 96, 360, 230, [0, '#ffffff'], [1, '#dfe6e9']));
  for (const [a, b, k] of [[184, 238, '#3a9a4b'], [240, 298, '#f2b632'], [300, 356, '#d8352a']] as const) p.l(`M${at(a, 116)}A116 116 0 0 1 ${at(b, 116)}`, k, 20, { cap: 'butt' });
  for (let i = 0; i <= 20; i++) p.l(`M${at(184 + i * 8.6, i % 5 ? 92 : 84)}L${at(184 + i * 8.6, 102)}`, '#2b3338', i % 5 ? 2.4 : 5);
});
export const snelheidsknop = teken('snelheidsknop', (p) => { p.e(236, 222, 19, 19, '#14191c').e(236, 221, 15, 15, p.rad(230, 214, 20, 20, [0, '#c3cdd2'], [1, '#2b3338'])).p('M112 218C120 160 158 116 214 104C176 130 148 168 138 218Z', '#ffffff', { o: 0.5 }); });
/** The belt under it. */
export const snelleBand = teken('snelle-band', (p) => {
  p.grond(240, 428, 214, 14, 0.4); for (const x of [84, 372]) p.p(blok(x, 378, 18, 48), p.lin(x, 0, x + 18, 0, ...STAAL)).p(blok(x - 8, 420, 34, 8, 3), '#39434b');
  p.p('M40 340L76 318H448L424 340Z', p.lin(0, 318, 0, 340, [0, '#59656c'], [1, '#2b3338'])).p('M40 340H424C444 340 444 384 424 384H40C18 384 18 340 40 340Z', '#14191c').p('M424 340L448 318C466 322 466 356 448 362L424 384C444 380 444 344 424 340Z', '#2b3338');
  p.p(blok(52, 350, 362, 24, 5), p.lin(0, 350, 0, 374, ...STAAL)); for (const x of [42, 424]) p.e(x, 362, 15, 16, p.rad(x - 4, 356, 18, 18, [0, '#ffffff'], [1, '#59656c'])).e(x, 362, 5, 5, '#2b3338'); for (let x = 86; x < 400; x += 46) p.e(x, 362, 5, 5, '#39434b');
});
/** The tiles that rush by on it. */
export const snelleTegels = teken('snelle-tegels', (p) => {
  for (const x of [156, 250, 344]) p.p(`M${x} 316L${x + 24} 300H${x + 88}L${x + 66} 316Z`, p.lin(x, 300, x + 80, 316, [0, '#f2a27a'], [1, '#d97c52'])).p(`M${x} 316H${x + 66}V330H${x}Z`, p.lin(0, 316, 0, 330, [0, '#c8623c'], [1, '#9a4324'])).p(`M${x + 66} 316L${x + 88} 300V314L${x + 66} 330Z`, '#7a3218');
  for (const [y, a] of [[304, 80], [314, 50], [324, 74]]) p.l(`M${a} ${y}H138`, '#8b99a1', 5, { o: 0.75 });
});

/** The break: a helmet put down on a wooden table, beside a mug of coffee. */
export const pauzetafel = teken('pauzetafel', (p) => {
  p.e(240, 372, 224, 64, '#5e3a1a').e(240, 362, 224, 64, p.lin(40, 310, 440, 420, [0, '#e8c08a'], [0.5, '#cf9d5e'], [1, '#a9753a'])); for (const d of ['M50 344C160 332 320 336 430 346', 'M28 366C150 356 330 358 452 368', 'M60 390C180 382 300 382 420 392', 'M130 412C200 406 280 406 350 412']) p.l(d, '#8a5a2c', 2.4, { o: 0.45 });
});
/** The mug, with the coffee in it; the steam goes behind it. */
export const pauzemok = teken('pauzemok', (p) => {
  p.e(330, 394, 92, 20, '#4a2c12', { o: 0.45 });
  p.l('M396 268C446 258 458 292 450 322C442 350 416 360 394 356', '#8fa0a8', 25).l('M396 266C444 257 455 291 447 320C440 346 415 356 394 352', '#f6f8f9', 18).l('M398 260C434 254 446 272 446 296', '#ffffff', 5);
  p.p('M254 232H402C404 290 402 340 392 372C386 396 270 396 264 372C254 340 252 290 254 232Z', p.lin(252, 0, 404, 0, [0, '#dfe6e9'], [0.2, '#ffffff'], [0.6, '#eef2f4'], [1, '#a3b0b7']));
  p.p('M254 286C300 298 356 298 403 286V322C354 334 302 334 257 322Z', p.lin(252, 0, 404, 0, [0, '#1f5f95'], [0.25, '#4aa3de'], [1, '#174a72']));
  p.e(328, 232, 74, 19, p.lin(254, 0, 402, 0, [0, '#ffffff'], [1, '#c3cdd2'])).e(328, 234, 66, 15, '#8fa0a8').p('M264 238C280 228 376 228 392 238C382 252 274 252 264 238Z', p.rad(312, 238, 70, 14, [0, '#8a5a34'], [0.6, '#54301a'], [1, '#2f190c'])).l('M272 252C268 300 270 340 278 364', '#ffffff', 7, { o: 0.9 });
});

/** One year as a ring of twelve months, in the colours of the seasons, each a page that lies a little over the next. */
export const jaarring = teken('jaarring', (p) => {
  p.e(244, 249, 158, 158, 'none', { stroke: '#000000', sw: 96, o: 0.14 });
  const kl = ['#5fa8d8', '#5fa8d8', '#79bb50', '#79bb50', '#79bb50', '#f2b632', '#f2b632', '#f2b632', '#e8782a', '#e8782a', '#e8782a', '#5fa8d8'];
  const at = (h: number, s: number) => `${(240 + Math.sin((h * Math.PI) / 180) * s).toFixed(1)} ${(240 - Math.cos((h * Math.PI) / 180) * s).toFixed(1)}`;
  for (let i = 0; i < 12; i++) { const [a, b] = [i * 30 - 14, i * 30 + 14]; p.p(`M${at(a, 204)}A204 204 0 0 1 ${at(b, 204)}L${at(b, 112)}A112 112 0 0 0 ${at(a, 112)}Z`, tint(kl[i], -0.4), { t: 'translate(3 6)' }).p(`M${at(a, 204)}A204 204 0 0 1 ${at(b, 204)}L${at(b, 112)}A112 112 0 0 0 ${at(a, 112)}Z`, p.rad(200, 180, 250, 250, [0, tint(kl[i], 0.42)], [0.7, kl[i]], [1, tint(kl[i], -0.18)])).l(`M${at(a + 3, 196)}A196 196 0 0 1 ${at(b - 3, 196)}`, '#ffffff', 4, { o: 0.55 }); }
  const op = (h: number, fn: () => void) => p.g(`translate(${at(h, 158).replace(' ', ' ')})`, fn);
  const ster = (s: number) => { for (let k = 0; k < 6; k++) p.l(`M0 0V${-s}M0 ${-s * 0.6}L${s * 0.26} ${-s * 0.86}M0 ${-s * 0.6}L${-s * 0.26} ${-s * 0.86}`, '#ffffff', 4, { t: `rotate(${k * 60})` }); };
  op(0, () => ster(27)); op(30, () => ster(20)); op(330, () => ster(20));
  for (const h of [60, 90, 120]) op(h, () => { p.l('M0 28C2 14 -2 6 0 -4', '#2f6a2c', 5).p('M0 18C-12 16 -18 8 -18 0C-8 0 0 8 0 18Z', '#3c8230'); for (let k = 0; k < 5; k++) p.e(0, -19, 8, 10, h === 90 ? '#ffffff' : '#f5a8c0', { t: `translate(0 -8) rotate(${k * 72}) translate(0 -2) scale(.9)` }); p.e(0, -8, 6, 6, '#f2b632'); });
  for (const h of [150, 180, 210]) op(h, () => { for (let k = 0; k < 8; k++) p.l('M0 -21V-30', '#fff6d0', 5, { t: `rotate(${k * 45})` }); p.e(0, 0, 15, 15, p.rad(-4, -4, 19, 19, [0, '#ffffff'], [1, '#ffe27a'])); });
  for (const [h, q] of [[240, -20], [270, 14], [300, 40]]) op(h, () => p.g(`rotate(${q})`, () => { p.p('M0 30C-6 22 -26 24 -22 10C-34 4 -24 -8 -16 -6C-18 -20 -8 -20 0 -32C8 -20 18 -20 16 -6C24 -8 34 4 22 10C26 24 6 22 0 30Z', p.lin(-20, -30, 20, 30, [0, '#ffd27a'], [1, '#a8320c'])).l('M0 34V-20M0 8L-14 0M0 8L14 0', '#6e2408', 2.6); }));
});
/** The arrow in the middle that goes once round, with the clock. */
export const jaarpijl = teken('jaarpijl', (p) => {
  const g = p.lin(180, 180, 300, 300, [0, '#77858f'], [1, '#2b3338']);
  p.p('M240 176A64 64 0 1 0 304 240H284A44 44 0 1 1 240 196V218L282 186L240 154Z', '#000000', { o: 0.2, t: 'translate(3 5)' }).p('M240 176A64 64 0 1 0 304 240H284A44 44 0 1 1 240 196V218L282 186L240 154Z', g);
});

/** A bundle of flat boxes tied together, and an open box behind it. */
export const kartonstapel = teken('kartonstapel', (p) => {
  const r = kijk(420, 260, 330, { hoek: 30, neer: 16, ver: 1500 }, [12, 468, 426]);
  { const [a, b] = r(215, 62, 0); p.g(`translate(${a.toFixed(0)} ${b.toFixed(0)}) rotate(12)`, () => p.grond(0, 0, 214, 34, 0.42)); const [c, d] = r(190, 190, 0); p.grond(c, d + 14, 150, 26, 0.36); }
  // The open box
  const [x, y, l, b, h] = [70, 130, 230, 120, 170];
  p.p(vier(r(x, y + b, 0), r(x + l, y + b, 0), r(x + l, y + b, h), r(x, y + b, h)), '#a8753c').p(vier(r(x, y, 0), r(x, y + b, 0), r(x, y + b, h), r(x, y, h)), '#8a5c2c');
  p.p(vier(r(x, y + b, h), r(x + l, y + b, h), r(x + l - 6, y + b + 50, h + 62), r(x + 6, y + b + 50, h + 62)), p.lin(...r(x, y + b, h + 60), ...r(x, y + b, h), [0, '#dcae72'], [1, '#b98247'])).p(vier(r(x, y, h), r(x, y + b, h), r(x - 62, y + b - 6, h + 34), r(x - 62, y + 6, h + 34)), '#c48f52');
  kist(p, r, [x, y, 0], [l, b, h], '#cf9a5c'); p.p(vier(r(x + 3, y + 3, h + 0.5), r(x + l - 3, y + 3, h + 0.5), r(x + l - 3, y + b - 3, h + 0.5), r(x + 3, y + b - 3, h + 0.5)), p.lin(...r(x, y + b, h), ...r(x + l, y, h), [0, '#7a4f26'], [1, '#4a2c12']));
  p.p(vier(r(x + l, y, h), r(x + l, y + b, h), r(x + l + 60, y + b - 6, h + 28), r(x + l + 60, y + 6, h + 28)), p.lin(...r(x + l, y, h), ...r(x + l + 60, y, h), [0, '#b98247'], [1, '#e2b87c'])).p(vier(r(x, y, h), r(x + l, y, h), r(x + l - 6, y - 46, h - 40), r(x + 6, y - 46, h - 40)), p.lin(...r(x, y, h), ...r(x, y - 46, h - 40), [0, '#f0cb98'], [1, '#d3a066']));
  // The flat boxes: each a double sheet with its wavy core in sight
  for (let k = 0; k < 9; k++) {
    const [u, v, z, d] = [6 + ((k * 7) % 13), ((k * 5) % 9), k * 9, 8]; const [L, B] = [396 - ((k * 11) % 17), 108]; const hex = ['#cf9a5c', '#d8a76a', '#c48f52'][k % 3];
    kist(p, r, [u, v, z], [L, B, d], hex); const golf = Array.from({ length: 67 }, (_, i) => r(u + (i * L) / 66, v, z + (i % 2 ? 6 : 2))); p.l(`M${golf.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L')}`, '#7a4f26', 1.3, { o: 0.75 });
  }
  p.op(bovenop(r, 80), () => p.l('M20 56H392M120 6V106M280 6V106', '#a8753c', 2.4, { o: 0.7 }));
  for (const u of [92, 300]) { p.l(`M${r(u, -1, 0).join(' ')}L${r(u, -1, 82).join(' ')}L${r(u, 112, 82).join(' ')}`, '#eef2f4', 5).l(`M${r(u, -1, 0).join(' ')}L${r(u, -1, 82).join(' ')}L${r(u, 112, 82).join(' ')}`, '#8b99a1', 1.4); }
});

/** A merry-go-round: a striped tent roof with bulbs, a round floor, and horses on their poles all round. */
export const draaimolentje = teken('draaimolentje', (p) => {
  p.grond(240, 420, 216, 20, 0.42);
  p.p('M34 366C34 340 446 340 446 366V390C446 424 34 424 34 390Z', p.lin(34, 0, 446, 0, [0, '#e3483b'], [0.4, '#c22f25'], [1, '#6e130d'])).e(240, 366, 206, 34, p.lin(34, 340, 446, 390, [0, '#efcf9e'], [1, '#b98247'])); for (let i = 0; i < 12; i++) p.l(`M240 366L${(240 + Math.cos(i * 0.524) * 204).toFixed(0)} ${(366 + Math.sin(i * 0.524) * 33).toFixed(0)}`, '#8a5a2c', 1.6, { o: 0.5 });
  for (let i = 1; i < 12; i++) { const h = (i * Math.PI) / 12; p.e(240 - Math.cos(h) * 204, 384 + Math.sin(h) * 25, 5, 5, '#ffe9a6'); }
  const paard = (x: number, y: number, s: number, kl: string, zadel: string, m = 1) => p.g(`translate(${x} ${y}) scale(${s * m} ${s})`, () => {
    const g = p.lin(-40, -40, 40, 50, [0, tint(kl, 0.3)], [0.5, kl], [1, tint(kl, -0.35)]);
    p.l('M46 -6C66 -6 66 20 58 38', tint(kl, -0.55), 11);
    for (const d of ['M-34 12C-48 18 -58 26 -52 40L-42 48', 'M34 14C46 22 54 30 48 44L58 54']) p.l(d, tint(kl, -0.4), 11);
    p.p('M-40 -16C-20 -26 14 -22 36 -20C54 -16 56 10 42 20C22 30 -14 28 -34 22C-50 14 -52 -6 -40 -16Z', g);
    p.p('M-26 10C-44 -4 -46 -24 -52 -40C-62 -36 -74 -26 -82 -28C-90 -32 -88 -42 -80 -48C-72 -58 -64 -68 -52 -68L-50 -78L-42 -68C-24 -58 -16 -36 -8 -18Z', g).p('M-44 -70C-24 -66 -12 -42 -4 -20C-16 -26 -20 -34 -26 -36C-26 -44 -34 -48 -36 -54C-42 -56 -46 -62 -44 -70Z', tint(kl, -0.55));
    p.e(-64, -50, 3, 3.4, '#14191c').l('M-84 -32C-78 -38 -72 -38 -66 -36M-58 -66C-60 -54 -62 -44 -60 -38', '#c22f25', 3);
    p.l('M-22 18C-34 30 -44 40 -34 54L-24 58M24 20C28 34 22 44 34 52L28 64', kl, 12); for (const [a, b] of [[-22, 59], [27, 65]]) p.e(a, b, 8, 5, '#2b3338');
    p.p('M-16 -24C-6 -34 14 -34 22 -24C26 -8 24 0 18 6H-10C-18 -2 -20 -14 -16 -24Z', p.lin(-16, -30, 22, 6, [0, tint(zadel, 0.4)], [1, tint(zadel, -0.3)])).l('M-12 2H20', '#ffe08a', 3);
  });
  const stang = (x: number, a: number, b: number, w: number) => p.p(blok(x - w / 2, a, w, b - a), p.lin(x - w / 2, 0, x + w / 2, 0, [0, '#a9780f'], [0.35, '#fff0bd'], [1, '#8a5f0c']));
  stang(150, 150, 350, 6); paard(150, 262, 0.5, '#c9a27a', '#4fb35a', -1); stang(330, 150, 350, 6); paard(330, 276, 0.5, '#f1ede4', '#c22f25', -1);
  // The middle with its mirrors
  p.p('M188 150H292V372C270 380 210 380 188 372Z', p.lin(188, 0, 292, 0, [0, '#d9691a'], [0.4, '#ffd27a'], [1, '#9a4a0e'])); for (const [x, w] of [[196, 22], [224, 32], [262, 22]]) p.p(blok(x, 186, w, 78, 10), p.lin(x, 186, x + w, 264, [0, '#e4f4fa'], [0.5, '#8cc6e2'], [1, '#d5eefa']), { stroke: '#a9780f', sw: 3 }).p(blok(x, 290, w, 66, 6), '#c22f25').e(x + w / 2, 323, w * 0.28, 16, '#ffe9a6');
  stang(96, 150, 372, 8); paard(100, 292, 0.86, '#fbfaf6', '#c22f25'); stang(396, 150, 374, 8); paard(398, 270, 0.86, '#fbfaf6', '#2f78ae'); stang(240, 150, 392, 9); paard(244, 316, 0.98, '#e9cfa6', '#8a4a86');
  // The roof
  const n = 12; const rand = (i: number): [number, number] => { const h = Math.PI - (i * Math.PI) / n; return [240 + Math.cos(h) * 224, 138 + Math.sin(h) * 26]; };
  for (let i = 0; i < n; i++) { const [a, b] = [rand(i), rand(i + 1)]; const wit = i % 2; const sch = -0.05 - 0.35 * (i / n); p.p(`M240 34C${(240 + (a[0] - 240) * 0.36).toFixed(0)} 66 ${(240 + (a[0] - 240) * 0.7).toFixed(0)} 104 ${a[0].toFixed(0)} ${a[1].toFixed(0)}L${b[0].toFixed(0)} ${b[1].toFixed(0)}C${(240 + (b[0] - 240) * 0.7).toFixed(0)} 104 ${(240 + (b[0] - 240) * 0.36).toFixed(0)} 66 240 34Z`, tint(wit ? '#fffdf6' : '#dc3b2e', sch)); }
  for (let i = 0; i < n; i++) { const [a, b] = [rand(i), rand(i + 1)]; p.p(`M${a[0].toFixed(0)} ${a[1].toFixed(0)}L${b[0].toFixed(0)} ${b[1].toFixed(0)}V${(b[1] + 16).toFixed(0)}Q${((a[0] + b[0]) / 2).toFixed(0)} ${((a[1] + b[1]) / 2 + 38).toFixed(0)} ${a[0].toFixed(0)} ${(a[1] + 16).toFixed(0)}Z`, tint(i % 2 ? '#dc3b2e' : '#ffe08a', -0.02 - 0.3 * (i / n))).e(a[0], a[1] + 4, 4.5, 4.5, '#fffbe0'); }
  p.l('M240 36V10', '#a9780f', 6).p('M242 10C254 6 262 16 280 10V26C264 32 254 22 242 26Z', '#2f78ae').e(240, 36, 8, 8, '#f2b632');
});

/** The glow of the warning lights at the back of a car, both at once. */
export const alarmgloed = teken('alarmgloed', (p) => {
  for (const [x, y, hoeken] of [[238, 284, [150, 200, 250]], [411, 284, [-50, 0, 50]]] as const) {
    p.gloed(x, y, 70, 60, '#ffa726', 0.9).e(x, y, 13, 10, '#fff3c0');
    for (const h of hoeken) { const [a, b] = [Math.cos((h * Math.PI) / 180), Math.sin((h * Math.PI) / 180)]; p.l(`M${x + a * 34} ${y + b * 34}L${x + a * 62} ${y + b * 62}`, '#ffb52e', 9); }
  }
});

/** The ventilation unit in the attic: a white box on the wooden wall, with its thick silver hoses. */
export const luchtunit = teken('luchtunit', (p) => {
  const kader = blok(14, 28, 452, 412, 18);
  p.v(kader, p.lin(14, 28, 466, 440, [0, '#e2b87c'], [1, '#c48f52']), () => {
    for (let y = 28; y < 440; y += 62) { p.l(`M14 ${y}H466`, '#8a5a2c', 3, { o: 0.65 }).l(`M14 ${y + 3}H466`, '#f6dcae', 1.6, { o: 0.7 }); for (let i = 0; i < 4; i++) p.l(`M${30 + ((i * 131 + y * 3) % 380)} ${y + 18 + i * 9}q30 -7 74 0`, '#a8753c', 1.8, { o: 0.5 }); }
    p.p('M14 192L196 28H262L14 252Z', p.lin(100, 90, 150, 150, [0, '#c08a4c'], [1, '#7a4f26'])).l('M14 194L198 28', '#e8c08a', 3).p('M14 252L262 28H276L14 266Z', '#4a2c12', { o: 0.35 });
  });
  const slang = (d: string) => { p.l(d, '#2b1a0c', 56, { t: 'translate(7 6)', o: 0.28, cap: 'butt' }).l(d, '#6b777f', 54, { cap: 'butt' }).l(d, '#aab6bc', 48, { cap: 'butt' }).l(d, '#59656c', 54, { cap: 'butt', dash: '2.4 9.6' }).l(d, '#f6f8f9', 13, { t: 'translate(-9 -2)', o: 0.75, cap: 'butt' }).l(d, '#8b99a1', 50, { cap: 'butt', dash: '1.4 10.6', o: 0.6 }); };
  p.in(kader, () => { slang('M150 236V176C150 120 118 96 40 84'); slang('M330 236V170C330 116 366 96 470 88'); slang('M210 236V20'); slang('M270 236V20'); });
  p.p(blok(100, 230, 288, 178, 12), '#2b1a0c', { o: 0.35, t: 'translate(10 11)' }).p('M380 238L398 226V398L380 412Z', '#8b99a1').p('M100 238L118 226H398L380 238Z', '#ffffff').p(blok(98, 236, 284, 176, 10), p.lin(98, 236, 382, 412, [0, '#ffffff'], [0.6, '#eef2f4'], [1, '#c3cdd2']));
  for (const x of [150, 210, 270, 330]) p.p(blok(x - 30, 222, 60, 20, 4), p.lin(x - 30, 0, x + 30, 0, ...STAAL));
  p.e(204, 326, 66, 66, p.lin(150, 270, 260, 390, [0, '#aab6bc'], [1, '#ffffff'])).e(204, 326, 60, 60, '#1b2125'); for (let k = 0; k < 6; k++) p.p('M0 -6C-6 -26 4 -48 24 -52C30 -36 18 -14 6 -4Z', '#77858f', { t: `translate(204 326) rotate(${k * 60})` }); for (const s of [22, 36, 50]) p.e(204, 326, s, s, 'none', { stroke: '#dfe6e9', sw: 3 }); p.l('M204 268V384M146 326H262', '#dfe6e9', 3).e(204, 326, 11, 11, p.rad(200, 322, 13, 13, [0, '#ffffff'], [1, '#8b99a1']));
  p.p(blok(296, 262, 66, 44, 5), '#1b2125').p(blok(302, 268, 54, 24, 2), p.lin(302, 268, 356, 292, [0, '#a5dcf6'], [1, '#2d6f98'])).e(310, 299, 3, 3, '#7ee07a').l('M300 340H360M300 354H360M300 368H342', '#aab6bc', 5);
});

/** The inside of a trailer: the load has slid from its place against the wall. */
export const laadruimteScheef = teken('laadruimte-scheef', (p) => {
  p.p(blok(18, 34, 444, 398, 12), p.lin(18, 34, 462, 432, [0, '#dfe6e9'], [0.5, '#8b99a1'], [1, '#59656c'])).p(blok(36, 52, 408, 362), '#1b2125');
  p.p('M36 52H444L372 116H108Z', p.lin(0, 52, 0, 116, [0, '#c3cdd2'], [1, '#8b99a1'])).p('M36 52L108 116V316L36 414Z', p.lin(36, 0, 108, 0, [0, '#f1f4f5'], [1, '#aab6bc'])).p('M444 52L372 116V316L444 414Z', p.lin(372, 0, 444, 0, [0, '#c3cdd2'], [1, '#8b99a1'])).p(blok(108, 116, 264, 200), p.lin(0, 116, 0, 316, [0, '#dfe6e9'], [1, '#a3b0b7']));
  for (let x = 134; x < 372; x += 26) p.l(`M${x} 118V314`, '#77858f', 1.6, { o: 0.6 }); for (const k of [0.3, 0.62]) p.l(`M${36 + 72 * k} ${52 + 64 * k}V${414 - 98 * k}M${444 - 72 * k} ${52 + 64 * k}V${414 - 98 * k}`, '#77858f', 1.8, { o: 0.6 });
  p.p('M36 414L108 316H372L444 414Z', p.lin(0, 316, 0, 414, [0, '#8a5a2c'], [1, '#cf9d5e'])); for (let i = 1; i < 7; i++) p.l(`M${108 + i * 37.7} 316L${36 + i * 58.3} 414`, '#5e3a1a', 2.4, { o: 0.7 });
  p.p('M206 66H274L264 90H216Z', '#fffbe0');
  // Where it stood
  p.p('M118 354L148 322H232L210 354Z', '#ffd84a', { o: 0.5 }).l('M118 354L148 322H232L210 354ZM118 354V190M210 354V190M118 190H210', '#e8782a', 5, { dash: '13 10', cap: 'butt' });
  // The marks it left on the floor and the load itself, crooked, against the wall
  for (const y of [340, 356]) p.l(`M222 ${y}C250 ${y - 2} 280 ${y + 3} 312 ${y}`, '#3a2411', 5, { o: 0.4 });
});
/** The load of that trailer by itself: it slides ("verschuiven"). */
export const ladingScheef = teken('lading-scheef', (p) => {
  p.e(352, 372, 88, 13, '#000000', { o: 0.4 });
  const d = (x: number, y: number, l: number, h: number, q: number, kl: string) => p.g(`translate(${x} ${y}) rotate(${q})`, () => { p.p(`M0 ${-h}L-16 ${-h - 15}H${l - 20}L${l} ${-h}Z`, tint(kl, 0.36)).p(`M0 0V${-h}L-16 ${-h - 15}V-15Z`, tint(kl, -0.34)).p(blok(0, -h, l, h), p.lin(0, -h, l, 0, [0, tint(kl, 0.16)], [1, tint(kl, -0.12)])).p(blok(l / 2 - 8, -h, 16, h * 0.28), '#efe0c2', { o: 0.9 }).p(blok(8, -22, 24, 12), '#ffffff', { o: 0.85 }); });
  d(302, 382, 108, 80, 3, '#cf9a5c'); d(312, 300, 96, 72, 8, '#c48f52'); d(330, 230, 80, 60, 15, '#d8a76a');
});

/** The edge of a door with the finger guard over its hinges: a ribbed strip from the wall to the door, all the way up. */
export const vingerstripDeur = teken('vingerstrip-deur', (p) => {
  const kader = blok(10, 14, 460, 428, 16);
  p.v(kader, p.lin(10, 14, 200, 440, [0, '#f4f0e4'], [1, '#ddd5c0']), () => {
    p.p('M10 392H176V442H10Z', '#b98247').p('M10 380H146V398H10Z', '#ffffff').p('M176 400L470 442H176Z', '#a9753a').p('M176 398H470V442H176Z', p.lin(0, 398, 0, 442, [0, '#8a5a2c'], [1, '#c48f52']));
    // The frame, the dark gap, the door that stands open to us
    p.p('M122 14H176V404H122Z', p.lin(122, 0, 176, 0, [0, '#ffffff'], [0.7, '#e3e8ea'], [1, '#a3b0b7'])).l('M134 14V404', '#c3cdd2', 3).p('M176 14H214V410H176Z', p.lin(176, 0, 214, 0, [0, '#2b3338'], [1, '#07090b']));
    p.p('M214 14H470V442L214 412Z', p.lin(214, 0, 470, 0, [0, '#4f9ccb'], [0.12, '#3f8abc'], [1, '#2a6793'])).p('M204 14H216V412L204 410Z', '#8cc6e2');
    p.p('M266 60H444V210L266 204Z', '#1f5478').p('M272 66H438V203L272 198Z', p.lin(272, 66, 438, 203, [0, '#e4f4fa'], [0.5, '#a5d4ea'], [1, '#d5eefa'])).p('M320 66H352L302 199H272V190Z', '#ffffff', { o: 0.5 });
    p.l('M226 30V402', '#8cc6e2', 3, { o: 0.6 });
  });
  // The strip: fixed on the frame and on the door, folded over the gap
  const g = p.lin(150, 0, 246, 0, [0, '#ffffff'], [0.14, '#eef2f4'], [0.2, '#ffb45e'], [0.5, '#ee7d22'], [0.8, '#b8540e'], [0.86, '#eef2f4'], [1, '#c3cdd2']);
  p.in(kader, () => { p.p('M150 14H246V414L150 402Z', '#000000', { o: 0.25, t: 'translate(6 3)' }).p('M150 14H246V414L150 402Z', g); for (let x = 176; x < 228; x += 8.5) p.l(`M${x} 14V410`, x < 200 ? '#ffd9b0' : '#8a3d08', 2, { o: 0.55 }); for (let y = 50; y < 400; y += 84) p.e(159, y, 5, 5, p.rad(157, y - 2, 6, 6, [0, '#ffffff'], [1, '#77858f'])).e(238, y + 4, 5, 5, p.rad(236, y + 2, 6, 6, [0, '#ffffff'], [1, '#77858f'])); });
});

/** A ham on the steel hook of an overhead rail: the point goes behind the tendon. */
export const hamAanHaak = teken('ham-aan-haak', (p) => {
  p.p(blok(14, 34, 452, 26, 6), p.lin(0, 34, 0, 60, ...STAAL)).p('M196 28H284V66H196Z', p.lin(196, 0, 284, 0, [0, '#59656c'], [0.4, '#c3cdd2'], [1, '#39434b'])).e(222, 47, 13, 13, '#2b3338').e(258, 47, 13, 13, '#2b3338').e(222, 47, 5, 5, '#c3cdd2').e(258, 47, 5, 5, '#c3cdd2');
  const haak = 'M240 62V112C240 134 268 134 270 156C272 180 236 186 224 164';
  const lijf = 'M214 140C222 128 250 128 258 142C262 166 262 184 276 206C304 238 344 268 344 330C342 396 296 436 238 436C176 436 134 396 136 334C138 272 180 238 200 206C210 186 208 160 214 140Z';
  p.l('M240 62V106', '#39434b', 19).l('M238 62V106', '#dfe6e9', 8);
  p.p(lijf, '#4a1a12', { o: 0.25, t: 'translate(8 6)' });
  p.v(lijf, p.lin(136, 200, 344, 420, [0, '#fff3e4'], [0.45, '#f3cdb0'], [1, '#c98a68']), () => {
    p.gloed(190, 330, 44, 110, '#ffffff', 0.5).l('M206 210C186 250 160 280 156 330M272 210C296 250 326 280 330 336', '#d9a688', 5, { o: 0.7 });
    p.p('M222 244C258 246 312 282 316 336C318 388 286 420 244 420C206 418 188 384 190 342C192 300 202 262 222 244Z', '#fff6ea').p('M226 258C256 262 300 292 304 338C304 382 278 408 246 408C212 406 200 378 202 342C204 306 212 274 226 258Z', p.rad(236, 320, 80, 100, [0, '#e25a50'], [0.6, '#b92f2c'], [1, '#7a1519']));
    p.l('M224 296C240 312 268 316 288 308M212 344C236 334 262 346 296 342M222 380C244 366 268 376 286 370M244 272C250 290 246 300 252 316', '#ffd6c6', 4.4, { o: 0.75 }).e(248, 344, 17, 15, '#fff6ea').e(248, 344, 9, 8, '#c4685c');
  });
  // The tendon, and the hook through it
  p.p('M226 148C228 140 246 140 248 150C250 162 246 172 238 172C228 172 224 160 226 148Z', '#6e1a16');
  p.l(haak, '#39434b', 17).l(haak, '#8b99a1', 13).l('M237 64V112C237 132 264 134 266 154', '#ffffff', 4).l('M224 164L218 152', '#8b99a1', 9);
  p.p('M206 176C216 168 236 168 246 174C250 184 248 196 240 202C228 206 212 202 204 194Z', p.lin(204, 170, 246, 204, [0, '#fff3e4'], [1, '#dba988']));
});

/** The ballot box: a plastic box with a seal, the ballot half in its slot. In the box of 120 of the old one. */
const bus = (papier: boolean) => teken(papier ? 'stembus-papier' : 'stembus', (p) => {
  const slot = () => {
    p.p('M176 128L284 116L300 262H190Z', p.lin(176, 116, 300, 262, [0, '#ffffff'], [1, '#d5dfe4'])).p('M284 116L294 119L309 262H300Z', '#aab6bc').p('M184 134L276 124L279 142L186 152Z', '#2f78ae');
    for (let i = 0; i < 6; i++) { const y = 164 + i * 15; p.e(200 + i * 0.8, y, 4.6, 4.6, i === 2 ? '#d8352a' : '#ffffff', { stroke: '#59656c', sw: 1.8 }).l(`M${212 + i * 0.8} ${y}L${262 + ((i * 17) % 20)} ${y - 5}`, '#8b99a1', 3.4); }
  };
  p.p('M92 246H392L430 284H50Z', p.lin(0, 246, 0, 284, [0, '#dfe6e9'], [1, '#ffffff'])).p(blok(152, 256, 176, 15, 7), '#14191c');
  if (papier) p.in('M100 60H400V264H100Z', slot);
  p.p('M50 284H430L414 412C412 422 404 426 396 426H84C76 426 68 422 66 412Z', p.lin(50, 0, 430, 0, [0, '#eef2f4'], [0.3, '#ffffff'], [1, '#a3b0b7'])).p('M46 278H434C440 278 440 296 434 296H46C40 296 40 278 46 278Z', p.lin(0, 278, 0, 296, [0, '#ffffff'], [1, '#8b99a1']));
  p.p(blok(186, 326, 108, 66, 8), p.lin(186, 326, 294, 392, [0, '#ffa64a'], [1, '#d9691a'])).p('M206 344L230 340L236 372H212Z', '#ffffff').p('M212 356L219 364L230 350', 'none', { stroke: '#d8352a', sw: 5 }).l('M246 350H280M246 362H274M246 374H278', '#ffffff', 5);
  for (const x of [84, 396]) p.p(blok(x - 7, 288, 14, 26, 3), '#d8352a').l(`M${x} 314V326`, '#8e1912', 3);
});
export const stembusVol = bus(true), stembusDicht = bus(false);

/** The wall beside a closed door in a corridor, with the number of the room on it. */
export const kamergang = teken('kamergang', (p) => {
  p.v(blok(12, 26, 456, 416, 18), p.lin(12, 26, 468, 400, [0, '#f1ece0'], [1, '#d8cfbc']), () => {
    p.p('M12 392H468V442H12Z', p.lin(0, 392, 0, 442, [0, '#59708a'], [1, '#7f97b0'])).p('M12 376H468V394H12Z', '#ffffff').l('M12 394H468', '#8b99a1', 2.4);
    p.p('M46 56H274V394H46Z', '#8b99a1').p('M50 60H270V394H50Z', p.lin(50, 0, 270, 0, [0, '#ffffff'], [1, '#c3cdd2'])).p('M68 78H252V394H68Z', '#59656c');
    p.p('M70 80H250V394H70Z', p.lin(70, 80, 250, 394, [0, '#d9a768'], [0.5, '#c48f52'], [1, '#a06c36'])); for (let i = 0; i < 11; i++) p.l(`M${80 + i * 16} 82C${84 + i * 16 + (i % 3) * 3} 180 ${76 + i * 16} 280 ${82 + i * 16} 392`, i % 2 ? '#8a5a2c' : '#ecc48a', 2, { o: 0.4 });
    p.p(blok(70, 366, 180, 28), p.lin(0, 366, 0, 394, ...STAAL)); for (const y of [118, 318]) p.p(blok(62, y, 10, 34, 3), p.lin(62, 0, 72, 0, ...STAAL));
    p.p(blok(216, 222, 22, 62, 6), p.lin(216, 0, 238, 0, ...STAAL)).p('M184 240H232V252H190C182 252 180 242 184 240Z', p.lin(0, 238, 0, 254, [0, '#ffffff'], [1, '#59656c'])).e(227, 268, 3.6, 3.6, '#14191c').p('M225.6 268H228.4L229.6 277H224.4Z', '#14191c');
  });
});

/** The meadow and the laid table of the family behind the sheep: a cloth to the grass, a steaming pot, bowls and bread. */
export const feestweide = teken('feestweide', (p) => {
  p.p('M14 420C10 330 70 262 170 250C280 236 420 240 462 300C474 340 472 392 462 422C330 432 130 432 14 420Z', p.lin(0, 240, 0, 430, [0, '#a8d46e'], [0.5, '#79b34c'], [1, '#4b8f37']));
  for (let i = 0; i < 40; i++) { const [x, y] = [40 + ((i * 97) % 400), 290 + ((i * 53) % 126)]; p.l(`M${x} ${y}L${x - 4} ${y - 9}M${x + 3} ${y}L${x + 4} ${y - 11}M${x + 6} ${y}L${x + 11} ${y - 8}`, i % 3 ? '#3f8230' : '#cdea9a', 2, { o: 0.6 }); }
  p.e(356, 292, 110, 16, '#1f4a18', { o: 0.45 });
  for (const x of [276, 432]) p.p(blok(x, 170, 9, 122), p.lin(x, 0, x + 9, 0, [0, '#b98247'], [1, '#5e3a1a']));
  p.p('M250 162L280 138H440L464 162Z', p.lin(250, 138, 464, 162, [0, '#ffffff'], [1, '#e6e0d2'])).p('M250 162H464V226C446 236 436 220 420 228C402 238 390 222 372 228C354 238 342 222 324 228C306 238 296 222 280 228C268 234 256 228 250 224Z', p.lin(0, 162, 0, 232, [0, '#fbfaf6'], [1, '#c9c2b0'])).p('M250 196H464V206H250ZM250 211H464V214H250Z', '#c22f25', { o: 0.85 });
  for (const x of [282, 326, 374, 422]) p.l(`M${x} 166C${x + 3} 190 ${x - 3} 206 ${x} 224`, '#a8a08c', 2.4, { o: 0.6 });
  // The pot, two bowls, a flat bread
  p.p('M324 108H392C396 130 390 150 382 152H334C326 150 320 130 324 108Z', p.lin(320, 0, 396, 0, [0, '#e59a76'], [0.35, '#c8623c'], [1, '#7a3218'])).l('M322 118C308 114 308 134 324 132M394 118C408 114 408 134 392 132', '#9a4324', 6).e(358, 106, 38, 9, '#8a3d20').p('M322 104C326 88 390 88 394 104C380 110 336 110 322 104Z', p.lin(322, 0, 394, 0, [0, '#f2b08c'], [0.4, '#d3704a'], [1, '#8a3d20'])).e(358, 88, 7, 5, '#8a3d20');
  for (const x of [292, 426]) p.p(`M${x - 20} 134H${x + 20}C${x + 18} 148 ${x + 10} 154 ${x} 154S${x - 18} 148 ${x - 20} 134Z`, p.lin(x - 20, 0, x + 20, 0, [0, '#8cc6e2'], [1, '#1f5f95'])).e(x, 134, 20, 5, '#e2b87c');
});
/** The chutes of the sorting line, one to each side, and the hood with the camera over the belt. */
export const sorteergoten = teken('sorteergoten', (p) => {
  for (const [d, r] of [['M122 170H196L148 262H66Z', 'M122 170L66 262L58 254L112 164Z'], ['M286 174H360L424 262H342Z', 'M360 174L424 262L433 254L370 167Z']] as const) p.p(d, p.lin(0, 170, 0, 262, [0, '#77858f'], [0.4, '#dfe6e9'], [1, '#aab6bc'])).p(r, '#59656c');
  p.l('M196 170L148 262M286 174L342 262', '#59656c', 5);
});
export const sorteerkap = teken('sorteerkap', (p) => {
  p.p('M196 148V44L214 34H296V52L278 62V154H264V84H210V148Z', p.lin(196, 0, 296, 0, [0, '#4a86b4'], [0.5, '#2f78ae'], [1, '#174a72'])).p('M196 44L214 34H296L278 44Z', '#8bc0e2').p('M196 44H278V86H196Z', p.lin(196, 44, 278, 86, [0, '#4a93c9'], [1, '#1f5f95'])).p('M278 44L296 34V78L278 86Z', '#143f63');
  p.e(237, 65, 15, 15, '#dfe6e9').e(237, 65, 11, 11, p.rad(233, 60, 15, 15, [0, '#7fb2d8'], [0.4, '#14191c'], [1, '#000000'])).e(233, 60, 3, 3, '#ffffff').e(264, 56, 4, 4, '#7ee07a');
  p.p('M228 86H246L262 146H208Z', p.lin(0, 86, 0, 146, [0, '#ffe08a', 0.65], [1, '#ffe08a', 0.08]));
});
