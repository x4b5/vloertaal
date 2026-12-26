import { prisma, vel, wiel, type Punt } from './bouw';
import { drinkglas } from './glazen';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { biefstuk, bord } from './stoffen';
import { blok, teken, tint, type Teken } from './teken';
import { grond, kist } from './werkplaats';

/** Food, water and feast days, and some machines of the shop floor, with the outline of the real thing. */

const wit = (p: Teken, x: number, y: number, x2: number, y2: number) => p.lin(x, y, x2, y2, [0, '#ffffff'], [0.55, '#f1f5f7'], [1, '#b4c0c7']);
/** Foam: bubbles of every size, close together. */
function schuim(p: Teken, x0: number, x1: number, y: number, h: number, n: number): void {
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i * 0.618) % 1) * (x1 - x0);
    const s = 7 + ((i * 7) % 5) * 4;
    const v = y - ((i * 0.37) % 1) * h * (1 - Math.abs((x - (x0 + x1) / 2) / (x1 - x0)) * 1.2);
    p.e(x, v, s, s, p.rad(x - s * 0.4, v - s * 0.5, s * 1.5, s * 1.5, [0, '#ffffff'], [0.6, '#e8f5fb'], [1, '#9cc7de'])).e(x - s * 0.35, v - s * 0.4, s * 0.2, s * 0.15, '#ffffff');
  }
}

/** The lunch: a sandwich cut in half on its plate, a glass of orange juice. */
export const lunch = teken('lunch', (p) => {
  p.g('translate(-6 60) scale(.8)', () => bord(p, 340, () => p.gloed(226, 346, 120, 40, '#39434b', 0.5)));
  const r = kijk(200, 90, 150, { hoek: 26, neer: 20, ver: 1500 }, [46, 296, 352]);
  const helft = (y0: number, y1: number, k: string, z = 0) => prisma(p, r, [[-z, 0], [100, 146 + z], [200 + z, 0]], y0, y1, k);
  helft(72, 92, '#c98f4e');
  helft(58, 72, '#6fb23c', 7);
  helft(46, 58, '#d5463a', 0);
  helft(34, 46, '#f2c33a', 6);
  helft(26, 34, '#e08a80', 2);
  helft(0, 26, '#c98f4e');
  p.op(zij(r, 146, -0.5), () => {
    p.p('M18 138L100 14L182 138Z', p.lin(100, 200, 200, 340, [0, '#fbecca'], [1, '#e6c78f']));
    for (let i = 0; i < 26; i++) { const a = 60 + ((i * 29) % 82); const v = (a - 24) / 1.4 - 8; p.l(`M${a} ${50 + ((i * 41) % 80) * (1 - Math.abs(a - 100) / 110)}L${a + 5} ${54 + ((i * 41) % 80) * (1 - Math.abs(a - 100) / 110)}`, v > 40 ? '#d3ab6c' : '#ddb97e', 3.4); }
  });
  p.g('translate(300 60) scale(.4 .82)', () => {
    drinkglas(p, 0);
    p.p('M150 128L166 398C170 414 310 414 314 398L330 128Z', p.lin(150, 0, 330, 0, [0, '#e0720f', 0.95], [0.25, '#ffb347', 0.95], [0.6, '#ff9a1f', 0.95], [1, '#c85a08', 0.95])).e(240, 128, 90, 15, '#ffc266').l('M172 150L186 380', '#ffffff', 14, { o: 0.55 });
  });
});

/** The green Christmas tree with its needles, lights and balls; the presents under it. */
export const kerstboom = teken('kerstboom', (p) => {
  p.grond(240, 436, 190, 24, 0.42);
  p.p('M222 380H258L264 432H216Z', p.lin(216, 0, 264, 0, [0, '#a5713f'], [1, '#4f2e12']));
  const lagen: [number, number, number][] = [[356, 176, 402], [296, 150, 340], [234, 120, 276], [176, 88, 212], [118, 54, 148]];
  for (const [top, half, y] of lagen) {
    // Each layer is a skirt of hanging twigs, dark below and light on top
    p.gloed(240, y + 6, half, 16, '#0d2f16', 0.6);
    for (let k = 0; k < 3; k++) {
      const n = Math.round(half / 5);
      for (let i = 0; i <= n; i++) {
        const u = (i / n) * 2 - 1;
        const x = 240 + u * half * (1 - k * 0.2);
        const ey = y - k * 18 - u * u * 26 + ((i * 13) % 7);
        p.l(`M${(240 + u * 12).toFixed(1)} ${top - 58 + k * 4}Q${(240 + u * half * 0.45).toFixed(1)} ${(ey - 34).toFixed(1)} ${x.toFixed(1)} ${ey.toFixed(1)}`, [['#14502a', '#1a5c30', '#1f6636'], ['#226f3a', '#2a7d42', '#1f6636'], ['#3b9a52', '#5bb56b', '#2f8a48']][k][i % 3], 13 - k * 3);
      }
    }
  }
  const slinger = 'M196 146C224 164 262 160 288 138M168 212C214 238 276 232 318 198M136 278C200 312 290 304 350 262M112 344C196 380 300 370 376 326';
  p.l(slinger, '#8a5c08', 7, { o: 0.5, t: 'translate(2 3)' }).l(slinger, '#f3cf72', 5);
  for (const [x, y, c] of [[212, 178, '#d5402f'], [272, 184, '#2c7fc0'], [176, 250, '#e0a21f'], [244, 262, '#d5402f'], [312, 238, '#8a4fb8'], [150, 322, '#2c7fc0'], [214, 336, '#e0a21f'], [292, 330, '#d5402f'], [352, 306, '#2c7fc0'], [118, 380, '#d5402f'], [184, 398, '#8a4fb8'], [258, 398, '#2c7fc0'], [334, 386, '#e0a21f'], [240, 122, '#e0a21f']] as const) p.e(x, y - 14, 4, 4, '#f3cf72').e(x, y, 14, 14, p.rad(x - 5, y - 6, 20, 20, [0, '#ffffff'], [0.25, tint(c, 0.35)], [0.6, c], [1, tint(c, -0.5)]));
  for (const [x, y] of [[230, 210], [280, 220], [200, 290], [270, 296], [330, 280], [160, 360], [240, 366], [310, 360], [370, 346]]) p.gloed(x, y, 13, 13, '#ffe98a', 0.9).e(x, y, 3.5, 3.5, '#fffbe0');
  p.p('M240 12L253 48L290 50L261 73L271 109L240 88L209 109L219 73L190 50L227 48Z', p.lin(200, 20, 280, 110, [0, '#fff6c2'], [0.5, '#f6c92a'], [1, '#b87a08']));
  const cadeau = (x: number, w: number, h: number, c: string, lint: string) => {
    const r = kijk(100, 80, 80, { hoek: 28, neer: 20, ver: 1400 }, [x, x + w, 456]);
    kist(p, r, [0, 0, 0], 100, 80, h, c);
    p.op(zij(r, h, -0.5), () => p.p(`M42 0H58V${h}H42Z`, lint));
    p.op(voor(r, h, 100.5), () => p.p(`M32 0H48V${h}H32Z`, tint(lint, -0.25)));
    p.op(bovenop(r, h + 0.5), () => p.p('M42 0H58V80H42Z', tint(lint, 0.2)).p('M0 32H100V48H0Z', lint));
    const [a, b] = r(50, 40, h);
    p.l(`M${a} ${b}C${a - 40} ${b - 34} ${a - 44} ${b + 4} ${a} ${b}C${a + 40} ${b - 34} ${a + 44} ${b + 4} ${a} ${b}`, tint(lint, -0.3), 8).l(`M${a} ${b}C${a - 40} ${b - 34} ${a - 44} ${b + 4} ${a} ${b}C${a + 40} ${b - 34} ${a + 44} ${b + 4} ${a} ${b}`, lint, 5);
  };
  cadeau(24, 124, 70, '#cf3e32', '#f6d060');
  cadeau(338, 118, 84, '#2c7fc0', '#ffffff');
});

