import { teken, tint, type Teken } from './teken';

/** The crop in the greenhouse and what grows and lies on the farm, in "Echt licht". */

const BLAADJE = 'M0 0C8 -16 20 -24 32 -21C35 -29 43 -30 49 -23C57 -28 65 -24 67 -17C79 -18 92 -9 106 1C92 8 80 14 69 11C63 20 54 22 48 16C40 24 32 22 30 15C18 18 7 10 0 0Z';
function blaadje(p: Teken, x: number, y: number, hoek: number, s: number, k: string): void {
  p.g(`translate(${x} ${y}) rotate(${hoek}) scale(${s})`, () => {
    p.p(BLAADJE, p.lin(20, -30, 60, 24, [0, tint(k, 0.3)], [0.48, k], [0.5, tint(k, -0.16)], [1, tint(k, -0.4)]));
    p.l('M2 0C34 -5 68 -5 100 0M26 -3L36 -15M26 -3L36 9M50 -4L60 -15M50 -4L60 9', tint(k, 0.5), 2, { o: 0.6 });
  });
}
/** One leaf of a tomato plant: small notched leaves along one stalk that hangs over. */
export function tomatenblad(p: Teken, x: number, y: number, hoek: number, s: number, k: string, spiegel = 1): void {
  p.g(`translate(${x} ${y}) scale(${s * spiegel} ${s}) rotate(${hoek})`, () => {
    p.l('M0 0C40 -20 88 -20 142 12', tint(k, -0.25), 7);
    blaadje(p, 52, -14, -72, 0.56, tint(k, -0.12));
    blaadje(p, 96, -10, -52, 0.62, tint(k, -0.06));
    blaadje(p, 46, -14, 84, 0.6, k);
    blaadje(p, 88, -11, 68, 0.68, k);
    blaadje(p, 136, 8, 28, 0.86, tint(k, 0.08));
  });
}
/** A round fruit on its green star. */
export function trostomaat(p: Teken, x: number, y: number, r: number, k = '#d8301f', kroon = true): void {
  p.g(`translate(${x} ${y}) scale(${r / 50})`, () => {
    p.v('M0 -44C28 -56 54 -32 53 2C52 34 28 50 0 50C-28 50 -52 34 -53 2C-54 -32 -28 -56 0 -44Z', p.rad(-14, -16, 74, 74, [0, tint(k, 0.3)], [0.4, k], [1, tint(k, -0.5)]), () => {
      p.gloed(-22, -20, 13, 18, '#ffffff', 0.75, 'rotate(28 -22 -20)').gloed(14, 44, 40, 14, tint(k, 0.3), 0.35);
    });
    if (kroon) p.p('M0 -42C-10 -34 -24 -30 -34 -32C-24 -40 -14 -46 -6 -48C-10 -56 -10 -62 -6 -68L2 -68C2 -60 4 -54 6 -48C16 -48 28 -42 36 -34C24 -32 12 -36 4 -40C4 -32 2 -26 -4 -20C-6 -28 -4 -36 0 -42Z', '#3f7a2a');
  });
}
function plant(p: Teken, x: number, y: number, h: number, k: string, rijp = true): void {
  p.g(`translate(${x} ${y}) scale(${h / 420})`, () => {
    tomatenblad(p, -2, -330, -34, 0.6, tint(k, 0.16));
    tomatenblad(p, 2, -346, -40, 0.54, tint(k, 0.16), -1);
    tomatenblad(p, 4, -262, -14, 0.86, tint(k, -0.1), -1);
    tomatenblad(p, 0, -214, -12, 0.92, tint(k, -0.04));
    p.p('M-9 4C-4 -90 -12 -190 -4 -290C-4 -330 -6 -362 0 -392H8C6 -356 10 -326 8 -290C14 -190 6 -90 12 4Z', p.lin(-10, 0, 14, 0, [0, '#8fc15a'], [0.5, '#5b9438'], [1, '#2f5f22']));
    tomatenblad(p, 2, -126, 0, 0.96, k, -1);
    if (rijp) {
      p.l('M4 -176C30 -190 50 -178 54 -150C56 -128 52 -108 56 -84', '#4d8531', 6);
      for (const [a, b, r, c] of [[36, -128, 23, '#e8892b'], [74, -120, 24, '#d8301f'], [42, -78, 25, '#d8301f'], [78, -68, 24, '#c92a1c']] as const) trostomaat(p, a, b, r, c);
    }
    tomatenblad(p, 2, -52, 8, 0.7, tint(k, -0.06));
    blaadje(p, 2, -388, -62, 0.44, tint(k, 0.26));
    blaadje(p, 2, -388, -120, 0.4, tint(k, 0.2));
  });
}

