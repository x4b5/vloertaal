import { Move } from '../kit';
import { prisma, stang, vel, type Punt } from './bouw';
import { bovenop, kijk, voor, zij } from './ruimte';
import { at, blok, teken, tint, type Pt, type Teken } from './teken';

/** Things in and round the house, built in space: a door with its mat, an old sofa, a shower chair, a corrugated sheet. */

/** The door in its wall with the mat before it. */
export const deurmat = teken('deurmat', (p) => {
  const r = kijk(420, 250, 400, { hoek: 22, neer: 24, ver: 1500 }, [10, 470, 452]);
  const [Y, h] = [250, 400];
  vel(p, r, [[0, 0, 0], [420, 0, 0], [420, Y, 0], [0, Y, 0]], p.lin(...at2(r(200, Y, 0)), ...at2(r(200, 0, 0)), [0, '#a9b3b9'], [1, '#dfe4e6']));
  p.op(bovenop(r, 0), () => { for (const x of [70, 140, 210, 280, 350]) p.l(`M${x} 0V${Y}`, '#93a0a9', 2, { o: 0.6 }); for (const y of [60, 125, 190]) p.l(`M0 ${y}H420`, '#93a0a9', 2, { o: 0.6 }); });
  // The brick wall, the door in its white frame
  vel(p, r, [[0, Y, 0], [420, Y, 0], [420, Y, h], [0, Y, h]], p.lin(...at2(r(0, Y, h)), ...at2(r(420, Y, 0)), [0, '#cf7b58'], [1, '#98482e']));
  p.op(zij(r, h, Y), () => {
    for (let y = 16, i = 0; y < h; y += 16, i++) { p.l(`M0 ${y}H420`, '#f0cdb6', 1.4, { o: 0.45 }); for (let x = i % 2 ? 0 : 22; x < 420; x += 44) p.l(`M${x} ${y - 16}V${y}`, '#f0cdb6', 1.4, { o: 0.4 }); }
    p.p(blok(96, 26, 214, 374), '#f3f5f6').p(blok(112, 42, 182, 352), p.lin(112, 42, 294, 394, [0, '#4a8fc0'], [0.5, '#2f6f9f'], [1, '#1d4c70']));
    p.p(blok(140, 70, 126, 104, 3), p.lin(140, 70, 266, 174, [0, '#e4f3fa'], [1, '#7fb0c8']), { stroke: '#1d4c70', sw: 5 }).p('M140 150L220 70H250L140 174Z', '#ffffff', { o: 0.45 });
    for (const y of [200, 292]) p.p(blok(140, y, 126, 72, 3), p.lin(140, y, 266, y + 72, [0, '#1d4c70'], [0.2, '#2f6f9f'], [1, '#4488b8'])).l(`M140 ${y + 72}V${y}H266`, '#14344f', 3, { o: 0.7 });
    p.p(blok(110, 388, 186, 12), '#8a969e').l('M270 262V292', '#59646c', 12).l('M270 268H244', '#e9edef', 9).p('M0 384H96V400H0ZM310 384H420V400H310Z', '#59646c');
  });
  // The mat: its thick rubber rim, the bristles of coir
  const [x0, x1, y0, y1] = [70, 350, 36, 190];
  p.gloed(...at2(r(216, 104, 0)), 170, 56, '#20303c', 0.35);
  prisma(p, r, [[x0, 14], [x1, 14], [x1, 0], [x0, 0]], y0, y1, '#3f3a36');
  p.op(bovenop(r, 14), () => {
    p.p(blok(x0, y0, x1 - x0, y1 - y0, 6), '#3f3a36').p(blok(x0 + 14, y0 + 12, x1 - x0 - 28, y1 - y0 - 24, 3), p.lin(x0, y1, x1, y0, [0, '#c0874a'], [0.5, '#9a6530'], [1, '#75491f']));
    for (let i = 0; i < 260; i++) { const [x, y] = [x0 + 18 + ((i * 61) % (x1 - x0 - 40)), y0 + 20 + ((i * 37) % (y1 - y0 - 36))]; p.l(`M${x} ${y}L${x + ((i % 3) - 1) * 4} ${y + 9}`, i % 3 ? '#e2b57a' : '#5c3614', 2.4, { o: 0.7 }); }
    p.l(blok(x0 + 34, y0 + 30, x1 - x0 - 68, y1 - y0 - 60, 3), '#4a2c12', 5, { o: 0.7 });
  });
});
function at2([x, y]: Pt): Pt { return [Math.round(x), Math.round(y)]; }

