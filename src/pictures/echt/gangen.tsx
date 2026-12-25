import { vel } from './bouw';
import { kijk, voor, zij } from './ruimte';
import { metselwerk } from './steen';
import { blok, plane, teken, tint, type Teken } from './teken';

/** Rooms you look into: a corridor, the escape route, a marked walkway, a bedroom; and the town hall and a shopping basket (25 December 2026), in "Echt licht". */

/** An empty corridor: near edge the card, far wall x 180 to 300, y 146 to 306. Planes of the walls run from near (0) to far (1). */
const [V0, V1, W0, W1] = [180, 300, 146, 306];
const links = plane([34, 40], [V0, W0], [V0, W1], [34, 440]);
const rechts = plane([446, 40], [V1, W0], [V1, W1], [446, 440]);
const vloer = plane([V0, W1], [V1, W1], [446, 440], [34, 440]);
const plafond = plane([34, 40], [446, 40], [V1, W0], [V0, W0]);
function koker(p: Teken, muur: string, grond: string): void {
  p.p(blok(34, 40, 412, 400, 8), muur);
  p.p('M34 48C34 42 36 40 42 40H438C444 40 446 42 446 48L300 146H180Z', p.lin(0, 40, 0, 146, [0, '#ffffff'], [1, '#c4ced4']));
  p.p(`M34 40L${V0} ${W0}V${W1}L34 440Z`, p.lin(34, 0, V0, 0, [0, tint(muur, 0.2)], [1, tint(muur, -0.14)])).p(`M446 40L${V1} ${W0}V${W1}L446 440Z`, p.lin(446, 0, V1, 0, [0, tint(muur, -0.06)], [1, tint(muur, -0.24)]));
  p.p(`M34 440L${V0} ${W1}H${V1}L446 440Z`, p.lin(0, W1, 0, 440, [0, tint(grond, -0.2)], [1, tint(grond, 0.16)]));
  p.p(blok(V0, W0, V1 - V0, W1 - W0), p.lin(0, W0, 0, W1, [0, tint(muur, 0.3)], [1, tint(muur, -0.04)]));
  p.op(plafond, () => { for (const [a, b] of [[0.12, 0.34], [0.56, 0.68], [0.82, 0.9]]) p.p(`M0.42 ${a}H0.58V${b}H0.42Z`, '#fff7cf').l(`M0.42 ${a}H0.58V${b}H0.42Z`, '#aab5bc', 2); });
  for (const m of [links, rechts]) p.op(m, () => p.p('M0 0.955H1V1H0Z', '#ffffff', { o: 0.85 }));
}
/** A door in a side wall, from u0 to u1 along it. */
const zijdeur = (p: Teken, m: typeof links, u0: number, u1: number, kleur: string) => p.op(m, () => {
  const d = u1 - u0;
  p.p(`M${u0 - d * 0.1} 0.2H${u1 + d * 0.1}V1H${u0 - d * 0.1}Z`, '#f3f5f6').p(`M${u0} 0.24H${u1}V0.99H${u0}Z`, kleur).p(`M${u0 + d * 0.16} 0.3H${u1 - d * 0.16}V0.5H${u0 + d * 0.16}Z`, '#a9d0e2').p(`M${u0 + d * 0.16} 0.58H${u1 - d * 0.16}V0.9H${u0 + d * 0.16}Z`, tint(kleur, -0.3), { o: 0.6 });
  p.p(`M${u0 + d * 0.06} 0.62H${u0 + d * 0.22}V0.645H${u0 + d * 0.06}Z`, '#f2c14a');
});
/** The hallway: two doors on each side, a window at the end, a runner on a wooden floor. */
export const gang = teken('gang', (p) => {
  koker(p, '#e9e2d2', '#c99a62');
  p.op(vloer, () => { for (let i = 1; i < 10; i++) p.l(`M${i / 10} 0V1`, '#7d5028', 1.6, { o: 0.5 }); for (const y of [0.06, 0.14, 0.26, 0.42, 0.66]) p.l(`M0 ${y}H1`, '#7d5028', 1.2, { o: 0.3 }); p.p('M0.33 0H0.67V1H0.33Z', '#8f3a30').l('M0.37 0V1M0.63 0V1', '#e8c98a', 4, { o: 0.8 }); });
  p.p(blok(210, 172, 60, 74, 2), '#ffffff').p(blok(216, 178, 48, 62), p.lin(216, 178, 264, 240, [0, '#e4f4fb'], [1, '#8fc4de'])).l('M240 178V240M216 206H264', '#ffffff', 5).p(blok(204, 246, 72, 6, 1), '#aab5bc').p('M216 262H264L282 306H198Z', '#ffffff', { o: 0.16 });
  for (const [a, b] of [[0.12, 0.4], [0.58, 0.78]]) { zijdeur(p, links, a, b, '#2f74b5'); zijdeur(p, rechts, a, b, '#28639b'); }
  p.op(links, () => p.p('M0.45 0.36H0.53V0.52H0.45Z', '#8a5a30').p('M0.46 0.375H0.52V0.505H0.46Z', '#cfe3c8'));
});