/** A stem: a green stalk with its nodes, veins and leaves, cut through below. */
export const stengel = teken('stengel', (p) => {
  const blad = (t: string, k: string) => p.g(t, () => {
    p.p('M0 0C24 -46 84 -66 158 -48C130 -4 66 26 0 0Z', p.lin(0, -60, 130, 20, [0, tint(k, 0.35)], [0.5, k], [1, tint(k, -0.35)])).l('M4 -2C48 -20 96 -38 150 -46', tint(k, 0.6), 3.4);
    p.l('M34 -13L52 -42M34 -13L58 0M66 -26L86 -52M66 -26L94 -12M98 -36L116 -54M98 -36L124 -28', tint(k, 0.4), 2, { o: 0.8 });
  });
  blad('translate(224 156) rotate(196) scale(.95 -1)', '#5a9e3c');
  blad('translate(256 238) rotate(-8) scale(1.15)', '#4c8f2f');
  blad('translate(222 330) rotate(190) scale(1.05 -1)', '#5a9e3c');
  const d = 'M206 452C214 400 206 352 212 330C204 320 214 270 218 246C212 236 222 190 226 168C222 158 230 90 238 22C246 14 258 18 260 26C254 90 252 150 254 164C262 176 252 220 254 240C264 254 254 310 256 326C268 340 258 400 268 452C262 470 212 470 206 452Z';
  p.v(d, p.lin(206, 0, 268, 0, [0, '#3a7a24'], [0.3, '#9fd46f'], [0.6, '#5a9e3c'], [1, '#24541a']), () => {
    p.l('M222 452C228 400 222 350 226 326C222 290 230 260 232 240C228 210 238 180 238 164C238 120 244 60 248 24M246 452C244 400 246 350 242 326C244 290 242 260 244 240', '#24541a', 2.4, { o: 0.45 });
    for (const y of [166, 244, 330]) p.gloed(238, y + 8, 40, 7, '#17330c', 0.6).gloed(234, y - 4, 26, 5, '#e3f7c4', 0.8);
  });
  p.e(237, 454, 31, 11, '#3a7a24').e(237, 452, 28, 9, p.rad(237, 452, 28, 9, [0, '#f0fbdc'], [0.6, '#cfe8a4'], [1, '#8cc152']));
  p.e(249, 22, 11, 5, '#cfe8a4').e(249, 22, 7, 3, '#8cc152');
});

/** A drinking glass that broke: the foot with its sharp edge still stands, the rest lies in pieces. */
export const gebroken = teken('gebroken', (p) => {
  p.gloed(230, 420, 220, 34, '#1c2a33', 0.35).gloed(190, 424, 120, 16, '#7ec4ee', 0.5);
  const g = (a: string, b: string, x0: number, x1: number) => p.lin(x0, 0, x1, 0, [0, a, 0.9], [0.2, '#ffffff', 0.7], [0.5, b, 0.45], [0.85, '#ffffff', 0.75], [1, a, 0.9]);
  const voet = 'M76 214L104 250L118 206L148 262L172 196L196 246L216 188L250 238L236 404C234 424 94 424 92 404Z';
  p.p(voet, g('#7fb0c9', '#cfe8f4', 76, 250)).p(voet, 'none', { stroke: '#ffffff', sw: 5 }).p(voet, 'none', { stroke: '#6f9ab2', sw: 2.4 });
  p.p('M91 392C96 378 232 378 237 392L236 404C234 424 94 424 92 404Z', p.lin(90, 0, 238, 0, [0, '#6f9ab2'], [0.25, '#f4fbff'], [0.5, '#a9cfe2'], [0.75, '#ffffff'], [1, '#7aa6bd'])).l('M104 270L112 372', '#ffffff', 9, { o: 0.85 });
  p.g('translate(352 372) rotate(74)', () => {
    const boven = 'M-74 -104C-40 -88 40 -88 74 -104L62 40L34 8L18 56L-10 14L-30 62L-50 22L-64 44Z';
    p.p(boven, g('#7fb0c9', '#cfe8f4', -74, 74)).p(boven, 'none', { stroke: '#6f9ab2', sw: 2.4 }).e(0, -104, 74, 17, 'none', { stroke: '#7fa3b6', sw: 6 }).e(0, -104, 74, 17, 'none', { stroke: '#ffffff', sw: 3 }).l('M-50 -80L-42 4', '#ffffff', 8, { o: 0.8 });
  });
  for (const [d, x, y] of [['M0 0L46 -20L30 16Z', 30, 434], ['M0 0L20 -34L44 -6L22 8Z', 262, 446], ['M0 0L30 -10L22 10Z', 176, 452], ['M0 0L16 -22L30 -2Z', 60, 392], ['M0 0L24 -6L12 10Z', 320, 456], ['M0 0L14 -14L20 4Z', 230, 366]] as const) p.g(`translate(${x} ${y})`, () => p.p(d, '#1c2a33', { o: 0.25, t: 'translate(3 5)' }).p(d, p.lin(0, -30, 44, 14, [0, '#ffffff', 0.95], [0.5, '#bfe0f0', 0.85], [1, '#6fa9c6', 0.95]), { stroke: '#6f9ab2', sw: 2 }));
});