/** An old sofa for the bulky waste: worn cloth, a torn cushion with its filling out, one leg gone. */
export const oudeBank = teken('oude-bank', (p) => {
  const r = kijk(430, 210, 230, { hoek: 27, neer: 14, ver: 1500 }, [12, 470, 420]);
  const K = '#b8583c';
  p.grond(...at2(r(215, 105, 0)), 226, 58, 0.42);
  const poot = (x: number, y: number) => stang(p, r, [[x, y, 34], [x, y, 0]], 15, '#5c3a1c');
  poot(24, 188); poot(404, 188); poot(404, 16);
  // The leg that broke off lies before it
  p.g('translate(70 436) rotate(-14)', () => p.p('M-34 -8L30 -5V6L-34 9Z', p.lin(0, -8, 0, 9, [0, '#a8743c'], [1, '#43290f'])).e(-34, 0, 4, 9, '#d3a064'));
  prisma(p, r, [[0, 90], [430, 90], [430, 28], [0, 28]], 8, 205, tint(K, -0.12));
  // The back, bulging, with its two cushions
  prisma(p, r, [[8, 196], [26, 224], [404, 224], [422, 196], [422, 80], [8, 80]], 150, 206, K);
  p.op(zij(r, 230, 150), () => {
    for (const x of [56, 218]) p.p(`M${x} 26C${x + 40} 12 ${x + 120} 12 ${x + 156} 26C${x + 166} 60 ${x + 166} 110 ${x + 156} 138H${x}C${x - 8} 100 ${x - 8} 60 ${x} 26Z`, p.lin(x, 14, x + 130, 140, [0, tint(K, 0.34)], [0.5, K], [1, tint(K, -0.42)])).l(`M${x + 6} 30C${x + 44} 18 ${x + 112} 18 ${x + 150} 30`, tint(K, 0.6), 4, { o: 0.6 }).l(`M${x + 30} 60C${x + 60} 70 ${x + 90} 66 ${x + 120} 78M${x + 40} 100C${x + 66} 92 ${x + 96} 104 ${x + 126} 96`, tint(K, -0.55), 4, { o: 0.4 });
  });
  // The seat cushions
  for (const [x0, x1] of [[52, 214], [216, 378]]) {
    prisma(p, r, [[x0, 118], [x0 + 8, 128], [x1 - 8, 128], [x1, 118], [x1, 92], [x0, 92]], 6, 154, tint(K, 0.06));
    p.op(bovenop(r, 128), () => p.gloed((x0 + x1) / 2 - 16, 84, 70, 44, tint(K, 0.6), 0.5));
  }
  // The tear, the white filling
  p.op(bovenop(r, 129), () => p.p('M262 50C284 36 300 58 322 44C338 60 330 84 344 96C322 108 310 92 290 104C278 88 262 78 262 50Z', '#6b2a1a').p('M272 56C288 46 300 66 318 54C328 66 322 80 332 92C316 98 306 86 290 94C282 82 272 74 272 56Z', '#f7efdc').gloed(300, 76, 24, 14, '#cfc3a6', 0.7));
  const [a, b] = r(300, 70, 128);
  p.e(a, b - 6, 20, 13, p.rad(a - 6, b - 12, 22, 16, [0, '#ffffff'], [1, '#d8ccb0'])).e(a + 20, b - 2, 14, 10, p.rad(a + 14, b - 8, 16, 12, [0, '#ffffff'], [1, '#d8ccb0']));
  // The arms, round on top; stains and worn patches
  for (const x0 of [0, 378]) {
    const om: Pt[] = [[x0, 34], [x0, 142]];
    for (let i = 0; i <= 8; i++) { const h = Math.PI - (i * Math.PI) / 8; om.push([x0 + 26 + 27 * Math.cos(h), 142 + 24 * Math.sin(h)]); }
    om.push([x0 + 52, 142], [x0 + 52, 34]);
    prisma(p, r, om, 0, 196, K);
    p.op(zij(r, 230, 0), () => p.l(`M${x0 + 8} 190V92C${x0 + 10} 76 ${x0 + 42} 76 ${x0 + 44} 92V190`, tint(K, 0.45), 3, { o: 0.5 }).p(`M${x0 + 14} 110L${x0 + 34} 104L${x0 + 38} 126L${x0 + 18} 132Z`, tint(K, 0.5), { o: 0.35 }));
  }
  p.op(zij(r, 230, 8), () => p.l('M60 152C120 160 180 146 240 156S330 150 372 156M70 178C130 170 200 184 262 176', tint(K, -0.6), 3, { o: 0.45 }).gloed(180, 172, 60, 14, '#3a2413', 0.5));
});