const NOOD = '#138a55';
/** The green sign of the emergency exit: a running figure to the door, 100 by 46. */
const nooduit = (p: Teken, x: number, y: number, s: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
  p.p(blok(-52, -25, 104, 50, 4), '#0b4d2f').p(blok(-52, -27, 104, 50, 4), p.lin(-52, -27, 52, 23, [0, '#24b070'], [1, NOOD]));
  p.p('M22 -20H44V17H22Z', '#ffffff').e(2, -15, 5, 5, '#ffffff').l('M0 -8L-6 4', '#ffffff', 8).l('M-6 4L4 9L2 18M-6 4L-13 10L-22 9M-1 -7L9 -3L15 -7M-2 -7L-12 -6L-15 1', '#ffffff', 4.4);
});
/** The escape route: a green lane with white arrows on the floor of a corridor, up to the open exit under its sign. */
export const vluchtweg = teken('vluchtweg', (p) => {
  koker(p, '#d9e0e3', '#8b98a1');
  p.op(vloer, () => { p.p('M0.27 0H0.73V1H0.27Z', NOOD).l('M0.27 0V1M0.73 0V1', '#ffffff', 3.4, { o: 0.9 }); for (const [y, h] of [[0.62, 0.2], [0.33, 0.13], [0.15, 0.08], [0.05, 0.04]]) p.p(`M0.5 ${y}L0.66 ${y + h * 0.7}V${y + h * 1.12}L0.5 ${y + h * 0.42}L0.34 ${y + h * 1.12}V${y + h * 0.7}Z`, '#ffffff'); });
  p.p(blok(204, 184, 72, 122), '#59646c').p(blok(210, 190, 60, 116), p.lin(0, 190, 0, 306, [0, '#a8d8f0'], [0.62, '#e4f4fb'], [0.63, '#7fb35c'], [1, '#4d8a3a'])).p('M270 190L298 178V318L270 306Z', p.lin(270, 0, 298, 0, [0, '#c4ced4'], [1, '#77858f'])).p(blok(290, 246, 5, 16, 2), '#39434a');
  p.gloed(240, 162, 60, 28, '#4fe09a', 0.5); nooduit(p, 240, 162, 0.62);
  p.op(links, () => p.p('M0.3 0.4H0.46V0.52H0.3Z', '#f3f5f6').p('M0.62 0.52H0.7V0.82H0.62Z', '#cf3228').p('M0.64 0.5H0.68V0.53H0.64Z', '#20282e'));
  zijdeur(p, rechts, 0.24, 0.5, '#77858f');
});