/** Three plants in the greenhouse, in the earth. */
export const gewas = teken('gewas', (p) => {
  p.grond(240, 424, 220, 22, 0.45);
  plant(p, 104, 376, 214, '#4b8f38', false);
  plant(p, 378, 376, 204, '#4b8f38', false);
  plant(p, 240, 384, 340, '#4f9a3a');
  p.v('M20 420C26 384 58 372 96 368C150 356 210 372 250 364C310 354 372 362 404 370C440 376 458 394 462 420C340 432 140 432 20 420Z', p.lin(0, 356, 0, 428, [0, '#8a5f3e'], [0.4, '#65412a'], [1, '#3a2317']), () => {
    for (const [x, y, r] of [[60, 392, 10], [118, 380, 8], [160, 402, 12], [206, 386, 8], [262, 402, 10], [310, 382, 9], [352, 404, 12], [410, 392, 10], [96, 412, 8], [234, 416, 9], [430, 412, 8]]) p.gloed(x + 3, y + 5, r * 1.3, r * 0.8, '#24140b', 0.7).gloed(x, y, r, r * 0.66, '#a97b55', 0.8);
  });
});

const druppel = (p: Teken, x: number, y: number, s: number) => p.p(`M${x} ${y - 15 * s}C${x + 3 * s} ${y - 6 * s} ${x + 9 * s} ${y} ${x + 8 * s} ${y + 6 * s}C${x + 6 * s} ${y + 14 * s} ${x - 6 * s} ${y + 14 * s} ${x - 8 * s} ${y + 6 * s}C${x - 9 * s} ${y} ${x - 3 * s} ${y - 6 * s} ${x} ${y - 15 * s}Z`, p.rad(x - 3 * s, y, 13 * s, 16 * s, [0, '#e9f8ff'], [0.45, '#6bbde8'], [1, '#1f6d9e'])).e(x - 3 * s, y + 3 * s, 1.8 * s, 3 * s, '#ffffff', { o: 0.9 });

/** A plant wet with spray, and the triangle that says: careful. */
export const bespoten = teken('bespoten', (p) => {
  p.grond(250, 424, 200, 20, 0.45);
  for (const [x, y, r] of [[380, 110, 74], [414, 210, 66], [230, 90, 60], [390, 320, 60]]) p.gloed(x, y, r, r * 0.8, '#a9d3e6', 0.55);
  plant(p, 316, 420, 372, '#4f9a3a', false);
  for (const [x, y, s] of [[206, 112, 1], [388, 88, 1.1], [428, 176, 1], [262, 196, 0.8], [366, 206, 1.1], [420, 284, 1.2], [348, 322, 1], [268, 290, 0.9], [390, 372, 1]]) druppel(p, x, y, s);
  p.p('M118 300H134V420H118Z', p.lin(118, 0, 134, 0, [0, '#6f7c85'], [0.35, '#e3e9ec'], [1, '#5b6770']));
  const d = 'M126 160C134 160 140 164 144 172L224 312C230 324 224 334 210 334H42C28 334 22 324 28 312L108 172C112 164 118 160 126 160Z';
  p.p(d, '#7d1512', { t: 'translate(5 4)' }).p(d, p.lin(40, 170, 200, 340, [0, '#ea4a3c'], [1, '#b81f1a']));
  p.p('M126 202L190 312H62Z', p.lin(70, 200, 180, 320, [0, '#ffffff'], [1, '#e3e8ea'])).p('M117 226H135L131 274H121Z', '#1c2226').e(126, 292, 8.5, 8.5, '#1c2226');
});