/** A shower chair: a white seat with drain holes, a back rest, two arm rests, on four aluminium legs. */
export const douchestoel = teken('douchestoel', (p) => {
  const r = kijk(300, 260, 440, { hoek: 32, neer: 15, ver: 1500 }, [66, 414, 446]);
  const ALU = '#b9c3c9';
  p.grond(...at2(r(150, 130, 0)), 180, 56, 0.36);
  const buis = (q: Punt[], w = 17, hoek = 0) => stang(p, r, q, w, ALU, hoek);
  const poot = (x: number, y: number) => { const [a, b] = r(x, y, 0); p.p(`M${a - 14} ${b - 20}H${a + 14}L${a + 18} ${b + 4}Q${a} ${b + 14} ${a - 18} ${b + 4}Z`, p.lin(a - 18, 0, a + 18, 0, [0, '#59646c'], [0.4, '#93a0a9'], [1, '#2b343a'])); };
  // The back legs run up to the back rest
  for (const x of [22, 278]) { buis([[x, 244, 14], [x, 236, 200], [x, 262, 420]], 17, 30); poot(x, 244); }
  buis([[22, 240, 80], [278, 240, 80]], 13);
  // The back rest: curved white plastic with a grip hole
  p.op(zij(r, 440, 250), () => {
    p.p('M4 24Q150 4 296 24Q306 26 306 40V122Q306 134 294 136Q150 120 6 136Q-6 134 -6 122V40Q-6 26 4 24Z', '#8a969e', { t: 'translate(8 6)' });
    p.p('M4 24Q150 4 296 24Q306 26 306 40V122Q306 134 294 136Q150 120 6 136Q-6 134 -6 122V40Q-6 26 4 24Z', p.lin(0, 10, 300, 136, [0, '#ffffff'], [0.6, '#e6ebee'], [1, '#aeb9bf']));
    p.p(blok(104, 34, 92, 22, 11), '#59646c').l('M108 54H192', '#ffffff', 3, { o: 0.8 }).l('M8 34Q150 14 290 32', '#ffffff', 6, { o: 0.9 });
  });
  // The seat, its edge and its holes
  const zit: Pt[] = [[0, 226], [8, 236], [292, 236], [300, 226], [300, 212], [0, 212]];
  prisma(p, r, zit, 0, 238, '#e3e8eb');
  p.op(bovenop(r, 236), () => {
    p.p(blok(6, 4, 288, 230, 26), p.lin(0, 230, 300, 0, [0, '#ffffff'], [1, '#d5dce0'])).gloed(150, 110, 120, 80, '#a9b7bf', 0.45);
    for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) p.e(50 + i * 50, 48 + k * 46, 11, 11, '#6b7880').e(51.5 + i * 50, 45 + k * 46, 8.6, 8.4, '#39434b');
  });
  // The front legs, the arm rests with their blue pads
  buis([[22, 14, 80], [278, 14, 80]], 13); buis([[22, 14, 80], [22, 240, 80]], 13); buis([[278, 14, 80], [278, 240, 80]], 13);
  for (const x of [-4, 304]) {
    buis([[x, 16, 14], [x, 16, 330], [x, 240, 330]], 17, 26);
    const [a, b] = [r(x, 40, 342), r(x, 210, 342)];
    p.l(`M${at(a)}L${at(b)}`, '#123f63', 32).l(`M${at(a)}L${at(b)}`, '#2f7fb5', 26, { t: 'translate(-2 -3)' }).l(`M${at(a)}L${at(b)}`, '#8fc6e6', 7, { t: 'translate(-6 -9)', o: 0.8 });
    poot(x, 16);
  }
});

