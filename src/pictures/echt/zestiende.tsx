import { Film } from '../film';
import { zacht } from '../gang';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Stop, type Teken } from './teken';

/** Things of the twelfth group of the weaker pictures (26 December 2026). */

const STAAL: Stop[] = [[0, '#7b8a93'], [0.3, '#f6f8f9'], [0.65, '#aab6bc'], [1, '#59656c']];
const RVS: Stop[] = [[0, '#f4f7f8'], [0.45, '#c3cdd2'], [1, '#8b99a1']];

/** The outline of four places in the room, as a path. */
const vier = (...q: [number, number][]) => `M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;

/** A closed box standing in the room at (x, y, z): the near side, the front (right) and the top. */
function kist(p: Teken, r: Plek, [x, y, z]: number[], [l, b, h]: number[], hex: string): void {
  p.p(vier(r(x, y, z), r(x + l, y, z), r(x + l, y, z + h), r(x, y, z + h)), tint(hex, 0.06));
  p.p(vier(r(x + l, y, z), r(x + l, y + b, z), r(x + l, y + b, z + h), r(x + l, y, z + h)), tint(hex, -0.3));
  p.p(vier(r(x, y, z + h), r(x + l, y, z + h), r(x + l, y + b, z + h), r(x, y + b, z + h)), tint(hex, 0.36));
}

/** A road that is closed by a barrier, and the way round it: a side road past the trees, with the yellow sign that points there. */
export const omleiding = teken('omleiding', (p) => {
  const kader = blok(12, 40, 456, 404, 22);
  p.v(kader, p.lin(0, 40, 0, 444, [0, '#9ed3ee'], [0.3, '#e4f4fa'], [0.31, '#a8cf74'], [1, '#5f9a3c']), () => {
    p.p('M12 168C80 146 130 158 190 152S330 146 380 156S440 152 468 158V182H12Z', '#6f9f62');
    // The road ahead, and the side road that turns off to the right and comes back to it far away
    const asfalt = p.lin(0, 170, 0, 444, [0, '#8a959b'], [1, '#4b565e']);
    p.p('M186 176H222L330 444H34Z', asfalt);
    p.p('M262 350C330 338 420 330 420 278C420 232 330 214 220 200L222 188C350 194 462 222 462 284C462 372 372 396 300 408Z', p.lin(220, 188, 420, 400, [0, '#929da3'], [1, '#56626a']));
    p.l('M186 176L34 444M222 176L236 210M286 336L330 444', '#eef2f4', 4, { o: 0.85 });
    p.p('M202 190H206L207 206H201ZM200 222H208L209 244H198ZM196 372H213L216 416H192Z', '#ffffff', { o: 0.9 });
    // The arrow that lies on the way round
    p.p('M214 420C196 380 236 372 270 368C350 358 436 344 436 282C436 244 372 222 290 209L292 220L244 196L298 188L296 199C388 212 454 236 454 284C454 358 372 382 290 390C256 394 250 398 256 420Z', p.lin(250, 190, 330, 420, [0, '#3f9fe0'], [1, '#155fa0']));
    for (const [x, y, s] of [[330, 288, 1], [374, 300, 0.8], [76, 226, 0.9], [36, 250, 1.15]]) p.g(`translate(${x} ${y}) scale(${s})`, () => {
      p.e(4, 2, 34, 7, '#2f5a22', { o: 0.5 }).p('M-5 0C-4 -16 -4 -26 -6 -40H7C5 -26 5 -14 6 0Z', '#6b4a2a').p('M-8 -30C-32 -28 -40 -48 -28 -62C-34 -82 -14 -96 0 -90C12 -102 36 -92 34 -74C48 -64 42 -42 28 -42C22 -30 6 -28 -8 -30Z', p.rad(-12, -78, 60, 64, [0, '#93c864'], [1, '#2f6a2c']));
    });
  });
  // The barrier over the road
  p.e(168, 330, 148, 9, '#000000', { o: 0.3 });
  for (const x of [66, 256]) p.p(`M${x} 240H${x + 12}V322H${x}Z`, p.lin(x, 0, x + 12, 0, ...STAAL)).p(`M${x - 22} 330L${x - 14} 316H${x + 26}L${x + 34} 330Z`, '#39434b');
  for (const y of [236, 278]) {
    p.p(`M40 ${y}L46 ${y - 5}H300L294 ${y}Z`, '#ffffff').p(`M294 ${y}L300 ${y - 5}V${y + 23}L294 ${y + 28}Z`, '#a3a9ad');
    p.v(blok(40, y, 254, 28), p.lin(0, y, 0, y + 28, [0, '#ffffff'], [1, '#d3dade']), () => { for (let x = 30; x < 310; x += 56) p.p(`M${x + 16} ${y}H${x + 44}L${x + 28} ${y + 28}H${x}Z`, p.lin(0, y, 0, y + 28, [0, '#ee4438'], [1, '#b3221a'])); });
  }
  for (const x of [72, 262]) p.e(x, 226, 13, 13, p.rad(x - 4, 221, 16, 16, [0, '#fff0c0'], [0.5, '#ffb52e'], [1, '#c9700a'])).p(blok(x - 8, 234, 16, 7, 2), '#39434b');
  // The yellow sign with its black arrow, on a post
  p.p(blok(318, 80, 11, 262), p.lin(318, 0, 329, 0, ...STAAL)).p('M262 76L392 66V136L262 146Z', '#7a5a08', { t: 'translate(5 4)' }).p('M262 76L392 66V136L262 146Z', p.lin(262, 70, 392, 146, [0, '#ffd84a'], [1, '#eeb011'])).l('M268 82L386 73V130L268 139Z', '#1b2125', 3).p('M282 104L344 99V86L376 104L344 126V113L282 118Z', '#1b2125');
});

/** A bay of a greenhouse: the glass, the steel, the plants in their gutters. The screen cloth comes over it (`kasdoek`). */
const kas = kijk(300, 190, 210, { hoek: 24, neer: 6, ver: 900 }, [26, 454, 420]);
export const kasruimte = teken('kasruimte', (p) => {
  const [L, B, G, N] = [300, 190, 138, 210];
  const nok = (x: number, y: number) => kas(x, y, x === L / 2 ? N : G);
  p.grond(240, 420, 226, 14, 0.3);
  p.p(vier(kas(0, 0, 0), kas(L, 0, 0), kas(L, B, 0), kas(0, B, 0)), p.lin(0, 340, 0, 420, [0, '#c9c1ae'], [1, '#e6dfce']));
  const glas = (d: string, o: number) => p.p(d, p.lin(40, 60, 420, 400, [0, '#c5e8f7'], [0.5, '#e9f7fc'], [1, '#8cc6e2']), { o });
  glas(vier(kas(0, B, 0), kas(L, B, 0), kas(L, B, G), kas(0, B, G)), 0.75);
  glas(`M${[kas(0, B, G), nok(L / 2, B), kas(L, B, G)].map((q) => q.join(' ')).join('L')}Z`, 0.8);
  glas(vier(kas(0, 0, 0), kas(0, B, 0), kas(0, B, G), kas(0, 0, G)), 0.6);
  glas(vier(kas(0, 0, G), kas(0, B, G), nok(L / 2, B), nok(L / 2, 0)), 0.8);
  glas(vier(kas(L, 0, G), kas(L, B, G), nok(L / 2, B), nok(L / 2, 0)), 0.62);
  const lijn = (a: [number, number], b: [number, number], w: number) => { p.l(`M${a.join(' ')}L${b.join(' ')}`, '#77858f', w).l(`M${a[0] - 1} ${a[1] - 1}L${b[0] - 1} ${b[1] - 1}`, '#eef3f5', w * 0.4); };
  for (const x of [60, 120, 180, 240]) lijn(kas(x, B, 0), kas(x, B, G), 2.4);
  for (const y of [48, 96, 144]) { lijn(kas(0, y, 0), kas(0, y, G), 2.4); lijn(kas(0, y, G), nok(L / 2, y), 2.6); lijn(kas(L, y, G), nok(L / 2, y), 2.6); }
  for (const y of [B, 0]) { lijn(kas(0, y, 0), kas(0, y, G), y ? 5 : 8); lijn(kas(L, y, 0), kas(L, y, G), y ? 5 : 8); lijn(kas(0, y, G), nok(L / 2, y), y ? 5 : 8); lijn(nok(L / 2, y), kas(L, y, G), y ? 5 : 8); }
  for (const [x, z] of [[0, G], [L / 2, N], [L, G]]) lijn(kas(x, 0, z), kas(x, B, z), 7);
  // The rows of plants, each in its white gutter
  for (const x of [250, 180, 110, 40]) for (let y = 160; y >= 10; y -= 37) {
    const [a, b] = kas(x, y, 14), s = (kas(x + 20, y, 0)[0] - kas(x, y, 0)[0]) / 26;
    p.g(`translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(${s.toFixed(2)})`, () => {
      p.p('M-15 2H15L11 20H-11Z', p.lin(-15, 0, 15, 0, [0, '#c86c48'], [0.4, '#e59a76'], [1, '#8a4530']));
      for (const [d, k] of [['M0 4C-6 -14 -24 -20 -32 -16C-28 -2 -14 4 0 4Z', '#4f9a3c'], ['M0 4C6 -14 24 -22 34 -18C28 -2 14 4 0 4Z', '#3c8230'], ['M0 2C-14 -14 -18 -36 -8 -46C4 -34 6 -14 0 2Z', '#79bb50'], ['M0 2C2 -14 14 -32 24 -34C24 -18 12 -4 0 2Z', '#5fa845']]) p.p(d, k);
      p.l('M0 2C-8 -4 -18 -10 -26 -13M0 2C8 -6 18 -12 28 -15', '#cfe8a8', 1.6, { o: 0.7 });
    });
  }
});
/** The silver cloth under the roof, drawn from its folds at the left. */
export const kasdoek = teken('kasdoek', (p) => {
  const [B, z] = [190, 134];
  p.p(vier(kas(4, 0, z), kas(196, 0, z), kas(196, B, z), kas(4, B, z)), p.lin(60, 180, 300, 260, [0, '#8b99a1'], [0.5, '#c9d3d8'], [1, '#aab6bc']), { o: 0.95 });
  for (const x of [40, 80, 120, 160]) p.l(`M${kas(x, 0, z).join(' ')}L${kas(x, B, z).join(' ')}`, '#6b777f', 2, { o: 0.6 });
  const rand = Array.from({ length: 7 }, (_, i) => kas(4 + i * 32, 0, z - (i % 2 ? 13 : 9)));
  p.p(`M${kas(4, 0, z + 3).join(' ')}L${kas(196, 0, z + 3).join(' ')}L${[...rand].reverse().map((q) => q.join(' ')).join('L')}Z`, p.lin(0, 200, 0, 250, [0, '#ffffff'], [1, '#aab6bc']));
});
/** The folds that stay at the left post. */
export const kasplooien = teken('kasplooien', (p) => {
  for (let i = 0; i < 5; i++) { const [a, b] = kas(4 + i * 7, 0, 138); p.p(`M${a} ${b}H${a + 11}V${b + 44}C${a + 8} ${b + 50} ${a + 3} ${b + 50} ${a} ${b + 44}Z`, p.lin(a, 0, a + 11, 0, [0, '#ffffff'], [0.5, '#c3cdd2'], [1, '#77858f'])); }
});

/** Rubber boots, one behind the other, deep in the mud of a wet path, with the prints of the soles behind them. */
export const modderpad = teken('modderpad', (p) => {
  p.grond(240, 420, 222, 20, 0.34);
  p.p('M18 392C10 352 70 330 128 326C176 308 300 304 350 320C424 324 474 352 462 390C452 432 356 440 296 436C220 448 160 440 118 434C64 432 26 424 18 392Z', p.lin(0, 310, 0, 440, [0, '#a07649'], [0.4, '#7a5430'], [1, '#4a2f18']));
  p.p('M40 384C48 358 104 344 150 342C206 326 300 324 344 336C404 340 444 360 436 386C420 412 340 420 288 418C214 426 160 422 124 418C74 414 40 408 40 384Z', p.lin(0, 330, 0, 420, [0, '#6b4727'], [1, '#8a6238']));
  // Rain water in the hollows, and prints of a sole
  p.p('M300 392C314 380 372 376 398 384C412 392 384 404 350 406C322 408 296 404 300 392Z', p.lin(0, 378, 0, 408, [0, '#dff1f8'], [1, '#7d9aa8']), { o: 0.85 }).l('M318 390C338 384 362 384 380 388', '#ffffff', 3, { o: 0.8 });
  for (const [x, y, s] of [[92, 378, 1], [390, 350, 0.72]]) p.g(`translate(${x} ${y}) scale(${s})`, () => { p.p('M-44 4C-44 -8 -28 -12 -14 -8C4 -14 38 -12 44 0C48 10 24 14 2 12C-12 16 -42 16 -44 4Z', '#3a2411').l('M-32 -2L-28 8M-20 -4L-16 9M4 -7L8 7M16 -7L20 6M28 -5L31 5', '#8a6238', 3.5); });
  const laars = (x: number, y: number, s: number, d: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
    const vorm = 'M-52 -268C-20 -280 32 -280 56 -266C58 -200 50 -150 54 -106C60 -78 92 -70 122 -52C146 -36 146 -8 140 8H-50C-60 -40 -44 -90 -46 -140C-46 -190 -56 -230 -52 -268Z';
    p.v(vorm, p.lin(-54, 0, 130, 0, [0, tint('#2f7a3c', -0.35 + d)], [0.22, tint('#5cb063', d)], [0.45, tint('#2f8a42', d)], [1, tint('#17512a', d)]), () => {
      p.p('M-52 -268C-20 -254 32 -254 56 -266V-232C30 -222 -22 -222 -54 -234Z', p.lin(-54, 0, 56, 0, [0, '#c99a2e'], [0.3, '#ffe28a'], [1, '#a9780f']));
      p.l('M-44 -128C-24 -118 20 -116 50 -128M-46 -104C-20 -92 30 -92 58 -100', '#0f3c1e', 4, { o: 0.45 }).l('M-28 -216C-34 -170 -26 -120 -32 -60', '#c9f0c0', 9, { o: 0.5 });
      // The mud, caked on and running down
      p.p('M-70 20V-62C-50 -78 -44 -50 -30 -56C-20 -84 -4 -92 2 -66C10 -50 26 -58 36 -72C48 -80 58 -56 74 -52C92 -56 104 -40 122 -40C140 -36 150 -20 152 20Z', p.lin(0, -90, 0, 10, [0, '#8a6238'], [1, '#553619']));
      p.p('M8 -128C18 -140 34 -132 32 -118C34 -104 30 -92 24 -92C18 -94 20 -106 14 -108C4 -110 0 -120 8 -128ZM-36 -176C-28 -184 -18 -176 -20 -166C-22 -154 -26 -148 -30 -152C-36 -158 -42 -168 -36 -176Z', '#7a5430').l('M-22 -46C-14 -54 -8 -60 -4 -66M44 -44C58 -40 72 -34 88 -32', '#c9a26e', 3.5, { o: 0.8 });
    });
    p.e(2, -268, 54, 11, '#12351c').e(2, -267, 44, 7, '#07170c');
    p.p('M-78 6C-70 -14 -44 -18 -30 -10C-4 -18 40 -14 70 -16C110 -20 160 -10 166 4C160 20 100 24 44 22C-4 28 -76 24 -78 6Z', p.lin(0, -18, 0, 24, [0, '#a07649'], [1, '#6b4727']));
  });
  laars(168, 352, 0.92, -0.14); laars(226, 386, 1.02, 0);
  for (const [x, y, s] of [[70, 300, 9], [96, 262, 6], [388, 292, 8], [420, 250, 5], [404, 318, 6]]) p.p('M-9 2C-10 -6 -2 -10 4 -7C11 -5 10 4 5 8C-1 11 -8 9 -9 2Z', '#7a5430', { t: `translate(${x} ${y}) scale(${s / 8})` });
});

/** A flat lorry bed full of boxes on pallets, tied down, seen from the front corner. */
export const vrachtLading = teken('vracht-lading', (p) => {
  const r = kijk(470, 150, 270, { hoek: 30, neer: 11, ver: 1300 }, [14, 466, 424]);
  p.p(vier(r(-6, -6, 0), r(476, -6, 0), r(476, 150, 0), r(-6, 150, 0)), p.lin(0, 330, 0, 424, [0, '#000000', 0.04], [1, '#000000', 0.16])); p.grond(240, 396, 236, 36, 0.34);
  const wiel = (x: number, y: number) => { const [a, b] = r(x, y, 34); const s = (r(x + 20, y, 34)[0] - a) / 20; p.e(a + 9, b, 34 * s, 38 * s, '#0c1012').e(a, b, 34 * s, 38 * s, p.rad(a - 8, b - 10, 44, 48, [0, '#59656c'], [1, '#14191c'])).e(a, b, 19 * s, 22 * s, p.lin(a - 14, b - 18, a + 14, b + 18, [0, '#ffffff'], [0.5, '#aab6bc'], [1, '#59656c'])).e(a, b, 7 * s, 8 * s, '#39434b'); for (let i = 0; i < 8; i++) p.e(a + Math.cos(i * 0.785) * 12.5 * s, b + Math.sin(i * 0.785) * 14.5 * s, 1.8, 2, '#2b3338'); };
  p.p(vier(r(20, 40, 40), r(450, 40, 40), r(450, 40, 72), r(20, 40, 72)), '#1b2125'); for (const x of [86, 160, 380]) wiel(x, 118);
  kist(p, r, [0, 0, 70], [470, 150, 16], '#8b5c34');
  p.p(vier(r(0, 0, 70), r(470, 0, 70), r(470, 0, 80), r(0, 0, 80)), p.lin(0, 300, 0, 380, [0, '#e3483b'], [1, '#9c1c15'])); for (let x = 20; x < 460; x += 72) p.p(vier(r(x, 0, 72.5), r(x + 26, 0, 72.5), r(x + 26, 0, 77.5), r(x, 0, 77.5)), '#ffc93c');
  for (const x of [86, 160, 380]) wiel(x, 4);
  const doos = (x: number, y: number, z: number, l: number, b: number, h: number, k: number) => {
    kist(p, r, [x, y, z], [l, b, h], tint('#cf9a5c', k));
    p.op(zij(r, z + h, y), () => p.p(blok(x + l / 2 - 5, 0, 10, 13), '#efe0c2', { o: 0.9 }).p(blok(x + 7, h - 16, 18, 10), '#ffffff', { o: 0.85 }));
    p.op(bovenop(r, z + h), () => p.p(blok(x + l / 2 - 5, y, 10, b), '#f3e6cc', { o: 0.75 }));
  };
  const pallet = (x: number, l: number) => { for (const u of [0, l / 2 - 8, l - 16]) kist(p, r, [x + u, 12, 86], [16, 126, 10], '#a8743f'); kist(p, r, [x, 12, 96], [l, 126, 5], '#c9975a'); };
  // The headboard at the front end, behind the load
  pallet(14, 200); pallet(236, 200);
  for (const [x0, rijen] of [[14, 2], [236, 2]]) for (let k = 0; k < rijen; k++) for (const y of [76, 14]) for (const x of [0, 101]) doos(x0 + x, y, 101 + k * 62, 98, 60, 60, (k + x / 101 + (y > 20 ? 1 : 0)) % 2 ? -0.05 : 0.04);
  doos(64, 40, 225, 104, 70, 48, 0.08);
  kist(p, r, [452, 0, 86], [14, 150, 160], '#8b99a1');
  // The straps over it
  for (const x of [112, 334]) { const t = x < 200 ? 273 : 225; const y0 = x < 200 ? 40 : 14; p.p(vier(r(x, 0, 80), r(x + 9, 0, 80), r(x + 9, y0, t + 1), r(x, y0, t + 1)), p.lin(0, 100, 0, 360, [0, '#ff9a42'], [1, '#c65a0c'])).p(vier(r(x, y0, t + 1), r(x + 9, y0, t + 1), r(x + 9, y0 + (x < 200 ? 70 : 124), t + 1), r(x, y0 + (x < 200 ? 70 : 124), t + 1)), '#ffb877'); }
});

/** The dish room: the steel hood machine, a blue rack of plates going in, a shower hose and tiles behind it. */
export const spoelruimte = teken('spoelruimte', (p) => {
  const kader = blok(10, 72, 460, 370, 18);
  p.v(kader, p.lin(10, 72, 470, 400, [0, '#eef4f6'], [1, '#c6d5db']), () => {
    for (let y = 72; y < 380; y += 34) p.l(`M10 ${y}H470`, '#ffffff', 3).l(`M10 ${y + 2}H470`, '#a9bcc4', 1.4);
    for (let y = 72, i = 0; y < 380; y += 34, i++) for (let x = i % 2 ? 40 : 10; x < 470; x += 60) p.l(`M${x} ${y}V${y + 34}`, '#ffffff', 3).l(`M${x + 2} ${y}V${y + 34}`, '#a9bcc4', 1.4);
    p.p('M10 392H470V442H10Z', p.lin(0, 392, 0, 442, [0, '#a3795a'], [1, '#c79a76'])); for (let x = -60; x < 540; x += 62) p.l(`M${240 + (x - 240) * 0.9} 392L${x} 442`, '#e9d2bc', 2.4);
  });
  // The machine: its cabinet, the wash room in the middle and the hood lifted on two arms
  const kast = (x: number, y: number, w: number, h: number, d: number) => { p.p(`M${x + w} ${y}L${x + w + d} ${y - d * 0.6}V${y + h - d * 0.6}L${x + w} ${y + h}Z`, p.lin(x + w, 0, x + w + d, 0, [0, '#77858f'], [1, '#59656c'])).p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, ...RVS)); };
  p.e(250, 428, 216, 12, '#000000', { o: 0.32 });
  kast(236, 306, 168, 118, 40); p.p('M236 306L276 282H444L404 306Z', '#eef2f4');
  p.p(blok(250, 324, 140, 76, 4), 'none', { stroke: '#8b99a1', sw: 2.4 }).p(blok(290, 332, 60, 9, 4), '#59656c').p(blok(258, 408, 40, 8, 3), '#2b3338').e(376, 412, 6, 6, '#4fb35a').e(358, 412, 6, 6, '#d8352a');
  p.p('M262 164H430V290H262Z', p.lin(262, 0, 430, 0, [0, '#2b3338'], [1, '#59656c'])).p('M262 164H278V292H262ZM420 164H434V286H420Z', p.lin(262, 0, 278, 0, ...STAAL));
  p.l('M300 176V268M332 176V268M364 176V268M396 176V268', '#a5dcf6', 2.4, { o: 0.6, dash: '6 9' });
  p.p('M404 88L444 62V168L404 192Z', p.lin(404, 0, 444, 0, [0, '#8b99a1'], [1, '#59656c'])).p('M236 92L270 62H444L404 90Z', '#ffffff').p('M236 98C236 92 240 88 246 88H404V192H236Z', p.lin(236, 88, 404, 192, ...RVS)).l('M250 104V178', '#ffffff', 5, { o: 0.8 });
  p.l('M252 196V214H388V196', '#39434b', 8).l('M252 194V212H388V194', '#dfe6e9', 3);
  // The steel table on the left, with its legs, and the rack on it
  p.p('M22 306L58 282H278L236 306Z', p.lin(22, 0, 270, 0, [0, '#ffffff'], [1, '#c3cdd2'])).p('M22 306H236V322H22Z', p.lin(0, 306, 0, 322, [0, '#dfe6e9'], [1, '#77858f'])); for (const x of [32, 212]) p.p(blok(x, 322, 12, 100), p.lin(x, 0, x + 12, 0, ...STAAL)); p.l('M38 392H220', '#8b99a1', 7);
  const bord = (x: number) => p.e(x + 7, 226, 20, 50, '#8fa0a8').e(x, 226, 20, 50, p.lin(x - 20, 180, x + 20, 270, [0, '#ffffff'], [1, '#d5dfe4'])).e(x - 1, 226, 12, 33, 'none', { stroke: '#9fb4be', sw: 2.4 }).p(`M${x - 14} 200C${x - 10} 184 ${x - 4} 180 ${x} 180C${x - 6} 190 ${x - 10} 200 ${x - 11} 214Z`, '#ffffff');
  p.p('M70 250L98 234H298L268 250Z', '#1d5d92'); for (const x of [96, 128, 160, 192, 224, 256]) bord(x);
  p.p('M268 250L298 234V284L268 302Z', '#1a4f7c').p('M66 250H268V302H66Z', p.lin(0, 250, 0, 302, [0, '#4aa3de'], [1, '#1f6aa6'])); for (let x = 76; x < 256; x += 32) p.p(blok(x, 264, 22, 12, 3), '#123a5c').p(blok(x, 283, 22, 10, 3), '#123a5c'); p.l('M68 254H266', '#a5dcf6', 3);
});

/** The club of the village: the canteen with its terrace, the field in front of it with a goal and a ball. */
export const sportveld = teken('sportveld', (p) => {
  p.v(blok(12, 44, 456, 396, 20), p.lin(0, 44, 0, 440, [0, '#8fcdf0'], [0.36, '#e4f4fa'], [0.37, '#86bf56'], [1, '#4b8f37']), () => {
    p.p('M12 196C60 170 110 186 150 178S260 168 310 178S420 164 468 180V206H12Z', '#5c8f58');
    for (const [x, y, z, q] of [[206, 236, 300, 268], [340, 392, 700, 460]]) p.p(`M-80 ${x}H560V${y}H-80Z`, '#a2d36c', { o: 0.35 }).p(`M-80 ${z}H560V${q}H-80Z`, '#a2d36c', { o: 0 });
    p.p('M12 268H468V300H12Z', '#a2d36c', { o: 0.35 }).l('M12 214H468', '#ffffff', 4).l('M-10 420L120 214', '#ffffff', 5);
    // The canteen
    p.p('M44 128L70 112V200L44 210Z', '#8a4530').p('M70 112H262V204H70Z', p.lin(70, 0, 262, 0, [0, '#d98a68'], [1, '#b8674a'])); for (let y = 122; y < 204; y += 9) p.l(`M70 ${y}H262`, '#eab79f', 1.4, { o: 0.55 });
    p.p('M34 128L66 84H254L280 116L262 122H70L44 136Z', p.lin(0, 84, 0, 130, [0, '#59656c'], [1, '#2b3338'])).p(blok(82, 134, 98, 50), '#ffffff').p(blok(87, 139, 88, 40), p.lin(87, 139, 175, 179, [0, '#d5eefa'], [1, '#5b9dc4'])).l('M116 139V179M146 139V179', '#ffffff', 4).p(blok(196, 132, 34, 72), '#1f5f95').p(blok(202, 139, 22, 28), '#c5e8f7');
    p.e(246, 146, 11, 11, '#ffffff').p('M246 140L252 144L250 151H242L240 144Z', '#1b2125');
    p.l('M302 204V70', '#8b99a1', 6).p('M305 72C326 62 344 84 372 72V108C346 120 328 98 305 108Z', p.lin(305, 0, 372, 0, [0, '#1f6fb0'], [0.5, '#4aa3de'], [1, '#1a5a90'])).p('M305 84C326 74 344 96 372 84V96C346 108 328 86 305 96Z', '#ffffff');
  });
  // The goal, a little turned: posts, the net, the shadow
  p.p('M196 360L250 324H444V332L396 366Z', '#2f6a2c', { o: 0.4 });
  p.v('M190 206L234 190H440L440 330L396 330H232L190 362Z', '#ffffff00', () => { for (let x = 206; x < 440; x += 17) p.l(`M${x} 186V366`, '#ffffff', 1.8, { o: 0.75 }); for (let y = 200; y < 366; y += 15) p.l(`M190 ${y}H444`, '#ffffff', 1.8, { o: 0.75 }); });
  const paal = (d: string) => p.l(d, '#8b99a1', 13).l(d, '#ffffff', 9);
  p.l('M234 190V330H440V192M190 206L234 190M390 206L440 192M390 362L440 330M190 362L234 330', '#dfe6e9', 5); paal('M190 362V206H390V362');
  p.e(126, 416, 54, 9, '#1f4a18', { o: 0.5 });
  p.v('M126 316A50 50 0 0 1 126 416A50 50 0 0 1 126 316Z', p.rad(108, 344, 82, 84, [0, '#ffffff'], [0.6, '#e6ecef'], [1, '#8b99a1']), () => { p.p('M124 346L146 360L138 386H110L102 361Z', '#1b2125').p('M116 312L138 312L134 326H118ZM74 352L88 346L90 366L78 384ZM160 330L178 346L170 360L156 346ZM150 402L168 384L174 410L148 420ZM88 398L104 408L102 420L82 414Z', '#1b2125').l('M124 346V326M146 360L158 348M138 386L152 402M110 386L102 406M102 361L89 358', '#8b99a1', 2.6); });
});

/** A raw pork chop with its fat and its rib, on a board. */
export const karbonade = teken('karbonade', (p) => {
  p.grond(240, 424, 214, 16, 0.4);
  p.p('M24 384H456V410Q456 420 444 420H36Q24 420 24 410Z', p.lin(0, 384, 0, 420, [0, '#c48f50'], [1, '#7a5026'])).p('M24 386L70 266Q74 256 86 256H394Q406 256 410 266L456 386Z', p.lin(70, 256, 410, 386, [0, '#f1d5a8'], [1, '#cf9d5e'])); p.l('M54 358C170 346 300 364 430 350M80 296C180 286 310 302 404 290', '#a9753a', 2.4, { o: 0.45 });
  const om = 'M104 330C92 288 136 252 196 246C262 236 322 248 350 280C362 294 384 290 400 300C414 310 408 328 390 330C370 332 362 342 346 356C304 392 232 392 178 380C138 374 112 358 104 330Z';
  p.p(om, '#5b2a14', { t: 'translate(3 14)', o: 0.55 }).p(om, '#c9826e', { t: 'translate(0 9)' }).p(om, p.lin(110, 240, 350, 390, [0, '#fff6ea'], [1, '#ecc9ad']));
  p.v('M122 328C114 296 150 268 202 262C262 252 312 262 334 290C342 304 338 326 322 340C286 370 232 374 184 364C148 358 128 348 122 328Z', p.lin(130, 260, 330, 370, [0, '#f7b0a6'], [0.5, '#ea8a84'], [1, '#cf625f']), () => {
    p.l('M150 330C180 300 230 296 262 312M206 276C230 288 262 284 290 296M178 346C210 340 250 350 288 336M284 270C296 290 300 310 294 334', '#ffe3d6', 5, { o: 0.75 }).l('M160 306C176 296 190 294 204 296M232 340C250 334 262 330 270 322', '#ffe3d6', 3, { o: 0.7 }).gloed(204, 284, 74, 22, '#ffffff', 0.4);
  });
  // The rib
  p.p('M330 296C352 290 376 294 396 302C408 308 404 322 388 324C366 326 346 328 330 334C338 322 338 308 330 296Z', p.lin(0, 292, 0, 334, [0, '#ffffff'], [0.6, '#eadfc9'], [1, '#b59f7c'])).e(395, 313, 8, 10, '#c98a80').e(395, 313, 4, 6, '#8e3f3a');
});

/** A whole chicken, still raw, on its back in the plate: the breast, a wing, and the two legs. */
export const kipHeel = teken('kip-heel', (p) => {
  const V = (a: number, b: number, c: number, d: number): string => p.lin(a, b, c, d, [0, '#ffeedd'], [0.45, '#efc09c'], [1, '#b57850']);
  const poot = (t: string) => p.g(t, () => {
    p.p('M92 -9C108 -14 120 -22 128 -12C140 -14 142 0 132 2C140 12 126 20 118 12C110 8 104 10 92 10Z', p.lin(0, -18, 0, 16, [0, '#ffffff'], [1, '#d9c3a4']));
    p.p('M-22 -34C14 -52 50 -34 98 -13C104 -6 104 8 98 13C54 28 22 46 -14 38C-46 28 -48 -18 -22 -34Z', p.lin(0, -44, 0, 40, [0, '#ffe9d6'], [0.5, '#ecb48c'], [1, '#a8663e'])).l('M-12 -24C20 -34 48 -24 82 -10', '#fff8f0', 6, { o: 0.8 });
  });
  p.gloed(240, 354, 160, 26, '#143a52', 0.45); poot('translate(320 250) rotate(-16)');
  const lijf = 'M86 296C80 234 128 186 204 176C284 166 352 206 362 264C370 322 316 362 226 364C142 366 92 344 86 296Z';
  p.v(lijf, V(130, 180, 320, 370), () => {
    p.gloed(300, 336, 90, 46, '#8a4a22', 0.45).l('M118 236C176 214 260 210 336 232', '#c98a5e', 4, { o: 0.55 }).gloed(196, 214, 80, 26, '#ffffff', 0.5);
    for (let i = 0; i < 60; i++) p.e(104 + ((i * 71) % 250), 200 + ((i * 43) % 160), 2.2, 1.7, '#a8663e', { o: 0.45 });
  });
  p.p('M122 312C124 276 164 258 200 270C224 278 232 292 224 302C240 312 236 330 214 330C188 340 130 344 122 312Z', V(130, 262, 220, 340)).l('M142 304C152 284 178 278 198 286M176 318C192 318 206 314 216 308', '#c98a5e', 3.5, { o: 0.75 });
  poot('translate(300 310) rotate(-4)');
});
/** The last ice on its back: rough white frost with small icicles. */
export const kipIjs = teken('kip-ijs', (p) => {
  const d = 'M112 240C120 204 164 176 212 172C270 166 322 188 346 222C340 236 330 232 326 246C320 262 314 262 310 244C300 236 290 240 286 252C282 280 274 284 270 254C258 240 246 244 240 252C236 268 228 268 224 250C210 238 196 246 190 258C186 288 176 290 172 260C162 246 150 246 144 254C138 266 130 262 128 250C122 246 116 248 112 240Z';
  p.p(d, '#6fa9c6', { t: 'translate(1 5)', o: 0.5 });
  p.v(d, p.lin(120, 170, 340, 280, [0, '#ffffff'], [0.5, '#e2f4fc'], [1, '#a5d4ec']), () => { for (let i = 0; i < 46; i++) { const [x, y] = [116 + ((i * 59) % 226), 176 + ((i * 37) % 88)]; p.e(x, y, 1.6 + (i % 4), 1.2 + (i % 3), i % 3 ? '#ffffff' : '#a9d4ea', { o: 0.7 }); } });
  p.l('M140 214C158 194 190 184 220 182', '#ffffff', 6, { o: 0.9 });
});

/** The open dishwasher from the front corner: the door down, the lower rack pulled out with plates and glasses. */
/** What you see of the rack: through the opening of the machine, and all that is in front of it. */
const KASTGAT = 'M37 20H86V70H120V120H0V70H37Z';
const vaatkast = teken('vaatwasmachine', (p) => {
  const [L, D, B, H] = [230, 190, 400, 330];
  const r = kijk(L, B, H, { hoek: 27, neer: 19, ver: 1150 }, [30, 452, 424]);
  const kant = (x0: number, x1: number, z0: number, z1: number, y: number) => vier(r(x0, y, z0), r(x1, y, z0), r(x1, y, z1), r(x0, y, z1));
  p.p(vier(r(-8, -10, 0), r(L + 14, -10, 0), r(L + 14, B, 0), r(-8, B, 0)), '#000000', { o: 0.22 });
  p.p(vier(r(L, D, 0), r(L, B, 0), r(L, B, H), r(L, D, H)), p.lin(r(L, D, 0)[0], 0, r(L, B, 0)[0], 0, [0, '#aab6bc'], [1, '#6b777f'])).p(vier(r(0, D, H), r(L, D, H), r(L, B, H), r(0, B, H)), '#f6f8f9');
  p.p(kant(0, L, 0, H, D), p.lin(60, 60, 330, 360, ...RVS));
  // The wash room: the back, the left wall and the floor
  const c = kant(14, L - 14, 26, 276, D);
  p.v(c, '#39434b', () => {
    p.p(vier(r(14, D, 26), r(14, B - 30, 26), r(14, B - 30, 276), r(14, D, 276)), p.lin(r(14, D, 0)[0], 0, r(14, B, 0)[0], 0, [0, '#aab6bc'], [1, '#59656c'])).p(vier(r(14, B - 30, 26), r(L, B - 30, 26), r(L, B - 30, 276), r(14, B - 30, 276)), p.lin(0, 80, 0, 330, [0, '#59656c'], [1, '#8b99a1'])).p(vier(r(14, D, 26), r(L, D, 26), r(L, B - 30, 26), r(14, B - 30, 26)), '#77858f');
    // The upper rack with mugs
    p.l(`M${r(16, D + 6, 168).join(' ')}L${r(L - 16, D + 6, 168).join(' ')}M${r(16, D + 6, 192).join(' ')}L${r(L - 16, D + 6, 192).join(' ')}`, '#dfe6e9', 3.4); for (let x = 20; x < L - 14; x += 16) p.l(`M${r(x, D + 6, 168).join(' ')}L${r(x, D + 6, 192).join(' ')}`, '#dfe6e9', 2);
    for (const [x, k] of [[44, '#4aa3de'], [92, '#ffffff'], [140, '#e3483b'], [186, '#ffffff']] as const) { const [a, b] = r(x, D + 30, 176); p.p(`M${a - 15} ${b - 34}H${a + 15}L${a + 17} ${b}H${a - 17}Z`, p.lin(a - 16, 0, a + 16, 0, [0, tint(k, 0.1)], [1, tint(k, -0.35)])); }
  });
  p.p(kant(0, L, 288, H, D), p.lin(0, 40, 0, 110, [0, '#39434b'], [1, '#14191c'])); p.op(zij(r, H, D), () => { p.p(blok(20, 12, 46, 16, 3), '#07090b').p(blok(26, 17, 18, 6), '#7ee07a').p(blok(L - 84, 14, 62, 12, 5), p.lin(0, 14, 0, 26, ...STAAL)); for (const x of [90, 104, 118]) p.e(x, 20, 4, 4, '#8b99a1'); });
  // The door, down on its hinges
  p.p(vier(r(0, 0, 22), r(L, 0, 22), r(L, D, 22), r(0, D, 22)), p.lin(60, 300, 330, 400, [0, '#ffffff'], [0.5, '#c3cdd2'], [1, '#a3b0b7'])).p(vier(r(0, 0, 4), r(L, 0, 4), r(L, 0, 22), r(0, 0, 22)), p.lin(30, 0, 330, 0, [0, '#77858f'], [1, '#aab6bc'])).p(vier(r(L, 0, 4), r(L, D, 4), r(L, D, 22), r(L, 0, 22)), '#59656c');
  p.p(vier(r(16, 14, 22), r(L - 16, 14, 22), r(L - 16, D - 6, 22), r(16, D - 6, 22)), '#8b99a1', { o: 0.35 });
});
const vaatrek = (diep: number) => teken(`vaatrek${diep}`, (p) => {
  const [L, , B, H] = [230, 190, 400, 330];
  const r = kijk(L, B, H, { hoek: 27, neer: 19, ver: 1150 }, [30, 452, 424]);
  // The lower rack: the far wires, the plates one behind the other, the near wires
  const [x0, x1, y0, y1, z0, z1] = [20, L - 20, 26 + diep, 206 + diep, 34, 74];
  const draad = (a: number[], b: number[], w = 3.4) => { const [s, t] = [r(a[0], a[1], a[2]).join(' '), r(b[0], b[1], b[2]).join(' ')]; p.l(`M${s}L${t}`, '#1a5a90', w + 1.4).l(`M${s}L${t}`, '#5fb0e4', w * 0.6); };
  for (let y = y0; y <= y1; y += 30) draad([x0, y, z0], [x1, y, z0], 2);
  for (const z of [z0, z1]) { draad([x0, y0, z], [x0, y1, z]); draad([x0, y1, z], [x1, y1, z]); }
  for (let y = y0; y <= y1; y += 22.5) draad([x0, y, z0], [x0, y, z1], 2);
  for (let x = x0 + 16; x < x1 - 6; x += 25) {
    const s = (q: number, k: string, m: number, st = false) => p.op(voor(r, 160, x + q), () => (st ? p.e(116 + diep, 78, m, m, 'none', { stroke: k, sw: 2 }) : p.e(116 + diep, 78, m, m, k)));
    s(0, '#8fa0a8', 57); s(4, p.lin(0, 180, 0, 330, [0, '#ffffff'], [1, '#d5dfe4']), 57); s(4, '#9fb4be', 38, true);
  }
  for (const z of [z0, z1]) { draad([x1, y0, z], [x1, y1, z]); draad([x0, y0, z], [x1, y0, z]); }
  for (let y = y0; y <= y1; y += 22.5) draad([x1, y, z0], [x1, y, z1], 2);
  for (let x = x0; x <= x1; x += 19) draad([x, y0, z0], [x, y0, z1], 2);
})();
/** The rack with the plates rolls out over the door. */
export const vaatwasmachine = () => (
  <>
    {vaatkast()}
    <Film ms={3200} draw={(t) => <><clipPath id="vaatkast"><path d={KASTGAT} /></clipPath><g clipPath={t < 1 ? 'url(#vaatkast)' : undefined}>{vaatrek(8 * Math.round(20 * (1 - zacht(t, 0.16, 0.86))))}</g></>} />
  </>
);

/** The wall that is painted: fresh plaster, a white skirting board, the floor boards. */
export const plakmuur = teken('plakmuur', (p) => {
  const kader = blok(20, 32, 440, 408, 16);
  p.v(kader, p.lin(20, 32, 460, 330, [0, '#f1eee6'], [1, '#d6d1c5']), () => {
    for (let i = 0; i < 26; i++) p.l(`M${30 + ((i * 97) % 400)} ${44 + ((i * 53) % 260)}q18 -8 40 2`, i % 2 ? '#ffffff' : '#bfb9aa', 3, { o: 0.45 });
    p.p('M20 384H460V440H20Z', p.lin(0, 384, 0, 440, [0, '#8a5a30'], [1, '#c48f50'])); for (let x = -160; x < 640; x += 74) p.l(`M${240 + (x - 240) * 0.72} 384L${x} 440`, '#5e3a1a', 2.4, { o: 0.8 });
    p.p('M20 384H460V394H20Z', '#000000', { o: 0.25 }).p('M20 330H460V386H20Z', p.lin(0, 330, 0, 386, [0, '#ffffff'], [0.7, '#f3f5f6'], [1, '#c3cdd2'])).p('M20 326H460V336H20Z', p.lin(0, 326, 0, 336, [0, '#ffffff'], [1, '#cfd8dc'])).l('M20 346H460', '#aab6bc', 2);
  });
});
/** The green paint, rolled on in lanes, that runs on to the tape. */
export const plakverf = teken('plakverf', (p) => {
  const d = 'M20 48Q20 32 36 32H96C98 40 100 34 104 32H238C246 60 236 92 244 128C250 166 238 206 246 244C250 276 242 306 246 336H20Z';
  p.v(d, p.lin(20, 32, 250, 336, [0, '#5cb468'], [0.5, '#2f8f48'], [1, '#207038']), () => { for (const x of [92, 166]) p.l(`M${x} 20C${x + 4} 120 ${x - 4} 220 ${x + 2} 340`, '#7ccf82', 5, { o: 0.5 }).l(`M${x + 6} 20C${x + 10} 120 ${x + 2} 220 ${x + 8} 340`, '#1a5a2c', 3, { o: 0.4 }); p.l('M44 60C48 140 42 220 46 310M130 50C126 130 134 220 128 320M206 60C210 150 200 230 208 310', '#8edb92', 12, { o: 0.22 }); });
});
/** The strip of blue tape on the edge of the skirting board. */
export const plakstrook = teken('plakstrook', (p) => {
  p.p('M22 314C120 312 230 315 330 313V350C230 351 120 349 22 351Z', p.lin(0, 313, 0, 351, [0, '#7cc6ee'], [0.5, '#3f9fdc'], [1, '#2a7fb8'])); for (let x = 30; x < 328; x += 9) p.l(`M${x} 317l${x % 2 ? 2 : -2} 30`, '#1f6fa6', 1.2, { o: 0.45 });
  p.l('M24 317H328', '#d5eefa', 3, { o: 0.8 });
});
/** The roll it comes off, a little turned: its side, the wound edge and the card core. */
export const plakrol = teken('plakrol', (p) => {
  p.e(360, 318, 50, 54, '#14507c').p('M340 264H360V372H340Z', '#1f6fa6').e(342, 316, 50, 54, p.lin(300, 270, 384, 362, [0, '#8bd0f3'], [0.5, '#3f9fdc'], [1, '#1f6fa6']));
  for (const k of [44, 38, 32]) p.e(342, 316, k, k * 1.07, 'none', { stroke: '#1a5f90', sw: 1.6, o: 0.6 });
  p.e(342, 316, 25, 27, '#8a6238').e(342, 316, 21, 23, p.lin(321, 0, 363, 0, [0, '#b98a54'], [1, '#e8c99a'])).e(347, 317, 15, 18, '#d8d2c4');
});

/** The stairs in the house from the foot: a wall on the left, the newel post and the rail on the right. */
export const trapInHuis = teken('trap-in-huis', (p) => {
  p.v(blok(16, 28, 448, 414, 18), p.lin(16, 28, 464, 400, [0, '#f0ead9'], [1, '#d8cfb8']), () => {
    p.p('M16 404H464V442H16Z', p.lin(0, 404, 0, 442, [0, '#a87a4a'], [1, '#c99a62'])).p('M16 28H70L132 90V160L70 404H16Z', p.lin(16, 0, 130, 0, [0, '#e6dfcc'], [1, '#c2b89e']));
    const n = 8, f = (i: number) => { const k = 1 / (1 + i * 0.075); return { a: 206 - 140 * k, b: 206 + 150 * k, y: 404 - i * 43 * (0.52 + 0.48 * k), k }; };
    for (let i = n; i >= 0; i--) {
      const [s, t] = [f(i), f(i + 0.55)]; const h = 34 * s.k;
      p.p(`M${s.a} ${s.y}V${s.y - h}H${s.b}V${s.y}Z`, p.lin(0, s.y - h, 0, s.y, [0, '#fdfbf5'], [1, '#d6cdb8']));
      p.p(`M${s.a} ${s.y - h}L${t.a} ${s.y - h - 14 * s.k}H${t.b}L${s.b} ${s.y - h}Z`, p.lin(0, s.y - h - 14, 0, s.y - h, [0, '#a9753e'], [1, '#d9a768'])).p(`M${s.a} ${s.y - h}H${s.b}V${s.y - h + 6}H${s.a}Z`, '#8a5a2c');
    }
  });
  // Balusters, rail and post
  for (let i = 1; i < 7; i++) { const k = 1 / (1 + i * 0.075); const x = 206 + 158 * k, y = 384 - i * 43 * (0.52 + 0.48 * k); p.p(blok(x - 5 * k, y - 116 * k, 10 * k, 118 * k, 2), p.lin(x - 5, 0, x + 5, 0, [0, '#ffffff'], [1, '#c3b89f'])); }
  p.p('M352 222L300 34H322L380 222Z', p.lin(310, 0, 380, 0, [0, '#c48f50'], [1, '#7a4f26'])).l('M356 216L306 36', '#efcf9e', 4, { o: 0.8 });
  p.p('M346 208H388V420H346Z', p.lin(346, 0, 388, 0, [0, '#d9a768'], [0.35, '#b98247'], [1, '#6e4520'])).p('M340 196H394V212H340ZM344 184H390V196H344Z', p.lin(340, 0, 394, 0, [0, '#efcf9e'], [1, '#8a5a2c'])).p('M340 402H394V426H340Z', p.lin(340, 0, 394, 0, [0, '#d9a768'], [1, '#6e4520']));
});
/** The white gate that closes the foot of the stairs, from the wall to the post. */
export const trapHek = teken('trap-hek', (p) => {
  const st = (x: number, y: number, w: number, h: number, dwars = false) => p.p(blok(x + 4, y + 4, w, h, 4), '#4a3a24', { o: 0.3 }).p(blok(x, y, w, h, 5), dwars ? p.lin(0, y, 0, y + h, [0, '#ffffff'], [0.5, '#f1f4f5'], [1, '#a3b0b7']) : p.lin(x, 0, x + w, 0, [0, '#ffffff'], [0.5, '#f1f4f5'], [1, '#a3b0b7']));
  for (let x = 72; x < 326; x += 25) st(x, 252, 10, 156);
  st(48, 240, 300, 16, true); st(48, 398, 300, 16, true); st(44, 236, 16, 182); st(326, 236, 16, 182);
});
/** Its hinges on the wall and the lock at the post. */
export const trapSlot = teken('trap-slot', (p) => {
  for (const y of [262, 382]) p.p(blok(30, y, 24, 18, 4), p.lin(0, y, 0, y + 18, ...STAAL));
  p.p(blok(318, 226, 48, 34, 7), p.lin(0, 226, 0, 260, [0, '#8b99a1'], [0.4, '#59656c'], [1, '#2b3338'])).p(blok(326, 218, 26, 12, 5), p.lin(0, 218, 0, 230, [0, '#ff6b58'], [1, '#b3221a'])).l('M326 236H358', '#c3cdd2', 3);
});

/** A test bench: an electric motor in a cradle and the tester beside it, on a steel workbench. */
export const proefbank = teken('proefbank', (p) => {
  const r = kijk(470, 190, 330, { hoek: 16, neer: 15, ver: 1500 }, [12, 468, 426]);
  p.p(vier(r(0, 0, 0), r(470, 0, 0), r(470, 190, 0), r(0, 190, 0)), '#000000', { o: 0.2 });
  for (const [x, y] of [[10, 170], [440, 170]]) kist(p, r, [x, y, 0], [18, 14, 150], '#3f6f96');
  kist(p, r, [10, 20, 34], [450, 150, 7], '#aab6bc'); for (const [x, y] of [[10, 4], [440, 4]]) kist(p, r, [x, y, 0], [18, 14, 150], '#4a86b4');
  kist(p, r, [0, 0, 150], [470, 190, 14], '#c9995c'); kist(p, r, [8, 2, 126], [454, 4, 24], '#4a86b4');
  // The tester
  kist(p, r, [262, 50, 164], [180, 100, 150], '#4d5a63');
  p.op(zij(r, 314, 50), () => { p.p(blok(272, 10, 116, 88, 6), '#07090b').p(blok(278, 16, 104, 76, 4), p.lin(278, 16, 382, 92, [0, '#123c34'], [1, '#061a18'])); for (const x of [304, 330, 356]) p.l(`M${x} 16V92`, '#2a6a5a', 1); for (const y of [35, 54, 73]) p.l(`M278 ${y}H382`, '#2a6a5a', 1); for (const y of [26, 58]) p.e(414, y, 14, 14, p.lin(400, y - 14, 428, y + 14, [0, '#ffffff'], [1, '#59656c'])).l(`M414 ${y}L${y > 40 ? 422 : 406} ${y - 9}`, '#1b2125', 3); for (const [x, k] of [[288, '#e3483b'], [318, '#1b2125'], [348, '#4fb35a']] as const) p.e(x, 122, 10, 10, '#c3cdd2').e(x, 122, 6.5, 6.5, k); p.p(blok(384, 106, 44, 26, 3), '#2b3338').l('M390 113H422M390 119H422M390 125H422', '#77858f', 2.4); });
  // The motor: foot, ribbed body, end caps, shaft
  kist(p, r, [30, 40, 164], [170, 96, 10], '#39434b');
  p.p('M38 226H176V318H38Z', p.lin(0, 194, 0, 318, [0, '#9ac6e6'], [0.3, '#3f86bd'], [1, '#143f63']), { t: 'translate(14 -24)' });
  for (let i = 0; i < 9; i++) p.l(`M56 ${212 + i * 10}H188`, i < 3 ? '#c9e4f5' : '#0f3350', 2.6, { o: 0.7 });
  p.e(52, 248, 20, 50, p.lin(0, 198, 0, 298, [0, '#7fb2d8'], [1, '#123a5c']));
  p.e(194, 248, 22, 50, p.lin(0, 198, 0, 298, [0, '#c9e4f5'], [0.4, '#4a93c9'], [1, '#17486f'])).e(197, 248, 14, 32, '#1f5a88').p('M197 239H236V257H197Z', p.lin(0, 239, 0, 257, ...STAAL)).e(236, 248, 4, 9, '#dfe6e9');
  p.p(blok(88, 180, 62, 30, 5), p.lin(0, 180, 0, 210, [0, '#8fc0e2'], [1, '#2a6796'])).e(104, 196, 7, 7, '#7a140e').e(134, 196, 7, 7, '#07090b');
});
/** The two test leads from the tester to the motor. */
export const proefkabels = teken('proefkabels', (p) => {
  for (const [d, k] of [['M134 194C138 146 196 146 226 196C248 246 284 262 306 229', '#14191c'], ['M104 194C108 112 206 112 236 180C248 214 262 236 279 226', '#d8352a']] as const) p.l(d, tint(k, -0.4), 9).l(d, k, 6).l(d, tint(k, 0.6), 1.8, { o: 0.7 });
});
/** The good result on its screen. */
export const proefGoed = teken('proef-goed', (p) => { p.l('M292 178L312 198L350 156', '#0b4a1c', 17).l('M292 178L312 198L350 156', '#8bea6e', 11); });

/** A linen room: steel racks with folded sheets and towels on both sides, a trolley at the end. */
export const linnenruimte = teken('linnenruimte', (p) => {
  const [X0, X1, Y0, Y1] = [172, 308, 128, 304];
  p.v(blok(12, 30, 456, 412, 18), '#e9ecea', () => {
    p.p(`M12 30H468L${X1} ${Y0}H${X0}Z`, p.lin(0, 30, 0, Y0, [0, '#ffffff'], [1, '#cfd6d8'])).p(`M12 442H468L${X1} ${Y1}H${X0}Z`, p.lin(0, Y1, 0, 442, [0, '#8d9aa0'], [1, '#c3cbce'])).p(blok(X0, Y0, X1 - X0, Y1 - Y0), p.lin(0, Y0, 0, Y1, [0, '#f7f4ea'], [1, '#dcd5c2']));
    p.p('M206 56H274L262 84H218Z', '#fffbe0').gloed(240, 74, 120, 50, '#ffffff', 0.7);
    for (const y of [330, 366, 408]) p.l(`M12 ${y}H468`, '#ffffff', 1.6, { o: 0.5 });
    // Racks: u runs from us (0) to the back wall (1), v from the ceiling (0) down to the floor (1)
    for (const li of [true, false]) {
      const wand = (diep: number) => (u: number, v: number): [number, number] => { const q = (u * 1) / (1 + (1 - u) * 1.3); const [a, b] = li ? [12 + diep, X0 + diep * 0.32] : [468 - diep, X1 - diep * 0.32]; const [t0, t1, b0, b1] = [44, Y0 + 6, 440, Y1 + 2]; return [a + (b - a) * q, t0 + (t1 - t0) * q + v * (b0 - t0 + (b1 - t1 - b0 + t0) * q)]; };
      const [voorkant, achter] = [wand(78), wand(0)];
      const vlak = (m: (u: number, v: number) => [number, number], u0: number, u1: number, v0: number, v1: number) => vier(m(u0, v0), m(u1, v0), m(u1, v1), m(u0, v1));
      p.p(vlak(achter, 0, 1, 0, 1), '#b9b19d');
      for (const [k, v] of [0.27, 0.5, 0.73, 0.96].entries()) {
        for (let i = 4; i >= 0; i--) {
          const [u0, u1] = [0.03 + i * 0.194, 0.03 + i * 0.194 + 0.17]; const hoog = 0.13 + ((i * 3 + k * 5 + (li ? 0 : 2)) % 4) * 0.014; const kl = (i + k + (li ? 0 : 1)) % 3 === 1 ? '#a9cfe6' : '#fbfaf6'; const lagen = 5;
          p.p(vier(voorkant(u0, v - hoog), voorkant(u1, v - hoog), achter(u1, v - hoog), achter(u0, v - hoog)), tint(kl, 0.3));
          p.p(vier(voorkant(u0, v - hoog), achter(u0, v - hoog), achter(u0, v), voorkant(u0, v)), tint(kl, -0.12));
          for (let q = 0; q < lagen; q++) { const [a, b] = [v - hoog + (hoog / lagen) * q, v - hoog + (hoog / lagen) * (q + 0.93)]; p.p(vlak(voorkant, u0, u1, a, b), tint(kl, q % 2 ? -0.05 : -0.14)); const [s, t] = [voorkant(u0, b), achter(u0, b)]; p.l(`M${s.join(' ')}L${t.join(' ')}`, '#77858f', 1.4, { o: 0.45 }); const e = voorkant(u1, b), g = voorkant(u0, b); p.l(`M${g.join(' ')}L${e.join(' ')}`, '#8b99a1', 1.2, { o: 0.6 }); }
        }
        p.p(vlak(voorkant, 0, 1, v, v + 0.022), li ? '#8b99a1' : '#a3b0b7'); p.p(vier(voorkant(0, v), achter(0, v), achter(0, v + 0.022), voorkant(0, v + 0.022)), '#dfe6e9');
      }
      for (const u of [0, 0.33, 0.66, 1]) { const [a, b] = [voorkant(u, 0.03), voorkant(u, 1)]; p.l(`M${a.join(' ')}L${b.join(' ')}`, '#59656c', 8 - u * 4).l(`M${a[0] - 1} ${a[1]}L${b[0] - 1} ${b[1]}`, '#e6edf0', 3 - u * 1.4); }
    }
    // The trolley
    p.e(240, 372, 60, 9, '#000000', { o: 0.3 }).l('M196 246V352M284 246V352M196 246H284', '#59656c', 7).l('M195 246V350M283 246V350M196 245H284', '#dfe6e9', 3);
    p.p('M194 280H286L280 352H200Z', p.lin(194, 0, 286, 0, [0, '#4a93c9'], [0.4, '#2f78ae'], [1, '#174a72'])).p('M196 282C200 262 216 270 226 262C240 252 256 266 268 262C282 264 284 274 284 282Z', p.lin(0, 256, 0, 282, [0, '#ffffff'], [1, '#d5dfe4'])).l('M216 278C222 270 230 270 236 266M252 278C256 270 264 268 272 270', '#aab6bc', 2).p(blok(191, 278, 98, 9, 4), '#8bc0e2');
    for (const x of [206, 274]) p.e(x, 362, 9, 10, '#14191c').e(x, 362, 3.5, 4, '#aab6bc');
  });
});

/** Crop spray from the store: a big can and a bottle with the danger sign, and the measuring jug. */
export const spuitmiddel = teken('spuitmiddel', (p) => {
  p.grond(236, 424, 206, 18, 0.42);
  const gevaar = (x: number, y: number, k: number) => p.g(`translate(${x} ${y}) scale(${k})`, () => { p.p('M0 -46L46 0L0 46L-46 0Z', p.lin(0, -46, 0, 46, [0, '#ee4438'], [1, '#c2281e'])).p('M0 -33L33 0L0 33L-33 0Z', '#ffffff').p('M-6 -21H6L4 7H-4Z', '#14191c').e(0, 15, 5, 5, '#14191c'); });
  const blad = (x: number, y: number, k: number) => p.g(`translate(${x} ${y}) scale(${k})`, () => { p.l('M0 34V-6', '#2f7a34', 5).p('M0 4C-6 -22 -30 -30 -44 -26C-40 -4 -20 8 0 4ZM0 -6C2 -30 24 -44 42 -42C40 -18 22 -4 0 -6Z', p.lin(-40, -40, 40, 10, [0, '#8fd05a'], [1, '#2f8a3a'])).l('M0 4C-12 -8 -24 -16 -36 -20M0 -6C10 -20 22 -30 34 -35', '#d9f2b0', 2); });
  // The can: its side, the body with the handle in one piece, the cap
  p.p('M226 98L262 84C286 86 304 104 304 130V398L252 423L262 404V140Z', p.lin(250, 0, 306, 0, [0, '#c3cdd2'], [1, '#7b8a93']));
  p.p('M62 178C62 158 70 146 88 140L118 112C126 102 134 98 148 98H226C246 98 262 118 262 140V404C262 418 256 424 244 424H80C68 424 62 418 62 404ZM132 142H222C234 142 234 122 222 122H152C144 122 138 128 130 134C124 140 126 142 132 142Z', p.lin(62, 98, 262, 424, [0, '#ffffff'], [0.4, '#e9eef0'], [1, '#b3bec4'])).l('M74 184C74 166 80 156 92 150L124 120', '#ffffff', 6);
  p.l('M66 396H258M66 206H258', '#aab6bc', 3, { o: 0.7 });
  p.p('M74 146L108 112L88 92L54 126Z', p.lin(60, 100, 100, 140, [0, '#59b566'], [1, '#1d6a34'])).l('M62 124L82 144M72 112L94 134M82 100L104 120', '#134a22', 3, { o: 0.6 });
  p.p(blok(78, 222, 168, 160, 6), '#ffffff').p('M78 228Q78 222 84 222H240Q246 222 246 228V256H78Z', p.lin(78, 0, 246, 0, [0, '#3fa04f'], [1, '#1d6a34'])).l('M92 239H190', '#ffffff', 6, { o: 0.9 }); blad(118, 306, 0.8); gevaar(202, 306, 0.88); p.l('M92 354H232M92 368H206', '#aab6bc', 4);
  // The bottle in front, the jug with the green liquid
  p.p('M302 250C290 262 284 272 284 290V410C284 420 290 426 300 426H362C372 426 378 420 378 410V290C378 272 372 262 360 250V232H302Z', p.lin(284, 0, 378, 0, [0, '#1f5f95'], [0.25, '#5fa8d8'], [0.5, '#2f7fb8'], [1, '#143f63'])).p(blok(300, 200, 62, 36, 5), p.lin(300, 0, 362, 0, [0, '#b3221a'], [0.3, '#ff7a63'], [1, '#8e1912'])); for (let x = 308; x < 360; x += 8) p.l(`M${x} 204V232`, '#7a140e', 2, { o: 0.6 });
  p.p(blok(290, 298, 82, 94, 4), '#ffffff'); gevaar(331, 334, 0.62); p.l('M302 374H360M302 383H346', '#aab6bc', 3.4);
  p.p('M390 344H458L450 420C450 426 446 428 440 428H408C402 428 398 426 398 420Z', '#cfe6ef', { o: 0.7 }).p('M394 376H454L450 420C450 426 446 428 440 428H408C402 428 398 426 398 420Z', p.lin(0, 376, 0, 428, [0, '#b9d94a'], [1, '#6f9a1c']), { o: 0.95 }).e(424, 376, 30, 6, '#dcf08a').e(424, 344, 34, 7, 'none', { stroke: '#8fb0be', sw: 3 }).l('M438 390H448M438 402H447M440 414H446', '#ffffff', 2.4).l('M400 352L406 418', '#ffffff', 4, { o: 0.8 });
});

/** A linen napkin, folded in three, on a laid plate. */
export const gedektServet = teken('gedekt-servet', (p) => {
  const tafel = blok(12, 62, 456, 382, 18);
  p.v(tafel, p.lin(12, 62, 468, 444, [0, '#d9ae74'], [1, '#a9753e']), () => {
    for (const y of [150, 244, 338]) p.l(`M12 ${y + 10}L468 ${y - 10}`, '#7a4f26', 3, { o: 0.45 }).l(`M12 ${y + 13}L468 ${y - 7}`, '#f1d5a8', 1.6, { o: 0.5 }); for (let i = 0; i < 14; i++) p.l(`M${20 + ((i * 131) % 380)} ${84 + i * 26}q30 -8 70 -2`, '#8a5a2c', 1.8, { o: 0.3 });
    p.e(252, 278, 172, 150, '#3a2411', { o: 0.4 }).e(240, 260, 170, 150, p.lin(90, 120, 390, 400, [0, '#ffffff'], [0.6, '#eef2f4'], [1, '#b3c0c6'])).e(240, 258, 157, 138, 'none', { stroke: '#2f78ae', sw: 3 }).e(240, 262, 118, 102, p.lin(140, 180, 340, 350, [0, '#c3ced4'], [1, '#ffffff']));
    const vork = 'M28 156C28 150 34 150 34 156L36 200H40V154C40 149 46 149 46 154V200H50L52 156C52 150 58 150 58 156L56 214C55 230 50 236 48 242L51 380C51 390 35 390 35 380L38 242C36 236 31 230 30 214Z';
    const mes = 'M430 154C446 166 452 212 446 262L444 268L446 378C446 389 428 389 428 378L430 268Z';
    for (const [d, a, b] of [[vork, 28, 58], [mes, 428, 450]] as const) p.p(d, '#3a2411', { o: 0.4, t: 'translate(6 7)' }).p(d, p.lin(a, 0, b, 0, ...STAAL)); p.l('M428 268H446', '#59656c', 2.4);
  });
  // The cloth: three layers at the edge, a hem in blue, and the soft folds of linen
  const doek = 'M150 152C196 144 262 138 322 134C330 134 334 138 335 146C340 214 346 288 352 354C353 363 348 368 340 369C286 374 226 380 172 386C163 387 158 382 157 374C152 306 146 230 142 164C141 156 144 153 150 152Z';
  p.p(doek, '#2b1a10', { o: 0.38, t: 'translate(9 12)' }).p(doek, '#8fa0a8', { t: 'translate(3 9)' }).p(doek, '#dfe6e9', { t: 'translate(2 5)' });
  p.v(doek, p.lin(142, 134, 352, 386, [0, '#ffffff'], [0.55, '#f6f3ea'], [1, '#d9d3c4']), () => {
    p.p('M140 176L340 158L341 172L141 190ZM140 198L342 180V185L141 203ZM154 338L352 320L353 334L155 352ZM153 326L352 308V313L153 331Z', '#3f86bd', { o: 0.85 });
    p.p('M196 130L212 388L228 388L210 130Z', p.lin(198, 0, 226, 0, [0, '#a39c8a', 0.55], [1, '#a39c8a', 0])).p('M262 126L282 384L298 382L276 126Z', p.lin(264, 0, 296, 0, [0, '#a39c8a', 0.55], [1, '#a39c8a', 0]));
    p.l('M200 140L216 386M266 134L286 380', '#8b8470', 2.4, { o: 0.7 }).l('M160 236C172 232 182 236 192 230M232 262C246 256 254 262 268 256M298 240C310 236 322 240 336 234', '#bdb6a4', 4, { o: 0.45 });
  });
});

/** The cinema: the dark room, the curtains, and the bright screen with a road through the mountains. */
export const filmzaal = teken('filmzaal', (p) => {
  p.v(blok(12, 26, 456, 420, 20), p.lin(0, 26, 0, 446, [0, '#231c30'], [1, '#0b0911']), () => {
    p.p('M12 26H468L440 44H40Z', '#120e1a').gloed(240, 170, 280, 210, '#a9d4ea', 0.4);
    p.v('M58 56C180 66 300 66 422 56V256C300 246 180 246 58 256Z', p.lin(0, 56, 0, 250, [0, '#3f86bd'], [0.45, '#f3b27a'], [0.62, '#ffe3a8'], [1, '#c98a52']), () => {
      p.gloed(300, 160, 130, 80, '#fff3b0', 0.95).e(300, 164, 22, 22, '#fffbe0');
      p.p('M50 176L98 118L120 138L152 92L196 146L222 128L262 174L300 158L350 178L386 132L430 170V260H50Z', p.lin(0, 90, 0, 200, [0, '#5f5a86'], [1, '#a9789a'])).p('M152 92L164 108L156 116L146 110L136 116ZM98 118L106 128L96 134L88 130ZM386 132L396 142L386 148L376 144Z', '#fff1dc', { o: 0.9 });
      p.p('M50 196C120 174 190 188 246 180S370 172 430 188V260H50Z', p.lin(0, 176, 0, 256, [0, '#a86a3c'], [1, '#6e3f22'])).p('M282 180C300 184 268 190 214 200C140 212 90 226 50 246V262H330C300 236 300 214 304 200C308 190 304 182 290 179Z', '#4a4650').l('M284 183C284 192 240 200 200 216C172 228 156 240 150 258', '#ffe9b0', 3, { dash: '14 12', cap: 'butt' });
    });
    for (const [a, b, s] of [[12, 62, 1], [468, 418, -1]]) { p.p(`M${a} 26H${b}C${b - 4 * s} 150 ${b - 8 * s} 260 ${a + 22 * s} 372L${a} 390Z`, p.lin(a, 0, b, 0, [0, '#4f0d07'], [0.5, '#a3231a'], [1, '#5e110a'])); for (const q of [10, 22, 34]) p.l(`M${a + q * s} 26C${a + q * s} 160 ${a + (q - 4) * s} 270 ${a + q * 0.6 * s} 370`, '#3a0905', 4, { o: 0.8 }); }
    p.p('M160 446L74 250L406 250L330 446Z', p.lin(0, 250, 0, 446, [0, '#a9d4ea', 0.16], [1, '#a9d4ea', 0]));
  });
});
/** The people who watch, from behind, in their red seats. */
export const filmpubliek = teken('filmpubliek', (p) => {
  const stoelrug = () => p.p('M-66 130V44C-66 14 66 14 66 44V130Z', p.lin(0, 20, 0, 130, [0, '#c23d32'], [0.4, '#8e1f18'], [1, '#3a0905'])).l('M-56 42C-40 26 40 26 56 42', '#f08a7a', 4, { o: 0.75 }).l('M-50 62C-30 54 30 54 50 62', '#4f0d07', 3, { o: 0.6 });
  const mens = (x: number, y: number, k: number, huid: string, trui: string, haar: string, soort: 'kort' | 'krul' | 'lang') => p.g(`translate(${x} ${y}) scale(${k})`, () => {
    p.p('M-62 60C-60 20 -42 4 -20 -4H20C42 4 60 20 62 60Z', p.lin(-60, 0, 60, 0, [0, tint(trui, -0.2)], [0.5, tint(trui, 0.12)], [1, tint(trui, -0.4)])).p('M-15 -34H15C15 -18 18 -8 24 -3C12 6 -12 6 -24 -3C-18 -8 -15 -18 -15 -34Z', p.lin(-15, 0, 15, 0, [0, huid], [1, tint(huid, -0.35)]));
    if (soort !== 'lang') for (const s of [-1, 1]) p.p(`M${31 * s} -62C${38 * s} -68 ${41 * s} -60 ${39 * s} -50C${38 * s} -42 ${34 * s} -38 ${30 * s} -42Z`, tint(huid, s > 0 ? -0.2 : 0));
    p.p('M-32 -70C-32 -96 -18 -104 0 -104S32 -96 32 -70C32 -48 26 -30 14 -24H-14C-26 -30 -32 -48 -32 -70Z', tint(huid, -0.12));
    if (soort === 'krul') {
      const d = 'M-36 -60C-44 -72 -38 -82 -36 -88C-34 -104 -18 -108 -8 -112C6 -116 22 -110 28 -100C40 -92 40 -80 38 -72C42 -60 34 -52 28 -46C24 -36 12 -36 4 -34C-8 -30 -18 -36 -26 -42C-34 -46 -38 -52 -36 -60Z';
      p.v(d, p.rad(-8, -92, 58, 66, [0, tint(haar, 0.4)], [0.5, haar], [1, tint(haar, -0.4)]), () => { for (let i = 0; i < 90; i++) { const [a, b] = [-36 + ((i * 29) % 74), -110 + ((i * 17) % 76)]; p.e(a, b, 3.4, 3, i % 2 ? tint(haar, 0.22) : tint(haar, -0.5), { o: 0.55 }); } });
    } else if (soort === 'lang') {
      const d = 'M-36 -66C-40 -98 -20 -112 2 -111C26 -110 40 -94 36 -64C36 -40 42 -20 38 2C28 14 14 8 2 13C-12 9 -26 14 -38 3C-42 -18 -34 -40 -36 -66Z';
      p.v(d, p.lin(-36, 0, 40, 0, [0, tint(haar, 0.1)], [0.35, tint(haar, 0.35)], [1, tint(haar, -0.4)]), () => { for (let i = -5; i < 6; i++) p.l(`M${i * 2} -112C${i * 7} -92 ${i * 8} -50 ${i * 7 + (i % 2) * 3} 14`, i % 2 ? tint(haar, 0.5) : tint(haar, -0.35), 2, { o: 0.6 }); });
    } else {
      const d = 'M-34 -58C-40 -94 -22 -112 0 -112S40 -94 34 -58C32 -48 30 -42 26 -38C20 -34 14 -31 8 -34C2 -30 -4 -31 -10 -34C-18 -31 -24 -36 -27 -40C-31 -46 -33 -52 -34 -58Z';
      p.v(d, p.rad(-8, -94, 58, 70, [0, tint(haar, 0.4)], [0.5, haar], [1, tint(haar, -0.4)]), () => { for (let i = -6; i < 7; i++) p.l(`M${i * 1.4 + 3} -100C${i * 5} -90 ${i * 6} -64 ${i * 4.4} -32`, i % 2 ? tint(haar, 0.5) : tint(haar, -0.4), 1.8, { o: 0.55 }); });
    }
    stoelrug();
  });
  p.in(blok(12, 26, 456, 420, 20), () => {
    mens(178, 346, 0.62, '#e8b48e', '#5a7fa3', '#8a5a2c', 'kort'); mens(300, 346, 0.62, '#8a5232', '#c9a23a', '#1c1410', 'krul');
    p.p('M12 390H468V426Q468 446 448 446H32Q12 446 12 426Z', '#0b0911', { o: 0.55 });
    mens(112, 372, 0.94, '#8a5232', '#2f8f48', '#1c1410', 'krul'); mens(240, 372, 0.94, '#edbf9c', '#8a4a86', '#a9743a', 'lang'); mens(368, 372, 0.94, '#d9a07a', '#2f78ae', '#2b1d14', 'kort');
  });
});

/** A plate without meat: broccoli, slices of carrot, half a tomato, peas and a heap of rice. */
export const groentebord = teken('groentebord', (p) => {
  p.grond(224, 424, 210, 16, 0.4);
  p.e(220, 326, 202, 100, '#8b99a1').e(220, 316, 202, 100, p.lin(40, 230, 400, 410, [0, '#ffffff'], [0.6, '#f1f4f5'], [1, '#bcc8ce'])).e(220, 316, 190, 92, 'none', { stroke: '#7fae5a', sw: 4 }).e(220, 320, 150, 68, p.lin(80, 260, 360, 390, [0, '#d5dfe4'], [1, '#ffffff']));
  // Rice
  p.p('M206 336C198 296 236 268 276 272C322 272 352 304 346 338C330 366 226 366 206 336Z', p.lin(210, 270, 340, 360, [0, '#fffdf4'], [0.6, '#f1ead6'], [1, '#c9bd9c'])); for (let i = 0; i < 90; i++) { const [a, b] = [((i * 47) % 128) - 64, ((i * 31) % 74) - 38]; if ((a / 66) ** 2 + (b / 44) ** 2 < 0.95) p.l(`M${276 + a} ${318 + b}l${i % 2 ? 7 : 5} ${(i % 5) - 2}`, i % 3 ? '#ffffff' : '#d5c9a8', 3.4); }
  // Broccoli: thick pale stems that split, under crowns of small buds
  const roos = (x: number, y: number, k: number) => p.g(`translate(${x} ${y}) scale(${k})`, () => {
    p.p('M-16 58C-12 38 -18 22 -34 6L-22 -4C-12 6 -4 10 0 -8H14C14 8 22 8 34 -4L44 8C28 20 18 34 20 58C12 66 -8 66 -16 58Z', p.lin(-20, 0, 30, 0, [0, '#cfe39a'], [0.5, '#a3c766'], [1, '#6f9a3c']));
    const kroon = 'M-58 6C-72 -6 -66 -28 -50 -30C-50 -52 -24 -64 -8 -54C4 -70 34 -66 40 -48C60 -50 74 -28 62 -12C66 4 50 16 38 10C28 20 10 18 2 8C-8 20 -26 20 -32 10C-42 16 -52 14 -58 6Z';
    p.p(kroon, '#1a4a1e', { t: 'translate(2 5)' });
    p.v(kroon, p.rad(-14, -36, 86, 74, [0, '#6fb04a'], [0.55, '#3a7f34'], [1, '#1d5224']), () => { for (let i = 0; i < 120; i++) { const [a, b] = [((i * 43) % 134) - 68, ((i * 29) % 84) - 64]; p.e(a, b, 3 + (i % 3) * 0.7, 2.8 + (i % 2), ['#8cc862', '#2a6a2c', '#5a9e42', '#1d5224'][i % 4], { o: 0.75 }); } });
  });
  roos(176, 262, 0.92); roos(112, 292, 0.82);
  // Carrot, cut in slices that lean on each other
  for (const [x, y, h] of [[66, 338, -18], [92, 352, -8], [120, 362, 4], [150, 368, 10], [108, 336, 0]]) p.g(`translate(${x} ${y}) rotate(${h})`, () => { p.e(2, 6, 25, 15, '#a8500c').e(0, 0, 25, 15, p.rad(-6, -4, 30, 20, [0, '#ffb061'], [0.7, '#f28a24'], [1, '#d66c12'])).e(0, 0, 11, 6.5, '#ffc988', { o: 0.8 }); for (let i = 0; i < 8; i++) p.l('M0 -8V-12', '#ffd9a8', 1.6, { t: `scale(1.6 .95) rotate(${i * 45})`, o: 0.8 }); });
  // Half a tomato and the peas
  p.p('M296 372C294 344 316 332 340 334C364 336 376 350 372 368C366 390 302 394 296 372Z', p.lin(300, 330, 372, 390, [0, '#ff7a63'], [0.6, '#d8352a'], [1, '#8e1912'])).e(334, 358, 34, 19, '#f7c9b4').e(334, 358, 31, 16.5, '#e8564a'); for (const [a, b, h] of [[318, 355, 20], [336, 348, 90], [351, 357, -20], [334, 368, 90]]) p.g(`translate(${a} ${b}) rotate(${h})`, () => p.e(0, 0, 6, 8, '#a3231a').e(-1, -2, 1.7, 2.8, '#ffe08a').e(2, 2, 1.7, 2.8, '#ffe08a'));
  for (let i = 0; i < 17; i++) { const [x, y] = [196 + ((i * 23) % 88), 360 + ((i * 11) % 24)]; p.e(x + 1, y + 3, 8.4, 7.6, '#2f6a2c').e(x, y, 8.4, 7.8, p.rad(x - 3, y - 3, 10, 10, [0, '#d3f09a'], [0.5, '#86c04a'], [1, '#4a8a30'])); }
});
/** The round badge with a leaf that stands on food without meat. */
export const bladteken = teken('bladteken', (p) => {
  p.e(380, 122, 74, 74, '#14481f').e(376, 117, 74, 74, p.lin(320, 60, 430, 180, [0, '#59b566'], [1, '#1f7a36'])).e(376, 117, 64, 64, 'none', { stroke: '#d9f2c0', sw: 3, o: 0.9 });
  p.p('M340 154C326 116 346 78 416 80C422 132 392 168 348 150C360 130 376 116 394 104C370 112 350 130 340 154Z', '#ffffff');
});
