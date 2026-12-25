import { prisma, stang, vel, type Punt } from './bouw';
import { bovenop, kijk, zij, type Plek } from './ruimte';
import { at, blok, teken, tint, type Pt, type Teken } from './teken';

/** Outside: a street, a garden, the beach, a slide; and what stands in rows: the seats of a waiting room, the gate of a shop. */

const midden = ([x, y]: Pt): Pt => [Math.round(x), Math.round(y)];

/** A street that runs away from us, houses on both sides, trees and a parked car. */
export const straat = teken('straat', (p) => {
  // Everything runs to one point
  const [vx, vy] = [240, 214];
  const naar = (x: number, y: number, k: number): Pt => [vx + (x - vx) * k, vy + (y - vy) * k];
  p.v(blok(8, 24, 464, 432, 14), p.lin(0, 24, 0, 456, [0, '#9fd3ee'], [0.5, '#e6f5fb'], [1, '#e6f5fb']), () => {
    p.gloed(130, 90, 70, 20, '#ffffff', 0.9).gloed(300, 66, 90, 22, '#ffffff', 0.85);
    p.p('M200 214Q240 196 280 214V222H200Z', '#6fa050');
    p.p(`M${vx - 6} ${vy}L-60 470H540L${vx + 6} ${vy}Z`, p.lin(0, 214, 0, 460, [0, '#a9b3b9'], [1, '#d5dbde']));
    p.p(`M${vx - 2} ${vy}L60 470H420L${vx + 2} ${vy}Z`, p.lin(0, 214, 0, 460, [0, '#7e8a93'], [1, '#414b52'])).l(`M${vx - 2} ${vy}L60 470M${vx + 2} ${vy}L420 470`, '#eef1f2', 5);
    for (const [a, b] of [[0.98, 0.78], [0.62, 0.48], [0.38, 0.29], [0.23, 0.18]]) { const [q, s] = [naar(240, 470, a), naar(240, 470, b)]; p.p(`M${q[0] - 6 * a} ${q[1]}H${q[0] + 6 * a}L${s[0] + 6 * b} ${s[1]}H${s[0] - 6 * b}Z`, '#ffffff'); }
    const huizen = (kant: 1 | -1) => {
      const K = kant < 0 ? ['#c97552', '#e6d3ae', '#b8603f', '#d9a46c', '#c97552'] : ['#dcc9a4', '#bb6444', '#d08a5c', '#c06a49', '#e0cba6'];
      const k = [1.3, 0.84, 0.56, 0.38, 0.26, 0.17];
      for (let i = 4; i >= 0; i--) {
        const x = vx + kant * 236;
        const m = (u: number, v: number): Pt => { const d = 1 / (1 / k[i] + (1 / k[i + 1] - 1 / k[i]) * u); return naar(x, vy + 200 - v * 330, d); };
        const kl = kant < 0 ? K[i] : tint(K[i], -0.14);
        p.p(`M${[m(0, 0), m(1, 0), m(1, 1), m(0, 1)].map(at).join('L')}Z`, p.lin(...midden(m(0, 1)), ...midden(m(0, 0)), [0, tint(kl, 0.16)], [1, tint(kl, -0.24)]));
        const vak = (u0: number, v0: number, u1: number, v1: number, c: string) => p.p(`M${[m(u0, v0), m(u1, v0), m(u1, v1), m(u0, v1)].map(at).join('L')}Z`, c);
        // The roof leans back from the street
        const [a, b] = [m(0, 1), m(1, 1)];
        const dak = (q: Pt, d: number): Pt => [q[0] + kant * 40 * d, q[1] - 62 * d];
        p.p(`M${[a, b, dak(b, k[i + 1]), dak(a, k[i])].map(at).join('L')}Z`, i % 2 ? '#59646c' : '#9c4631').l(`M${at(a)}L${at(b)}`, '#eef1f2', Math.max(2, 7 * k[i]));
        for (const v of [0.18, 0.62]) for (const u of i < 3 ? [0.14, 0.6] : [0.3]) {
          if (v < 0.3 && u > 0.5) { vak(u - 0.03, 0.02, u + 0.27, 0.4, '#f3f5f6'); vak(u, 0.02, u + 0.24, 0.37, ['#2f7a4c', '#2f6f9f', '#a63a2b', '#39434b', '#2f7a4c'][i]); continue; }
          vak(u - 0.03, v - 0.02, u + 0.29, v + 0.26, '#f3f5f6'); vak(u, v, u + 0.26, v + 0.23, '#5f8ba2'); vak(u, v + 0.1, u + 0.13, v + 0.23, '#cfe9f6');
        }
      }
    };
    huizen(-1); huizen(1);
    for (const [x, k] of [[92, 0.5], [386, 0.56], [58, 0.92], [430, 0.98]] as const) {
      const [a, b] = naar(x, 470, k * 0.8);
      p.gloed(a, b, 40 * k, 9 * k, '#1c2226', 0.5).p(`M${a - 5 * k} ${b}L${a - 4 * k} ${b - 80 * k}H${a + 4 * k}L${a + 5 * k} ${b}Z`, '#6b4a2c');
      for (const [dx, dy, s] of [[0, -112, 40], [-24, -92, 28], [24, -94, 30], [2, -142, 26]]) p.e(a + dx * k, b + dy * k, s * k, s * k * 0.92, p.rad(a + (dx - 12) * k, b + (dy - 14) * k, s * 1.3 * k, s * 1.2 * k, [0, '#a9d670'], [0.5, '#5f9a3e'], [1, '#2f5c22']));
    }
  });
});