/** A broken corrugated sheet (asbestos cement): waves over its whole length, a broken corner, chips. */
export const golfplaat = teken('golfplaat', (p) => {
  const r = kijk(400, 330, 90, { hoek: 26, neer: 30, ver: 1300 }, [8, 472, 440]);
  p.grond(...at2(r(200, 165, 0)), 226, 74, 0.42);
  const golf = (x: number) => 46 + 17 * Math.sin((x / 400) * Math.PI * 14);
  const N = 84;
  // How far the sheet goes back at x: broken off at the right back
  const eind = (x: number) => (x < 250 ? 330 : x < 276 ? 296 : x < 300 ? 312 : x < 330 ? 238 : x < 352 ? 250 : x < 378 ? 184 : 150);
  const G = '#a3acb1';
  for (let i = 0; i < N; i++) {
    const [x0, x1] = [(i * 400) / N, ((i + 1) * 400) / N];
    const helling = (golf(x1) - golf(x0)) / 17;
    vel(p, r, [[x0, 0, golf(x0)], [x1 + 0.8, 0, golf(x1)], [x1 + 0.8, eind(x1), golf(x1)], [x0, eind(x0), golf(x0)]], tint(G, helling > 0 ? helling * 1.1 : helling * 0.95));
  }
  // Moss, stains, a crack that runs in from the broken corner
  p.op(bovenop(r, 58), () => {
    for (const [x, y, a, b] of [[60, 70, 50, 26], [150, 210, 70, 30], [40, 250, 40, 40], [230, 110, 46, 20]]) p.gloed(x, y, a, b, '#5f7040', 0.55);
    for (let i = 0; i < 40; i++) p.e(12 + ((i * 83) % 330), 10 + ((i * 47) % 130), 3, 2, i % 2 ? '#e9edef' : '#59646c', { o: 0.5 });
    p.l('M330 236L300 196L312 168L268 140L276 112L240 92', '#2b343a', 4.5).l('M300 196L270 206M268 140L236 150', '#2b343a', 3);
  });
  // The thick front edge and the raw broken edge
  let voorrand = `M${at(r(0, 0, golf(0)))}`;
  for (let i = 1; i <= N; i++) voorrand += `L${at(r((i * 400) / N, 0, golf((i * 400) / N)))}`;
  let onder = '';
  for (let i = N; i >= 0; i--) onder += `L${at(r((i * 400) / N, 0, golf((i * 400) / N) - 14))}`;
  p.p(`${voorrand}${onder}Z`, p.lin(0, 300, 0, 440, [0, '#c3cbd0'], [1, '#6b767d'])).l(voorrand, '#eef1f2', 3, { o: 0.8 });
  let breuk = '';
  for (let x = 250; x <= 400; x += 5) breuk += `${breuk ? 'L' : 'M'}${at(r(x, eind(x), golf(x)))}`;
  p.l(breuk, '#5d6870', 10).l(breuk, '#dfe4e6', 4, { t: 'translate(-2 -3)' });
  for (const [x, y, s, a] of [[404, 236, 1.2, 20], [352, 214, 0.8, -30], [440, 272, 0.7, 50]] as const) p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => p.p('M-24 4L-8 -14L20 -8L26 8L2 18Z', '#5d6870', { t: 'translate(1 7)' }).p('M-24 4L-8 -14L20 -8L26 8L2 18Z', p.lin(-20, -14, 20, 18, [0, '#dfe4e6'], [1, '#8a959c'])));
});

