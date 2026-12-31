import { blok, teken, tint, type Teken } from './teken';
import { brood } from './eten';

/** Things with busts, fourth part (25 December 2026), in "Echt licht": a crane hook, a shower head, a hedge, a strike fence, a coat rail and more. */

/** A crane's hook block on two cables: the yellow cheeks with a sheave, the swivel, a forged hook with its latch. Round x 376. */
export const haakblok = teken('haakblok', (p) => {
  p.l('M364 16V92M388 16V92', '#262f35', 6).l('M362 16V92M386 16V92', '#a4b1b8', 1.8, { dash: '4 4' });
  p.p('M346 88C346 78 352 74 360 74H392C400 74 406 78 406 88L402 136C400 144 394 148 386 148H366C358 148 352 144 350 136Z', p.lin(346, 0, 406, 0, [0, '#ffe39a'], [0.4, '#f0b91f'], [1, '#a06c08'])).p('M352 116L372 88H390L356 136ZM366 146L400 98L398 118L380 146Z', '#20282e').e(376, 100, 13, 13, p.lin(363, 87, 389, 113, [0, '#ffffff'], [0.5, '#a4b1b8'], [1, '#48555d'])).e(376, 100, 5, 5, '#20282e');
  p.p(blok(366, 146, 20, 16, 3), p.lin(366, 0, 386, 0, [0, '#dfe6e9'], [1, '#48555d']));
  const h = 'M368 160H386C388 176 402 184 404 202C406 226 388 242 366 240C346 238 334 224 334 208C334 202 344 200 348 206C350 218 358 224 368 224C380 222 386 212 382 202C378 192 368 182 368 160Z';
  p.p(h, '#12181c', { t: 'translate(3 3)' }).p(h, p.lin(334, 170, 404, 236, [0, '#eef2f4'], [0.45, '#8d9ba3'], [1, '#39444c'])).l('M374 166C376 182 390 190 394 206M342 212C346 226 356 232 366 232', '#ffffff', 3, { o: 0.8 }).l('M372 178L346 204', '#c9372c', 5);
});

/** A shower: the bent pipe on its wall plates, a wide rain head with its nozzles (the face at y 116). */
export const doucheboog = teken('doucheboog', (p) => {
  const b = 'M404 440V88C404 66 394 58 374 58H236C228 58 224 62 224 72V80'; p.l(b, '#48555d', 21, { cap: 'butt' }).l(b, '#a4b1b8', 17, { cap: 'butt' }).l(b, '#f4f7f8', 6, { cap: 'butt', t: 'translate(-3 -3)' });
  for (const y of [150, 330]) p.p(blok(388, y, 32, 16, 4), p.lin(388, 0, 420, 0, [0, '#ffffff'], [1, '#66747c']));
  p.p('M206 78H242L250 94H198Z', p.lin(198, 0, 250, 0, [0, '#8d9ba3'], [0.35, '#ffffff'], [1, '#53616a'])).p('M156 106C160 94 190 90 224 90S288 94 292 106L284 118H164Z', p.lin(156, 0, 292, 0, [0, '#8d9ba3'], [0.3, '#ffffff'], [0.6, '#c4ced4'], [1, '#53616a'])).e(224, 117, 62, 8, '#39444c'); for (let i = 0; i < 9; i++) p.e(174 + i * 12.5, 117 + (i % 2 ? 2 : -2), 3, 1.8, '#c4ced4');
});
/** Its water: thin threads that fan out and break into drops, from y 124 to y 214. */
export const douchestralen = teken('douchestralen', (p) => {
  for (let i = 0; i < 11; i++) { const x = 168 + i * 11.2; const u = (i - 5) * 6.4; const d = `M${x} 124Q${x + u * 0.4} 160 ${x + u} ${206 + (i % 3) * 8}`; p.l(d, '#3f97cf', 4.6, { dash: i % 2 ? '20 7 9 8' : '30 8 12 9', o: 0.9 }).l(d, '#e8f7fe', 1.8, { dash: i % 2 ? '20 7 9 8' : '30 8 12 9' }); }
});