/** The watering can; the water is apart. */
export const gieterKan = teken('gieter', (p) => {
  p.p('M250 366C286 340 312 270 338 196L362 206C340 288 312 366 254 396Z', p.lin(260, 280, 330, 320, [0, '#7fb98a'], [0.4, '#2f7d4c'], [1, '#164a2b']));
  p.l('M262 322L320 204', '#1d5a35', 7).l('M262 320L319 202', '#8cc79a', 2.4);
  p.p('M330 200L352 122L424 178L368 216Z', p.lin(340, 130, 390, 200, [0, '#8cc79a'], [0.5, '#2f7d4c'], [1, '#164a2b']));
  p.g('translate(388 150) rotate(38)', () => {
    p.e(0, 0, 46, 17, '#164a2b').e(0, -4, 45, 16, p.lin(-45, 0, 45, 0, [0, '#d8efd9'], [1, '#6fae7c']));
    for (const [a, b] of [[-28, -4], [-14, -10], [-14, 2], [0, -4], [0, -13], [0, 5], [14, -10], [14, 2], [28, -4]]) p.e(a, b, 2.6, 1.6, '#164a2b');
  });
  p.p('M56 232C50 208 262 206 258 232L272 396C268 424 46 424 42 396Z', p.lin(42, 0, 272, 0, [0, '#1f6a3d'], [0.2, '#6fb380'], [0.42, '#3a8c57'], [0.8, '#226540'], [1, '#12402a']));
  p.l('M52 268C80 284 236 284 262 268M44 378C80 398 236 398 270 378', '#12402a', 5, { o: 0.6 }).l('M52 264C80 280 236 280 262 264M44 374C80 394 236 394 270 374', '#a6d6b0', 2.6, { o: 0.7 });
  p.e(157, 230, 101, 20, '#164a2b').e(157, 228, 98, 18, '#8cc79a').e(157, 230, 88, 14, '#0f3220').p('M160 214C200 212 258 214 256 230C240 242 204 246 170 243Z', p.lin(160, 212, 250, 244, [0, '#7fb98a'], [1, '#2f7d4c']));
  p.l('M64 222C64 92 226 70 246 214', '#164a2b', 23, { cap: 'butt' }).l('M64 222C64 92 226 70 246 214', '#2f7d4c', 19, { cap: 'butt' }).l('M60 214C62 96 206 74 238 186', '#a6d6b0', 5, { o: 0.75 });
  p.l('M50 262L60 236M246 240L258 262', '#164a2b', 10);
});