/** Diced carrot in a heap on a wooden board. */
export const blokjes = teken('wortelblokjes', (p) => {
  const r = kijk(440, 250, 170, { hoek: 28, neer: 24, ver: 1500 }, [10, 470, 430]);
  p.grond(...at2(r(220, 125, 0)), 232, 74, 0.42);
  prisma(p, r, [[0, 26], [440, 26], [440, 0], [0, 0]], 0, 250, '#c08a4a');
  p.op(bovenop(r, 26), () => { p.p(blok(0, 0, 440, 250, 10), p.lin(0, 250, 440, 0, [0, '#ecc994'], [1, '#c08a4a'])); for (let y = 16; y < 250; y += 22) p.l(`M6 ${y}C120 ${y + 8} 240 ${y - 8} 434 ${y + 3}`, '#a06a30', 2, { o: 0.45 }); p.e(396, 125, 14, 14, '#7c4f24').gloed(210, 116, 190, 100, '#6b3a10', 0.45); });
  const blokje = (x: number, y: number, z: number, d: number, i: number) => {
    const s = 44 + (i % 3) * 3;
    const [c, n] = [Math.cos(d), Math.sin(d)];
    const q = (u: number, v: number, w: number): Punt => [x + u * c - v * n, y + u * n + v * c, z + w];
    const O = i % 4 ? '#ee7d1e' : '#f28f35';
    const t = p.lin(...r(...q(0, s, s)), ...r(...q(s, 0, s)), [0, '#ffc27a'], [1, '#f79a42']);
    vel(p, r, [q(s, 0, 0), q(s, s, 0), q(s, s, s), q(s, 0, s)], '#b24c0a');
    vel(p, r, [q(0, 0, 0), q(s, 0, 0), q(s, 0, s), q(0, 0, s)], p.lin(...r(...q(0, 0, s)), ...r(...q(s, 0, 0)), [0, tint(O, 0.1)], [1, '#cf6212']));
    vel(p, r, [q(0, 0, s), q(s, 0, s), q(s, s, s), q(0, s, s)], t);
    // The paler core of the carrot in some, the wet edge in all
    if (i % 3 === 0) { const [a, b] = r(...q(s * 0.55, s * 0.5, s)); p.e(a, b, 13, 6, '#ffd9a0', { o: 0.9 }).e(a, b, 13, 6, 'none', { stroke: '#e07d22', sw: 1.6, o: 0.8 }); }
    p.l(`M${at(r(...q(2, 0, s)))}L${at(r(...q(s, 0, s)))}`, '#ffe9c8', 2.4, { o: 0.85 });
  };
  const lijst: [number, number, number, number][] = [
    [250, 176, 26, 0.3], [180, 180, 26, -0.2], [110, 172, 26, 0.5], [316, 158, 26, 0.1], [60, 120, 26, -0.1], [222, 128, 26, 0.6], [286, 112, 26, -0.3], [146, 122, 26, 0.2], [356, 96, 26, 0.5],
    [200, 146, 72, 0.1], [262, 130, 72, 0.5], [138, 138, 72, -0.3], [212, 112, 118, 0.4],
    [96, 66, 26, 0.2], [170, 60, 26, -0.4], [240, 58, 26, 0.35], [310, 50, 26, -0.1], [160, 92, 72, 0.5], [232, 78, 72, 0], [130, 10, 26, 0.6], [270, 4, 26, 0.2], [30, 40, 26, 0.7],
  ];
  lijst.forEach(([x, y, z, d], i) => blokje(x, y, z, d, i));
});