/** Grass: blades along a line. */
function gras(p: Teken, x0: number, x1: number, y: number, h: number, n: number): void {
  let [a, b] = ['', ''];
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const s = `M${x.toFixed(0)} ${y + (i % 3) * 3}Q${(x + 1).toFixed(0)} ${(y - h * 0.6).toFixed(0)} ${(x + ((i * 7) % 9) - 4).toFixed(0)} ${(y - h - ((i * 5) % 7)).toFixed(0)}`;
    if (i % 2) a += s; else b += s;
  }
  p.l(a, '#3f7a2c', 3).l(b, '#8cc256', 2.6);
}
/** A flower with petals, its middle at (0, 0), about 60 across. */
export function bloem(p: Teken, x: number, y: number, k: number, kleur: string, n = 9, plat = 0.8): void {
  p.g(`translate(${x} ${y}) scale(${k} ${k * plat})`, () => {
    for (const [ring, s] of [[1, 1], [0.72, 0.8]] as const) for (let i = 0; i < n; i++) {
      const a = (i * 360) / n + (ring < 1 ? 180 / n : 0);
      p.p('M0 4C-14 -8 -13 -30 0 -36C13 -30 14 -8 0 4Z', p.lin(0, -36, 0, 4, [0, tint(kleur, ring < 1 ? 0.5 : 0.26)], [0.6, kleur], [1, tint(kleur, -0.42)]), { t: `rotate(${a}) scale(${s})` });
    }
    p.e(0, 0, 10, 10, p.rad(-3, -4, 12, 12, [0, '#ffe890'], [0.6, '#e2a522'], [1, '#8a5a0c']));
  });
}
/** The garden: a lawn with depth, a border full of flowers, a path of stones, a hedge and a fence behind. */
export const tuin = teken('tuin', (p) => {
  const vorm = 'M12 436L70 236H410L468 436Q468 448 456 448H24Q12 448 12 436Z';
  // The fence behind
  for (let i = 0; i < 9; i++) { const x = 70 + i * 38; p.p(`M${x} 250V150L${x + 16} 134L${x + 32} 150V250Z`, p.lin(x, 0, x + 32, 0, [0, '#ecc994'], [0.7, '#c9975a'], [1, '#8d5f30'])).l(`M${x + 8} 156V240M${x + 21} 152V246`, '#8d5f30', 1.8, { o: 0.4 }); }
  p.p('M66 170H414V182H66ZM66 218H414V230H66Z', p.lin(0, 170, 0, 230, [0, '#d9ab6e'], [1, '#a4733c']));
  p.v(vorm, p.lin(0, 236, 0, 448, [0, '#6fa845'], [0.5, '#86bd55'], [1, '#5b9238']), () => {
    for (let i = 0; i < 6; i++) p.p(`M${96 + i * 52} 236L${40 + i * 74} 448H${77 + i * 74}L${122 + i * 52} 236Z`, '#a5d672', { o: 0.3 });
    // The path and the border with dark soil
    p.p('M300 236C286 290 330 330 300 372C286 402 296 430 300 448H392C392 420 384 396 392 372C408 330 344 290 344 236Z', '#c9bda6');
    for (const [x, y, a, b] of [[322, 252, 17, 7], [330, 278, 21, 9], [346, 308, 26, 11], [342, 344, 32, 13], [340, 386, 36, 15], [346, 430, 40, 17]] as const) p.e(x, y + 4, a, b, '#8a7f6a').e(x, y, a, b, p.lin(x - a, y - b, x + a, y + b, [0, '#eef1f2'], [1, '#a9b3b9']));
    p.p('M70 236C120 252 190 246 236 256C214 292 140 300 84 306L40 330Z', p.lin(0, 236, 0, 330, [0, '#6e4a2c'], [1, '#4a2f1a']));
  });
  // A round bush, flowers in the border, a tree that gives shade
  p.gloed(420, 330, 60, 16, '#16280e', 0.45);
  for (const [x, y, s] of [[408, 296, 38], [438, 304, 30], [424, 276, 30]]) p.e(x, y, s, s * 0.9, p.rad(x - 12, y - 14, s * 1.3, s * 1.2, [0, '#a5d672'], [0.5, '#4f8a35'], [1, '#234c1a']));
  const planten: [number, number, number, string][] = [[96, 250, 0.62, '#e0508a'], [140, 246, 0.6, '#f0a020'], [186, 250, 0.62, '#8f5fc4'], [222, 262, 0.56, '#e8483a'], [82, 282, 0.8, '#f0c22c'], [128, 284, 0.84, '#e8483a'], [176, 280, 0.8, '#f3f0f8'], [58, 312, 0.9, '#8f5fc4'], [104, 314, 0.94, '#e0508a']];
  for (const [x, y, k] of planten) p.l(`M${x} ${y}Q${x + 4} ${y + 22 * k} ${x + 1} ${y + 44 * k}`, '#3f7a2c', 5 * k).p(`M${x + 1} ${y + 36 * k}Q${x + 22 * k} ${y + 16 * k} ${x + 30 * k} ${y + 26 * k}Q${x + 18 * k} ${y + 42 * k} ${x + 1} ${y + 36 * k}Z`, '#5b9238');
  for (const [x, y, k, c] of planten) bloem(p, x, y, k, c);
  gras(p, 24, 290, 446, 14, 60); gras(p, 396, 462, 446, 14, 16);
});