/** A clipped garden hedge across the front: leaves in three greens, darker low down. Its top at y 352. */
export const heg = teken('heg', (p) => {
  const d = 'M16 448V372C22 352 40 356 56 350C80 342 104 354 128 348C156 342 184 352 210 348C240 342 268 354 296 348C326 344 352 352 380 348C404 344 430 350 448 354C460 358 464 368 464 380V448Z';
  p.v(d, p.lin(0, 344, 0, 448, [0, '#5f9f45'], [0.5, '#3a7a34'], [1, '#1c4a22']), () => {
    const t = ['', '', '']; for (let i = 0; i < 330; i++) { const x = 16 + ((i * 137.5) % 448); const y = 350 + ((i * 61.8) % 98); const a = i * 2.4; const [u, v] = [Math.cos(a) * 7, Math.sin(a) * 5]; const q = y < 376 ? (i % 3 ? 0 : 1) : y < 412 ? 1 + (i % 2) : 2; t[q] += `M${(x - u).toFixed(0)} ${(y - v).toFixed(0)}q${(u + v).toFixed(0)} ${(v - u).toFixed(0)} ${(u * 2).toFixed(0)} ${(v * 2).toFixed(0)}q${(-u - v).toFixed(0)} ${(u - v).toFixed(0)} ${(-u * 2).toFixed(0)} ${(-v * 2).toFixed(0)}`; }
    p.p(t[2], '#2a5f2a').p(t[1], '#4c9240').p(t[0], '#8cc862');
  });
});

/** An open spanner held upright: jaws up at (0, -36), the end of the handle at (0, 12); 1 unit is 4 here. */
export const handsleutel = teken('handsleutel', (p) => {
  const d = 'M-12 44L-9 -92C-32 -104 -42 -128 -34 -152C-30 -166 -22 -174 -14 -178V-142L0 -132L14 -142V-178C24 -174 32 -164 35 -150C41 -126 30 -104 9 -92L12 44C10 58 -10 58 -12 44Z';
  p.p(d, '#20282e', { t: 'translate(4 3)' }).p(d, p.lin(-34, 0, 36, 0, [0, '#ffffff'], [0.4, '#b4c0c6'], [1, '#5f6d76'])).l('M0 -76V32', '#76848c', 7).l('M2 -76V32', '#f4f7f8', 2).l('M-28 -136C-26 -118 -18 -106 -6 -100', '#ffffff', 4);
});

/** A loudspeaker box turned to the right, its cones shaking, on the floor of a home; then the brick wall between two homes. */
export const geluidmuur = teken('geluidmuur', (p) => {
  p.grond(84, 420, 70, 11, 0.4).p('M20 168L92 176V416L20 404Z', p.lin(20, 0, 92, 0, [0, '#20282e'], [1, '#48555d'])).p('M92 176L124 164V400L92 416Z', p.lin(92, 0, 124, 0, [0, '#8d9ba3'], [1, '#39444c'])).p('M20 168L54 158L124 164L92 176Z', '#66747c');
  p.p('M30 180L84 186V406L30 396Z', '#0d1215'); for (const [y, r] of [[222, 19], [330, 26]]) p.e(57, y, r, r * 1.2, '#59656d').e(57, y, r * 0.86, r * 1.05, p.rad(52, y - 6, r, r * 1.2, [0, '#66747c'], [0.6, '#262f35'], [1, '#0d1215'])).e(57, y, r * 0.34, r * 0.42, p.rad(54, y - 3, 10, 12, [0, '#dfe6e9'], [1, '#48555d']));
  p.p('M220 52L240 44V424L220 432Z', p.lin(220, 0, 240, 0, [0, '#8f4028'], [1, '#5c2414'])).p(blok(168, 52, 52, 380), '#d3c4b0'); for (let i = 0; i < 23; i++) { const y = 54 + i * 16.5; const k = i % 2; for (const [x, w] of (k ? [[168, 24], [195, 25]] : [[168, 10], [181, 29], [213, 7]]) as [number, number][]) p.p(blok(x, y, w, 13.6, 1), tint('#b5553a', (((i * 7 + x) % 5) - 2) * 0.07)); } p.l('M220 52V432', '#e9a68c', 2, { o: 0.6 }).p('M168 52L190 44H240L220 52Z', '#c4b49e');
});