/** The emergency stop: a red mushroom button on a yellow box with a screwed lid. */
const noodstopDeel = (id: string, knop: boolean) => teken(id, (p) => {
  const r = kijk(330, 250, 170, { hoek: 30, neer: 26, ver: 1500 }, [44, 436, 440]);
  if (!knop) {
    p.grond(...at2(r(165, 125, 0)), 212, 66, 0.42);
    const G = '#f2bd22';
    prisma(p, r, [[0, 160], [8, 168], [322, 168], [330, 160], [330, 0], [0, 0]], 0, 250, G);
    p.op(zij(r, 170, 0), () => { p.l('M0 44H330', '#a87a0c', 4, { o: 0.6 }).p(blok(120, 78, 90, 50, 6), '#1c2226').p('M138 90H192V116H138Z', '#f6d35c', { o: 0.95 }).l('M146 98H184M146 108H172', '#1c2226', 4).gloed(60, 100, 60, 50, '#fff3c0', 0.5); });
    p.op(voor(r, 170, 330), () => { p.l('M0 44H250', '#6b4c04', 4, { o: 0.6 }).e(125, 104, 26, 26, '#59646c').e(125, 104, 16, 16, '#1c2226'); });
    p.op(bovenop(r, 168), () => {
      p.p(blok(10, 8, 310, 234, 16), p.lin(0, 240, 320, 0, [0, '#ffe58a'], [0.5, '#f6c72e'], [1, '#d39e10']));
      for (const [x, y] of [[34, 30], [296, 30], [34, 220], [296, 220]]) p.e(x, y, 11, 11, '#8a969e').e(x, y, 9, 9, '#dfe5e8').l(`M${x - 6} ${y - 4}L${x + 6} ${y + 4}`, '#39434b', 3);
      p.e(165, 125, 104, 104, '#1c2226').e(165, 125, 96, 96, '#f3f5f6').e(165, 125, 84, 84, '#8a969e');
    });
    return;
  }
  // The steel stem, the round red head: its edge, its dome
  const [cx, cy] = r(165, 125, 168);
  p.p(`M${cx - 44} ${cy}V${cy - 50}H${cx + 44}V${cy}A44 20 0 0 1 ${cx - 44} ${cy}Z`, p.lin(cx - 44, 0, cx + 44, 0, [0, '#59646c'], [0.3, '#f3f5f6'], [0.6, '#8a969e'], [1, '#39434b']));
  const y = cy - 62;
  p.gloed(cx + 14, cy - 8, 110, 34, '#0c1013', 0.4);
  p.p(`M${cx - 122} ${y}C${cx - 122} ${y + 38} ${cx - 60} ${y + 58} ${cx} ${y + 58}S${cx + 122} ${y + 38} ${cx + 122} ${y}V${y - 24}H${cx - 122}Z`, p.lin(cx - 122, 0, cx + 122, 0, [0, '#a51d14'], [0.3, '#d63a2c'], [0.7, '#96180f'], [1, '#5c0b06']));
  for (let i = -9; i <= 9; i++) { const a = (i / 10) * 1.45; const [px, py] = [cx + Math.sin(a) * 121, y + Math.cos(a) * 52 - 4]; p.l(`M${px.toFixed(1)} ${(py - 22).toFixed(1)}V${py.toFixed(1)}`, '#5c0b06', 4, { o: 0.45 }); }
  p.p(`M${cx - 122} ${y - 24}C${cx - 122} ${y - 104} ${cx - 56} ${y - 132} ${cx} ${y - 132}S${cx + 122} ${y - 104} ${cx + 122} ${y - 24}C${cx + 122} ${y + 14} ${cx + 60} ${y + 32} ${cx} ${y + 32}S${cx - 122} ${y + 14} ${cx - 122} ${y - 24}Z`, p.rad(cx - 40, y - 90, 200, 170, [0, '#ff9a8a'], [0.25, '#ee4e3e'], [0.65, '#c4271b'], [1, '#7d120b']));
  p.gloed(cx - 46, y - 88, 50, 24, '#ffffff', 0.85, `rotate(-20 ${cx - 46} ${y - 88})`).l(`M${cx - 96} ${y - 2}C${cx - 60} ${y + 18} ${cx + 40} ${y + 24} ${cx + 92} ${y + 2}`, '#ff8a78', 4, { o: 0.45 });
  // Small arrows along the edge, as on a real one: turn to release (the owner, 25 December 2026)
  const rand = (a: number, k = 1) => { const h = (a * Math.PI) / 180; return [cx + Math.cos(h) * 106 * k, y - 34 + Math.sin(h) * 50 * k] as Pt; };
  for (const m of [38, 90, 142]) {
    const boog = [12, 6, 0, -6].map((d) => rand(m + d));
    const [a, b, c] = [rand(m - 5, 1.07), rand(m - 13), rand(m - 5, 0.91)];
    p.l(`M${boog.map(at).join('L')}`, '#ffffff', 4.5, { o: 0.85 }).p(`M${at(a)}L${at(b)}L${at(c)}Z`, '#ffffff', { o: 0.85 });
  }
});