/** A bunch of flowers in a round vase. */
export const boeket = teken('boeket', (p) => {
  p.grond(214, 446, 130, 22, 0.42);
  const stelen: [number, number, number, string, number][] = [[110, 190, 1.06, '#f0a020', 9], [322, 186, 1.06, '#8f5fc4', 10], [158, 116, 1.04, '#e0508a', 9], [272, 112, 1.08, '#f0c22c', 11], [214, 74, 1, '#e8483a', 9], [214, 176, 1.3, '#e8483a', 10], [148, 214, 0.86, '#f3f0f8', 9], [284, 216, 0.9, '#f0a3c0', 9]];
  for (const [x, y] of stelen) p.l(`M${x} ${y}Q${(x + 214) / 2 + 6} ${(y + 300) / 2} 214 306`, '#2f6a24', 8).l(`M${x - 2} ${y}Q${(x + 214) / 2 + 4} ${(y + 300) / 2} 212 306`, '#7fbc4c', 3);
  for (const [x, y, a, k] of [[84, 236, -62, 1.2], [344, 238, 62, 1.2], [120, 150, -40, 1], [312, 148, 42, 1], [184, 48, -14, 0.8], [250, 44, 22, 0.8], [176, 262, -80, 1], [256, 262, 82, 1]] as const) p.g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, () => p.p('M0 34C-24 14 -20 -22 0 -46C20 -22 24 14 0 34Z', p.lin(-18, 0, 18, 0, [0, '#8cc256'], [0.5, '#4f8a35'], [1, '#2f5c22'])).l('M0 32V-34', '#c5e79a', 2, { o: 0.7 }));
  for (const [x, y, k, c, n] of stelen) { p.gloed(x + 5, y + 8, 40 * k, 32 * k, '#1d2a12', 0.45); bloem(p, x, y, k, c, n, 0.94); }
  const vaas = 'M160 284C160 312 104 326 104 376C104 424 150 446 214 446S324 424 324 376C324 326 268 312 268 284Z';
  p.v(vaas, p.lin(104, 0, 324, 0, [0, '#2f7fb5'], [0.25, '#7dbde2'], [0.55, '#2f7fb5'], [1, '#123f63']), () => p.gloed(158, 372, 22, 46, '#ffffff', 0.75, 'rotate(12 158 372)').l('M104 352C150 372 278 372 324 352M104 366C150 386 278 386 324 366', '#e3f2fa', 4, { o: 0.65 }).gloed(300, 420, 40, 40, '#0b2438', 0.5));
  p.e(214, 284, 54, 13, 'none', { stroke: '#a9d8ee', sw: 7 });
});