/** The washing-up in the sink: a steel sink with foam, plates and a mug in it, the tap over it. */
export const afwas = teken('afwas', (p) => {
  const r = kijk(420, 240, 170, { hoek: 20, neer: 26, ver: 1600 }, [4, 476, 452]);
  grond(p, r, 420, 240, 236, 40);
  kist(p, r, [0, 0, 0], 420, 240, 150, '#d3a066');
  p.op(zij(r, 150, -0.5), () => { p.p(blok(14, 26, 190, 112, 5), 'none', { stroke: '#8a5a2c', sw: 3 }).p(blok(216, 26, 190, 112, 5), 'none', { stroke: '#8a5a2c', sw: 3 }).p(blok(180, 46, 10, 34, 4), '#59646c').p(blok(230, 46, 10, 34, 4), '#59646c'); });
  p.op(bovenop(r, 151), () => p.p('M0 0H420V240H0Z', p.lin(0, 0, 400, 240, [0, '#f4f7f8'], [0.5, '#c3ccd2'], [1, '#8a969e'])).p(blok(36, 26, 348, 166, 26), '#4a555d').p(blok(42, 40, 336, 150, 22), p.lin(40, 40, 380, 190, [0, '#5fb4e4'], [1, '#2a78ab'])));
  // The tap behind the sink
  const [x, y] = r(230, 216, 150);
  p.l(`M${x} ${y}V${y - 130}C${x} ${y - 196} ${x + 92} ${y - 190} ${x + 92} ${y - 130}V${y - 116}`, '#59646c', 26).l(`M${x - 3} ${y}V${y - 130}C${x - 3} ${y - 192} ${x + 89} ${y - 186} ${x + 89} ${y - 130}V${y - 116}`, '#c9d2d7', 17).l(`M${x - 6} ${y}V${y - 130}C${x - 6} ${y - 188} ${x + 80} ${y - 186} ${x + 86} ${y - 134}`, '#ffffff', 5);
  p.e(x, y, 24, 9, '#76828a').l(`M${x + 6} ${y - 60}L${x + 56} ${y - 76}`, '#59646c', 12).l(`M${x + 6} ${y - 62}L${x + 54} ${y - 78}`, '#eef2f4', 6);
  // Plates that stand in the water
  const [bx, by] = r(120, 120, 150);
  for (let i = 0; i < 4; i++) p.g(`translate(${bx - 46 + i * 40} ${by - 34 + i * 3}) rotate(14)`, () => p.e(4, 3, 40, 78, '#8a969e').e(0, 0, 40, 78, wit(p, -40, -70, 40, 70)).e(3, 0, 27, 56, '#d3dce1').e(5, 1, 26, 54, '#f6f8f9').e(0, 0, 39, 77, 'none', { stroke: '#4a9bd4', sw: 3 }));
  const [mx, my] = r(290, 90, 150);
  p.l(`M${mx + 40} ${my - 50}C${mx + 82} ${my - 58} ${mx + 80} ${my - 6} ${mx + 38} ${my - 8}`, '#8f2219', 14).p(`M${mx - 44} ${my - 66}H${mx + 44}L${mx + 40} ${my + 20}H${mx - 40}Z`, p.lin(mx - 44, 0, mx + 44, 0, [0, '#f0796a'], [0.4, '#cf3e32'], [1, '#8f2219'])).e(mx, my - 66, 44, 12, '#7a1710').e(mx, my - 65, 38, 8, '#4f0d07');
  const [l, ly] = r(40, 40, 150);
  const [rr, ry] = r(384, 60, 150);
  schuim(p, l + 14, rr - 20, (ly + ry) / 2 - 4, 40, 74);
});

/** The wash basin: a white bowl on its foot, the tap with water running into it. */
export const wastafel = teken('wastafel', (p) => {
  p.grond(240, 450, 110, 16, 0.4);
  p.p('M196 290H284C276 340 280 400 292 444C292 456 188 456 188 444C200 400 204 340 196 290Z', wit(p, 190, 0, 292, 0));
  const kom = 'M28 186C34 268 118 330 240 330C362 330 446 268 452 186Z';
  p.p(kom, p.lin(28, 0, 452, 0, [0, '#dfe6ea'], [0.25, '#ffffff'], [0.65, '#e3e9ec'], [1, '#98a6ae'])).gloed(240, 326, 130, 20, '#59646c', 0.35);
  p.p('M28 186C26 150 120 128 240 128C360 128 454 150 452 186C450 226 360 246 240 246C120 246 30 226 28 186Z', wit(p, 40, 128, 440, 246), { stroke: '#a9b7be', sw: 2 });
  p.v('M62 188C62 164 140 152 240 152C340 152 418 164 418 188C418 214 340 230 240 230C140 230 62 214 62 188Z', p.lin(0, 152, 0, 232, [0, '#8d9ba3'], [0.4, '#c9d3d9'], [1, '#f6f8f9']), () => p.e(246, 206, 88, 16, '#9bd6f3', { o: 0.8 }).e(244, 208, 16, 5, '#59646c').e(262, 204, 34, 7, '#ffffff', { o: 0.7 }));
  p.p('M250 168C248 180 254 192 252 204H272C270 190 274 180 272 166Z', p.lin(250, 0, 272, 0, [0, '#5fb4e4', 0.9], [0.4, '#e8f7fe'], [1, '#3f97cf', 0.9]));
  // The tap: a round body with its spout and lever
  p.e(200, 144, 36, 10, '#76828a').p('M174 142V72C174 54 226 54 226 72V142C226 150 174 150 174 142Z', p.lin(174, 0, 226, 0, [0, '#8a969e'], [0.3, '#ffffff'], [0.6, '#aab6bd'], [1, '#59646c']));
  p.p('M206 92C240 84 276 98 282 138V156H246V144C244 128 230 122 206 124Z', p.lin(206, 86, 260, 150, [0, '#ffffff'], [0.5, '#b9c4ca'], [1, '#76828a'])).e(264, 156, 18, 5, '#39434b');
  p.p('M178 60C178 40 222 40 222 60L220 72H180Z', p.lin(178, 0, 222, 0, [0, '#8a969e'], [0.35, '#ffffff'], [1, '#59646c'])).p('M206 52L278 22C290 18 296 34 284 40L214 68Z', p.lin(210, 30, 230, 66, [0, '#ffffff'], [0.5, '#b9c4ca'], [1, '#6b767e']));
});