/** The marked walkway across a yard: green paint with yellow lines and a walking figure; a safety barrier on its right, a forklift's lane on the other side. */
export const looppad = teken('looppad', (p) => {
  p.v(blok(24, 48, 432, 384, 10), '#b9c2c7', () => {
    p.p(blok(24, 48, 432, 96), p.lin(0, 48, 0, 144, [0, '#d5dde1'], [1, '#aab5bc']));
    for (let x = 30; x < 460; x += 16) p.l(`M${x} 48V140`, '#8b98a1', 2, { o: 0.4 });
    p.p(blok(60, 74, 76, 70), '#39434a').p(blok(66, 80, 64, 64), '#7d8b94').l('M66 92H130M66 104H130M66 116H130M66 128H130', '#59646c', 2).p(blok(318, 88, 40, 56), '#2f7a4c').p(blok(326, 96, 24, 18), '#a9d0e2');
    p.p('M24 144H456V432H24Z', p.lin(0, 144, 0, 432, [0, '#98a5ad'], [1, '#cfd8dc']));
    for (let i = 0; i < 60; i++) p.e(30 + ((i * 137) % 420), 150 + ((i * 89) % 280), 2 + (i % 3), 1.2, i % 2 ? '#7d8b94' : '#e9edef', { o: 0.5 });
    p.p('M196 144H262L350 432H72Z', p.lin(0, 144, 0, 432, [0, '#2a7a4a'], [1, '#3fa566'])).l('M196 144L72 432M262 144L350 432', '#c9951a', 15, { t: 'translate(2 3)', cap: 'butt' }).l('M196 144L72 432M262 144L350 432', '#f6c63a', 13, { cap: 'butt' });
    p.p('M100 420L120 380L150 400L140 432ZM280 300L300 296L306 320L288 322Z', '#2a7a4a', { o: 0.35 });
  });
  const m = plane([163, 238], [277, 238], [322, 404], [112, 404]);
  p.op(m, () => { p.e(0.52, 0.1, 0.1, 0.085, '#ffffff'); p.l('M0.5 0.27L0.47 0.56', '#ffffff', 19).l('M0.47 0.56L0.6 0.72L0.64 0.95M0.47 0.56L0.38 0.76L0.24 0.92M0.5 0.27L0.66 0.4L0.76 0.38M0.49 0.27L0.34 0.38L0.31 0.52', '#ffffff', 12); });
  const paal = (x: number, y: number, s: number) => { p.e(x + 4 * s, y, 20 * s, 7 * s, '#39434a', { o: 0.35 }); p.p(blok(x - 9 * s, y - 118 * s, 18 * s, 118 * s, 3 * s), p.lin(x - 9 * s, 0, x + 9 * s, 0, [0, '#ffe08a'], [0.4, '#f2b632'], [1, '#a5740c'])); for (const k of [30, 66]) p.p(blok(x - 9 * s, y - k * s, 18 * s, 15 * s), '#20282e'); };
  for (const h of [0.86, 0.46]) { const q = (x: number, y: number, s: number, t: number) => `${x} ${(y - 118 * s * (h + t)).toFixed(1)}`; p.p(`M${q(292, 172, 0.42, 0.07)}L${q(408, 420, 1.12, 0.07)}L${q(408, 420, 1.12, -0.07)}L${q(292, 172, 0.42, -0.07)}Z`, p.lin(0, 100, 0, 380, [0, '#dba21c'], [1, '#ffd454'])); }
  paal(292, 172, 0.42); paal(336, 268, 0.7); paal(408, 420, 1.12);
});