/** The closed steel gate of a works yard: bars with points, a chain with a padlock. In front of a factory. */
export const fabriekshek = teken('fabriekshek', (p) => {
  const staaf = (d: string, w: number) => p.l(d, '#161c21', w + 2).l(d, '#59656d', w - 1).l(d, '#c4ced4', w * 0.28, { t: 'translate(-1.4 -1)' });
  let v = ''; for (let i = 0; i < 17; i++) { if (i === 8) continue; const x = 36 + i * 25.5; v += `M${x} 176V398`; p.p(`M${x - 6} 178L${x} 160L${x + 6} 178Z`, '#39444c'); } staaf(v, 7); staaf('M24 206H456M24 372H456', 11);
  for (const x of [20, 460]) p.p(blok(x - 11, 150, 22, 262, 2), p.lin(x - 11, 0, x + 11, 0, [0, '#8d9ba3'], [0.4, '#48555d'], [1, '#161c21'])).p(`M${x - 14} 152L${x} 138L${x + 14} 152Z`, '#66747c');
  p.l('M196 236C214 268 262 268 284 236', '#20282e', 11).l('M196 236C214 268 262 268 284 236', '#c4ced4', 7, { dash: '9 5' }).l('M228 276V262C228 246 252 246 252 262V276', '#48555d', 9).l('M228 276V262C228 246 252 246 252 262V276', '#eef2f4', 5).p(blok(218, 274, 44, 40, 5), p.lin(218, 274, 262, 314, [0, '#ffe39a'], [0.45, '#f0b91f'], [1, '#98650a'])).e(240, 290, 5, 5, '#39280a').p('M237 292H243L245 304H235Z', '#39280a');
});

/** A wooden coat rail with steel hooks and coloured name tags; empty. */
export const kapstokrail = teken('kapstokrail', (p) => {
  p.p(blok(32, 40, 416, 40, 5), p.lin(0, 40, 0, 80, [0, '#e6c08a'], [0.5, '#c08a50'], [1, '#8a5c30'])).l('M40 52C140 48 240 58 440 50M40 66C180 72 300 60 440 68', '#7a4f28', 1.8, { o: 0.5 }).l('M36 43H444', '#fbe6c2', 2.6);
  ['#d8402f', '#6cb04a', '#ef7d1f', '#9a6cc8', '#3f97cf'].forEach((c, i) => { const x = 80 + i * 80; p.p(blok(x - 20, 14, 40, 22, 4), p.lin(0, 14, 0, 36, [0, tint(c, 0.3)], [1, tint(c, -0.15)])).l(`M${x - 11} 26H${x + 11}`, '#ffffff', 3.4); p.p(blok(x - 7, 56, 14, 26, 6), p.lin(x - 7, 0, x + 7, 0, [0, '#ffffff'], [1, '#66747c'])).l(`M${x} 80V104C${x} 122 ${x + 22} 122 ${x + 22} 106`, '#48555d', 10).l(`M${x} 80V104C${x} 122 ${x + 22} 122 ${x + 22} 106`, '#c4ced4', 6).e(x + 22, 104, 6, 6, '#eef2f4').e(x, 62, 2.2, 2.2, '#48555d'); });
});