/** The soup before the main course: a white bowl on its plate, steam, a spoon beside it. */
export const soep = teken('soep', (p) => {
  p.g('translate(-4 10) scale(.96)', () => bord(p, 352, () => {}));
  p.gloed(236, 366, 130, 26, '#39434b', 0.45);
  p.p('M92 250C96 330 150 382 176 390H294C322 382 376 330 380 250Z', p.lin(92, 0, 380, 0, [0, '#dfe6ea'], [0.25, '#ffffff'], [0.6, '#eef2f4'], [1, '#93a2ab'])).l('M98 282C160 306 312 306 374 282', '#2c7fc0', 7).gloed(236, 390, 70, 10, '#59646c', 0.4);
  p.e(236, 250, 144, 44, wit(p, 92, 206, 380, 294), { stroke: '#a9b7be', sw: 2 }).e(236, 253, 126, 36, '#a9b7be').v('M112 258C112 238 168 224 236 224C304 224 360 238 360 258C360 276 304 288 236 288C168 288 112 276 112 258Z', p.lin(112, 224, 360, 288, [0, '#f08a4a'], [0.5, '#d9581f'], [1, '#a83c0f']), () => {
    p.l('M176 254C190 240 214 246 210 256C206 268 236 272 250 258C262 246 288 250 292 260', '#fff3dc', 8, { o: 0.9 });
    for (const [x, y, c] of [[152, 262, '#3a8a3c'], [300, 246, '#4fa04a'], [226, 240, '#3a8a3c'], [268, 276, '#4fa04a'], [192, 274, '#6fb23c']] as const) p.e(x, y, 7, 3.4, c, { t: `rotate(${x % 40} ${x} ${y})` });
    p.gloed(170, 240, 40, 8, '#ffffff', 0.4);
  });
  for (const x of [180, 240, 300]) p.l(`M${x} 206C${x - 20} 178 ${x + 20} 158 ${x} 122C${x - 10} 104 ${x + 6} 88 ${x + 4} 76`, '#aebcc4', 9, { o: 0.4 });
  p.g('rotate(-24 420 380)', () => p.p('M414 210H426L430 356H410Z', p.lin(410, 0, 430, 0, [0, '#8a969e'], [0.4, '#ffffff'], [1, '#76828a'])).e(420, 390, 27, 40, '#76828a').e(418, 388, 25, 38, p.rad(410, 372, 34, 46, [0, '#ffffff'], [0.6, '#c3ccd2'], [1, '#8a969e'])));
});

/** What is left of the dinner on a dirty plate, and the box to keep it in. */
export const restjes = teken('restjes', (p) => {
  p.g('translate(-4 66) scale(.93)', () => bord(p, 316, () => {
    p.gloed(230, 330, 110, 30, '#8a4d24', 0.3).l('M120 336C160 352 190 332 214 346M280 360C310 350 330 362 356 344', '#8a4d24', 6, { o: 0.45 });
    biefstuk(p, 158, 306, 0.9);
    for (const [x, y] of [[270, 336], [286, 328], [300, 340], [282, 350], [316, 330], [262, 352]]) p.e(x + 1, y + 3, 9, 8, '#24541a').e(x, y, 9, 8.500, p.rad(x - 3, y - 4, 12, 12, [0, '#c4ea94'], [0.5, '#5fa83a'], [1, '#2c6a1c']));
    p.p('M250 296C246 272 282 262 306 270C328 276 330 300 312 308C290 316 254 314 250 296Z', p.lin(250, 262, 326, 314, [0, '#ffe9a8'], [0.5, '#f0c74e'], [1, '#b98718']), { stroke: '#8a5c12', sw: 3 });
  }));
  const r = kijk(150, 110, 100, { hoek: 28, neer: 22, ver: 1400 }, [312, 476, 196]);
  grond(p, r, 150, 110, 96, 20);
  kist(p, r, [0, 0, 0], 150, 110, 74, '#a9d8ef');
  p.op(zij(r, 74, -0.5), () => p.p('M8 22H142V68H8Z', '#8a4d24', { o: 0.6 }).p('M8 40C30 30 52 46 78 36C104 28 122 42 142 34V68H8Z', '#5fa83a', { o: 0.55 }).p('M10 6H22V66H10Z', '#ffffff', { o: 0.6 }));
  kist(p, r, [-5, -4, 72], 160, 118, 14, '#2c7fc0');
  p.op(bovenop(r, 86.5), () => p.p(blok(14, 12, 122, 86, 12), 'none', { stroke: '#8ccaf0', sw: 4 }));
});

/** A steak sealed in plastic: the film lies tight round the meat, its flat edge welded. */
export const vacuum = teken('vacuum', (p) => {
  p.gloed(242, 372, 230, 40, '#1c2a33', 0.4);
  const zak = 'M24 214C100 196 380 190 456 208C466 260 466 330 456 380C380 398 100 402 24 384C14 330 14 262 24 214Z';
  p.p(zak, '#6f9ab2', { t: 'translate(3 7)' }).p(zak, p.lin(24, 196, 456, 400, [0, '#f4fbff', 0.95], [0.5, '#cfe4ee', 0.95], [1, '#9dbccc', 0.95]));
  p.l('M40 218V380M50 217V381M430 210V380M440 210V380', '#7fa3b6', 3, { o: 0.8 });
  const v = 'M92 300C88 246 150 222 214 228C274 214 372 226 390 280C400 336 342 368 270 360C204 380 98 364 92 300Z';
  p.p(v, '#5d120b', { t: 'translate(3 9)' });
  p.v(v, p.lin(100, 220, 380, 370, [0, '#ec6f64'], [0.45, '#c42f2b'], [1, '#7a1412']), () => {
    p.l('M92 300C88 246 150 222 214 228C274 214 372 226 390 280', '#fbe9d6', 24).l('M150 286C176 270 196 300 222 284M240 312C264 296 286 322 316 304M280 262C300 252 320 268 346 262M160 332C186 320 204 340 226 334', '#ffd4c9', 6, { o: 0.75 });
  });
  p.l('M112 270C126 246 160 236 196 236M300 236C340 240 366 254 376 276', '#ffffff', 9, { o: 0.85 }).l('M92 300L52 286M96 330L54 352M388 290L430 270M384 326L428 350M214 228L206 206M276 220L290 202M200 366L188 388M300 362L312 388', '#ffffff', 5, { o: 0.9 }).l('M94 304L54 292M386 296L428 278M214 230L210 208', '#6f9ab2', 2.4, { o: 0.7 });
  p.gloed(180, 262, 60, 10, '#ffffff', 0.55, 'rotate(-12 180 262)');
});