/** A small bedroom: window with curtains, a made bed with a wooden frame, a bedside table with a lamp and a mug, a rug. */
export const slaapkamer = teken('slaapkamer', (p) => {
  p.v(blok(24, 44, 432, 392, 12), '#e6eef1', () => {
    p.p('M24 44H456V310H24Z', p.lin(24, 44, 456, 310, [0, '#eaf1f2'], [1, '#c3d2d8'])).p('M24 310H456V436H24Z', p.lin(0, 310, 0, 436, [0, '#b9834a'], [1, '#dcae74']));
    for (const x of [-40, 40, 120, 200, 280, 360, 440, 520]) p.l(`M${240 + (x - 240) * 0.8} 310L${240 + (x - 240) * 1.3} 436`, '#7d5028', 1.8, { o: 0.5 });
    p.p('M24 302H456V312H24Z', '#ffffff');
    p.p(blok(276, 86, 132, 126, 2), '#ffffff').p(blok(286, 96, 112, 106), p.lin(286, 96, 398, 202, [0, '#bfe2f6'], [0.7, '#e8f6fc'], [1, '#a8cf8e'])).l('M342 96V202M286 146H398', '#ffffff', 7).p(blok(268, 210, 148, 10, 2), '#dfe5e8');
    p.l('M250 74H434', '#6b4020', 6).e(250, 74, 6, 6, '#6b4020').e(434, 74, 6, 6, '#6b4020');
    for (const [x, k] of [[258, 1], [426, -1]]) { p.p(`M${x} 78H${x + 40 * k}C${x + 36 * k} 140 ${x + 26 * k} 200 ${x + 32 * k} 250H${x}Z`, p.lin(x, 0, x + 40 * k, 0, [0, '#3a7fb0'], [0.5, '#6aa9d2'], [1, '#2f6f9f'])); for (const d of [10, 20, 29]) p.l(`M${x + d * k} 80C${x + d * k * 0.9} 140 ${x + d * k * 0.8} 200 ${x + d * k * 0.9} 248`, '#1f4f74', 2.4, { o: 0.45 }); }
    p.p(blok(96, 92, 90, 66, 2), '#8a5a30').p(blok(103, 99, 76, 52), '#cfe6ee').p('M103 151V132L126 114L144 130L158 120L179 138V151Z', '#6f9f62');
    p.e(250, 398, 176, 30, '#a04a3a').e(250, 398, 160, 24, 'none', { stroke: '#ecc98a', sw: 4 });
  });
  p.e(176, 402, 150, 16, '#3f240e', { o: 0.35 });
  p.p('M34 224C34 212 42 206 54 206H62C74 206 80 212 80 224V404H34Z', p.lin(34, 0, 80, 0, [0, '#c08a50'], [1, '#7d4e24'])).p(blok(298, 306, 20, 98, 3), p.lin(298, 0, 318, 0, [0, '#c08a50'], [1, '#6b4020'])).p(blok(60, 346, 246, 34, 2), p.lin(0, 346, 0, 380, [0, '#cf9d60'], [1, '#8a5a30']));
  p.p('M66 294H296C304 294 308 300 308 308V348H66Z', p.lin(0, 294, 0, 348, [0, '#ffffff'], [1, '#c4ced4']));
  p.p('M74 300C66 282 72 262 92 260C112 256 142 258 156 266C166 274 164 296 154 302C130 308 92 308 74 300Z', p.rad(104, 270, 60, 44, [0, '#ffffff'], [1, '#c9d3d8'])).l('M88 270C96 276 98 286 94 296M146 268C140 276 142 288 146 294', '#98a5ad', 2.4, { o: 0.7 });
  p.p('M142 288C190 272 270 274 304 292C316 302 316 340 312 366C304 376 292 366 282 372C268 378 256 366 242 372C226 378 214 366 200 372C186 378 172 368 158 372C150 350 158 316 142 288Z', p.lin(142, 276, 312, 372, [0, '#6fb0e4'], [0.5, '#2f74b5'], [1, '#1b4a78'])).p('M142 288C190 272 270 274 304 292L306 306C268 290 194 288 148 302Z', '#ffffff').l('M186 312C190 334 188 352 184 366M236 308C244 330 242 350 236 366M284 312C290 334 290 350 286 366', '#143c66', 3, { o: 0.45 }).l('M206 306C212 330 210 348 206 366M262 306C270 326 268 350 262 364', '#cfe5f5', 2.4, { o: 0.45 });
  p.e(388, 404, 56, 9, '#3f240e', { o: 0.35 }); for (const x of [350, 414]) p.p(blok(x, 330, 11, 74, 2), p.lin(x, 0, x + 11, 0, [0, '#cf9d60'], [1, '#7d4e24']));
  p.p(blok(348, 330, 80, 26, 2), p.lin(0, 330, 0, 356, [0, '#cf9d60'], [1, '#8a5a30'])).e(388, 344, 4, 4, '#f2c14a').p('M346 318H430L438 332H338Z', p.lin(0, 318, 0, 332, [0, '#f0cb98'], [1, '#d9ab72']));
  p.gloed(370, 270, 56, 44, '#ffd977', 0.55); p.p(blok(366, 282, 7, 36), '#8b98a1').e(370, 321, 17, 5, '#59646c').p('M354 250H386L396 288H344Z', p.lin(344, 250, 396, 288, [0, '#fff5d0'], [1, '#f0be5a']));
  p.p('M402 298H424V320C424 326 402 326 402 320Z', p.lin(402, 0, 424, 0, [0, '#ef7a6c'], [1, '#a8281f'])).e(413, 298, 11, 3.4, '#6b2a14').l('M424 303C434 302 434 316 424 316', '#c9372c', 4.4);
});

