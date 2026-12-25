import type { JSX } from 'react';
import { blok, plane, teken, tint, vak, type Teken } from './teken';
import { appel, brood, melk } from './eten';
import { kijk, voor, zij, type Plek } from './ruimte';
import { stang, vel, wiel } from './bouw';

/** Things of every day with their real outline: a cut key, a phone that is on, a bike lock, a motor, a till. */

export const sleutel = teken('huissleutel', (p) => {
  p.grond(236, 420, 190, 20, 0.22);
  p.g('rotate(-34 240 240)', () => {
    // The blade: milled groove, teeth of different depth
    const blad = 'M196 212H424L446 226L452 238L438 250L426 262L414 250L402 262L390 256L378 268L364 254L350 266L336 256L322 270L306 256L292 262L280 254H196Z';
    p.p(blad, '#5d666c', { t: 'translate(3 6)' });
    p.v(blad, p.lin(0, 210, 0, 270, [0, '#f6f8f8'], [0.35, '#c5cdd1'], [0.7, '#9ea9af'], [1, '#737f86']), () => {
      p.p('M190 226H430L440 232H190Z', '#6c777e').l('M190 233H440', '#ffffff', 1.8, { o: 0.9 }).p('M190 240H420L412 245H190Z', '#8b969c');
    });
    const kop = 'M96 164C118 148 152 146 172 160C186 170 190 186 200 196C212 204 214 262 200 270C190 280 186 298 170 308C150 320 116 318 96 304C70 286 56 262 56 234C56 206 70 182 96 164Z';
    p.p(kop, '#4e575d', { t: 'translate(4 8)' });
    p.p(`${kop}M100 212A22 22 0 1 0 100 256A22 22 0 1 0 100 212Z`, p.lin(80, 150, 180, 320, [0, '#ffffff'], [0.3, '#d2d9dc'], [0.6, '#a5b0b6'], [0.8, '#c4ccd0'], [1, '#7c878d']));
    p.l('M104 176C122 164 146 162 160 172C174 184 180 198 190 206V262C180 270 174 286 158 296C142 304 118 302 104 292', '#717c83', 3, { o: 0.8 }).l('M106 179C124 167 146 165 158 175C172 187 178 201 187 209', '#ffffff', 2, { o: 0.9 });
    p.text(152, 243, 21, 'VLT', '#6b767d', { t: 'rotate(90 152 236)' });
    p.l('M78 234A22 22 0 0 1 100 212A22 22 0 0 1 122 234', '#4e575d', 4);
  });
  // Ring and a worn leather tag
  p.l('M118 318C84 300 60 326 70 356C80 384 116 388 130 364C138 348 134 328 118 318Z', '#6d777d', 11).l('M118 318C84 300 60 326 70 356C80 384 116 388 130 364C138 348 134 328 118 318Z', '#e3e8ea', 5, { t: 'translate(-1.5 -1.5)' });
  p.v('M92 372C104 362 118 362 128 370L170 414C176 424 168 446 156 456C142 466 122 466 112 458L76 404C74 392 82 380 92 372Z', p.lin(80, 370, 168, 460, [0, '#b8703a'], [0.5, '#8e4d22'], [1, '#5a2c10']), () => p.gloed(110, 396, 30, 16, '#e7aa74', 0.6, 'rotate(45 110 396)'));
  p.l('M96 382C106 374 114 374 121 379L158 418C162 426 156 438 149 444C138 452 126 452 119 447L87 402C86 394 90 387 96 382Z', '#e9c79a', 2.2, { dash: '6 5' }).e(108, 384, 7, 6, '#2c1608');
  p.l('M112 383C100 388 86 382 76 370', '#e3e8ea', 5);
});