/** A frozen chicken that thaws on a plate: the skin gets its colour back, ice on its top, water round it. */
export const ontdooiBord = teken('ontdooibord', (p) => bord(p, 340, () => {
  p.e(240, 346, 170, 60, p.lin(80, 300, 400, 400, [0, '#c5e9f9', 0.95], [0.5, '#8ccdee', 0.8], [1, '#5fb4e4', 0.9])).l('M96 340C130 306 200 296 250 298', '#ffffff', 5, { o: 0.9 });
}));
export const ontdooiKip = teken('ontdooikip', (p) => {
  p.gloed(244, 356, 150, 26, '#143a52', 0.5);
  const H = '#e9b48c';
  p.p('M330 300C366 276 398 282 412 270C426 258 444 270 438 284C450 292 440 310 424 306C404 318 384 340 344 346Z', p.lin(330, 270, 420, 340, [0, '#ffe3c9'], [0.5, H], [1, '#b06f42']));
  const lijf = 'M92 300C86 226 150 172 232 170C312 166 372 222 370 290C366 348 304 370 226 368C146 368 98 350 92 300Z';
  p.v(lijf, p.lin(110, 170, 360, 370, [0, '#ffeedd'], [0.4, H], [1, '#a8643a']), () => {
    p.gloed(320, 330, 70, 40, '#8a4a22', 0.45).l('M232 172C222 210 222 260 236 300', '#c98a5e', 5, { o: 0.6 });
    for (let i = 0; i < 40; i++) p.e(120 + ((i * 67) % 230), 200 + ((i * 41) % 150), 2.6, 2, '#b87a4e', { o: 0.45 });
  });
  p.p('M150 330C176 292 246 284 290 304C334 312 352 344 326 356C284 376 180 372 150 330Z', p.lin(150, 290, 320, 370, [0, '#ffe3c9'], [0.5, H], [1, '#a8643a'])).l('M160 326C184 300 240 292 286 308', '#fff3e6', 6, { o: 0.8 });
});
/** The ice on its back. */
export const ontdooiIjs = teken('ontdooiijs', (p) => {
  const d = 'M118 238C128 192 176 158 236 158C296 156 346 190 358 236C348 250 338 236 330 246C324 266 312 262 306 244C292 236 284 252 278 270C270 284 260 272 258 250C246 238 234 246 228 262C220 274 212 266 208 250C194 238 184 250 178 268C170 280 160 270 158 252C144 242 130 254 118 238Z';
  p.p(d, '#6fa9c6', { t: 'translate(1 4)', o: 0.6 }).p(d, p.lin(120, 160, 350, 270, [0, '#ffffff', 0.98], [0.5, '#d6effb', 0.94], [1, '#9bd0ea', 0.94]));
  p.l('M146 214C160 190 196 176 226 174M290 180C312 188 326 202 334 216', '#ffffff', 7).l('M200 200L214 220L206 236M262 188L256 206L270 222', '#8fc4de', 2.6, { o: 0.8 });
});

/** Dirty water in a glass: the clear glass, the brown cloud drawn apart so it can sink. */
export const vuilGlas = teken('vuilglas', (p) => {
  drinkglas(p, 0.78);
  p.p('M154 176L166 398C170 412 310 412 314 398L326 176Z', p.lin(0, 176, 0, 410, [0, '#c9b07a', 0.35], [1, '#7a5a2c', 0.75]));
});
export const vuilWolk = teken('vuilwolk', (p) => {
  for (const [x, y, a, b, o] of [[226, 236, 66, 40, 0.75], [262, 262, 52, 36, 0.8], [206, 272, 44, 30, 0.75], [240, 300, 58, 34, 0.7], [250, 226, 36, 24, 0.8]] as const) p.gloed(x, y, a, b, '#4f3215', o);
  for (let i = 0; i < 34; i++) p.e(180 + ((i * 47) % 126), 216 + ((i * 31) % 176), 2 + (i % 4), 1.6 + (i % 3), ['#3c220c', '#6b4a2c', '#2a1606'][i % 3], { o: 0.85 });
});

/** A front door in its brick wall with the step before it; `paneel` draws one door. */
const deur = (p: Teken, r: Plek, x: number, w: number, h: number, c: string, ruit: boolean) => {
  p.op(zij(r, h + 14, -1), () => {
    p.p(`M${x - 10} 0H${x + w + 10}V${h + 14}H${x - 10}Z`, p.lin(x - 10, 0, x + w + 10, 60, [0, '#ffffff'], [1, '#d3dce1'])).p(`M${x} 12H${x + w}V${h + 14}H${x}Z`, tint(c, -0.55));
    p.p(`M${x + 3} 16H${x + w - 3}V${h + 12}H${x + 3}Z`, p.lin(x, 16, x + w, h, [0, tint(c, 0.22)], [0.5, c], [1, tint(c, -0.25)]));
    const vak = (y: number, vh: number) => p.p(blok(x + w * 0.18, y, w * 0.64, vh, 3), tint(c, -0.4)).p(blok(x + w * 0.18 + 3, y + 3, w * 0.64 - 3, vh - 3, 3), tint(c, 0.1));
    if (ruit) p.p(blok(x + w * 0.18, 34, w * 0.64, h * 0.32, 3), '#e6ebee').p(blok(x + w * 0.18 + 4, 38, w * 0.64 - 8, h * 0.32 - 8, 2), p.lin(x, 38, x + w, h * 0.34, [0, '#e8f7fe'], [0.5, '#9fcfe8'], [1, '#5f97b5'])).p(`M${x + w * 0.3} ${h * 0.32 + 22}L${x + w * 0.6} 40H${x + w * 0.7}L${x + w * 0.4} ${h * 0.32 + 22}Z`, '#ffffff', { o: 0.45 });
    else vak(34, h * 0.36);
    vak(h * 0.56, h * 0.36);
    p.p(blok(x + w - 26, h * 0.5, 16, 7, 3), '#8a5c12').p(blok(x + w - 28, h * 0.5 - 3, 16, 7, 3), '#f3cf5a');
  });
};
export const huisdeur = teken('huisdeur', (p) => {
  const r = kijk(250, 60, 380, { hoek: 26, neer: 10, ver: 1700 }, [6, 262, 440]);
  grond(p, r, 250, 0, 160, 26);
  kist(p, r, [0, 0, 0], 250, 60, 380, '#b5583a');
  p.op(zij(r, 380, -0.5), () => { for (let i = 0; i < 24; i++) { p.l(`M0 ${16 * (i + 1)}H250`, '#e6b49c', 1.6, { o: 0.6 }); for (let j = 0; j < 7; j++) p.l(`M${14 + j * 38 + (i % 2) * 19} ${16 * i}V${16 * (i + 1)}`, '#e6b49c', 1.6, { o: 0.5 }); } });
  deur(p, r, 60, 132, 300, '#1f5f8f', true);
  kist(p, r, [30, -50, 0], 196, 50, 16, '#aab6bd');
});
/** Three doors in a row along a corridor. */
export const deurenrij = teken('deurenrij', (p) => {
  const r = kijk(460, 90, 250, { hoek: 20, neer: 12, ver: 1500 }, [2, 478, 414]);
  vel(p, r, [[0, 0, 250], [460, 0, 250], [460, 0, 0], [0, 0, 0]], p.lin(0, 100, 0, 420, [0, '#f4efe2'], [1, '#d6cdb8']));
  vel(p, r, [[0, 0, 0], [460, 0, 0], [460, -90, 0], [0, -90, 0]], p.lin(0, 330, 0, 470, [0, '#aab6bd'], [1, '#dfe5e8']));
  p.op(zij(r, 250, -0.5), () => p.p('M0 238H460V250H0Z', '#76828a'));
  for (const x of [30, 176, 322]) deur(p, r, x, 104, 206, '#b98048', false);
});