/** Hay: a heap of long dry stalks, with a fork in it. */
export const hooi = teken('hooi', (p) => {
  p.grond(230, 416, 216, 22, 0.45);
  p.g('rotate(17 372 250)', () => {
    p.l('M372 360V190', '#6f4a28', 17).l('M368 360V190', '#c0905a', 7, { o: 0.9 });
    p.p('M364 214H380L378 170H366Z', p.lin(364, 0, 380, 0, [0, '#dfe6ea'], [1, '#59656d']));
    for (const [a, b] of [['M372 174C330 176 322 150 320 60', 1], ['M372 174C356 168 354 140 354 54', 1], ['M372 174C388 168 390 140 390 54', 1], ['M372 174C414 176 424 150 424 60', 1]] as const) p.l(a, '#4b565e', 8 * b).l(a, '#d5dde1', 3, { t: 'translate(-1.5 0)' });
  });
  const hoop = 'M26 412C24 372 40 330 78 300C84 262 122 232 158 216C196 188 248 188 280 212C326 226 362 262 372 300C408 330 426 372 424 412C300 424 120 424 26 412Z';
  p.v(hoop, p.rad(170, 250, 290, 230, [0, '#efdc8c'], [0.5, '#cdb052'], [1, '#7c6322']), () => {
    p.gloed(330, 390, 130, 70, '#4d3a10', 0.55).gloed(130, 400, 90, 26, '#4d3a10', 0.4);
  });
  // The stalks: every one its own place, slant and colour
  const kleur = ['#f8ecb0', '#7f6620', '#e2c86c', '#a3852f', '#fbf3c8', '#6b5418'];
  for (let i = 0; i < 116; i++) {
    const a = Math.PI * (1.02 + 0.96 * (((i * 61) % 116) / 116));
    const s = Math.sqrt(((i * 37) % 116) / 116) * 0.98;
    const [x, y] = [226 + 196 * s * Math.cos(a), 414 + 206 * s * Math.sin(a)];
    const h = Math.cos(a) * 0.9 + (((i * 29) % 17) / 17 - 0.5) * 2.4;
    const l = 30 + ((i * 13) % 34);
    p.l(`M${Math.round(x - l * Math.cos(h))} ${Math.round(Math.min(418, y - l * Math.sin(h) * 0.7))}Q${Math.round(x)} ${Math.round(y - 9)} ${Math.round(x + l * Math.cos(h))} ${Math.round(Math.min(418, y + l * Math.sin(h) * 0.7))}`, kleur[i % 6], 2.2 + (i % 3) * 0.7, { o: 0.85 });
  }
});

/** Manure: a wet dark heap with straw through it. */
export const mest = teken('mest', (p) => {
  p.grond(240, 414, 214, 24, 0.5);
  const hoop = 'M24 410C28 374 44 352 74 340C78 304 104 286 134 282C142 246 172 228 204 226C236 204 284 214 302 244C338 252 358 276 360 306C396 316 416 338 420 362C446 374 456 392 456 410C320 426 140 424 24 410Z';
  p.v(hoop, p.lin(120, 210, 340, 430, [0, '#8a5f38'], [0.4, '#5c3b1f'], [1, '#26160b']), () => {
    for (const [x, y, rx, ry] of [[204, 256, 58, 26], [286, 262, 44, 24], [130, 312, 54, 24], [226, 318, 60, 26], [322, 316, 52, 26], [74, 368, 50, 22], [168, 372, 60, 24], [270, 376, 58, 24], [372, 366, 54, 24], [420, 398, 40, 16]]) {
      p.gloed(x + 8, y + 22, rx * 1.1, ry * 0.9, '#160b04', 0.75).gloed(x - 6, y - 8, rx * 0.8, ry * 0.7, '#b07f4d', 0.7).gloed(x - 16, y - 14, rx * 0.26, ry * 0.2, '#f3dcb8', 0.8);
    }
    for (let i = 0; i < 40; i++) {
      const [x, y] = [50 + ((i * 97) % 380), 236 + ((i * 53) % 178)];
      const h = ((i * 31) % 20) / 6;
      const l = 12 + ((i * 7) % 16);
      p.l(`M${Math.round(x - l * Math.cos(h))} ${Math.round(y - l * Math.sin(h) * 0.6)}L${Math.round(x + l * Math.cos(h))} ${Math.round(y + l * Math.sin(h) * 0.6)}`, i % 3 ? '#e3c672' : '#a98838', 3, { o: 0.9 });
    }
  });
  for (const [x, y, s] of [[158, 196, 1], [246, 180, 1.2], [330, 200, 0.95]]) p.l(`M${x} ${y}C${x - 34 * s} ${y - 40 * s} ${x + 34 * s} ${y - 66 * s} ${x - 4 * s} ${y - 120 * s}`, '#8d9490', 17, { o: 0.2 }).l(`M${x} ${y}C${x - 34 * s} ${y - 40 * s} ${x + 34 * s} ${y - 66 * s} ${x - 4 * s} ${y - 120 * s}`, '#8d9490', 7, { o: 0.4 });
});