/** The town hall: two storeys of brick with stone bands, a stepped middle gable with a clock, steps, a slate roof. The flag pole's foot is at (228, 76). */
export const stadhuis = teken('stadhuis', (p) => {
  const [l, b, h, nok] = [400, 190, 190, 262];
  const r = kijk(l, b, 330, { hoek: 26, neer: 10, ver: 1900 }, [16, 464, 420]);
  const [gx, gy] = r(l / 2, b / 2, 0); p.grond(gx, gy + 6, 214, 40, 0.4);
  const ruit = (x: number, y: number, w: number, k: number) => { p.p(blok(x - 6, y - 8, w + 12, k + 14, 1), '#efe6d3').p(blok(x, y, w, k), p.lin(x, y, x + w, y + k, [0, '#cfe9f6'], [0.5, '#6f9fb8'], [1, '#2f5a72'])).l(`M${x + w / 2} ${y}V${y + k}M${x} ${y + k * 0.36}H${x + w}`, '#f7f3ea', 3.6).p(blok(x - 9, y + k + 5, w + 18, 6, 1), '#c9bfa9'); };
  p.op(voor(r, h, l), () => { metselwerk(p, 0, 0, b, h, { sl: 28, sh: 10, voeg: 2, kleur: '#84402b', mortel: '#93887a' }); p.p(blok(0, 88, b, 8), '#c9bfa9').p(blok(0, 172, b, 18), '#8b8576'); for (const u of [24, 82, 140]) { ruit(u, 28, 28, 46); ruit(u, 112, 28, 46); } });
  vel(p, r, [[l, 0, 0], [l, b, 0], [l, b, h], [l, 0, h]], '#1b1a2a', 0.18);
  p.op(zij(r, h, 0), () => { metselwerk(p, 0, 0, l, h, { sl: 28, sh: 10, voeg: 2, kleur: '#b8604a' }); p.p(blok(0, 88, l, 8), '#efe6d3').p(blok(0, 172, l, 18), '#b3aa98'); for (const u of [22, 76, 294, 348]) { ruit(u, 28, 30, 46); ruit(u, 112, 30, 46); } });
  vel(p, r, [[-10, -10, h], [l + 10, -10, h], [l - 40, b / 2, nok], [40, b / 2, nok]], p.lin(0, r(0, b / 2, nok)[1], 0, r(0, 0, h)[1], [0, '#59646c'], [1, '#7f8d97']));
  vel(p, r, [[l + 10, -10, h], [l + 10, b + 10, h], [l - 40, b / 2, nok]], '#2d373e');
  for (let i = 1; i < 6; i++) { const k = i / 6; const [s, t] = [r(-10 + 50 * k, -10 + (b / 2 + 10) * k, h + (nok - h) * k), r(l + 10 - 50 * k, -10 + (b / 2 + 10) * k, h + (nok - h) * k)]; p.l(`M${s[0]} ${s[1]}L${t[0]} ${t[1]}`, '#20282e', 1.8, { o: 0.4 }); }
  vel(p, r, [[-10, -10, h - 8], [l + 10, -10, h - 8], [l + 10, -10, h + 3], [-10, -10, h + 3]], '#efe6d3'); vel(p, r, [[l + 10, -10, h - 8], [l + 10, b + 10, h - 8], [l + 10, b + 10, h + 3], [l + 10, -10, h + 3]], '#b3aa98');
  // the middle part with its stepped gable
  const H = 330; const y0 = -26;
  vel(p, r, [[270, y0, 0], [270, 0, 0], [270, 0, 232], [270, y0, 232]], '#6d3221');
  p.op(zij(r, H, y0), () => {
    const trap = 'M130 330V98H144V74H160V50H178V28H222V50H240V74H256V98H270V330Z';
    p.v(trap, '#b8604a', () => metselwerk(p, 130, 20, 140, 310, { sl: 28, sh: 10, voeg: 2, kleur: '#c0674e' }));
    for (const [x, w, y] of [[126, 22, 94], [140, 24, 70], [156, 26, 46], [174, 52, 24], [236, 24, 46], [252, 24, 70], [266, 8, 94]]) p.p(blok(x, y, w, 7, 1), '#efe6d3');
    p.e(200, 86, 27, 27, '#8a5f08').e(200, 85, 24, 24, p.rad(192, 76, 32, 32, [0, '#ffffff'], [1, '#d9dfe2'])); for (let i = 0; i < 12; i++) { const a = i * 0.5236; p.l(`M${200 + Math.cos(a) * 21} ${85 + Math.sin(a) * 21}L${200 + Math.cos(a) * 17} ${85 + Math.sin(a) * 17}`, '#20282e', 2.4); } p.l('M200 85V70M200 85L211 90', '#20282e', 3.4);
    p.p(blok(130, 128, 140, 8), '#efe6d3').p(blok(130, 228, 140, 8), '#efe6d3'); for (const u of [146, 186, 226]) ruit(u, 154, 28, 52);
    p.p('M164 330V276C164 246 236 246 236 276V330Z', '#efe6d3').p('M173 330V278C173 256 227 256 227 278V330Z', p.lin(173, 0, 227, 0, [0, '#3f8a5c'], [1, '#1c4e30'])).l('M200 260V330M173 284H227', '#123a22', 2.6).e(194, 304, 3, 3, '#f2c14a').e(206, 304, 3, 3, '#f2c14a');
  });
  for (const [d, z] of [[62, 6], [50, 13], [38, 20]]) { vel(p, r, [[146, -d, z - 7], [254, -d, z - 7], [254, -d, z], [146, -d, z]], '#aaa08c'); vel(p, r, [[146, -d, z], [254, -d, z], [254, -26, z], [146, -26, z]], '#e4dac5'); vel(p, r, [[254, -d, z - 7], [254, -26, z - 7], [254, -26, z], [254, -d, z]], '#7f7664'); }
});