/** The meat mincer: a steel machine with its tray, the neck with the worm, minced meat that comes out. */
export const gehaktmolen = teken('gehaktmolen', (p) => {
  const r = kijk(330, 150, 330, { hoek: 26, neer: 13, ver: 1700 }, [6, 420, 440]);
  grond(p, r, 240, 150, 190, 34);
  kist(p, r, [10, 10, 0], 230, 130, 140, '#c9d2d7');
  p.op(zij(r, 140, 9.5), () => { p.p(blok(30, 84, 74, 34, 5), '#59646c'); for (const [x, c] of [[50, '#3fae4a'], [84, '#d5402f']] as const) p.e(x, 101, 12, 12, '#1c2226').e(x - 1, 99, 9, 9, p.rad(x - 4, 95, 13, 13, [0, tint(c, 0.6)], [1, c])); for (let i = 0; i < 6; i++) p.l(`M140 ${74 + i * 9}H220`, '#59646c', 3); });
  // The neck, a lying tube with the ring that holds the plate
  const [a, b] = [r(150, 75, 182), r(318, 75, 182)];
  const buis = (d: number, c1: string, c2: string, x0: number, x1: number, w: number) => p.p(`M${a[0] + (b[0] - a[0]) * x0} ${a[1] + (b[1] - a[1]) * x0 - w}L${a[0] + (b[0] - a[0]) * x1} ${a[1] + (b[1] - a[1]) * x1 - w}V${a[1] + (b[1] - a[1]) * x1 + w}L${a[0] + (b[0] - a[0]) * x0} ${a[1] + (b[1] - a[1]) * x0 + w}Z`, p.lin(0, a[1] - w, 0, a[1] + w + d, [0, c1], [0.3, '#ffffff'], [0.6, '#aab6bd'], [1, c2]));
  buis(20, '#c3ccd2', '#59646c', -0.5, 1, 42);
  buis(20, '#8a969e', '#39434b', 0.82, 1.04, 56);
  const kop = [a[0] + (b[0] - a[0]) * 1.04, a[1] + (b[1] - a[1]) * 1.04];
  p.e(kop[0], kop[1], 24, 56, '#76828a').e(kop[0] + 2, kop[1], 17, 44, '#4a555d');
  for (let i = 0; i < 26; i++) {
    const y = kop[1] - 36 + ((i * 17) % 72);
    const eind = 396 + ((i * 7) % 5) * 5;
    p.l(`M${(kop[0] + ((i * 5) % 14) - 4).toFixed(1)} ${y.toFixed(1)}C${(kop[0] + 34 + (i % 4) * 7).toFixed(1)} ${(y + 6).toFixed(1)} ${(kop[0] + 26 + (i % 6) * 8).toFixed(1)} ${(y + 70).toFixed(1)} ${(kop[0] + 14 + (i % 7) * 9).toFixed(1)} ${eind}`, ['#c4413a', '#e07c70', '#a82f2a', '#f0a598'][i % 4], 7.5);
  }
  // The bowl under it
  p.gloed(kop[0] + 36, 440, 70, 10, '#1c2a33', 0.4).p(`M${kop[0] - 34} 384H${kop[0] + 104}C${kop[0] + 100} 420 ${kop[0] + 76} 440 ${kop[0] + 56} 440H${kop[0] + 14}C${kop[0] - 6} 440 ${kop[0] - 30} 420 ${kop[0] - 34} 384Z`, p.lin(kop[0] - 34, 0, kop[0] + 104, 0, [0, '#8a969e'], [0.3, '#ffffff'], [0.6, '#aab6bd'], [1, '#59646c']));
  for (let i = 0; i < 22; i++) p.l(`M${kop[0] - 22 + i * 5} ${386 - Math.sin((i / 22) * Math.PI) * 18}q8 -10 14 2`, ['#c4413a', '#e07c70', '#a82f2a'][i % 3], 7);
  // The feed neck and its tray with cubes of meat
  const [tx, ty] = r(120, 75, 220);
  p.p(`M${tx - 26} ${ty - 78}H${tx + 26}V${ty + 10}H${tx - 26}Z`, p.lin(tx - 26, 0, tx + 26, 0, [0, '#8a969e'], [0.35, '#ffffff'], [1, '#59646c']));
  const schaal = (z: number) => [[10, 0, z], [240, 0, z], [240, 150, z], [10, 150, z]] as Punt[];
  vel(p, r, schaal(286), '#59646c');
  p.op(zij(r, 304, 0), () => p.p('M10 0H240V18H10Z', p.lin(0, 0, 0, 100, [0, '#eef2f4'], [1, '#aab6bd'])));
  p.op(voor(r, 304, 240), () => p.p('M0 0H150V18H0Z', '#76828a'));
  p.op(bovenop(r, 304), () => p.p('M10 0H240V150H10Z', '#f4f7f8').p('M20 9H230V141H20Z', '#9aa8b0'));
  for (const [x, y] of [[190, 100], [160, 110], [204, 64], [172, 72], [150, 40], [196, 28]]) kist(p, r, [x, y, 296], 26, 24, 24, (x + y) % 3 ? '#c4413a' : '#d96a5e');
});

/** The foot switch: a yellow hood over the pedal, its cable to the machine. The boot goes in from the left. */
const voet = kijk(210, 170, 150, { hoek: -32, neer: 16, ver: 1500 }, [150, 440, 436]);
export const pedaal = teken('pedaal', (p) => {
  const r = voet;
  p.l('M400 380C450 380 470 330 440 300C420 280 440 250 470 240', '#0f1417', 15).l('M400 378C448 378 466 330 438 300C418 278 438 248 470 238', '#4a555d', 8);
  grond(p, r, 210, 170, 170, 40);
  vel(p, r, [[0, 0, 0], [210, 0, 0], [210, 170, 0], [0, 170, 0]], '#1c2226');
  vel(p, r, [[10, 166, 4], [200, 166, 4], [200, 166, 130], [10, 166, 130]], '#14191c');
  // The ribbed pedal
  vel(p, r, [[30, 8, 12], [180, 8, 12], [180, 130, 44], [30, 130, 44]], '#4a555d');
  for (let i = 0; i < 9; i++) p.l(`M${r(34, 14 + i * 14, 13 + i * 3.700).join(' ')}L${r(176, 14 + i * 14, 13 + i * 3.700).join(' ')}`, '#8a969e', 4);
});
export const pedaalkap = teken('pedaalkap', (p) => {
  const r = voet;
  const G = '#f0b91f';
  const boog = (y: number): Punt[] => [[0, y, 0], [0, y, 96], [6, y, 122], [28, y, 142], [54, y, 148], [156, y, 148], [182, y, 142], [204, y, 122], [210, y, 96], [210, y, 0]];
  const [v, a] = [boog(0), boog(170)];
  for (let i = 0; i < 9; i++) vel(p, r, [v[i], v[i + 1], a[i + 1], a[i]].map((q) => q as Punt), tint(G, [-0.45, -0.3, -0.1, 0.15, 0.4, 0.3, 0.1, -0.1, -0.25][i]));
  const binnen: Punt[] = [[186, 0, 0], [186, 0, 92], [180, 0, 112], [158, 0, 126], [52, 0, 126], [30, 0, 112], [24, 0, 92], [24, 0, 0]];
  vel(p, r, [...v, ...binnen], G);
  p.l(`M${r(14, 0, 90).join(' ')}L${r(20, 0, 118).join(' ')}L${r(50, 0, 138).join(' ')}L${r(156, 0, 138).join(' ')}`, '#fff0a8', 5, { o: 0.9 });
});