const app = (p: Teken, x: number, y: number, c: string, d: string) => p.p(blok(x, y, 38, 38, 10), p.vol(c, x, y, x + 38, y + 38, 0.6)).p(d, '#ffffff', { t: `translate(${x + 19} ${y + 19})` });
export const telefoon = teken('smartphone', (p) => {
  p.grond(256, 440, 150, 20);
  const [w, h] = [216, 420];
  const v = plane([112, 38], [316, 20], [346, 420], [136, 452]);
  const a = (d: number): ((u: number, q: number) => [number, number]) => (u, q) => {
    const [x, y] = v(u / w, q / h);
    return [x + d, y - d * 0.12];
  };
  const om = vak((x, y) => [x, y], 0, 0, w, h, 34);
  for (let i = 6; i > 0; i--) p.op(a(i * 3.2), () => p.p(om, i === 6 ? '#39424a' : i % 2 ? '#7d8890' : '#a4afb6'));
  p.op(a(0), () => {
    p.p(om, p.lin(0, 0, w, h, [0, '#dfe5e8'], [0.5, '#8f9ba2'], [1, '#56626a']));
    p.p(vak((x, y) => [x, y], 3, 3, w - 3, h - 3, 31), '#0c1014');
    const scherm = vak((x, y) => [x, y], 10, 10, w - 10, h - 10, 25);
    p.v(scherm, p.lin(0, 10, 0, h, [0, '#17395e'], [0.45, '#3f7fae'], [0.72, '#e9a878'], [1, '#c9604f']), () => {
      // Hills at sunset as the background
      p.p('M0 300C40 268 80 270 116 292C150 268 186 262 216 280V420H0Z', '#7c3f55', { o: 0.75 }).p('M0 340C50 310 100 326 140 340C170 326 200 326 216 332V420H0Z', '#35263f', { o: 0.85 });
      p.text(108, 92, 52, '09:41', '#ffffff');
      p.p(blok(22, 136, 172, 52, 14), '#ffffff', { o: 0.88 }).p(blok(32, 146, 32, 32, 9), '#2f9e57').p('M40 156H56V167H48L42 172V167H40Z', '#ffffff');
      p.l('M76 155H124', '#1c242a', 6).l('M76 171H176', '#9aa6ad', 5);
      app(p, 22, 352, '#2f9e57', 'M-9 -9C-6 -13 -3 -8 -4 -5C-2 0 1 3 5 4C8 3 13 6 9 9C4 14 -13 0 -9 -9Z');
      app(p, 67, 352, '#2f78c0', 'M-11 -8H11V8H-11ZM-9 -6L0 2L9 -6Z');
      app(p, 112, 352, '#d9852a', 'M-11 -6H-5L-3 -10H3L5 -6H11V8H-11Z');
      app(p, 157, 352, '#7a4fa3', 'M-4 -10L9 -12V5A4 4 0 1 1 6 1V-6L-1 -5V8A4 4 0 1 1 -4 4Z');
      p.p('M0 0H120L20 420H0Z', '#ffffff', { o: 0.09 }).p('M150 0H190L90 420H50Z', '#ffffff', { o: 0.06 });
    });
    p.p(blok(80, 18, 56, 15, 7), '#05070a').e(124, 25.5, 4, 4, '#1c3350');
    p.p(blok(74, 402, 68, 4, 2), '#ffffff', { o: 0.9 });
  });
  p.l('M339 116L343 154M345 176L351 236', '#cfd6da', 5);
});

export const slot = teken('fietsslot', (p) => {
  p.grond(238, 432, 214, 24);
  const r: Plek = (x, y, z) => [x + y * 0.34, 440 - z - y * 0.12];
  // The chain goes through the wheel: behind the spokes and the tyre, and back over the front of them
  const ketting = (d: string) => p.l(d, '#101418', 32).l(d, '#30383f', 23, { t: 'translate(-2 -2)' }).l(d, '#75818a', 6, { t: 'translate(-5 -7)', o: 0.7 }).l(d, '#0c0f12', 32, { dash: '2.5 9', cap: 'butt', o: 0.55 });
  ketting('M262 236C300 206 366 214 398 262C416 292 412 328 396 356');
  p.l('M190 236L330 60M190 236L452 250', '#173f63', 24).l('M190 236L330 60M190 236L452 250', '#2f78c0', 16, { t: 'translate(-2 -2)' }).l('M190 236L330 60M190 236L452 250', '#9cc7ea', 4, { t: 'translate(-5 -5)', o: 0.8 });
  wiel(p, r, 184, 0, 206, 176, { spaken: 24, dik: 34, band: 24 });
  p.l('M212 236L340 66', '#173f63', 15).l('M212 236L340 66', '#3b86cf', 9, { t: 'translate(-1.5 -1.5)' });
  // Out between the spokes, over the rim and the tyre, down to the lock
  const voorlangs = 'M262 236C232 262 236 304 268 326C286 340 304 346 316 356';
  p.l(voorlangs, '#0a0d10', 34, { o: 0.32, t: 'translate(5 9)' });
  ketting(voorlangs);
  p.g('translate(26 6)', () => {
  const kast = 'M268 346C272 336 282 332 294 334L374 344C388 346 394 356 392 368L384 418C382 430 372 436 360 434L280 424C266 422 260 412 262 400Z';
  p.p(kast, '#7a5206', { t: 'translate(8 6)' }).v(kast, p.lin(270, 336, 380, 434, [0, '#ffe08a'], [0.3, '#f2bb2c'], [0.7, '#d3920f'], [1, '#935f05']), () => {
    p.p('M262 344L396 360V372L260 356Z', '#fff3c4', { o: 0.7 }).gloed(380, 420, 50, 50, '#5a3a02', 0.5);
  });
  p.e(328, 390, 17, 18, '#5c646a').e(327, 389, 14, 15, p.lin(314, 374, 340, 404, [0, '#f4f6f7'], [1, '#8f9ba2'])).p('M324 380H330V399H324Z', '#15191c');
  // Its key
  p.p('M325 388H331V424H325Z', '#aeb8bd').p('M312 424C312 414 344 414 345 426C347 444 340 456 328 456C316 456 311 442 312 424ZM328 438A6 6 0 1 0 328 450A6 6 0 1 0 328 438Z', p.lin(312, 416, 344, 456, [0, '#4a545c'], [1, '#14191d']));
  });
});