const [stopKast, stopKnop] = [noodstopDeel('noodstop', false), noodstopDeel('noodstopknop', true)];
/** A blow on it: the head comes down on the intro card. */
export const noodstop = () => <g>{stopKast()}<Move kind="fast" dy={-15} once>{stopKnop()}</Move></g>;

/** A roll with sesame seeds, and loose seeds before it. */
const zaadje = (p: Teken, x: number, y: number, a: number, k = 1) => p.g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, () => p.p('M0 -13C7 -6 9 2 6 9C3 14 -3 14 -6 9C-9 2 -7 -6 0 -13Z', '#7c4a18', { t: 'translate(2 3)', o: 0.55 }).p('M0 -13C7 -6 9 2 6 9C3 14 -3 14 -6 9C-9 2 -7 -6 0 -13Z', p.lin(-6, -8, 7, 10, [0, '#fffbe8'], [0.6, '#f0dcae'], [1, '#c39c5c'])));
export const sesambroodje = teken('sesambroodje', (p) => {
  p.grond(240, 372, 220, 34, 0.44);
  p.p('M44 296C40 352 120 384 240 384C360 384 440 352 436 296C420 268 60 268 44 296Z', p.lin(0, 280, 0, 384, [0, '#f3d9a4'], [0.35, '#e0ab62'], [1, '#8d5722']));
  p.v('M34 268C28 160 124 82 240 82C356 82 452 160 446 268C442 312 380 330 240 330C100 330 38 312 34 268Z', p.rad(188, 150, 270, 220, [0, '#f3bf72'], [0.35, '#d98e3c'], [0.7, '#b2631f'], [1, '#6e380e']), () => {
    p.gloed(170, 142, 104, 46, '#ffffff', 0.55, 'rotate(-18 170 142)').gloed(240, 330, 200, 34, '#f0c98a', 0.65).l('M80 292C160 318 320 318 402 290', '#f6dcae', 5, { o: 0.4 });
    for (const [x, y, a] of [[118, 178, -50], [152, 132, -30], [196, 108, -16], [244, 98, 4], [292, 108, 20], [336, 134, 40], [372, 174, 54], [96, 226, -64], [146, 210, -24], [184, 160, 30], [226, 146, -20], [268, 150, 36], [312, 172, -10], [348, 214, 30], [396, 226, 66], [118, 262, -40], [174, 250, 24], [212, 200, 60], [252, 196, -36], [288, 216, 14], [330, 256, -28], [386, 268, 40], [222, 246, -8], [266, 256, 44], [160, 286, 70], [300, 286, -50], [236, 288, 20]] as const) zaadje(p, x, y, a, 1);
  });
  for (const [x, y, a] of [[60, 412, 70], [104, 430, 20], [150, 418, -60], [330, 422, 64], [382, 434, -20], [424, 412, 80], [284, 436, 40]] as const) zaadje(p, x, y, a, 1.15);
});