/** The tyre with the gauge on its valve. `meterplaat` is the dial. */
export const autoband = teken('autoband', (p) => {
  const r = kijk(260, 90, 260, { hoek: 30, neer: 10, ver: 1600 }, [4, 330, 436]);
  grond(p, r, 260, 80, 160, 22);
  wiel(p, r, 130, 10, 130, 130, { dik: 80, band: 46, naaf: '#c9d2d7' });
  p.op(zij(r, 260, 9), () => { for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 - 1.2; p.p(`M${130 + Math.cos(a - 0.3) * 22} ${130 + Math.sin(a - 0.3) * 22}L${130 + Math.cos(a - 0.16) * 72} ${130 + Math.sin(a - 0.16) * 72}L${130 + Math.cos(a + 0.16) * 72} ${130 + Math.sin(a + 0.16) * 72}L${130 + Math.cos(a + 0.3) * 22} ${130 + Math.sin(a + 0.3) * 22}Z`, '#eef2f4', { stroke: '#76828a', sw: 2 }); } p.e(130, 130, 24, 24, '#8a969e').e(129, 129, 18, 18, '#dfe5e8'); });
  const [x, y] = r(188, 8, 188);
  p.l(`M${x} ${y}L${x + 22} ${y - 22}`, '#1c2226', 17).l(`M${x + 16} ${y - 16}L${x + 44} ${y - 44}`, '#59646c', 27).l(`M${x + 14} ${y - 18}L${x + 41} ${y - 45}`, '#dfe5e8', 14);
  p.l(`M${x + 44} ${y - 44}C${x + 78} ${y - 84} ${x + 100} ${y - 44} ${x + 122} ${y - 86}`, '#0f1417', 19).l(`M${x + 43} ${y - 46}C${x + 77} ${y - 88} ${x + 99} ${y - 48} ${x + 120} ${y - 88}`, '#4a555d', 8);
});

/** Tins side by side in an open box, one taken out: `stukDoos` the box. */
export const stukDoos = teken('stukdoos', (p) => {
  const r = kijk(300, 210, 110, { hoek: 26, neer: 30, ver: 1600 }, [2, 340, 446]);
  grond(p, r, 300, 210, 180, 50);
  vel(p, r, [[0, 210, 0], [300, 210, 0], [300, 210, 80], [0, 210, 80]], '#9a6a38');
  vel(p, r, [[0, 0, 0], [0, 210, 0], [0, 210, 80], [0, 0, 80]], '#a87642');
  vel(p, r, [[0, 0, 2], [300, 0, 2], [300, 210, 2], [0, 210, 2]], '#6b431c');
  for (let j = 2; j >= 0; j--) for (let i = 0; i < 4; i++) {
    if (j === 0 && i === 3) continue;
    const [x, y] = r(38 + i * 74, 36 + j * 68, 100);
    const [, y0] = r(38 + i * 74, 36 + j * 68, 0);
    p.p(`M${x - 38} ${y}V${y0}H${x + 38}V${y}Z`, p.lin(x - 38, 0, x + 38, 0, [0, '#a82f2a'], [0.3, '#f0796a'], [0.6, '#cf3e32'], [1, '#6b1510'])).p(`M${x - 38} ${y}V${y + 14}C${x - 38} ${y + 36} ${x + 38} ${y + 36} ${x + 38} ${y + 14}V${y}Z`, p.lin(x - 38, 0, x + 38, 0, [0, '#8a969e'], [0.3, '#ffffff'], [1, '#59646c']));
    p.e(x, y, 38, 19, '#8a969e').e(x, y - 1, 36, 17, p.lin(x - 36, y - 16, x + 36, y + 16, [0, '#ffffff'], [0.5, '#c3ccd2'], [1, '#8a969e'])).e(x, y, 28, 12, 'none', { stroke: '#8a969e', sw: 2.4 });
  }
  vel(p, r, [[0, 0, 0], [300, 0, 0], [300, 0, 80], [0, 0, 80]], '#d2a066');
  vel(p, r, [[300, 0, 0], [300, 210, 0], [300, 210, 80], [300, 0, 80]], '#a87642');
  p.l(`M${r(0, 0, 80).join(' ')}L${r(300, 0, 80).join(' ')}L${r(300, 210, 80).join(' ')}`, '#f0cb98', 5);
});
export const blikje = teken('blikje', (p) => {
  const st = p.lin(320, 0, 444, 0, [0, '#8a969e'], [0.28, '#ffffff'], [0.6, '#c3ccd2'], [1, '#59646c']);
  p.p('M322 92H442V262C442 280 322 280 322 262Z', st).p('M322 116C340 128 424 128 442 116V236C424 248 340 248 322 236Z', p.lin(320, 0, 444, 0, [0, '#a82f2a'], [0.28, '#f58d7d'], [0.6, '#cf3e32'], [1, '#6b1510'])).p('M322 164C340 176 424 176 442 164V196C424 208 340 208 322 196Z', '#fff6e4', { o: 0.95 });
  p.e(382, 92, 60, 17, '#76828a').e(382, 90, 58, 15, p.lin(324, 76, 440, 104, [0, '#ffffff'], [0.5, '#c3ccd2'], [1, '#8a969e'])).e(382, 91, 46, 10, 'none', { stroke: '#8a969e', sw: 2.6 });
});