/** A round part whose axis runs along the engine, from `x0` to `x1`, its middle at (y, z): a pulley, a housing. `trap`: its size at each step. */
function rol(p: Teken, r: Plek, x0: number, x1: number, y: number, z: number, trap: number[], kleur: string): void {
  const n = 14;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * (trap.length - 1);
    const k = Math.min(trap.length - 2, Math.floor(t));
    const s = trap[k] + (trap[k + 1] - trap[k]) * (t - k);
    const m = voor(r, z, x0 + ((x1 - x0) * i) / n);
    p.op(m, () => p.e(y, 0, s, s, i === n ? p.lin(y - s, -s, y + s, s, [0, tint(kleur, 0.6)], [0.5, kleur], [1, tint(kleur, -0.45)]) : p.lin(y - s * 0.4, -s, y + s * 0.4, s, [0, tint(kleur, 0.35)], [0.35, tint(kleur, -0.05)], [1, tint(kleur, -0.62)])));
  }
}
export const motor = teken('motorblok', (p) => {
  p.grond(236, 398, 196, 24);
  const r = kijk(300, 150, 262, { hoek: 34, neer: 15 }, [40, 424, 414]);
  const kant = zij(r, 262);
  const kop = voor(r, 262, 300);
  // The oil pan: pressed steel, deeper at the back, with a flange and bolts
  p.op(voor(r, 262, 292), () => p.p('M14 196H136L128 236Q126 250 112 250H36Q24 250 22 236Z', p.lin(14, 200, 130, 250, [0, '#3a444b'], [1, '#161b1f'])));
  p.op(kant, () => {
    p.p('M8 200H292V212C284 216 280 222 276 230C274 236 268 238 260 238H176C166 238 162 244 158 252C156 258 150 260 142 260H34C24 260 20 256 18 248Z', p.lin(0, 200, 0, 262, [0, '#6b767e'], [0.3, '#4a555d'], [1, '#1f262b']));
    p.p('M22 214C60 218 120 218 160 214C152 228 150 244 138 248H36C28 240 24 226 22 214Z', '#8b979f', { o: 0.25 });
  });
  // The block: cast iron, waisted, with ribs that run out, core plugs and machined edges
  p.op(kop, () => p.p('M-10 96L-8 200H154L150 164C144 140 150 120 146 96Z', p.lin(0, 96, 150, 200, [0, '#8b969d'], [0.6, '#69757d'], [1, '#424d55'])));
  const blokD = 'M-2 96H302L298 118C292 130 292 146 298 160L302 200H-4L0 160C6 146 6 130 0 118Z';
  p.op(kant, () =>
    p.v(blokD, p.lin(0, 96, 0, 204, [0, '#c4cccf'], [0.25, '#a3aeb4'], [0.75, '#7f8b92'], [1, '#5c6870']), () => {
      for (const x of [38, 112, 186, 260]) {
        p.p(`M${x - 28} 100C${x - 24} 124 ${x - 24} 150 ${x - 30} 192H${x + 30}C${x + 24} 150 ${x + 24} 124 ${x + 28} 100Z`, p.lin(x - 30, 0, x + 30, 0, [0, '#e2e7e9', 0.55], [0.3, '#ffffff', 0.12], [1, '#38434a', 0.4]));
        p.e(x, 148, 17, 17, '#4c575e').e(x - 1, 147, 14.5, 14.5, p.lin(x - 14, 134, x + 14, 162, [0, '#7b878e'], [1, '#d3dadd'])).e(x - 1, 147, 9, 9, '#98a4aa');
      }
      p.gloed(150, 200, 190, 24, '#1f272c', 0.55);
      p.p('M0 184H300V190H0Z', '#d5dcdf', { o: 0.5 });
    }),
  );
  for (let i = 0; i < 9; i++) {
    const [x, y] = r(14 + i * 34, -2, 57);
    p.e(x, y, 4.6, 4.8, '#39434a').e(x - 0.8, y - 0.9, 3.4, 3.4, '#aab5bb');
  }
  // The head: aluminium, with the ports standing out
  p.op(kop, () => p.p('M2 56H148V96H2Z', p.lin(0, 56, 148, 96, [0, '#b7c0c5'], [1, '#737f87'])));
  p.op(kant, () => {
    p.p('M-1 58C60 54 240 54 301 58V94H-1Z', p.lin(0, 56, 0, 96, [0, '#f0f3f4'], [0.4, '#cdd5d8'], [1, '#929da4']));
    p.p('M-2 93H302V98H-2Z', '#39444b');
    p.l('M4 62H296', '#ffffff', 2, { o: 0.8 });
    for (const x of [34, 104, 174, 244]) p.p(`M${x - 24} 66Q${x} 60 ${x + 24} 66L${x + 20} 90Q${x} 94 ${x - 20} 90Z`, p.lin(x, 62, x, 92, [0, '#e7ecee'], [1, '#7f8b92'])).e(x - 19, 72, 3.6, 3.6, '#59656c').e(x + 19, 72, 3.6, 3.6, '#59656c');
  });
  // The rocker cover: rounded, wrinkle-red, with ribs along it and bolts
  const dekZij = 'M10 58C8 36 14 24 32 21H270C286 23 292 36 290 58Z';
  p.op(voor(r, 262, 291), () => p.p('M14 58C14 36 22 22 42 20H108C128 22 136 36 136 58Z', p.lin(14, 20, 136, 58, [0, '#b8322f'], [1, '#5f1015'])));
  // The rounded corners between its faces
  vel(p, r, [[24, 18, 240], [262, 14, 243], [288, 14, 218], [291, 34, 242], [291, 112, 242], [262, 60, 243], [20, 60, 243]], '#c23a36');
  vel(p, r, [[27, 17, 242], [276, 17, 242], [288, 112, 243], [22, 112, 243]], p.lin(...r(20, 110, 242), ...r(270, 30, 242), [0, '#ea7768'], [0.5, '#cc3d38'], [1, '#a72429']));
  p.op(zij(r, 262, 14), () =>
    p.v(dekZij, p.lin(0, 20, 0, 60, [0, '#dd5a50'], [0.35, '#bd2f2f'], [1, '#76141b']), () => {
      for (const y of [30, 38, 46]) p.l(`M24 ${y}H278`, '#5c0d13', 2.6, { o: 0.6 }).l(`M24 ${y + 2.4}H278`, '#f39a8c', 1.4, { o: 0.6 });
    }),
  );
  for (const x of [30, 110, 190, 268]) {
    const [a, b] = r(x, 12, 207);
    p.e(a, b, 5, 5, '#49070c').e(a - 0.8, b - 1, 3.6, 3.6, '#e4e9eb');
  }
  // Plug leads out of their wells, and the oil cap
  for (const x of [50, 110, 170, 230]) {
    const [a, b] = r(x, 70, 243);
    p.e(a, b, 13, 7, '#4b0b10');
    stang(p, r, [[x, 70, 240], [x + 1, 70, 256], [x + 3, 88, 266], [x + 6, 112, 252]], 9, '#20262b', 16);
  }
  stang(p, r, [[34, 114, 250], [262, 114, 250]], 17, '#2b333a');
  const [ox, oy] = r(268, 52, 243);
  p.p(`M${ox - 16} ${oy}V${oy - 10}H${ox + 16}V${oy}A16 9 0 0 1 ${ox - 16} ${oy}Z`, p.lin(ox - 16, 0, ox + 16, 0, [0, '#4d585f'], [0.3, '#252c31'], [1, '#0d1012'])).e(ox, oy - 10, 16, 9, '#39434a').p(`M${ox - 11} ${oy - 11}L${ox + 10} ${oy - 13}L${ox + 11} ${oy - 8}L${ox - 9} ${oy - 6}Z`, '#59656d');
  // The exhaust: four pipes that sweep together, with weld seams and heat colours
  for (const [x, naar] of [[244, 158], [34, 118], [104, 130], [174, 146]] as const) {
    stang(p, r, [[x, 0, 184], [x, -30, 180], [x + (naar - x) * 0.25, -42, 146], [naar, -42, 108], [naar + (138 - naar) * 0.7, -40, 78]], 21, '#a08a76', 30);
    const [a, b] = r(x, -8, 184);
    p.e(a, b, 14, 15, '#59493c').e(a - 1, b - 1, 10.5, 11.5, '#b8a694');
    const [c, d] = r(x + (naar - x) * 0.2, -42, 150);
    p.gloed(c, d, 16, 12, '#7a5a8a', 0.4).gloed(c, d + 14, 14, 10, '#c98a3c', 0.45);
  }
  stang(p, r, [[138, -40, 86], [138, -40, 62], [120, -34, 14]], 33, '#8f7b69', 16);
  stang(p, r, [[139, -40, 72], [137, -40, 64]], 37, '#6e5c4d');
  // The oil filter: a ribbed can that hangs out of the block
  const [fx, fy] = r(222, -14, 104);
  p.g(`translate(${Math.round(fx)} ${Math.round(fy)}) rotate(24)`, () => {
    p.p('M-20 -14H22C27 -14 30 -8 30 4V34C30 46 24 52 6 52S-26 46 -26 34V4C-26 -8 -24 -14 -20 -14Z', p.buis('#d9731f', -26, 0, 30, 0));
    for (const x of [-18, -10, -2, 6, 14, 22]) p.l(`M${x} 30V${50 - Math.abs(x - 2) * 0.25}`, '#7c380a', 2.4, { o: 0.65 });
    p.p('M-24 4C-10 9 14 9 29 4V16C14 21 -10 21 -25 16Z', '#ffffff', { o: 0.75 }).p('M-22 -14H25L27 -6H-25Z', '#3b454c');
  });
  // The front: timing cover, then the belt round three pulleys that stand well clear of it
  p.op(voor(r, 262, 303), () => p.p('M14 100C40 84 112 84 136 100L144 150C146 190 120 214 76 216C32 214 6 190 8 150Z', p.lin(10, 90, 140, 216, [0, '#e0e6e8'], [0.5, '#a2adb3'], [1, '#5d6971'])).l('M22 106C46 94 106 94 128 106L135 150C136 184 114 204 76 206C38 204 16 184 17 150Z', '#ffffff', 2, { o: 0.5 }));
  rol(p, r, 304, 326, 32, 150, [27, 27, 25], '#8c989f');
  rol(p, r, 304, 322, 118, 144, [22, 22, 20], '#8c989f');
  rol(p, r, 304, 322, 76, 62, [36, 36, 34], '#8c989f');
  const riem = 'M7 107C8 92 20 84 34 85L118 95C132 97 141 108 139 122L112 204C106 226 88 238 72 236C52 236 40 220 40 202Z';
  for (let i = 0; i < 7; i++) p.op(voor(r, 262, 324 + i * 2.4), () => p.l(riem, i === 6 ? '#3b444a' : i % 2 ? '#0e1215' : '#1f262b', i === 6 ? 5 : 7));
  const schijf = (y: number, z: number, s: number, gaten: number) => {
    rol(p, r, 326, 343, y, z, [s, s, s * 0.94, s * 0.6], '#9aa6ad');
    p.op(voor(r, z, 339), () => {
      p.e(y, 0, s * 0.9, s * 0.9, p.lin(y - s, -s, y + s, s, [0, '#56626a'], [1, '#c5cdd1'])).e(y, 0, s * 0.72, s * 0.72, p.lin(y - s, -s, y + s, s, [0, '#e9eef0'], [0.5, '#a3aeb4'], [1, '#6c7880']));
      for (let i = 0; i < gaten; i++) p.e(y + Math.cos((i * 2 * Math.PI) / gaten + 0.4) * s * 0.47, Math.sin((i * 2 * Math.PI) / gaten + 0.4) * s * 0.47, s * 0.13, s * 0.13, '#2a3238');
    });
    rol(p, r, 339, 352, y, z, [s * 0.24, s * 0.24, s * 0.18], '#b9c3c8');
  };
  schijf(76, 62, 33, 6);
  schijf(32, 150, 25, 5);
  schijf(118, 144, 20, 5);
});