/** A lifeline between two posts, and the fall arrester with its red strap from the ring at (352, 72) down to the harness at (312, 384). */
export const levenslijn = teken('levenslijn', (p) => {
  for (const x of [52, 428]) p.p(blok(x - 15, 36, 30, 64, 4), p.lin(x - 15, 0, x + 15, 0, [0, '#8d9ba3'], [0.4, '#dfe6e9'], [1, '#48555d'])).e(x, 48, 4, 4, '#39444c').e(x, 88, 4, 4, '#39444c').e(x, 66, 9, 9, '#f0b91f');
  p.l('M56 66C160 72 320 74 424 66', '#39444c', 10).l('M56 66C160 72 320 74 424 66', '#c4ced4', 6, { dash: '7 2', cap: 'butt' });
  const d = 'M352 104C360 180 366 260 318 380'; p.l(d, '#7e1c15', 20, { cap: 'butt' }).l(d, '#d8402f', 15, { cap: 'butt' }).l(d, '#ffb3a6', 2.4, { dash: '8 6', t: 'translate(-4 0)', cap: 'butt' });
  p.e(352, 80, 15, 25, 'none', { stroke: '#39444c', sw: 11 }).e(351, 79, 15, 25, 'none', { stroke: '#c4ced4', sw: 6 }).p(blok(362, 68, 9, 24, 4), '#c9372c');
  p.g('rotate(-4 360 226)', () => p.p(blok(338, 188, 44, 78, 10), p.lin(338, 0, 382, 0, [0, '#59656d'], [0.4, '#2d373e'], [1, '#12181c'])).p(blok(344, 206, 32, 38, 3), '#f0b91f').l('M351 218H369M351 230H364', '#20282e', 4));
});

/** A window with a dark curtain rail and drawn curtains, daylight at the edges. */
export const daggordijn = teken('daggordijn', (p) => {
  p.p(blok(190, 40, 250, 152, 3), p.lin(190, 0, 440, 0, [0, '#ffffff'], [1, '#c4ced4'])).p(blok(200, 50, 230, 134), p.lin(0, 50, 0, 184, [0, '#5fb0e4'], [1, '#dff3fc'])).gloed(316, 104, 62, 62, '#fff2b0', 0.95).e(316, 104, 25, 25, p.rad(308, 96, 32, 32, [0, '#fffbe0'], [1, '#ffc928'])).p('M262 184C290 168 340 166 376 184Z', '#6aa84f').l('M316 50V184', '#ffffff', 5).p(blok(178, 186, 274, 12, 3), p.lin(0, 186, 0, 198, [0, '#ffffff'], [1, '#a4b1b8']));
  const g = (l: number, r: number, k: number) => { const d = `M${l} 36H${r}C${r - k} 90 ${r + k} 140 ${r} 194C${(l + r) / 2 + 14} 202 ${(l + r) / 2 - 14} 192 ${l} 196C${l + k} 140 ${l - k} 90 ${l} 36Z`; p.v(d, p.lin(l, 0, r, 0, [0, '#33527c'], [0.5, '#1f365a'], [1, '#14243e']), () => { for (let i = 0; i < 6; i++) { const x = l + 10 + (i * (r - l - 12)) / 5; p.l(`M${x} 36C${x - 4} 90 ${x + 5} 140 ${x} 198`, '#0c1728', 6, { o: 0.55 }).l(`M${x + 6} 36C${x + 2} 90 ${x + 11} 140 ${x + 6} 198`, '#6f92c0', 2.6, { o: 0.65 }); } }); };
  g(182, 284, 4); g(346, 446, -4); p.l('M166 34H464', '#4e3015', 11).l('M166 32H464', '#c08a50', 4).e(164, 34, 9, 9, '#8a5c30').e(466, 34, 9, 9, '#8a5c30');
});
/** The same window with the moon behind it, or full daylight with the sun left out (it is drawn on top). */
const raam = (p: Teken, x: number, y: number, w: number, h: number, nacht: boolean) => {
  p.p(blok(x, y, w, h, 3), p.lin(x, y, x + w, y + h, [0, '#ffffff'], [0.6, '#e6ecee'], [1, '#aab7be'])); const g = blok(x + 12, y + 12, w - 24, h - 24);
  p.v(g, p.lin(0, y, 0, y + h, ...(nacht ? [[0, '#101c38'], [1, '#33527c']] as [number, string][] : [[0, '#6db9ea'], [1, '#e2f4fc']] as [number, string][])), () => { if (nacht) { const [a, b] = [x + w * 0.3, y + h * 0.34]; p.gloed(a, b, 38, 38, '#ffe9a0', 0.5).p(`M${a - 4} ${b - 17}A17 17 0 1 0 ${a + 16} ${b + 7}A14 14 0 0 1 ${a - 4} ${b - 17}Z`, '#ffe08a'); for (const [u, v] of [[0.62, 0.24], [0.8, 0.5], [0.66, 0.7], [0.3, 0.76]]) p.e(x + w * u, y + h * v, 2, 2, '#ffffff'); } else p.e(x + w * 0.26, y + h * 0.42, 22, 7, '#ffffff', { o: 0.9 }).e(x + w * 0.34, y + h * 0.36, 15, 8, '#ffffff', { o: 0.9 }).p(`M${x} ${y + h}V${y + h * 0.78}C${x + w * 0.3} ${y + h * 0.66} ${x + w * 0.6} ${y + h * 0.86} ${x + w} ${y + h * 0.72}V${y + h}Z`, '#6cae55'); p.p(`M${x + 12} ${y + h * 0.7}L${x + w * 0.42} ${y + 12}H${x + w * 0.54}L${x + 12} ${y + h - 12}Z`, '#ffffff', { o: 0.16 }); });
  p.l(`M${x + w / 2 + 2} ${y + 12}V${y + h - 12}`, '#aab7be', 9).l(`M${x + w / 2} ${y + 12}V${y + h - 12}`, '#ffffff', 6).p(blok(x - 10, y + h - 2, w + 20, 12, 3), p.lin(0, y + h - 2, 0, y + h + 10, [0, '#ffffff'], [1, '#98a6ae']));
};
export const nachtraam = teken('nachtraam', (p) => raam(p, 308, 36, 136, 122, true));
export const dagraam = teken('dagraam', (p) => raam(p, 232, 36, 204, 156, false));