/** A truss that hangs on the stem of the plant. */
export const tros = teken('tomatentros', (p) => {
  p.p('M302 24H324C320 90 326 160 322 230H306C302 160 306 90 302 24Z', p.lin(302, 0, 324, 0, [0, '#a3cf6c'], [0.5, '#5b9438'], [1, '#2f5f22']));
  tomatenblad(p, 318, 88, 6, 0.62, '#4b8f38');
  p.l('M313 212C310 250 320 280 314 330C312 350 318 366 322 380M314 256C290 260 272 272 264 290M316 268C348 266 368 278 380 296M314 324C292 326 276 336 268 350M316 332C340 332 358 342 366 354', '#3f7a2a', 8).l('M311 212C308 250 317 280 312 330', '#9acb62', 2.6);
  for (const [x, y, r, k] of [[262, 324, 42, '#d8301f'], [384, 330, 42, '#cf2a1b'], [280, 394, 42, '#d8301f'], [366, 400, 41, '#c92a1c'], [324, 432, 38, '#de4a26']] as const) trostomaat(p, x, y, r, k);
});
/** The small scissors for the greenhouse: narrow pointed blades, a spring and soft grips. Two halves on one screw. */
const helft = (id: string, s: 1 | -1) =>
  teken(id, (p) => {
    p.g(`scale(1 ${s})`, () => {
      p.p('M-14 -16C20 -26 120 -26 194 -4C130 2 40 10 -10 12Z', p.lin(0, -24, 0, 12, [0, '#ffffff'], [0.45, '#b9c5cc'], [0.5, '#8d9aa3'], [1, '#e8eef1'])).l('M20 5C80 3 130 0 190 -4', '#ffffff', 2.4);
      p.p('M8 -16C-24 -18 -48 8 -78 26C-116 46 -158 52 -190 62C-208 68 -208 92 -190 96C-150 96 -96 86 -58 66C-30 50 -8 30 14 12Z', p.lin(-100, 20, -80, 92, [0, '#ffb469'], [0.4, '#ee7a1c'], [1, '#a34a08'])).l('M-186 74C-140 66 -100 58 -66 38C-46 24 -28 10 -12 0', '#ffd9ae', 5, { o: 0.75 });
      for (let i = 0; i < 5; i++) p.l(`M${-172 + i * 18} ${84 - i * 3}l10 -2`, '#7a3605', 3.4, { o: 0.6 });
    });
  });
export const schaarVoor = helft('trosschaar-voor', -1);
export const schaarAchter = helft('trosschaar-achter', 1);
export const schaarBout = teken('trosschaar-bout', (p) => {
  p.e(0, 0, 13, 13, '#2b343a').e(-1, -1, 10, 10, p.rad(-4, -4, 14, 14, [0, '#f2f5f6'], [1, '#6f7c85'])).l('M-6 4L5 -6', '#2b343a', 2.6);
  p.l('M-46 -26C-66 -10 -66 10 -46 26', '#4b565e', 5).l('M-47 -26C-67 -10 -67 10 -47 26', '#e3e9ec', 2);
});

/** One tall plant along the right edge, ripe and green fruit on it, for whoever picks. */
export const oogstplant = teken('oogstplant', (p) => {
  plant(p, 356, 440, 384, '#4f9a3a', false);
  p.l('M360 272C374 246 394 246 402 264', '#4d8531', 7).l('M358 392C376 372 394 376 398 390', '#4d8531', 7);
  trostomaat(p, 404, 292, 29);
  trostomaat(p, 400, 414, 25, '#7fae45');
});