/** A peanut in its shell, its middle at (0, 0), and one that is open. */
function pinda(p: Teken, t: string): void {
  p.g(t, () => {
    const v = 'M-34 -142C14 -160 58 -122 56 -70C56 -40 40 -20 42 4C44 26 64 44 62 84C58 134 10 156 -34 140C-72 126 -82 80 -66 44C-56 22 -58 2 -68 -22C-90 -72 -76 -126 -34 -142Z';
    p.p(v, p.rad(-34, -70, 130, 220, [0, '#f8dfae'], [0.4, '#dcab68'], [0.8, '#ad7738'], [1, '#75491c']));
    // The net of the shell: ridges lengthwise, short ones across
    p.l('M-52 -112C-66 -70 -50 -30 -46 0S-60 70 -46 112M-24 -134C-40 -80 -22 -34 -20 0S-34 80 -20 134M8 -140C2 -84 10 -36 10 0S4 84 10 134M36 -118C40 -76 26 -34 26 0S46 74 38 112', '#8d5c28', 5, { o: 0.6 });
    p.l('M-60 -84C-48 -92 -40 -84 -30 -92M-28 -104C-14 -96 -6 -106 6 -98M6 -76C18 -86 26 -76 42 -84M-56 -50C-46 -58 -38 -48 -28 -56M-26 -66C-14 -58 -6 -68 8 -60M8 -38C18 -46 24 -38 32 -44M-46 -16C-38 -22 -30 -14 -20 -20M-20 10C-10 4 0 12 10 6M-54 40C-46 32 -38 42 -28 34M-28 60C-16 52 -8 62 6 54M6 34C16 28 24 36 34 30M8 80C20 72 28 82 44 74M-56 84C-46 76 -38 86 -28 78M-26 108C-14 100 -6 110 8 102', '#8d5c28', 4.4, { o: 0.5 });
    p.l('M-46 -112C-60 -70 -44 -30 -40 0S-54 70 -40 112M14 -138C8 -84 16 -36 16 0S10 84 16 132', '#fff0cc', 3, { o: 0.5 });
    p.gloed(-34, -92, 20, 34, '#ffffff', 0.55).gloed(-34, 78, 18, 30, '#ffffff', 0.4);
  });
}
export const eenPinda = teken('pinda-dop', (p) => { p.grond(230, 410, 170, 30, 0.4); pinda(p, 'translate(230 254) rotate(-38) scale(1.06)'); });
/** A smaller one, beside the person who cannot eat it. */
export const pindaKlein = teken('pinda-klein', (p) => pinda(p, 'translate(140 158) rotate(-34) scale(0.78)'));
export const pindas = teken('pindas', (p) => {
  p.grond(240, 402, 224, 34, 0.42);
  pinda(p, 'translate(166 218) rotate(-24) scale(1.12)');
  // The open half: the pale inside with two red-brown nuts
  p.g('translate(350 326) rotate(-72)', () => {
    const v = 'M-20 -112C22 -124 52 -92 50 -54C50 -30 38 -16 40 4C42 24 56 40 54 70C50 108 8 124 -26 112C-58 100 -64 64 -54 36C-46 18 -48 0 -56 -20C-72 -60 -56 -100 -20 -112Z';
    p.p(v, p.lin(-60, 0, 54, 0, [0, '#dcab68'], [1, '#8d5c28'])).p(v, p.rad(0, -10, 80, 130, [0, '#c79a5e'], [1, '#f8e6c2']), { t: 'scale(.88)' });
    for (const [y, k] of [[-52, 1], [54, 1.04]] as const) p.g(`translate(-4 ${y}) scale(${k})`, () => p.gloed(4, 8, 48, 52, '#5c3614', 0.7).p('M-4 -48C26 -50 40 -22 36 6C32 36 10 50 -8 46C-32 40 -42 12 -36 -14C-32 -34 -22 -46 -4 -48Z', p.rad(-12, -18, 54, 64, [0, '#e59a74'], [0.45, '#b85a36'], [1, '#6e2a14'])).l('M-18 -34C-24 -10 -22 14 -12 34M2 -40C0 -12 2 14 6 38', '#7a3218', 2.6, { o: 0.5 }).gloed(-14, -20, 10, 18, '#ffffff', 0.6));
  });
});