/** The checkout from the customer's side: the belt with shopping on the left, the scanner glass in the middle, the till and the card reader on the right. */
export const kassameubel = teken('kassameubel', (p) => {
  p.grond(240, 456, 236, 12, 0.35);
  p.p('M34 326H446L470 368H10Z', p.lin(0, 326, 0, 368, [0, '#c3cdd2'], [1, '#eef2f4'])).p('M10 368H470V382H10Z', p.lin(0, 368, 0, 382, [0, '#a9b6bd'], [1, '#6d7b84'])).l('M11 368.6H469', '#ffffff', 2);
  p.p('M18 382H462V440H18Z', p.lin(18, 382, 462, 440, [0, '#c98f55'], [0.6, '#b0763d'], [1, '#8a5628'])).p('M18 382H462V391H18Z', '#5a3515', { o: 0.35 }).l('M166 384V440M314 384V440', '#6f431d', 2.4).l('M168.4 384V440M316.4 384V440', '#e2b27c', 1.2, { o: 0.7 });
  p.l('M30 404C70 400 110 408 156 403M36 424C80 428 120 420 158 425M180 410C220 405 262 414 304 408M184 430C226 426 270 433 306 428M326 402C370 407 410 399 452 404M330 424C372 420 420 428 454 423', '#8a5628', 1.4, { o: 0.55 }).p('M24 440H456V454H24Z', '#39444c');
  // The belt
  p.p('M42 331H186L178 363H24Z', p.lin(0, 331, 0, 363, [0, '#3b464e'], [1, '#1c2328'])); let r = ''; for (let i = 1; i < 12; i++) r += `M${42 + i * 12} 331L${(24 + i * 12.8).toFixed(1)} 363`; p.l(r, '#4d5a63', 1.2).l('M24 363.6H178', '#8d9ba3', 2);
  // The scanner glass with its red light
  p.p('M206 334H276L280 362H202Z', p.lin(0, 334, 0, 362, [0, '#5d6a72'], [1, '#2a3339'])).p('M212 338H270L273 358H209Z', p.lin(209, 338, 273, 358, [0, '#12181c'], [0.5, '#2d3b45'], [1, '#0b0f12'])).l('M216 354L266 342M218 342L264 355', '#ff4a3a', 2.2, { o: 0.9 });
  // The till: a foot, a post and the screen turned half to her
  p.e(404, 350, 26, 6, '#1a2126').p(blok(399, 282, 10, 68, 2), p.lin(399, 0, 409, 0, [0, '#6d7b84'], [0.35, '#d3dbdf'], [1, '#2f3a41'])).p('M352 206L450 196V276L352 286Z', p.lin(352, 196, 450, 286, [0, '#4c5860'], [1, '#12181c'])).p('M352 206L346 209V282L352 286Z', '#7a8890').p('M358 212L444 203V271L358 280Z', p.lin(358, 203, 444, 280, [0, '#f6fbfd'], [1, '#c3deea'])).p('M358 212L444 203V214L358 223Z', '#2f78b7');
  for (const [i, c] of ['#ef7d1f', '#6cb04a', '#3f97cf', '#d8402f', '#f0b91f', '#9a6cc8'].entries()) { const x = 363 + (i % 3) * 14; const y = 228.5 - (i % 3) * 1.4 + Math.floor(i / 3) * 16; p.p(`M${x} ${y}L${x + 11} ${y - 1.1}V${y + 11}L${x} ${y + 12.1}Z`, c); }
  p.l('M410 222L438 219M410 230L430 228M410 238L434 235.6', '#76848c', 2.6).p('M410 249L439 246V259L410 262Z', '#2d8a4a').l('M419 254.6L423 257.6L431 249.6', '#ffffff', 2.4);
  // The card reader
  p.g('translate(106 0)', () => p.p('M318 336L340 334L346 358L322 361Z', p.lin(318, 334, 346, 361, [0, '#5d6a72'], [1, '#1c2328'])).p('M321 339L338 337.4L339.6 344L322.6 346Z', '#a9dcb8').l('M325 350L340 348.4M326 355L341 353.4', '#dfe6e9', 2.4, { dash: '3 2.6' }));
});
/** A litre of milk, held by its side. */
export const literpak = teken('literpak', (p) => {
  p.p('M208 250H236V330H208Z', p.lin(208, 0, 236, 0, [0, '#ffffff'], [1, '#e3eaee'])).p('M236 250L250 246V324L236 330Z', '#a9b9c3').p('M208 290C218 284 226 296 236 289V330H208Z', '#2f80c2').p('M236 289L250 284V324L236 330Z', '#1b5387').p('M208 250L214 234H242L236 250Z', '#eef3f5').p('M236 250L242 234L250 246Z', '#8fa1ac').p(blok(213, 228, 30, 7, 1.5), '#ffffff').l('M214 234.6H242', '#a9b9c3', 1.4).e(225, 242, 4, 2.6, '#2f80c2').l('M213 262H231M213 269H226', '#2f80c2', 2.6);
});
/** Shopping on the belt: a cut loaf. */
export const bandspul = () => <g transform="translate(7 65.6) scale(.21)">{brood()}</g>;