const los = (draw: () => JSX.Element, t: string) => (
  <g transform={t}>
    <g transform="scale(4)">{draw()}</g>
  </g>
);
export const kassa = teken('kassapunt', (p) => {
  // The checkout of a supermarket: the belt with the shopping, the scanner, the screen, the card reader
  p.grond(240, 446, 226, 24);
  const r = kijk(420, 170, 170, { hoek: 28, neer: 24 }, [12, 468, 448]);
  const H = 170;
  const vlak = (x0: number, x1: number, y0: number, y1: number, z: number, c: string) => vel(p, r, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], c);
  // The counter: wood panels with a steel kick plate and a bumper
  vel(p, r, [[0, 0, H], [420, 0, H], [420, 0, 0], [0, 0, 0]], p.lin(...r(0, 0, H), ...r(420, 0, 0), [0, '#e9eef0'], [0.6, '#cdd6da'], [1, '#aab6bc']));
  vel(p, r, [[420, 0, H], [420, 170, H], [420, 170, 0], [420, 0, 0]], p.lin(...r(420, 0, H), ...r(420, 170, 0), [0, '#93a1a9'], [1, '#62717a']));
  p.op(zij(r, H), () => {
    p.p(blok(0, 26, 420, 92), p.lin(0, 26, 0, 118, [0, '#c98f55'], [1, '#a8713c']));
    p.l('M0 46C120 40 260 54 420 44M0 72C160 80 280 64 420 74M0 98C120 92 300 104 420 96', '#8a5828', 1.6, { o: 0.5 });
    for (const x of [140, 280]) p.l(`M${x} 26V118`, '#7a4c20', 2.4);
    p.p(blok(0, 118, 420, 9), '#3b464d').p(blok(0, 150, 420, 20), '#59666e').l('M0 28H420', '#f3dcbc', 2, { o: 0.7 });
  });
  p.op(voor(r, H, 420), () => p.p(blok(0, 26, 170, 92), '#855527').p(blok(0, 118, 170, 9), '#2c353a').p(blok(0, 150, 170, 20), '#404b52'));
  vlak(0, 420, 0, 170, H, p.lin(...r(0, 170, H), ...r(420, 0, H), [0, '#f7f9fa'], [1, '#c4ced3']));
  // The belt, with its steel edges and the end where it goes down
  vlak(6, 244, 18, 128, H, '#8e9aa1');
  vlak(10, 236, 26, 120, H, p.lin(...r(10, 120, H), ...r(236, 26, H), [0, '#3f494f'], [1, '#1c2226']));
  for (let x = 28; x < 236; x += 20) stang(p, r, [[x, 28, H], [x, 118, H]], 1.6, '#4c575e');
  // The scanner: a dark glass plate in steel, with its red light
  vlak(254, 322, 24, 122, H, p.lin(...r(254, 122, H), ...r(322, 24, H), [0, '#e2e8ea'], [1, '#97a4ab']));
  vlak(263, 313, 36, 110, H, '#15191d');
  vel(p, r, [[266, 40, H], [288, 40, H], [276, 106, H], [266, 106, H]], '#5d7280', 0.55);
  stang(p, r, [[270, 73, H], [306, 73, H]], 4, '#e0322c');
  stang(p, r, [[288, 46, H], [288, 100, H]], 3, '#e0322c');
  // Shopping on the belt
  const zet = (draw: () => JSX.Element, x: number, y: number, k: number) => {
    const [a, b] = r(x, y, H);
    p.gloed(a, b, 70 * k * 2.2, 26 * k * 2.2, '#000000', 0.5);
    p.los(los(draw, `translate(${Math.round(a - 240 * k)} ${Math.round(b - 408 * k)}) scale(${k})`));
  };
  zet(melk, 46, 92, 0.3);
  zet(brood, 128, 84, 0.28);
  zet(appel, 196, 66, 0.15);
  zet(appel, 216, 88, 0.15);
  // The screen on its arm, turned to the cashier's side
  stang(p, r, [[356, 146, H], [356, 146, H + 66]], 13, '#59656d');
  const [sx, sy] = r(356, 140, H + 64);
  const m = plane([sx - 74, sy - 108], [sx + 62, sy - 92], [sx + 58, sy + 4], [sx - 70, sy - 2]);
  const naast = (d: number) => (u: number, q: number): [number, number] => [m(u / 260, q / 190)[0] + d, m(u / 260, q / 190)[1] + d * 0.2];
  const om = blok(0, 0, 260, 190, 14);
  for (const d of [9, 6, 3]) p.op(naast(d), () => p.p(om, d === 9 ? '#12171a' : '#3a454c'));
  p.op(naast(0), () => {
    p.p(om, '#1c2328').p(blok(11, 11, 238, 168, 4), '#f1f5f6').p(blok(11, 11, 238, 28, 4), '#2b6a9e');
    ['#e59a3c', '#d65a4a', '#5aa35a', '#4a8fc4', '#b07cc0', '#d8b43a'].forEach((c, i) => p.p(blok(20 + (i % 2) * 46, 48 + Math.floor(i / 2) * 43, 40, 37, 6), p.vol(c, 0, 48 + Math.floor(i / 2) * 43, 0, 85 + Math.floor(i / 2) * 43, 0.4)));
    p.l('M126 58H190M126 78H178M126 98H186M218 58H238M218 78H238M218 98H238', '#8a979e', 6);
    p.text(182, 142, 34, '8,95', '#1c242a').p(blok(124, 150, 116, 23, 5), '#2f9152');
    p.p('M11 11H120L70 179H11Z', '#ffffff', { o: 0.14 });
  });
  // The receipt out of its printer
  const doos = (x0: number, x1: number, y0: number, y1: number, h: number) => {
    vel(p, r, [[x0, y0, H + h], [x1, y0, H + h], [x1, y0, H], [x0, y0, H]], p.lin(...r(x0, y0, H + h), ...r(x0, y0, H), [0, '#525e66'], [1, '#262e33']));
    vel(p, r, [[x1, y0, H + h], [x1, y1, H + h], [x1, y1, H], [x1, y0, H]], '#1a2024');
    vlak(x0, x1, y0, y1, H + h, '#6b7780');
  };
  doos(376, 414, 78, 130, 32);
  const [bx, by] = r(395, 104, H + 32);
  p.v(`M${bx - 14} ${by}C${bx - 16} ${by - 24} ${bx - 13} ${by - 42} ${bx - 4} ${by - 54}L${bx + 24} ${by - 50}C${bx + 14} ${by - 38} ${bx + 13} ${by - 22} ${bx + 14} ${by + 3}Z`, p.lin(0, by - 54, 0, by, [0, '#cfd8dc'], [0.3, '#ffffff'], [1, '#e3e9eb']), () => {
    for (let i = 0; i < 4; i++) p.l(`M${bx - 9} ${by - 8 - i * 9}L${bx + 7} ${by - 7 - i * 9}`, '#7c8a92', 2);
  });
  // The card reader on its stand
  stang(p, r, [[360, 26, H], [360, 26, H + 20]], 9, '#59656d');
  const [kx, ky] = r(360, 26, H + 20);
  p.g(`translate(${Math.round(kx - 22)} ${Math.round(ky - 50)}) rotate(8) scale(.62)`, () => {
    p.p(blok(5, 6, 74, 104, 12), '#0f1417').p(blok(0, 0, 74, 104, 12), p.lin(0, 0, 74, 104, [0, '#66737c'], [1, '#232b31'])).p(blok(9, 9, 56, 32, 4), '#bfe0c6').l('M18 26L30 34L54 16', '#2f9152', 6);
    for (let i = 0; i < 12; i++) p.p(blok(10 + (i % 3) * 19, 48 + Math.floor(i / 3) * 13, 16, 9.5, 3), i === 9 ? '#d0443c' : i === 11 ? '#3c9a55' : '#dfe5e8');
  });
});