/** A film on the wall screen of a dark room: the picture lights up the seats before it. */
export const bioscoop = teken('bioscoop', (p) => {
  p.v(blok(12, 26, 456, 420, 20), p.lin(0, 26, 0, 446, [0, '#2b2438'], [1, '#0f0c16']), () => {
    p.p('M12 26H56V340L12 400ZM468 26H424V340L468 400Z', '#7a1710'); for (const x of [20, 34, 48, 432, 446, 460]) p.l(`M${x} 26V380`, '#4f0d07', 5);
    p.gloed(240, 180, 260, 180, '#8ccdee', 0.35);
    p.v('M66 60C180 72 300 72 414 60V262C300 250 180 250 66 262Z', p.lin(0, 60, 0, 262, [0, '#6cb6e8'], [0.7, '#ffe3b8'], [1, '#ffc98a']), () => {
      p.gloed(316, 176, 90, 60, '#fff3b0', 0.95).e(316, 178, 24, 24, '#fffbe0').p('M60 210C120 150 160 156 206 196C256 160 300 196 420 176V270H60Z', '#5a7fa3').p('M60 236C150 196 230 226 420 206V270H60Z', '#2f5a45');
      p.p('M118 238H204L196 214H172L160 196H130L122 214H110Z', '#c23a2e').p('M136 202H156L164 214H132Z', '#c5e9f9').e(134, 240, 11, 11, '#14191c').e(184, 240, 11, 11, '#14191c');
    });
  });
  // The people from behind, over the backs of their seats
  const rij = (y: number, k: number, xs: number[], haar: string[], trui: string[]) => xs.forEach((x, i) => p.g(`translate(${x} ${y}) scale(${k})`, () => {
    p.p('M-62 120V34C-62 8 62 8 62 34V120Z', p.lin(-62, 0, 62, 0, [0, '#a82f2a'], [0.4, '#7a1710'], [1, '#3a0905']));
    p.p('M-46 30C-40 2 -18 -4 -14 -16H14C18 -4 40 2 46 30Z', trui[i]).p('M-13 -26H13V0C8 8 -8 8 -13 0Z', '#a86f48').e(-32, -42, 6, 10, '#b97f56').e(32, -42, 6, 10, '#a86f48');
    p.p('M-31 -36C-36 -76 -20 -92 0 -92C20 -92 36 -76 31 -36C28 -16 14 -12 0 -12C-14 -12 -28 -16 -31 -36Z', p.rad(-8, -76, 60, 70, [0, tint(haar[i], 0.45)], [0.4, haar[i]], [1, tint(haar[i], -0.5)]));
    p.p('M-62 120V48C-62 24 62 24 62 48V120Z', p.lin(0, 30, 0, 120, [0, '#b5362c'], [1, '#4f0d07'])).l('M-54 44C-40 32 40 32 54 44', '#f0796a', 4, { o: 0.7 });
  }));
  rij(350, 0.82, [96, 208, 324], ['#5a3416', '#2a2018', '#8a5a2c'], ['#2c7fc0', '#6fb23c', '#d9a366']);
});

/** A camera on the wall and its pictures on a screen: a person seen from high up in a corridor. */
export const camerabeelden = teken('camerabeelden', (p) => {
  const r = kijk(380, 40, 290, { hoek: 18, neer: 6, ver: 1700 }, [8, 452, 432]);
  grond(p, r, 380, 40, 190, 16);
  kist(p, r, [0, 0, 10], 380, 40, 280, '#39434b');
  p.op(zij(r, 290, -0.5), () => {
    p.v('M16 14H364V218H16Z', p.lin(16, 14, 364, 218, [0, '#dbe3e6'], [1, '#aab8bf']), () => {
      p.p('M16 218L118 66H262L364 218Z', '#c3cdd3').p('M16 14H118V66L16 218Z', '#eef2f4').p('M364 14H262V66L364 218Z', '#b4c0c7').p('M118 14H262V66H118Z', '#8a969e').p('M168 26H212V66H168Z', '#59646c');
      p.p('M38 60L74 46V140L38 188Z', '#8a6a48').p('M310 48L346 62V190L310 142Z', '#7a5c3c');
      p.e(196, 186, 44, 10, '#39434b', { o: 0.45 });
      // The man in his dark jacket, from the front and high up
      p.p('M174 136H194L190 184H176ZM198 136H218L216 186H202Z', '#2f3f5c').p('M172 182H192V190H168ZM200 184H218L224 192H200Z', '#14191c');
      p.p('M168 84C176 76 216 76 224 84L232 128L222 132L218 106V142H174V106L170 132L160 128Z', p.lin(160, 78, 232, 142, [0, '#4a5a78'], [1, '#26324a'])).p('M188 78H204L196 100Z', '#dfe5e8').e(164, 132, 6, 7, '#d9a37a').e(228, 132, 6, 7, '#c98f66');
      p.p('M182 56C182 44 210 44 210 56C212 70 206 82 196 82C186 82 180 70 182 56Z', '#e0ad86').p('M180 58C178 36 214 36 212 58C206 50 188 50 180 58Z', '#3a2414').e(190.500, 62, 2, 1.6, '#2b1a10').e(202, 62, 2, 1.6, '#2b1a10').l('M191 73Q196 75.500 201 73', '#8a4a34', 1.8);
    });
    p.e(36, 32, 8, 8, '#e0301e').p('M20 236V258L38 247Z', '#eef2f4').p(blok(54, 243, 300, 9, 4), '#14191c').p(blok(54, 243, 184, 9, 4), '#d5402f').e(238, 247, 10, 10, '#ffffff');
  });
  p.g('translate(330 4) rotate(16)', () => {
    p.l('M86 40L120 30V-10', '#39434b', 15).l('M86 38L118 28V-10', '#aab6bd', 8);
    p.p('M-10 14H84C94 14 98 22 98 38S94 62 84 62H-10Z', p.lin(0, 14, 0, 62, [0, '#ffffff'], [0.5, '#eef2f4'], [1, '#93a2ab'])).p('M-26 4H70L62 16H-20Z', '#c3cdd3').e(-10, 38, 12, 25, '#2b343a').e(-12, 38, 8, 18, p.rad(-14, 32, 12, 20, [0, '#8ccdee'], [0.5, '#1b4c70'], [1, '#0b0f12']));
  });
});

/** A parcel that stands before the door. */
export const pakje = teken('pakje', (p) => {
  const r = kijk(200, 150, 130, { hoek: 28, neer: 18, ver: 1500 }, [250, 474, 444]);
  grond(p, r, 200, 150, 130, 26);
  kist(p, r, [0, 0, 0], 200, 150, 130, '#d2a066');
  p.op(bovenop(r, 130.5), () => p.p('M84 0H116V150H84Z', '#f3dfb8', { o: 0.85 }));
  p.op(zij(r, 130, -0.5), () => p.p('M84 0H116V40H84Z', '#f3dfb8', { o: 0.85 }).p(blok(16, 62, 80, 52, 3), '#ffffff').l('M26 74H70M26 84H58', '#76828a', 4).l('M30 94V108M36 94V108M44 94V108M50 94V108M60 94V108M66 94V108M76 94V108', '#1c2226', 3));
});
