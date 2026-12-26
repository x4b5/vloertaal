import { kijk, voor, zij } from './ruimte';
import { metselwerk } from './steen';
import { blok, teken, tint, type Stop } from './teken';

/** Things of the eighteenth group of the weaker pictures (26 December 2026). */

const vier = (...q: [number, number][]) => `M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;

/** Fine pale dust that hangs low over a broken edge, with the thin fibres in it. The break at (350, 260). */
export const vezelstof = teken('vezelstof', (p) => {
  for (const [x, y, a, b, o] of [[346, 236, 74, 40, 0.8], [392, 200, 72, 44, 0.7], [320, 190, 62, 40, 0.6], [368, 148, 76, 46, 0.55], [426, 150, 48, 40, 0.42], [322, 112, 58, 36, 0.36], [390, 92, 60, 34, 0.3]]) p.gloed(x + 5, y + 7, a, b, '#77828a', o * 0.5).gloed(x, y, a, b, '#e3e7e8', o);
  let n = 11; const w = () => (n = (n * 16807) % 2147483647) / 2147483647;
  let lang = ''; let kort = '';
  for (let i = 0; i < 46; i++) { const h = w(); const [x, y] = [372 + (w() - 0.5) * (70 + h * 110), 250 - h * 190]; const [dx, dy] = [(w() - 0.5) * 20, (w() - 0.5) * 16]; const s = `M${x.toFixed(0)} ${y.toFixed(0)}q${(dx / 2 + 3).toFixed(0)} ${(dy / 2 - 3).toFixed(0)} ${dx.toFixed(0)} ${dy.toFixed(0)}`; if (i % 2) lang += s; else kort += s; }
  p.l(lang, '#4f5a62', 2, { o: 0.75 }).l(kort, '#ffffff', 2.2);
});

/** The front door of a red car with its window, seen a little from the front: pillar, mirror, handle, sill. */
export const autoruit = teken('autoruit', (p) => {
  const lak = p.lin(0, 230, 0, 470, [0, '#f0685a'], [0.16, '#d43a2e'], [0.5, '#b8281e'], [0.58, '#d8453a'], [1, '#7e150e']);
  // The body and the roof line go on past the card's edge
  p.p('M8 470V236C120 222 330 222 472 240V470Z', lak);
  p.p('M8 74C60 40 150 26 240 26C300 26 336 40 362 66L472 200V244H8Z', p.lin(0, 26, 0, 240, [0, '#e2574b'], [1, '#8f1c14'])).l('M10 78C62 44 150 30 240 30C298 30 332 44 358 70', '#ffb3a8', 4, { o: 0.8 });
  // The rubber and the opening
  p.p('M30 230V96C74 66 150 52 236 52C288 52 320 62 342 86L446 216C446 228 440 234 430 234Z', '#14181b');
  const glas = 'M42 222V104C82 78 152 64 236 64C284 64 312 72 332 94L430 222Z';
  p.v(glas, p.lin(60, 64, 380, 230, [0, '#cfe6f0'], [0.45, '#7fa9bd'], [1, '#35525f']), () => {
    // Inside: the far window, the seat with its headrest, the wheel
    p.p('M70 222V120C110 100 170 92 226 92C268 92 290 100 304 116L370 222Z', '#e8f3f6', { o: 0.55 });
    p.p('M96 230C92 190 98 160 112 150C130 142 156 144 166 156C178 176 180 206 182 230Z', p.lin(92, 0, 182, 0, [0, '#4c5a63'], [1, '#1f282d'])).p('M112 142C108 118 116 106 136 106S164 118 160 142C150 148 122 148 112 142Z', p.lin(108, 0, 164, 0, [0, '#5d6c75'], [1, '#262f35'])).l('M126 142V154M146 142V154', '#aab6bc', 5);
    p.l('M286 232C276 200 292 170 318 172', '#1c2429', 9);
    // Dirt that has not been wiped yet, and the clean sweep
    p.p('M42 60H440V222H42Z', '#a58d68', { o: 0.3 });
    for (let i = 0; i < 60; i++) p.e(48 + ((i * 97) % 380), 70 + ((i * 53) % 150), 2 + (i % 3), 1.8 + (i % 2), '#6d5a3c', { o: 0.4 });
    p.p('M66 206C70 128 140 84 236 90C286 94 320 120 334 152L296 214C280 160 220 138 168 156C132 168 118 188 116 216Z', '#dff4fc', { o: 0.62 }).l('M72 198C80 130 144 92 232 96', '#ffffff', 5, { o: 0.75 }).p('M330 92L430 222H392L298 74Z', '#ffffff', { o: 0.24 });
  });
  p.l('M42 104C82 78 152 64 236 64C284 64 312 72 332 94', '#4b565d', 2.4).l('M30 232H440', '#aab6bc', 5).l('M30 236H440', '#14181b', 5);
  // The door: its gaps, the crease, the handle in its cup, the sill
  p.l('M26 238C20 300 22 380 34 470M446 236C452 300 448 380 436 470', '#5e0f09', 5).l('M30 240C25 300 27 380 39 470', '#ff9c90', 1.8, { o: 0.7 });
  p.l('M30 322C160 306 320 306 448 324', '#ffb3a8', 4, { o: 0.7 }).l('M30 328C160 312 320 312 448 330', '#7e150e', 5, { o: 0.55 });
  p.e(92, 284, 38, 17, p.rad(92, 278, 40, 20, [0, '#5e0f09'], [1, '#b02a20'])).p('M50 272C64 262 122 262 138 272C142 278 140 284 134 286C112 280 74 280 54 286C48 284 46 278 50 272Z', p.lin(0, 264, 0, 288, [0, '#ff9c90'], [0.4, '#d43a2e'], [1, '#86170f']));
  // The mirror at the front corner
  p.p('M400 214L446 206L452 234H404Z', '#20282e').p('M392 186C392 170 404 162 426 162C450 162 464 172 464 190C464 212 450 222 428 222C404 222 392 208 392 186Z', p.lin(392, 162, 464, 222, [0, '#f0685a'], [0.5, '#c22f25'], [1, '#6e110b'])).l('M400 182C402 172 412 168 428 168', '#ffd0c8', 4, { o: 0.85 }).p('M396 200C404 214 416 220 430 220C446 220 458 212 462 200Z', '#20282e');
});

/** The earth wire on its brass block: out of the grey cable, green with yellow, under the screw with the earth mark. */
export const aardeblok = teken('aardeblok', (p) => {
  p.grond(330, 398, 130, 14, 0.4).grond(90, 432, 100, 9, 0.25);
  // The rail and the block
  p.p('M206 372L242 338H466L430 372Z', '#eef2f4').p('M430 372L466 338V366L430 402Z', '#5f6d76').p(blok(206, 372, 224, 30, 2), p.lin(0, 372, 0, 402, [0, '#cfd8dc'], [1, '#87949c']));
  p.p('M226 250L262 214H440L404 250Z', p.lin(226, 214, 440, 250, [0, '#fff3c0'], [1, '#e2b54c'])).p('M404 250L440 214V326L404 362Z', p.lin(404, 0, 440, 0, [0, '#8a6114'], [1, '#5e400a'])).p(blok(226, 250, 178, 112, 3), p.lin(226, 250, 404, 362, [0, '#f8da86'], [0.45, '#d5a53e'], [1, '#93691a'])).l('M228 252H402', '#fff7d6', 3, { o: 0.9 });
  for (const x of [272, 358]) p.e(x, 318, 21, 21, '#7a5510').e(x + 1, 320, 17, 17, p.rad(x + 4, 326, 20, 20, [0, '#4a3107'], [1, '#1f1503'])).p(`M${x - 6} 232V196H${x + 38}V232C${x + 38} 242 ${x - 6} 242 ${x - 6} 232Z`, p.lin(x - 6, 0, x + 38, 0, [0, '#7d8b93'], [0.3, '#ffffff'], [0.7, '#b4c0c6'], [1, '#59666e'])).e(x + 16, 196, 22, 9, p.rad(x + 10, 192, 26, 12, [0, '#ffffff'], [1, '#a9b5bb'])).l(`M${x + 2} 199L${x + 30} 193`, '#2b343a', 5);
  // The earth mark between the holes
  p.l('M315 272V290M300 290H330M305 298H325M310 306H320', '#4a3107', 4);
  // The cable, its two other wires cut short, and the earth wire
  const mantel = 'M-10 420C40 426 74 410 96 380';
  p.l(mantel, '#39434a', 58, { cap: 'butt' }).l(mantel, '#5b6870', 46, { cap: 'butt', t: 'translate(-2 -3)' }).l(mantel, '#aab6bc', 12, { cap: 'butt', t: 'translate(-8 -13)', o: 0.8 });
  const ader = (d: string, k: string, w: number, streep?: string) => { p.l(d, tint(k, -0.5), w, { cap: 'butt' }).l(d, k, w - 5, { cap: 'butt' }); if (streep) p.l(d, streep, w - 5, { cap: 'butt', dash: '17 19' }); p.l(d, '#ffffff', 3.6, { t: 'translate(-4 -3)', o: 0.55 }); };
  ader('M84 372C98 344 96 322 82 300', '#9a6236', 20); ader('M110 390C132 368 150 362 172 366', '#2f86c6', 20); p.e(82, 299, 7, 5, '#e59a66').e(173, 366, 5, 7, '#e59a66');
  for (const i of [-2, -1, 0, 1, 2]) p.l(`M204 ${318 + i * 4}C226 ${316 + i * 4} 246 ${318 + i * 3.4} 272 ${319 + i * 3}`, ['#8f4a1c', '#d98a4c', '#ffc79a', '#c9763a', '#7d3c18'][i + 2], 4.6);
  ader('M98 380C120 330 78 250 116 176C140 130 196 140 192 196C190 250 150 318 212 318', '#2f8f55', 28, '#f2c93c');
});

/** Someone sits at a canteen table for four and the other chairs are empty: the table, seen from its long side. Goes over the ones who sit. */
export const langetafel = teken('langetafel', (p) => {
  const staal: Stop[] = [[0, '#eef2f4'], [0.4, '#9aa8b0'], [1, '#4f5c64']];
  // His legs under it: the shins and the shoes, the thighs coming towards us
  p.p('M92 300H176L172 338C160 348 146 346 138 334H130C122 346 106 348 96 338Z', p.lin(0, 300, 0, 346, [0, '#1f2c3a'], [1, '#55657a']));
  for (const x of [112, 154]) p.p(`M${x - 13} 330H${x + 13}L${x + 9} 402H${x - 9}Z`, p.lin(x - 13, 0, x + 13, 0, [0, '#6d7f95'], [0.4, '#4a5a6e'], [1, '#263341'])).p(`M${x - 11} 400H${x + 11}C${x + 16} 414 ${x + 16} 424 ${x + 10} 426H${x - 10}C${x - 16} 424 ${x - 16} 414 ${x - 11} 400Z`, p.lin(0, 400, 0, 426, [0, '#7a4a2a'], [1, '#3a2010']));
  for (const x of [54, 416]) p.p(blok(x, 300, 14, 126, 3), p.lin(x, 0, x + 14, 0, ...staal)).p(blok(x - 5, 420, 24, 8, 3), '#2b343a');
  p.p('M66 268H414L456 292H24Z', p.lin(66, 268, 414, 292, [0, '#f2d3a0'], [1, '#c9955a'])).l('M100 276H372M70 284H410', '#a8753c', 1.8, { o: 0.45 }).p(blok(24, 292, 432, 13, 3), p.lin(0, 292, 0, 305, [0, '#d9a566'], [1, '#8a5a30']));
  // His mug
  p.e(190, 283, 28, 5, '#5e3a1a', { o: 0.35 }).l('M202 256C220 252 222 274 203 274', '#d5dde1', 6).p('M164 246V276C164 284 206 284 206 276V246Z', p.lin(164, 0, 206, 0, [0, '#dfe6e9'], [0.3, '#ffffff'], [1, '#a9b6bd'])).e(185, 246, 21, 5.4, '#f4f7f8').e(185, 247, 17, 3.8, '#5b3417');
});
/** An empty canteen chair from the front: a blue shell on four steel legs. Its middle at x 0, the floor at 416. */
export const kuipstoel = teken('kuipstoel', (p) => {
  p.g('translate(240 0)', () => {
    p.grond(0, 418, 54, 8, 0.36);
    for (const [a, b] of [[-28, -24], [28, 24]]) p.l(`M${a} 300L${b} 400`, '#5b6870', 7).l(`M${a - 1} 300L${b - 1} 400`, '#c9d3d8', 2.4);
    p.p('M-44 176C-42 160 -26 154 0 154S42 160 44 176L40 262H-40Z', p.lin(-44, 154, 44, 262, [0, '#6fb9e8'], [0.5, '#2f86c6'], [1, '#195680'])).p(blok(-16, 172, 32, 12, 6), '#123f63').l('M-36 178C-34 168 -20 162 0 162', '#d5edfb', 4, { o: 0.8 });
    p.p('M-42 262H42C50 280 52 292 48 302H-48C-52 292 -50 280 -42 262Z', p.lin(0, 262, 0, 302, [0, '#1d6296'], [0.6, '#4a9fd8'], [1, '#195680']));
    for (const s of [-1, 1]) p.l(`M${s * 42} 300L${s * 46} 414`, '#4f5c64', 8).l(`M${s * 42 - 1.5} 300L${s * 46 - 1.5} 412`, '#dfe6e9', 2.6).e(s * 46, 415, 6, 4, '#20282e');
  });
});

/** A glass jar with coins in a heap: more than you can count at a glance. */
export const muntenpot = teken('muntenpot', (p) => {
  p.grond(356, 428, 100, 12, 0.4);
  const pot = 'M286 190C286 204 266 212 262 236V398C262 426 278 430 296 430H416C434 430 450 426 450 398V236C446 212 426 204 426 190Z';
  p.v(pot, p.lin(262, 0, 450, 0, [0, '#a9cfe0'], [0.2, '#e8f6fc'], [0.75, '#cfe8f2'], [1, '#8fb6c8']), () => {
    p.p('M262 300C300 270 330 290 360 276S420 284 450 268V430H262Z', '#8a5f0c');
    let n = 5; const w = () => (n = (n * 16807) % 2147483647) / 2147483647;
    for (let rij = 0; rij < 8; rij++) for (let i = 0; i < 7; i++) {
      const [x, y, a] = [270 + i * 29 + (rij % 2) * 13 + (w() - 0.5) * 12, 290 + rij * 18 - Math.sin((i / 6) * 3.1) * 14 * (1 - rij / 8) + (w() - 0.5) * 10, (w() - 0.5) * 70]; const [rx, ry] = [21, 9 + w() * 10]; const zilver = w() > 0.68;
      const [l, m, d] = zilver ? ['#ffffff', '#b4c0c6', '#5f6d76'] : ['#fff0b8', '#e2ab34', '#8a5f0c'];
      p.g(`translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})`, () => { p.e(0, 5, rx, ry, d).e(0, 0, rx, ry, p.lin(-rx, -ry, rx, ry, [0, l], [0.5, m], [1, d])).e(0, 0, rx * 0.68, ry * 0.68, zilver ? '#e0b24a' : '#cfd8dc', { o: 0.85, stroke: d, sw: 1 }); });
    }
    p.gloed(440, 340, 34, 110, '#1b3a48', 0.4);
  }).l(pot, '#7fa8ba', 4, { o: 0.9 });
  p.p('M276 246C282 232 290 228 296 226V404C286 402 278 396 276 384Z', '#ffffff', { o: 0.55 }).l('M432 250V380', '#ffffff', 5, { o: 0.6 });
  p.p('M278 156H434V188C434 200 278 200 278 188Z', p.lin(278, 0, 434, 0, [0, '#7d8b93'], [0.25, '#ffffff'], [0.6, '#b4c0c6'], [1, '#59666e'])).e(356, 156, 78, 12, p.lin(278, 0, 434, 0, [0, '#e8edef'], [1, '#a3b0b7'])); let v = ''; for (let i = 0; i < 17; i++) v += `M${284 + i * 9} 164V190`; p.l(v, '#5f6d76', 1.8, { o: 0.5 });
});

/** A Flemish town hall: a stone front with a stepped gable on each side, and the belfry with its clock and spire in the middle. */
export const vlaamsstadhuis = teken('vlaams-stadhuis', (p) => {
  const [l, b, h] = [420, 150, 176];
  const r = kijk(l, b, 380, { hoek: 22, neer: 9, ver: 2000 }, [14, 466, 432]);
  const [gx, gy] = r(l / 2, b / 2, 0); p.grond(gx, gy + 8, 220, 32, 0.4);
  const S = { sl: 26, sh: 10, voeg: 1.6, mortel: '#a8957a' };
  const boograam = (x: number, y: number, w: number, k: number) => { p.p(`M${x - 5} ${y + k + 5}V${y + w / 2}C${x - 5} ${y - 10} ${x + w + 5} ${y - 10} ${x + w + 5} ${y + w / 2}V${y + k + 5}Z`, '#f2ead8').p(`M${x} ${y + k}V${y + w / 2}C${x} ${y - 4} ${x + w} ${y - 4} ${x + w} ${y + w / 2}V${y + k}Z`, p.lin(x, y, x + w, y + k, [0, '#cfe9f6'], [0.5, '#5f8ea6'], [1, '#274c61'])).l(`M${x + w / 2} ${y}V${y + k}M${x} ${y + k * 0.45}H${x + w}`, '#f7f3ea', 3); };
  // The front end (right) and the roof
  p.op(voor(r, h, l), () => { metselwerk(p, 0, 0, b, h, { ...S, kleur: '#94603f' }); for (const u of [22, 90]) { boograam(u, 26, 32, 50); boograam(u, 108, 32, 46); } });
  p.p(vier(r(0, 0, h), r(l, 0, h), r(l - 20, b / 2, 262), r(20, b / 2, 262)), p.lin(0, r(0, b / 2, 262)[1], 0, r(0, 0, h)[1], [0, '#4a555d'], [1, '#76848d'])).p(vier(r(l, 0, h), r(l, b, h), r(l - 20, b / 2, 262)), '#2d373e');
  for (let i = 1; i < 6; i++) { const k = i / 6; const [s, t] = [r(20 * k, (b / 2) * k, h + 86 * k), r(l - 20 * k, (b / 2) * k, h + 86 * k)]; p.l(`M${s[0]} ${s[1]}L${t[0]} ${t[1]}`, '#20282e', 1.8, { o: 0.45 }); }
  p.op(zij(r, h, 0), () => { metselwerk(p, 0, 0, l, h, { ...S, kleur: '#c98f5e' }); p.p(blok(0, 0, l, 9), '#f2ead8').p(blok(0, 90, l, 8), '#f2ead8').p(blok(0, 164, l, 12), '#a89a80'); for (const u of [128, 268]) { boograam(u, 28, 26, 48); boograam(u, 112, 26, 44); } });
  // The two stepped gables
  for (const x of [8, 312]) {
    const d = -12;
    p.p(vier(r(x + 100, d, 0), r(x + 100, 0, 0), r(x + 100, 0, 200), r(x + 100, d, 200)), '#7d5232');
    p.op(zij(r, 262, d), () => {
      const trap = `M${x} 262V64H${x + 14}V44H${x + 28}V24H${x + 40}V6H${x + 60}V24H${x + 72}V44H${x + 86}V64H${x + 100}V262Z`;
      p.v(trap, '#c98f5e', () => metselwerk(p, x, 0, 100, 262, { ...S, kleur: '#d49a68' }));
      for (const [a, w, y] of [[0, 14, 62], [14, 14, 42], [28, 12, 22], [40, 20, 4], [60, 12, 22], [72, 14, 42], [86, 14, 62]]) p.p(blok(x + a - 2, y, w + 4, 6, 1), '#f7f1e2');
      boograam(x + 38, 44, 24, 34); boograam(x + 16, 114, 26, 48); boograam(x + 58, 114, 26, 48); boograam(x + 16, 198, 26, 44); boograam(x + 58, 198, 26, 44); p.p(blok(x, 176, 100, 7), '#f2ead8').p(blok(x, 250, 100, 12), '#a89a80');
    });
  }
  // The belfry
  const [tx, tw, th, td] = [170, 80, 300, -18];
  p.p(vier(r(tx + tw, td, 0), r(tx + tw, 50, 0), r(tx + tw, 50, th), r(tx + tw, td, th)), p.lin(r(tx + tw, 0, 0)[0], 0, r(tx + tw, 50, 0)[0], 0, [0, '#8f5e3a'], [1, '#6b4326']));
  p.op(zij(r, th, td), () => {
    metselwerk(p, tx, 0, tw, th, { ...S, kleur: '#d49a68' });
    for (const y of [0, 74, 128, 214]) p.p(blok(tx - 3, y, tw + 6, 8, 1), '#f7f1e2');
    p.e(tx + 40, 42, 27, 27, '#8a5f08').e(tx + 40, 41, 24, 24, p.rad(tx + 32, 32, 32, 32, [0, '#ffffff'], [1, '#d9dfe2'])); for (let i = 0; i < 12; i++) { const a = i * 0.5236; p.l(`M${tx + 40 + Math.cos(a) * 21} ${41 + Math.sin(a) * 21}L${tx + 40 + Math.cos(a) * 17} ${41 + Math.sin(a) * 17}`, '#20282e', 2.4); } p.l(`M${tx + 40} 41V25M${tx + 40} 41L${tx + 51} 46`, '#20282e', 3.4);
    for (const u of [12, 46]) boograam(tx + u, 90, 22, 28); for (const u of [12, 46]) boograam(tx + u, 146, 22, 54);
    p.p(`M${tx + 12} 300V252C${tx + 12} 222 ${tx + 68} 222 ${tx + 68} 252V300Z`, '#f7f1e2').p(`M${tx + 20} 300V254C${tx + 20} 232 ${tx + 60} 232 ${tx + 60} 254V300Z`, p.lin(tx + 20, 0, tx + 60, 0, [0, '#8f5a2e'], [1, '#4a2a12'])).l(`M${tx + 40} 238V300`, '#2b1808', 2.6);
  });
  const top = r(tx + 40, 16, 392); const [a, c, e] = [r(tx - 4, td, th), r(tx + tw + 4, td, th), r(tx + tw + 4, 54, th)];
  p.p(vier(c, e, top), '#27323a').p(`M${a[0]} ${a[1]}C${a[0] + 16} ${a[1] - 30} ${top[0] - 9} ${top[1] + 34} ${top[0]} ${top[1]}C${top[0] + 6} ${top[1] + 34} ${c[0] - 12} ${c[1] - 30} ${c[0]} ${c[1]}Z`, p.lin(a[0], 0, c[0], 0, [0, '#93a2ab'], [0.5, '#5b6972'], [1, '#38444c'])).l(`M${top[0]} ${top[1] + 2}V${top[1] - 16}`, '#b8860b', 4).e(top[0], top[1] - 17, 5, 5, '#f2c14a');
  for (const [x, y] of [[tx - 2, td], [tx + tw + 2, td]]) { const q = r(x, y, th); p.p(`M${q[0] - 7} ${q[1] + 2}V${q[1] - 16}L${q[0]} ${q[1] - 34}L${q[0] + 7} ${q[1] - 16}V${q[1] + 2}Z`, '#e4d8c0'); }
});

/** The brown rot round the hole of `kies` (veertiende.tsx). */
export const rotplek = teken('rotplek', (p) => {
  p.gloed(240, 162, 74, 42, '#6b3f12', 0.85).p('M176 158C180 134 208 128 236 130C268 126 298 138 302 162C304 186 276 196 246 194C214 200 176 188 176 158Z', p.rad(238, 162, 66, 36, [0, '#2a1608'], [0.6, '#5a3413'], [1, '#a5712f']));
  p.p('M192 160C192 142 216 138 240 138S288 142 288 162C288 182 262 188 240 186S192 182 192 160Z', p.rad(236, 168, 52, 30, [0, '#0d0603'], [0.7, '#2b1407'], [1, '#573011'])).l('M196 170C206 184 224 188 244 188C264 188 280 180 286 170', '#d8a765', 4, { o: 0.7 }).l('M176 150C164 144 156 148 148 142M302 166C314 170 320 166 330 172M244 196C246 206 242 210 244 218', '#5a3413', 4, { o: 0.75 });
});

/** A post trolley: a deep tray full of letters on top, a shelf below, four castors and a push bar. */
export const postwagen = teken('postwagen', (p) => {
  const r = kijk(330, 150, 330, { hoek: 28, neer: 14, ver: 1500 }, [18, 462, 418]);
  const [gx, gy] = r(165, 75, 0); p.grond(gx, gy + 6, 200, 30, 0.42);
  const lijn = (d: string, w: number) => p.l(d, '#4f5c64', w).l(d, '#aab6bc', w * 0.64).l(d, '#ffffff', w * 0.2, { t: 'translate(-2 -1)', o: 0.8 });
  const m = (...q: number[][]) => `M${q.map(([x, y, z]) => r(x, y, z).map((n) => n.toFixed(1)).join(' ')).join('L')}`;
  const wiel = (x: number, y: number) => { const [a, b] = r(x, y, 18); p.p(`M${a - 9} ${b - 20}H${a + 9}V${b + 4}H${a - 9}Z`, '#8b98a1').e(a + 5, b, 17, 18, '#0f1417').e(a, b, 17, 18, p.rad(a - 5, b - 6, 20, 20, [0, '#4a555c'], [1, '#171c1f'])).e(a, b, 6, 6.5, '#c9d3d8'); };
  const bak = (z: number, h: number, voorkant: boolean) => {
    if (!voorkant) { p.p(vier(r(0, 150, z), r(330, 150, z), r(330, 150, z + h), r(0, 150, z + h)), '#1d4f78').p(vier(r(0, 0, z), r(0, 150, z), r(0, 150, z + h), r(0, 0, z + h)), '#174263').p(vier(r(0, 0, z), r(330, 0, z), r(330, 150, z), r(0, 150, z)), '#123750'); return; }
    p.p(vier(r(0, 0, z), r(330, 0, z), r(330, 0, z + h), r(0, 0, z + h)), p.lin(0, r(0, 0, z + h)[1], 0, r(0, 0, z)[1], [0, '#4b9ad6'], [0.4, '#2f7ab8'], [1, '#1d5585'])).p(vier(r(330, 0, z), r(330, 150, z), r(330, 150, z + h), r(330, 0, z + h)), '#17476e');
    p.l(m([0, 0, z + h], [330, 0, z + h], [330, 150, z + h]), '#a5d3f2', 5).l(m([0, 0, z], [330, 0, z], [330, 150, z]), '#0f3451', 4);
  };
  wiel(26, 140); wiel(304, 140);
  lijn(m([8, 142, 30], [8, 142, 180]), 13); lijn(m([322, 142, 30], [322, 142, 180]), 13);
  bak(38, 16, false); bak(38, 16, true);
  // The parcels on the shelf
  const doos = (x: number, y: number, l: number, b: number, h: number, c: string) => { const z = 54; p.p(vier(r(x, y, z), r(x + l, y, z), r(x + l, y, z + h), r(x, y, z + h)), p.lin(...r(x, y, z + h), ...r(x + l, y, z), [0, tint(c, 0.16)], [1, tint(c, -0.1)])).p(vier(r(x + l, y, z), r(x + l, y + b, z), r(x + l, y + b, z + h), r(x + l, y, z + h)), tint(c, -0.32)).p(vier(r(x, y, z + h), r(x + l, y, z + h), r(x + l, y + b, z + h), r(x, y + b, z + h)), tint(c, 0.36)).p(vier(r(x + l * 0.42, y, z + h), r(x + l * 0.58, y, z + h), r(x + l * 0.58, y + b, z + h), r(x + l * 0.42, y + b, z + h)), '#e9d5ac').p(vier(r(x + l * 0.42, y - 0.5, z + h * 0.72), r(x + l * 0.58, y - 0.5, z + h * 0.72), r(x + l * 0.58, y - 0.5, z + h), r(x + l * 0.42, y - 0.5, z + h)), '#e2c99a'); };
  doos(30, 28, 134, 100, 72, '#c99a62'); doos(186, 34, 104, 86, 48, '#b98549');
  lijn(m([8, 6, 40], [8, 6, 180]), 13); lijn(m([322, 6, 40], [322, 6, 180]), 13);
  bak(176, 76, false);
  // The letters stand on edge, one behind the other
  let n = 9; const w = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const kl = ['#ffffff', '#f3ead6', '#ffffff', '#d7e7f2', '#fbe9b8', '#ffffff'];
  for (let rij = 0; rij < 4; rij++) for (let i = 0; i < 11; i++) {
    const y = 128 - rij * 32; const x = 10 + i * 27 + (rij % 2) * 9; const h = 74 + w() * 42; const s = (w() - 0.4) * 22; const c = kl[(i * 5 + rij) % 6]; const L = 54 + w() * 14; const e = Math.min(322, x + L);
    p.p(vier(r(x, y, 190), r(e, y, 190), r(e + s, y + 8, 186 + h), r(x + s, y + 8, 186 + h)), p.lin(...r(x, y, 186 + h), ...r(e, y, 190), [0, c], [1, tint(c, -0.2)]), { stroke: '#8b98a1', sw: 1.4 });
    if (i % 3) { const q = r((x + e) / 2 + s * 0.7, y + 4, 186 + h * 0.62); p.l(`M${r(x + s, y + 8, 186 + h).join(' ')}L${q.join(' ')}L${r(e + s, y + 8, 186 + h).join(' ')}`, '#9aa8b0', 1.8); } else { const [a, b] = r(e + s - 12, y + 7, 172 + h); p.p(blok(a - 7, b - 6, 13, 15, 1), i % 2 ? '#c9402f' : '#2f7fb5'); }
  }
  bak(176, 76, true);
  { const [a, b] = r(120, -1, 232); const [c, d] = r(210, -1, 200); p.p(vier([a, b], [c, r(210, -1, 232)[1]], [c, d], [a, r(120, -1, 200)[1]]), '#f7f9fa').l(`M${a + 10} ${(b + d) / 2 - 3}L${c - 12} ${(b + d) / 2 + 2}`, '#53616a', 6); }
  lijn(m([330, 10, 244], [356, 10, 330], [356, 140, 330], [330, 140, 244]), 14); p.l(m([356, 24, 330], [356, 126, 330]), '#20282e', 17);
  wiel(26, 8); wiel(304, 8);
});

/** A coffee machine, seen a little from the left: screen, buttons with cups, the niche with its spout and grid. The niche spans x 136-296. */
export const koffiemachine = teken('koffiemachine', (p) => {
  p.grond(246, 426, 180, 16, 0.42);
  p.p('M376 44L434 24V398L392 426H376Z', p.lin(392, 0, 434, 0, [0, '#1a2024'], [1, '#3a464e'])).p('M84 40L130 24H434L392 44Z', '#8d9ba3');
  p.p(blok(80, 40, 314, 386, 14), p.lin(80, 40, 394, 426, [0, '#5b6870'], [0.35, '#333e45'], [1, '#171c20'])).l('M88 400V58Q88 48 98 48H376', '#aab6bc', 3, { o: 0.7 });
  // The hopper with beans
  p.p('M150 26H330L322 -4H158Z', p.lin(150, 0, 330, 0, [0, '#dfeaf0'], [0.5, '#ffffff'], [1, '#a9bac4']), { o: 0.9 }); p.in('M156 26H324L319 6H161Z', () => { p.p(blok(150, 4, 180, 24), '#4a2a14'); for (let i = 0; i < 44; i++) p.e(158 + ((i * 37) % 166), 8 + ((i * 13) % 18), 6, 4, i % 3 ? '#6b3f1f' : '#2f1809', { t: `rotate(${(i * 47) % 90} ${158 + ((i * 37) % 166)} ${8 + ((i * 13) % 18)})` }); });
  // The screen and three choices
  p.p(blok(106, 66, 160, 84, 8), '#0b0f12').p(blok(112, 72, 148, 72, 5), p.lin(112, 72, 260, 144, [0, '#d5edfb'], [1, '#5fa9d6']));
  for (const [i, c] of ['#5a3015', '#a06a3c', '#e2c39a'].entries()) p.p(`M${128 + i * 44} 98H${158 + i * 44}L${154 + i * 44} 128H${132 + i * 44}Z`, '#ffffff').e(143 + i * 44, 99, 14, 4.6, c);
  for (const [i, c] of ['#5a3015', '#a06a3c', '#f4efe6'].entries()) p.e(328, 86 + i * 46, 19, 19, '#0b0f12').e(328, 85 + i * 46, 16, 16, p.rad(322, 78 + i * 46, 20, 20, [0, tint(c, 0.45)], [1, c]));
  // The niche
  p.p(blok(130, 172, 176, 214, 10), '#0b0f12').p(blok(138, 180, 160, 200, 6), p.lin(0, 180, 0, 380, [0, '#12171a'], [1, '#3b464d'])).p('M138 380L160 344H276L298 380Z', '#59666e');
  p.p(blok(186, 172, 60, 26, 5), p.lin(186, 0, 246, 0, [0, '#7d8b93'], [0.4, '#ffffff'], [1, '#6b7981'])).p(blok(206, 196, 20, 18, 3), p.lin(206, 0, 226, 0, [0, '#dfe6e9'], [1, '#6b7981']));
  p.p(blok(134, 368, 168, 22, 5), p.lin(0, 368, 0, 390, [0, '#f1f4f5'], [0.5, '#a3b0b7'], [1, '#4f5c64'])); for (let i = 0; i < 12; i++) p.p(blok(144 + i * 13, 372, 8, 6, 2), '#20282e');
  p.p(blok(110, 398, 254, 10, 3), '#0b0f12').gloed(150, 230, 40, 120, '#ffffff', 0.08);
});
/** The cup under its spout, still without the coffee: its inside is dark at (216, 282). */
export const automaatbeker = teken('automaatbeker', (p) => {
  p.e(216, 366, 46, 8, '#000000', { o: 0.45 }).l('M262 298C290 294 292 338 256 336', '#c9d3d8', 11).l('M262 297C286 294 288 334 256 333', '#ffffff', 5);
  p.p('M166 280C168 320 172 352 188 362C202 368 230 368 244 362C260 352 264 320 266 280Z', p.lin(166, 0, 266, 0, [0, '#dfe6e9'], [0.3, '#ffffff'], [1, '#a9b6bd'])).e(216, 280, 50, 12, '#f8fafb').e(216, 281, 44, 9, '#8d9ba3');
});

/** A glass of tea on a saucer, the string of its bag over the edge and the label with a leaf; steam. */
export const theeglas = teken('theeglas', (p) => {
  p.grond(226, 420, 190, 14, 0.4);
  for (const [d, o] of [['M176 128C150 104 200 84 176 56S196 20 186 4', 0.8], ['M232 120C206 92 258 72 232 42S250 8 242 -8', 0.9], ['M288 128C264 104 312 84 290 58S306 24 298 8', 0.8]] as const) p.l(d, '#aab6bc', 15, { o: o * 0.28 }).l(d, '#8b98a1', 6, { o: o * 0.5 });
  // The saucer
  p.e(226, 400, 188, 28, '#8d9ba3').e(226, 393, 188, 27, p.lin(38, 370, 414, 420, [0, '#ffffff'], [0.6, '#e4eaed'], [1, '#aab6bc'])).e(226, 393, 120, 16, p.lin(0, 378, 0, 410, [0, '#b9c4ca'], [1, '#f4f7f8'])).l('M44 398C70 418 150 426 226 426', '#ffffff', 3, { o: 0.9 });
  // The ear, the cup, the tea in it
  p.l('M330 210C404 196 412 316 312 318', '#97a5ad', 27).l('M330 208C400 196 406 310 312 312', '#f4f7f8', 19).l('M334 202C386 196 396 262 366 292', '#ffffff', 5);
  const kop = 'M96 168C96 270 118 352 172 382C200 394 252 394 280 382C334 352 356 270 356 168Z';
  p.v(kop, p.lin(96, 0, 356, 0, [0, '#dfe6e9'], [0.22, '#ffffff'], [0.6, '#f1f4f5'], [1, '#a3b0b7']), () => { p.p('M96 330C160 372 292 372 356 330V400H96Z', '#77858f', { o: 0.22 }).p('M92 186C150 214 300 214 360 186V198C300 226 150 226 92 198Z', '#2f86c6').p('M92 206C150 234 300 234 360 206V210C300 238 150 238 92 210Z', '#2f86c6'); });
  p.e(226, 168, 130, 27, '#ffffff').e(226, 169, 122, 23, p.lin(0, 146, 0, 192, [0, '#a9b6bd'], [1, '#eef2f4']));
  p.v('M108 176C130 160 322 160 344 176C322 196 130 196 108 176Z', p.lin(108, 0, 344, 0, [0, '#c9651a'], [0.4, '#a23e0c'], [1, '#6e2406']), () => p.p('M120 178C160 164 230 166 262 172C220 178 160 184 128 184Z', '#ffc58a', { o: 0.6 }).gloed(300, 180, 50, 10, '#3f1203', 0.5));
  // The bag's string and its label
  p.l('M166 176C150 160 134 166 134 190C134 216 140 226 142 244', '#6b7981', 5).l('M166 175C150 159 133 165 133 190C133 216 139 226 141 244', '#ffffff', 2.4);
  p.g('rotate(-5 142 280)', () => p.p('M112 250L126 238H158L172 250V318H112Z', '#0f3a22', { o: 0.25, t: 'translate(4 5)' }).p('M112 250L126 238H158L172 250V318H112Z', p.lin(112, 238, 172, 318, [0, '#5fc07e'], [1, '#1f7a43'])).e(142, 249, 4, 4, '#f4f7f8').p('M142 262C160 276 160 296 142 308C124 296 124 276 142 262Z', '#e8f7c8').l('M142 268V306M142 284L150 277M142 292L134 285', '#1f7a43', 2.6));
});

/** A portable radio: the grille with its holes, a tuning scale, two knobs, a leather handle and the aerial. */
export const draagradio = teken('draagradio', (p) => {
  const r = kijk(400, 90, 226, { hoek: 22, neer: 12, ver: 1500 }, [30, 452, 420]);
  const [gx, gy] = r(200, 45, 0); p.grond(gx, gy + 6, 216, 24, 0.42);
  const ant = `M${r(340, 60, 224).join(' ')}L432 36`; p.l(ant, '#4f5c64', 11).l(ant, '#eef2f4', 5, { t: 'translate(-1 -1)' }).e(433, 34, 8, 8, p.rad(430, 31, 9, 9, [0, '#ffffff'], [1, '#77858f']));
  const greep = `M${r(80, 45, 222).join(' ')}L${r(88, 45, 276).join(' ')}L${r(276, 45, 276).join(' ')}L${r(284, 45, 222).join(' ')}`; p.l(greep, '#3a2010', 21).l(greep, '#8a5630', 13).l(greep, '#d9a877', 2.4, { dash: '7 6', o: 0.8 });
  p.p(vier(r(400, 0, 0), r(400, 90, 0), r(400, 90, 226), r(400, 0, 226)), p.lin(r(400, 0, 0)[0], 0, r(400, 90, 0)[0], 0, [0, '#7e150e'], [1, '#5a0d08'])).p(vier(r(0, 0, 226), r(400, 0, 226), r(400, 90, 226), r(0, 90, 226)), p.lin(...r(0, 90, 226), ...r(400, 0, 226), [0, '#ffb3a6'], [1, '#d8453a']));
  p.op(zij(r, 226, 0), () => {
    p.p(blok(0, 0, 400, 226), p.lin(0, 0, 400, 226, [0, '#ec5a4c'], [0.5, '#c93528'], [1, '#96211a'])).p('M10 10H390V216H10ZM16 16V210H384V16Z', '#f7e6c8', { o: 0.9 });
    // The grille
    p.p(blok(26, 28, 178, 172, 14), '#2b343a').p(blok(32, 34, 166, 160, 10), p.lin(32, 34, 198, 194, [0, '#6d7b83'], [1, '#2f393f']));
    let g = ''; for (let i = 0; i < 13; i++) for (let j = 0; j < 12; j++) g += `M${(44 + i * 11.8).toFixed(1)} ${(46 + j * 12.4).toFixed(1)}L${(44.2 + i * 11.8).toFixed(1)} ${(46 + j * 12.4).toFixed(1)}`; p.l(g, '#0b0f12', 6.6);
    p.e(115, 114, 62, 62, 'none', { stroke: '#93a1a9', sw: 2.4, o: 0.7 });
    // The scale, its needle, the knobs
    p.p(blok(222, 30, 154, 62, 6), '#6e4a0c').p(blok(227, 35, 144, 52, 4), p.lin(0, 35, 0, 87, [0, '#fffbe0'], [1, '#f2cf77'])); let s = ''; for (let i = 0; i < 17; i++) s += `M${235 + i * 8} 80V${i % 4 ? 72 : 62}`; p.l(s, '#3a2c10', 2.2).l('M236 50H262M274 50H300M312 50H338', '#3a2c10', 4, { o: 0.7 }).l('M306 38V84', '#d42a1e', 4);
    for (const [x, a] of [[258, 40], [336, -20]]) { p.e(x + 3, 156, 35, 35, '#3a0a06', { o: 0.5 }).e(x, 150, 35, 35, p.lin(x - 35, 115, x + 35, 185, [0, '#ffffff'], [0.5, '#b4c0c6'], [1, '#59666e'])).e(x, 150, 25, 25, p.lin(x - 25, 125, x + 25, 175, [0, '#c9d3d8'], [1, '#f7f9fa'])); p.g(`translate(${x} 150) rotate(${a})`, () => p.l('M0 -8V-22', '#c9372c', 5)); let k = ''; for (let i = 0; i < 9; i++) { const h = ((i * 32 - 218) * Math.PI) / 180; k += `M${(x + Math.cos(h) * 40).toFixed(1)} ${(150 + Math.sin(h) * 40).toFixed(1)}L${(x + Math.cos(h) * 45).toFixed(1)} ${(150 + Math.sin(h) * 45).toFixed(1)}`; } p.l(k, '#f7e6c8', 2.6); }
  });
});

/** The corner of an empty room, all light on its floor: oak boards going back, skirting, a window and its light, a door. */
export const houtenvloer = teken('houtenvloer', (p) => {
  const kader = blok(14, 28, 452, 412, 14);
  p.v(kader, '#f3efe6', () => {
    p.p('M14 28H466V210H14Z', p.lin(14, 28, 466, 210, [0, '#fbf8f0'], [1, '#e2dccf'])).p('M14 28L112 60V214L14 306Z', p.lin(14, 0, 112, 0, [0, '#e0d9ca'], [1, '#cfc6b4'])).l('M112 28V214', '#bdb29d', 2);
    // The window, the door
    p.p(blok(238, 62, 118, 104, 2), '#ffffff', { stroke: '#c9c0ae', sw: 3 }).p(blok(246, 70, 102, 88), p.lin(246, 70, 348, 158, [0, '#bfe3f6'], [1, '#e9f7fd'])).p('M246 158V136C276 124 314 126 348 138V158Z', '#8fbf7a').l('M297 70V158', '#ffffff', 7).p(blok(230, 166, 134, 9, 2), '#ffffff', { stroke: '#c9c0ae', sw: 1.6 });
    p.p('M30 98L82 104V246L30 295Z', '#ffffff').p('M36 106L76 110V244L36 281Z', p.lin(36, 0, 76, 0, [0, '#4b9ad6'], [1, '#2c6fa5'])).e(70, 186, 4, 4, '#f2c14a');
    p.p('M112 202H466V216H112Z', p.lin(0, 202, 0, 216, [0, '#ffffff'], [1, '#d5cdbd'])).p('M112 200L14 290V308L112 215Z', '#e9e2d3').l('M112 216H466M112 216L14 308', '#7a5a36', 3, { o: 0.6 });
    // The boards run to one point on the far side
    const vloer = 'M112 216H466V440H14V308Z';
    p.v(vloer, p.lin(0, 216, 0, 440, [0, '#b98349'], [1, '#e2b277']), () => {
      const V = [250, 60]; const k = ['#cf9a5e', '#dcab6e', '#c48d50', '#e2b57a', '#d3a064'];
      const rand = (i: number, y: number) => V[0] + ((i * 62 - 560) * (y - V[1])) / 380;
      for (let i = 0; i < 20; i++) {
        p.p(vier([rand(i, 216), 216], [rand(i + 1, 216), 216], [rand(i + 1, 440), 440], [rand(i, 440), 440]), k[(i * 3) % 5], { o: 0.85 });
        for (const y of [[250, 340], [230, 300, 410], [270, 374], [240, 322]][i % 4]) p.l(`M${rand(i, y).toFixed(1)} ${y}L${rand(i + 1, y).toFixed(1)} ${y}`, '#6b4320', 1 + (y - 216) / 90);
        for (const f of [0.3, 0.55, 0.78]) p.l(`M${rand(i + f, 222).toFixed(1)} 222L${rand(i + f + 0.04 * ((i % 3) - 1), 440).toFixed(1)} 440`, '#8a5a2c', 1.6, { o: 0.32, dash: `${30 + i * 5} ${16 + ((i * 7) % 20)}` });
        p.l(`M${rand(i, 216).toFixed(1)} 216L${rand(i, 440).toFixed(1)} 440`, '#5e3a1a', 2.6, { o: 0.8 });
      }
      // The light of the window on it
      p.p('M214 244L300 244L262 372L132 372ZM312 244L398 244L404 372L276 372Z', '#fff7dc', { o: 0.42 }).gloed(110, 226, 120, 30, '#3a2208', 0.35);
    });
  });
});

/** A steel tank with its hoops, ladder and lid, cut a sight glass in front (its glass at 194-238, 154-366, still empty). */
export const peiltank = teken('peiltank', (p) => {
  p.grond(224, 418, 170, 18, 0.42);
  for (const x of [104, 330]) p.p(blok(x, 382, 26, 38, 3), p.lin(x, 0, x + 26, 0, [0, '#9aa8b0'], [1, '#3b464d']));
  const vat = 'M80 100V376C80 402 368 402 368 376V100Z';
  p.v(vat, p.lin(80, 0, 368, 0, [0, '#8d9ba3'], [0.14, '#dfe6e9'], [0.3, '#ffffff'], [0.55, '#c3ced3'], [0.84, '#85939b'], [1, '#59666e']), () => { for (const y of [176, 258, 340]) p.l(`M76 ${y}C120 ${y + 26} 328 ${y + 26} 372 ${y}`, '#66747c', 4).l(`M76 ${y + 5}C120 ${y + 31} 328 ${y + 31} 372 ${y + 5}`, '#ffffff', 2, { o: 0.7 }); });
  p.e(224, 100, 144, 30, '#66747c').e(224, 96, 144, 29, p.lin(80, 70, 368, 124, [0, '#ffffff'], [0.5, '#cdd7db'], [1, '#93a1a9'])).e(224, 92, 50, 11, '#59666e').e(224, 87, 50, 11, p.lin(174, 0, 274, 0, [0, '#f4f7f8'], [1, '#97a5ad'])).l('M206 86C206 70 242 70 242 86', '#39434a', 6);
  // The sight glass: two brass fittings and a frame
  for (const y of [140, 368]) p.p(blok(188, y - 8, 56, 24, 5), p.lin(188, 0, 244, 0, [0, '#f8da86'], [0.5, '#cf9f38'], [1, '#7d5a14']));
  p.p(blok(186, 146, 60, 228, 8), '#20282e').p(blok(194, 154, 44, 212, 5), p.lin(194, 0, 238, 0, [0, '#c9dbe3'], [0.4, '#ffffff'], [1, '#dbe7ec']));
  let s = ''; for (let i = 0; i < 11; i++) s += `M${i % 2 ? 168 : 156} ${166 + i * 19}H178`; p.l(s, '#20282e', 5);
});
/** The shine of its glass, over the liquid. */
export const peilglans = teken('peilglans', (p) => { p.l('M203 162V358', '#ffffff', 5, { o: 0.75 }).l('M231 162V358', '#0f3451', 3, { o: 0.2 }); });

/** A thick insulated steam pipe on hangers: a jacket of shining metal in lengths, with its bands. Clear over it for the heat. */
export const stoombuis = teken('stoombuis', (p) => {
  for (const x of [58, 422]) p.p(blok(x - 34, 60, 68, 16, 3), p.lin(0, 60, 0, 76, [0, '#77858f'], [1, '#2b343a'])).p(blok(x - 6, 76, 12, 130), p.lin(x - 6, 0, x + 6, 0, [0, '#dfe6e9'], [1, '#59666e']));
  p.grond(240, 424, 190, 10, 0.22);
  p.p('M-6 192H486V316H-6Z', p.lin(0, 192, 0, 316, [0, '#8d9ba3'], [0.12, '#e4eaed'], [0.28, '#ffffff'], [0.5, '#b9c5cb'], [0.8, '#6d7b83'], [1, '#4a565e']));
  for (const x of [130, 240, 350]) p.p(`M${x - 9} 188C${x - 15} 230 ${x - 15} 280 ${x - 9} 320H${x + 9}C${x + 3} 280 ${x + 3} 230 ${x + 9} 188Z`, p.lin(0, 188, 0, 320, [0, '#66747c'], [0.25, '#f7f9fa'], [0.55, '#93a1a9'], [1, '#2f393f'])).l(`M${x + 12} 192C${x + 6} 232 ${x + 6} 280 ${x + 12} 316`, '#3b464d', 3, { o: 0.5 });
  let n = ''; for (const x of [20, 90, 170, 205, 280, 315, 390, 460]) for (const y of [206, 254, 300]) n += `M${x} ${y}h.1`; p.l(n, '#4f5c64', 6);
  for (const x of [58, 422]) p.p(`M${x - 13} 184C${x - 19} 230 ${x - 19} 282 ${x - 13} 324H${x + 13}C${x + 7} 282 ${x + 7} 230 ${x + 13} 184Z`, p.lin(0, 184, 0, 324, [0, '#4a565e'], [0.25, '#aab6bc'], [0.6, '#39434a'], [1, '#14181b'])).e(x, 196, 7, 7, '#dfe6e9');
});