/** The beach: sea with foam, a parasol in the sand, a towel, a bucket. */
export const strand = teken('strand', (p) => {
  p.v(blok(8, 24, 464, 432, 14), p.lin(0, 24, 0, 210, [0, '#6fc0ea'], [1, '#dff3fb']), () => {
    p.gloed(376, 92, 90, 90, '#fff2b0', 0.9).e(376, 92, 34, 34, p.rad(366, 82, 40, 40, [0, '#fffce6'], [1, '#f8cf3e']));
    p.gloed(110, 80, 70, 16, '#ffffff', 0.95).gloed(150, 70, 50, 18, '#ffffff', 0.9);
    p.p('M8 186H472V330H8Z', p.lin(0, 186, 0, 300, [0, '#1f7fb4'], [0.5, '#39a3c9'], [1, '#8fdbe0']));
    p.l('M40 204H110M180 200H260M330 208H440M70 224H190M260 228H350M400 222H460', '#ffffff', 2.6, { o: 0.5 });
    // The sand and the foam that runs up on it
    const kust = 'M8 276C70 252 120 286 190 270C260 254 300 292 366 276C410 266 440 280 472 272V456H8Z';
    p.p(kust, '#c9a368', { t: 'translate(0 -8)' }).p(kust, p.lin(0, 270, 0, 456, [0, '#e9cf98'], [0.3, '#f6e2b2'], [1, '#dcb878']));
    p.l('M8 270C70 246 120 280 190 264C260 248 300 286 366 270C410 260 440 274 472 266', '#ffffff', 11).l('M8 254C70 232 130 264 196 248C264 234 306 268 370 254C414 246 440 256 472 250', '#ffffff', 4, { o: 0.75 });
    for (let i = 0; i < 60; i++) p.e(20 + ((i * 89) % 440), 306 + ((i * 41) % 140), 2.4, 1.6, i % 2 ? '#a8803e' : '#ffffff', { o: 0.5 });
  });
  // The towel in the shade
  p.gloed(256, 398, 150, 30, '#7a5320', 0.4);
  p.p('M196 372L356 352L426 398L262 424Z', p.lin(196, 352, 426, 424, [0, '#4ba3d4'], [1, '#1f6f9f'])).p('M232 367.500L262 363.800L332 413L299 418ZM292 360L318 357L388 404L360 408.500Z', '#ffffff', { o: 0.92 }).p('M196 372L262 424V431L196 379ZM262 424L426 398V405L262 431Z', '#134a6d');
  // The parasol, tilted: its pole, eight panels
  p.l('M176 420L128 150', '#8a5a2c', 11).l('M173 418L125 150', '#ecc994', 4);
  p.e(178, 424, 26, 8, '#c9a368');
  const top: Pt = [122, 108];
  const rand: Pt[] = [[18, 226], [36, 258], [84, 262], [146, 244], [206, 210], [244, 172], [238, 140]];
  p.p('M18 226C20 190 100 140 180 130C220 124 244 130 238 140C216 176 60 252 36 258Z', '#7d2318');
  for (let i = 0; i < 6; i++) {
    const [a, b] = [rand[i], rand[i + 1]];
    const c = i % 2 ? '#fdf8ec' : '#d9402f';
    p.p(`M${at(top)}Q${(top[0] + a[0]) / 2 - 34 + i * 12} ${(top[1] + a[1]) / 2 - 24} ${at(a)}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 - 12} ${at(b)}Q${(top[0] + b[0]) / 2 - 22 + i * 12} ${(top[1] + b[1]) / 2 - 26} ${at(top)}Z`, p.lin(...top, ...midden(b), [0, tint(c, 0.2)], [0.5, c], [1, tint(c, -0.22)]));
  }
  p.e(121, 104, 7, 7, '#8a5a2c');
  // The bucket and its spade
  p.gloed(420, 440, 40, 9, '#7a5320', 0.5).l('M446 436L456 372', '#c9402f', 7).p('M388 388H436L428 436Q412 442 396 436Z', p.lin(388, 0, 436, 0, [0, '#ffe58a'], [0.4, '#f6c92e'], [1, '#b98106'])).e(412, 388, 24, 7, '#8d6a1a').l('M389 386C392 352 432 352 435 386', '#dfe5e8', 4);
});