/** An open manhole with its iron ring, the lid beside it, and an aluminium ladder that comes out of it. */
export const putladder = teken('putladder', (p) => {
  p.grond(352, 396, 124, 22, 0.35).e(352, 386, 104, 40, '#48555d').e(352, 382, 104, 40, p.lin(248, 0, 456, 0, [0, '#dfe6e9'], [0.4, '#8d9ba3'], [1, '#48555d'])).e(352, 383, 82, 29, p.lin(0, 354, 0, 412, [0, '#05080a'], [1, '#2d373e'])); let r = ''; for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2; r += `M${(352 + Math.cos(a) * 88).toFixed(0)} ${(382 + Math.sin(a) * 32).toFixed(0)}L${(352 + Math.cos(a) * 99).toFixed(0)} ${(382 + Math.sin(a) * 37).toFixed(0)}`; } p.l(r, '#39444c', 3.4);
  const s = 'M322 398L330 250M380 398L376 250'; p.l('M329 284H377M327 316H378M326 348H379M324 380H380', '#48555d', 11).l('M329 282H377M327 314H378M326 346H379M324 378H380', '#dfe6e9', 6).l(s, '#48555d', 15).l(s, '#b4c0c6', 11).l(s, '#ffffff', 3.4, { t: 'translate(-3 0)' }).l('M330 252V246M376 252V246', '#c9372c', 13);
  p.e(352, 383, 82, 29, 'none').p('M270 383C272 404 310 412 352 412S432 404 434 383C440 398 420 418 352 420C284 418 264 398 270 383Z', '#8d9ba3');
});