/** A shopping basket of red plastic: woven sides, a folded handle. `achter`, the goods, then `voor`. */
export const mandjeAchter = teken('mandje-achter', (p) => {
  p.grond(240, 424, 170, 18);
  p.p('M52 236L104 190H386L428 236Z', '#6d120b').p('M104 190H386V232H104Z', '#8f1d14').l('M104 190H386', '#e8685c', 6);
  p.l('M108 214C112 60 372 60 378 214', '#0f1417', 17).l('M106 212C112 58 370 58 376 212', '#4b565e', 11).l('M104 206C114 62 340 50 368 176', '#aab5bc', 3, { o: 0.7 });
});
export const mandjeVoor = teken('mandje-voor', (p) => {
  const d = 'M44 238H436L398 408C396 416 390 420 382 420H98C90 420 84 416 82 408Z';
  p.p(d, p.lin(44, 238, 436, 420, [0, '#f0685c'], [0.45, '#d5392d'], [1, '#86170f']));
  p.v(d, 'none', () => { for (let r = 0; r < 5; r++) for (let i = 0; i < 14; i++) { const y = 272 + r * 28; const s = 25.4 - r * 1.05; const x = 240 + (i - 6.5) * s; p.p(blok(x - s * 0.34, y, s * 0.68, 19, 3), '#6d120b', { o: 0.85 }).l(`M${x - s * 0.3} ${y + 20}H${x + s * 0.3}`, '#ff9a8c', 1.8, { o: 0.6 }); } });
  p.p('M30 222H450C458 222 460 228 458 234L454 246C452 252 448 254 442 254H38C32 254 28 252 26 246L22 234C20 228 22 222 30 222Z', p.lin(0, 222, 0, 254, [0, '#ff8f80'], [0.4, '#d5392d'], [1, '#8f1d14'])).l('M34 228H446', '#ffd3ca', 3.4, { o: 0.8 });
  for (const x of [108, 378]) p.p(blok(x - 16, 206, 32, 40, 6), '#0f1417').p(blok(x - 16, 204, 32, 40, 6), p.lin(x - 16, 0, x + 16, 0, [0, '#77858f'], [1, '#20282e'])).e(x, 226, 6, 6, '#c4ced4');
});