/** The slide of a playground: a ladder with hand rails, the chute that runs down to us. */
export const glijbaan = teken('glijbaan', (p) => {
  const r = kijk(460, 130, 330, { hoek: 26, neer: 13, ver: 1700 }, [10, 470, 446]);
  const B = '#2f7fb5';
  const R = '#d9402f';
  p.grond(...midden(r(240, 65, 0)), 232, 46, 0.36);
  const paal = (q: Punt[], c = B, w = 13, h = 0) => stang(p, r, q, w, c, h);
  // The far side: ladder post, rail, platform post
  paal([[10, 118, 0], [96, 118, 214], [96, 118, 318], [160, 118, 318], [172, 118, 226]], R, 12, 24);
  paal([[166, 118, 0], [166, 118, 208]]);
  for (let i = 1; i < 6; i++) { const [x, z] = [10 + i * 14.6, i * 36]; const t: Punt[] = [[x - 9, 12, z], [x + 11, 12, z], [x + 11, 118, z], [x - 9, 118, z]]; vel(p, r, t, '#dfe5e8'); vel(p, r, [[x - 9, 12, z], [x + 11, 12, z], [x + 11, 12, z - 8], [x - 9, 12, z - 8]], '#6b767e'); }
  // The platform
  prisma(p, r, [[92, 214], [172, 214], [172, 202], [92, 202]], 8, 122, '#f2bd22');
  // The chute: its hollow, both walls, the run-out
  const n = 18;
  const x = (t: number) => 168 + t * 292;
  const z = (t: number) => (t < 0.82 ? 212 - 186 * (0.5 - 0.5 * Math.cos((t / 0.82) * Math.PI)) * 0.98 : 30);
  const G = '#f2bd22';
  for (let i = 0; i < n; i++) { const [a, b] = [i / n, (i + 1) / n]; vel(p, r, [[x(a), 112, z(a) + 34], [x(b) + 0.6, 112, z(b) + 34], [x(b) + 0.6, 112, z(b)], [x(a), 112, z(a)]], tint(G, -0.2)); }
  for (let i = 0; i < n; i++) { const [a, b] = [i / n, (i + 1) / n]; const st = (z(a) - z(b)) / 14; vel(p, r, [[x(a), 18, z(a)], [x(b) + 0.8, 18, z(b)], [x(b) + 0.8, 112, z(b)], [x(a), 112, z(a)]], tint(G, 0.5 - st * 0.42)); }
  for (let i = 0; i < n; i++) { const [a, b] = [i / n, (i + 1) / n]; vel(p, r, [[x(a), 14, z(a) + 34], [x(b) + 0.6, 14, z(b) + 34], [x(b) + 0.6, 14, z(b) - 6], [x(a), 14, z(a) - 6]], tint(G, -0.06 - i * 0.012)); }
  const rand = (y: number) => Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${at(r(x(i / n), y, z(i / n) + 35))}`).join('');
  p.l(rand(112), '#a87a0c', 8).l(rand(112), '#ffe58a', 4).l(rand(14), '#a87a0c', 10).l(rand(14), '#ffe58a', 5, { t: 'translate(-1 -2)' });
  paal([[424, 14, 26], [424, 14, 0]]); paal([[424, 112, 26], [424, 112, 0]]);
  // The near side
  paal([[166, 12, 0], [166, 12, 208]]);
  paal([[10, 12, 0], [96, 12, 214], [96, 12, 318], [160, 12, 318], [172, 12, 232]], R, 13, 24);
});

/** One seat of the waiting room at x, its curved shell. */
function kuip(p: Teken, r: Plek, x: number, kleur: string): void {
  prisma(p, r, [[x, 262], [x + 12, 276], [x + 88, 276], [x + 100, 262], [x + 96, 128], [x + 4, 128]], 104, 114, kleur);
  p.op(zij(r, 300, 104), () => p.gloed(x + 34, 70, 34, 34, '#ffffff', 0.34).l(`M${x + 12} 150Q${x + 50} 162 ${x + 88} 150`, tint(kleur, -0.5), 3, { o: 0.5 }));
  prisma(p, r, [[x + 2, 122], [x + 98, 122], [x + 98, 108], [x + 2, 108]], 4, 108, kleur);
  p.op(bovenop(r, 122), () => p.p(blok(x + 4, 6, 92, 98, 18), p.lin(x, 104, x + 96, 6, [0, tint(kleur, -0.1)], [1, tint(kleur, 0.42)])));
}
/** The waiting room: four seats on one steel beam, a low table with a magazine, a plant. */
export const wachtruimte = teken('wachtruimte', (p) => {
  const r = kijk(470, 190, 290, { hoek: 24, neer: 15, ver: 1700 }, [8, 472, 440]);
  p.grond(...midden(r(210, 70, 0)), 228, 56, 0.4);
  const S = '#aeb8be';
  for (const x of [54, 356]) { stang(p, r, [[x, 60, 96], [x, 60, 8]], 15, S); stang(p, r, [[x, 2, 4], [x, 120, 4]], 13, '#59646c'); }
  prisma(p, r, [[0, 108], [412, 108], [412, 94], [0, 94]], 48, 70, S);
  for (const x of [0, 104, 208, 312]) kuip(p, r, x, '#2f6f9f');
  // The table at the end
  p.gloed(...midden(r(466, 40, 0)), 50, 14, '#20303c', 0.4);
  for (const [x, y] of [[432, 84], [500, 84], [432, 6], [500, 6]]) stang(p, r, [[x, y, 84], [x, y, 0]], 8, '#59646c');
  prisma(p, r, [[424, 96], [508, 96], [508, 86], [424, 86]], 0, 92, '#c9975a');
  p.op(bovenop(r, 97), () => p.p('M440 16L484 8L494 64L450 72Z', '#d9402f').p('M446 22L480 16L483 32L449 38Z', '#fff3df').p('M474 40L502 34L506 76L478 82Z', '#3f86b4', { t: 'translate(-6 4)' }));
});

/** The detection gate at the door of a shop: two clear panels with a rim, their red lamps on. */
export const poortje = teken('poortje', (p) => {
  const r = kijk(320, 170, 400, { hoek: 28, neer: 11, ver: 1600 }, [50, 430, 446]);
  vel(p, r, [[-20, -30, 0], [340, -30, 0], [340, 200, 0], [-20, 200, 0]], '#dfe4e6');
  p.op(bovenop(r, 0), () => { for (const x of [60, 140, 220, 300]) p.l(`M${x} -30V200`, '#b9c3c9', 2); for (const y of [30, 100, 170]) p.l(`M-20 ${y}H340`, '#b9c3c9', 2); p.p(blok(46, 20, 228, 130, 4), '#59646c').p(blok(58, 30, 204, 110, 3), '#7e8a93'); });
  for (const x of [0, 296]) {
    p.gloed(...midden(r(x + 12, 85, 0)), 70, 22, '#1c2226', 0.45);
    const om = (d: number): Pt[] => [[d, 40 + d * 0], [d, 340], [30, 388 - d], [140, 388 - d], [170 - d, 340], [170 - d, 40]];
    const vlak = (q: Pt[], X: number) => `M${q.map(([y, z]) => at(r(X, y, z))).join('L')}Z`;
    // The rim with its thickness, the clear plastic, the coil in it
    for (let i = 5; i >= 0; i--) p.p(vlak(om(0), x + i * 4), i ? tint('#c3cdd3', -0.1 - i * 0.03) : '#f3f5f6');
    p.p(vlak(om(16), x + 0), p.lin(...midden(r(x, 0, 380)), ...midden(r(x, 170, 60)), [0, '#eaf6fb'], [0.5, '#a9cfe0'], [1, '#6f98ab']));
    p.p(vlak([[16, 200], [16, 330], [90, 370], [110, 370]], x), '#ffffff', { o: 0.4 });
    p.l(vlak(om(36), x), '#8a969e', 5).l(vlak([[60, 90], [60, 330], [110, 330], [110, 90]], x), '#8a969e', 4);
    prisma(p, (a, b, c) => r(x + a, b, c), [[-10, 46], [34, 46], [34, 0], [-10, 0]], -6, 176, '#39434b');
    // The lamp on top
    const [a, b] = r(x + 10, 85, 392);
    p.gloed(a, b - 18, 52, 40, '#ff5a48', 0.55).p(`M${a - 24} ${b + 4}V${b - 16}Q${a - 22} ${b - 40} ${a} ${b - 40}Q${a + 22} ${b - 40} ${a + 24} ${b - 16}V${b + 4}Q${a} ${b + 14} ${a - 24} ${b + 4}Z`, p.rad(a - 8, b - 26, 34, 38, [0, '#ffc9c0'], [0.4, '#ee4e3e'], [1, '#8d150c']));
  }
});

/** A cupboard and a sofa with a low table before it. */
export const meubels = teken('meubels', (p) => {
  const r = kijk(520, 330, 340, { hoek: 26, neer: 15, ver: 1800 }, [6, 474, 440]);
  p.grond(...midden(r(110, 270, 0)), 110, 34, 0.42).grond(...midden(r(360, 200, 0)), 170, 46, 0.42);
  const H = '#b07a45';
  // The cupboard with two panelled doors
  for (const [x, y] of [[24, 200], [170, 200]]) prisma(p, r, [[x, 18], [x + 20, 18], [x + 16, 0], [x + 4, 0]], y, y + 18, '#5c3a1c');
  prisma(p, r, [[10, 322], [204, 322], [204, 16], [10, 16]], 196, 320, H);
  p.op(zij(r, 340, 196), () => {
    for (let i = 0; i < 12; i++) p.l(`M${20 + i * 16} 20C${24 + i * 16} 110 ${16 + i * 16} 210 ${22 + i * 16} 322`, '#7a4f24', 1.8, { o: 0.4 });
    for (const x of [20, 110]) for (const [y, h] of [[34, 120], [170, 138]]) p.p(blok(x, y, 84, h, 2), p.lin(x, y, x + 84, y + h, [0, '#8a5c30'], [0.3, '#b98249'], [1, '#d9a86c'])).l(`M${x} ${y + h}V${y}H${x + 84}`, '#5c3a1c', 3.4, { o: 0.7 });
    p.l('M107 24V322', '#5c3a1c', 4).e(98, 176, 6, 6, '#f3d27a').e(116, 176, 6, 6, '#f3d27a');
  });
  prisma(p, r, [[0, 338], [214, 338], [210, 322], [4, 322]], 186, 326, tint(H, -0.1));
  // The sofa
  const K = '#3f7fa8';
  for (const [x, y] of [[252, 140], [500, 140]]) stang(p, r, [[x, y, 24], [x, y, 0]], 11, '#5c3a1c');
  prisma(p, r, [[236, 80], [516, 80], [516, 22], [236, 22]], 130, 290, tint(K, -0.12));
  prisma(p, r, [[244, 176], [258, 194], [494, 194], [508, 176], [508, 70], [244, 70]], 250, 296, K);
  for (const x of [270, 378]) {
    prisma(p, r, [[x, 166], [x + 12, 178], [x + 94, 178], [x + 106, 166], [x + 106, 100], [x, 100]], 226, 252, tint(K, 0.12));
    prisma(p, r, [[x, 98], [x + 8, 108], [x + 98, 108], [x + 106, 98], [x + 106, 78], [x, 78]], 126, 230, tint(K, 0.12));
  }
  for (const x of [228, 484]) prisma(p, r, [[x, 124], [x + 10, 140], [x + 30, 140], [x + 40, 124], [x + 40, 24], [x, 24]], 122, 292, K);
  // The low table
  for (const [x, y] of [[300, 84], [440, 84], [300, 16], [440, 16]]) stang(p, r, [[x, y, 58], [x, y, 0]], 9, '#8a5c30');
  prisma(p, r, [[284, 68], [456, 68], [456, 58], [284, 58]], 4, 96, '#d3a062');
  const [a, b] = r(330, 50, 68);
  p.p(`M${a - 10} ${b - 18}H${a + 10}L${a + 8} ${b}H${a - 8}Z`, p.lin(a - 10, 0, a + 10, 0, [0, '#ffffff'], [1, '#a9b4ba'])).e(a, b - 18, 10, 3.4, '#6b3f1c');
  p.op(bovenop(r, 69), () => p.p('M374 30L420 24L426 64L380 70Z', '#d9402f').p('M380 36L414 31L417 44L383 49Z', '#fff3df'));
});

/** A ladder that leans back: `n` rungs, the one at `geel` lit. */
export function ladder(p: Teken, x: number, y: number, h: number, n: number, geel = -1, b = 110): void {
  const [dx, dy] = [h * 0.16, -h];
  const [bx, by] = [b, b * 0.16];
  const W = 17;
  // The far edges of both rails, the treads, then the near faces
  for (const k of [0, 1]) p.p(`M${x + bx * k + W} ${y + by * k}L${x + bx * k + W + 13} ${y + by * k - 8}L${x + bx * k + dx + W + 13} ${y + by * k + dy - 8}L${x + bx * k + dx + W} ${y + by * k + dy}Z`, '#8d3f08');
  for (let i = 0; i < n; i++) {
    const t = (i + 0.7) / n;
    const [a, c] = [x + dx * t + W, y + dy * t];
    const k = i === geel ? '#f6c92e' : '#c3cdd3';
    p.p(`M${a} ${c}L${a + bx - W} ${c + by}L${a + bx - W + 26} ${c + by - 15}L${a + 26} ${c - 15}Z`, p.lin(a, c - 15, a + bx, c + by, [0, tint(k, 0.5)], [1, k])).p(`M${a} ${c}L${a + bx - W} ${c + by}V${c + by + 12}L${a} ${c + 12}Z`, tint(k, -0.36)).l(`M${a + 14} ${c - 5}L${a + bx - W + 12} ${c + by - 6}`, tint(k, -0.3), 2.4, { o: 0.6, dash: '7 5' });
  }
  for (const k of [0, 1]) {
    const [a, c] = [x + bx * k, y + by * k];
    p.p(`M${a} ${c}L${a + dx} ${c + dy}H${a + dx + W}L${a + W} ${c}Z`, p.lin(a, 0, a + W + dx, 0, [0, '#ffa55c'], [0.5, '#ee7d1e'], [1, '#c65c0a'])).p(`M${a + dx} ${c + dy}H${a + dx + W}L${a + dx + W + 13} ${c + dy - 8}H${a + dx + 13}Z`, '#ffc890');
    p.p(`M${a - 5} ${c - 4}H${a + W + 5}L${a + W + 14} ${c - 11}V${c + 7}L${a + W + 6} ${c + 15}H${a - 5}Z`, p.lin(a, c, a + W, c + 14, [0, '#59646c'], [1, '#14191c']));
  }
}
export const ladderTrede = teken('ladder-trede', (p) => { p.grond(290, 436, 130, 24, 0.4); ladder(p, 196, 414, 380, 5, 2, 132); });
export const ladders = teken('ladders', (p) => {
  p.grond(130, 436, 100, 20, 0.4).grond(292, 440, 110, 20, 0.4);
  ladder(p, 50, 422, 210, 4, -1, 84); ladder(p, 206, 422, 380, 8, -1, 92);
  // The measuring rod beside them
  p.p('M418 22H448V438H418Z', p.lin(418, 0, 448, 0, [0, '#ffe58a'], [1, '#e8b81e'])).p('M448 22L460 14V430L448 438ZM418 22L430 14H460L448 22Z', '#a87a0c');
  for (let i = 0; i < 20; i++) p.l(`M418 ${42 + i * 20}H${i % 5 ? 430 : 440}`, '#3a2a04', i % 5 ? 3 : 4.6, { cap: 'butt' });
});