/** The warehouse: an aisle between two high racks full of boxes, a concrete floor with yellow lines, a pallet with boxes at the end. */
export const loodsgang = teken('loodsgang', (p) => {
  koker(p, '#c9d3d8', '#a3adb3');
  p.p(blok(206, 214, 68, 92), p.lin(0, 214, 0, 306, [0, '#dfe5e8'], [1, '#aab5bc'])); for (let i = 1; i < 6; i++) p.l(`M206 ${214 + i * 15}H274`, '#8b98a1', 1.4); p.l('M206 306V214H274V306', '#f2b632', 4);
  p.op(vloer, () => p.p('M0.3 0H0.33V1H0.3ZM0.67 0H0.7V1H0.67Z', '#f2b632'));
  const doos = ['#d6a566', '#c08d50', '#e0b67c', '#b98247'];
  for (const [m, d] of [[links, 0], [rechts, -0.16]] as const) p.op(m, () => {
    p.p('M0 0.2H1V1H0Z', '#1b2126', { o: 0.72 });
    for (let r = 0; r < 3; r++) { const y = 0.44 + r * 0.26; let u = 0.01; for (let i = 0; u < 0.93; i++) { const b = 0.1 + ((i * 7 + r * 3) % 4) * 0.022; const h = 0.13 + ((i * 5 + r) % 3) * 0.028; const k = tint(doos[(i + r) % 4], d - u * 0.12); p.p(`M${u} ${y - h}H${u + b}V${y}H${u}Z`, k).p(`M${u + b * 0.42} ${y - h}H${u + b * 0.58}V${y - h * 0.6}H${u + b * 0.42}Z`, tint(k, 0.35)).p(`M${u} ${y - h * 0.12}H${u + b}V${y}H${u}Z`, tint(k, -0.3), { o: 0.5 }); u += b + 0.012; } p.p(`M0 ${y}H1V${y + 0.034}H0Z`, tint('#ea7a1e', d)); }
    for (const u of [0, 0.3, 0.58, 0.82, 0.97]) p.p(`M${u} 0.14H${u + 0.025}V1H${u}Z`, tint('#2c6fa8', d + 0.1)).p(`M${u - 0.004} 0.97H${u + 0.03}V1H${u - 0.004}Z`, '#f2b632');
  });
  p.p('M208 304H258L264 314H202Z', '#8a5a30').p(blok(208, 268, 26, 36), '#d6a566').p(blok(234, 276, 22, 28), '#c08d50').p(blok(212, 246, 26, 22), '#e0b67c').l('M221 268V278M245 276V284M225 246V254', '#f1dcb8', 4);
});
