import { blok, teken, type Stop } from './teken';

/** Things of the twenty-first group of the weaker pictures (26 December 2026). */

const STAAL: Stop[] = [[0, '#6b7981'], [0.25, '#f4f7f8'], [0.55, '#b4c0c6'], [1, '#4a565e']];
const lees = (z: number) => { let n = z; return () => (n = (n * 16807) % 2147483647) / 2147483647; };

const HAMERKOP = 'M232 92C250 86 270 86 288 90H352C360 84 372 82 384 82H396C400 82 402 86 402 92V122C402 128 400 132 396 132H384C372 132 360 130 352 126H344L338 142H302L296 126C276 122 250 116 230 104C226 100 228 94 232 92Z';
const HAMERSTEEL = 'M308 138H332C330 190 336 260 334 340H306C304 260 310 190 308 138Z';
const SLEUTEL = 'M88 58C70 66 60 82 62 102C64 118 74 130 88 136V290C88 306 120 306 120 290V136C134 130 144 118 146 102C148 82 138 66 120 58V94L104 102L88 94Z';
const DRAAIER = 'M168 92C168 80 192 80 192 92V170C194 178 192 184 186 190V312H174V190C168 184 166 178 168 170Z';
/** A tool board of plywood: the painted shadow of each tool, a spanner and a screwdriver on their hooks. */
export const gereedschapsbord = teken('gereedschapsbord', (p) => {
  p.p(blok(36, 40, 408, 350, 10), '#5a3a1a', { t: 'translate(8 12)' }).p(blok(36, 40, 408, 350, 10), p.lin(36, 40, 444, 390, [0, '#f0d3a2'], [0.5, '#dcb47c'], [1, '#b98a50']));
  const w = lees(41); for (let i = 0; i < 26; i++) { const y = 52 + i * 13; p.l(`M44 ${y}C140 ${(y + w() * 16 - 8).toFixed(0)} 300 ${(y + w() * 16 - 8).toFixed(0)} 436 ${y}`, '#a5753e', 1.6, { o: 0.28 }); }
  for (let x = 62; x < 440; x += 34) for (const y of [66, 366]) p.e(x, y, 3.4, 3.4, '#6b4522', { o: 0.8 }); for (let y = 96; y < 350; y += 34) for (const x of [62, 420]) p.e(x, y, 3.4, 3.4, '#6b4522', { o: 0.8 });
  for (const d of [SLEUTEL, DRAAIER, HAMERKOP, HAMERSTEEL]) p.p(d, '#1b2125', { stroke: '#1b2125', sw: 13 });
  p.p(SLEUTEL, '#000000', { o: 0.5, t: 'translate(5 7)' }).p(SLEUTEL, p.lin(60, 0, 148, 0, [0, '#8d9ba3'], [0.35, '#ffffff'], [0.6, '#b4c0c6'], [1, '#59666e'])).p(blok(97, 146, 14, 134, 7), p.lin(97, 0, 111, 0, [0, '#59666e'], [1, '#dfe6e9'])).e(104, 290, 6, 6, '#1b2125');
  p.p(blok(174, 180, 12, 132, 3), p.lin(174, 0, 186, 0, ...STAAL)).p('M168 92C168 80 192 80 192 92V170C194 178 192 184 188 190H172C168 184 166 178 168 170Z', p.lin(166, 0, 194, 0, [0, '#8b1420'], [0.3, '#ff8f80'], [0.6, '#d8322c'], [1, '#6e0d14'])).l('M175 96V166M185 96V166', '#6e0d14', 2.6, { o: 0.55 });
  for (const [x, y] of [[104, 122], [180, 76], [286, 146], [354, 146]]) p.p(blok(x - 5, y - 4, 10, 14, 4), '#0b0f12').e(x, y, 7, 6, p.lin(x - 7, y - 6, x + 7, y + 6, ...STAAL));
});
/** The claw hammer that goes back on it. */
export const klauwhamer = teken('klauwhamer', (p) => {
  p.p(HAMERSTEEL, p.lin(304, 0, 336, 0, [0, '#8a5a30'], [0.3, '#f0cc98'], [0.65, '#c98f52'], [1, '#7c4f27'])).l('M314 150C312 220 316 280 313 336M324 146C326 210 322 280 325 336', '#8a5a30', 1.8, { o: 0.6 });
  p.p(HAMERKOP, p.lin(0, 82, 0, 142, [0, '#ffffff'], [0.25, '#b4c0c6'], [0.6, '#77858f'], [1, '#39434a'])).p('M384 82H396C400 82 402 86 402 92V122C402 128 400 132 396 132H384Z', p.lin(0, 82, 0, 132, [0, '#ffffff'], [0.4, '#dfe6e9'], [1, '#59666e'])).l('M236 95C254 90 270 90 290 95H354', '#ffffff', 3, { o: 0.8 });
});

/** A big blue push button in a steel ring on its box. The finger comes from above, at (248, 236). */
export const drukknop = teken('drukknop', (p) => {
  p.grond(248, 424, 166, 16, 0.44);
  p.p('M100 338L124 310H372L396 338Z', p.lin(0, 310, 0, 338, [0, '#a3b0b7'], [1, '#59666e'])).p(blok(98, 336, 300, 84, 9), p.lin(98, 336, 398, 420, [0, '#77858f'], [0.4, '#39434a'], [1, '#14181b'])).l('M106 341H390', '#c3cdd2', 3, { o: 0.7 }); for (const x of [118, 378]) p.e(x, 378, 8, 8, p.lin(x - 8, 370, x + 8, 386, ...STAAL)).l(`M${x - 5} 375L${x + 5} 381`, '#20282e', 2.6);
  p.p(blok(188, 362, 120, 34, 4), p.lin(188, 0, 308, 0, [0, '#ffffff'], [1, '#c3cdd2'])).l('M204 379H292', '#77858f', 6);
  p.p('M146 304V320C146 346 350 346 350 320V304Z', p.lin(146, 0, 350, 0, ...STAAL)).e(248, 304, 102, 25, p.lin(146, 280, 350, 330, [0, '#ffffff'], [0.5, '#8d9ba3'], [1, '#dfe6e9'])).e(248, 304, 88, 20, '#14181b');
  p.p('M166 302C166 262 198 240 248 240S330 262 330 302C330 324 166 324 166 302Z', p.rad(216, 262, 130, 80, [0, '#b9e0f8'], [0.35, '#3f97d8'], [0.75, '#1d5f9c'], [1, '#0f3150'])).p('M184 288C188 268 206 254 236 250C222 260 206 272 200 292C194 298 184 296 184 288Z', '#ffffff', { o: 0.7 });
});

/** A doctor's wall chart with a real heart: its chambers, the vessels that go in and out. */
export const hartkaart = teken('hartkaart', (p) => {
  p.p(blok(232, 40, 212, 246, 3), '#000000', { o: 0.2, t: 'translate(6 8)' }).p(blok(232, 40, 212, 246, 3), p.lin(232, 40, 444, 286, [0, '#ffffff'], [1, '#e2e8eb'])).p(blok(224, 32, 228, 14, 5), p.lin(0, 32, 0, 46, ...STAAL)).p(blok(224, 280, 228, 14, 5), p.lin(0, 280, 0, 294, ...STAAL)).l('M300 32L338 8L376 32', '#59666e', 3);
  // Vessels behind: the great vein (blue), the artery with its arch (red), the lung artery
  p.l('M300 170V78', '#1d5f9c', 24).l('M297 170V80', '#7cc0f0', 8).l('M328 150C326 96 344 78 364 80C388 84 390 110 386 134', '#8b1420', 27).l('M328 150C326 96 344 78 364 80C388 84 390 110 386 134', '#d8322c', 21).l('M324 140C324 96 342 74 364 76', '#ff9c8a', 5).l('M344 86V62M362 80V56M379 86V64', '#a5241a', 11).l('M342 84V62M360 78V56M377 84V64', '#f0604a', 4);
  p.p('M284 146C264 160 262 196 276 222C292 250 330 272 356 270C386 262 404 226 402 190C400 158 378 140 352 146C330 134 304 134 284 146Z', p.rad(320, 176, 96, 100, [0, '#f5887a'], [0.45, '#cf3a34'], [1, '#7d1016'])).p('M284 146C266 158 262 190 274 216C290 206 300 180 304 148C298 142 290 142 284 146Z', p.lin(262, 140, 304, 216, [0, '#c2546a'], [1, '#7a2440']));
  p.l('M334 158C350 138 382 142 404 130M340 164C362 156 384 158 408 152', '#1d5f9c', 13).l('M334 156C350 136 382 140 404 128M340 162C362 154 384 156 408 150', '#7cc0f0', 4);
  p.l('M334 172C332 206 344 238 358 264M336 196C352 202 366 214 374 232M338 212C326 222 316 232 314 246M348 178C370 184 386 196 392 210', '#ffd45e', 5).l('M320 168C308 196 312 226 326 250M300 200C296 214 300 226 308 236', '#5f8fd0', 4).p('M276 182C278 164 288 152 298 150C288 164 284 178 284 194C280 196 276 190 276 182Z', '#ffffff', { o: 0.4 });
  p.l('M416 84H434M416 176H434M246 210H262M246 120H282M416 96H430M416 188H428M246 222H256', '#93a1a9', 4).l('M390 100L412 88M396 196L414 180M272 212L264 211', '#93a1a9', 1.6);
});

/** A glass fever thermometer, lying at a slant; its bulb is at the lower left. */
export const koortsthermometer = teken('koortsthermometer', (p) => p.g('rotate(26 336 100)', () => {
  p.p('M322 8C322 -10 350 -10 350 8V150H322Z', p.lin(322, 0, 350, 0, [0, '#8fb6c8'], [0.25, '#ffffff'], [0.7, '#dbeaf1'], [1, '#7fa3b5'])).p('M322 148H350C350 162 344 172 344 184C344 196 328 196 328 184C328 172 322 162 322 148Z', p.lin(322, 0, 350, 0, [0, '#8b1420'], [0.35, '#ff8f80'], [0.6, '#d8322c'], [1, '#6e0d14'])).p('M333 50H339V152H333Z', '#d8322c').l('M336 18V50', '#b4c0c6', 5);
  let s = ''; for (let i = 0; i < 14; i++) s += `M342 ${22 + i * 9}H${i % 5 ? 347 : 349}`; p.l(s, '#39434a', 2).l('M327 8V140', '#ffffff', 3.4, { o: 0.9 }).p('M322 8C322 -10 350 -10 350 8V150H322Z', 'none', { stroke: '#7fa3b5', sw: 2.4 });
}));

/** A place that is closed off: two posts on rubber feet with two lengths of barrier tape that hang and twist. */
export const afzetlint = teken('afzetlint', (p) => {
  p.grond(240, 416, 214, 14, 0.36);
  const lint = (y: number, z: number, k: number) => {
    const f = (x: number) => y + z * Math.sin(((x - 84) / 312) * Math.PI) + Math.sin(x / 36 + k) * 4; const h = (x: number) => 27 + Math.sin(x / 50 + k) * 7; const n = 60; const b = (a: number, c: number) => { let d = ''; const r: string[] = []; for (let i = 0; i <= 6; i++) { const x = a + ((c - a) * i) / 6; d += `${i ? 'L' : 'M'}${x.toFixed(0)} ${f(x).toFixed(0)}`; r.push(`L${x.toFixed(0)} ${(f(x) + h(x)).toFixed(0)}`); } return `${d}${r.reverse().join('')}Z`; };
    p.p(b(84, 396), '#20282e', { o: 0.15, t: 'translate(3 9)' }).p(b(84, 396), p.lin(84, 0, 396, 0, [0, '#c3cdd2'], [0.2, '#ffffff'], [0.45, '#dbe2e6'], [0.7, '#ffffff'], [1, '#b4c0c6']));
    p.in(b(84, 396), () => { for (let i = 0; i < 9; i++) { const x = 78 + i * 38; const y0 = f(x) - 22; p.p(`M${x + 16} ${y0}H${x + 35}L${x + 13} ${y0 + n + 12}H${x - 6}Z`, p.lin(84, 0, 396, 0, [0, '#a81c1c'], [0.25, '#f0453a'], [0.5, '#c22a24'], [0.75, '#f0453a'], [1, '#8b1420'])); } });
  };
  lint(158, 26, 0); lint(268, 34, 2);
  for (const x of [74, 406]) {
    p.p(`M${x - 48} 404L${x - 36} 376H${x + 36}L${x + 48} 404C${x + 48} 414 ${x - 48} 414 ${x - 48} 404Z`, p.lin(x - 48, 0, x + 48, 0, [0, '#59666e'], [0.35, '#39434a'], [1, '#0b0f12'])).l(`M${x - 34} 379H${x + 34}`, '#93a1a9', 3, { o: 0.7 });
    p.v(`M${x - 15} 104H${x + 15}V382C${x + 15} 388 ${x - 15} 388 ${x - 15} 382Z`, p.lin(x - 15, 0, x + 15, 0, [0, '#b4c0c6'], [0.3, '#ffffff'], [1, '#8d9ba3']), () => { for (const y of [130, 222, 314]) p.p(`M${x - 18} ${y}C${x - 10} ${y + 7} ${x + 10} ${y + 7} ${x + 18} ${y}V${y + 44}C${x + 10} ${y + 51} ${x - 10} ${y + 51} ${x - 18} ${y + 44}Z`, p.lin(x - 15, 0, x + 15, 0, [0, '#a81c1c'], [0.3, '#ff7a6a'], [1, '#8b1420'])); });
    p.p(`M${x - 19} 92C${x - 19} 78 ${x + 19} 78 ${x + 19} 92V110H${x - 19}Z`, p.lin(x - 19, 0, x + 19, 0, [0, '#39434a'], [0.3, '#93a1a9'], [1, '#14181b']));
    for (const y of [160, 270]) p.p(blok(x - 18, y - 4, 36, 36, 5), p.lin(x - 18, 0, x + 18, 0, [0, '#c3cdd2'], [0.3, '#ffffff'], [1, '#93a1a9'])).l(`M${x - 12} ${y + 4}L${x + 12} ${y + 22}M${x - 12} ${y + 22}L${x + 12} ${y + 6}`, '#d8322c', 6);
  }
});

/** The milking robot's cabinet: brushed steel, a touch screen, a green light. */
export const melkkast = teken('melkkast', (p) => {
  p.p('M440 128L460 116V404L440 416Z', '#39434a').p('M344 128L364 116H460L440 128Z', '#c3cdd2').p(blok(342, 126, 100, 290, 7), p.lin(342, 0, 442, 0, [0, '#8d9ba3'], [0.2, '#f4f7f8'], [0.6, '#b4c0c6'], [1, '#77858f'])).p(blok(352, 176, 80, 62, 5), '#14181b').p(blok(357, 181, 70, 52, 3), p.lin(357, 181, 427, 233, [0, '#2f86cc'], [1, '#0f3150'])).l('M364 218L374 206L384 212L396 192L408 204L420 196', '#8cff9a', 3.4).l('M364 190H382', '#ffffff', 4);
  p.gloed(392, 150, 20, 20, '#5fe05a', 0.6).e(392, 150, 10, 10, p.rad(388, 146, 13, 13, [0, '#dcffd0'], [0.5, '#4fc043'], [1, '#1d6b1c'])).p(blok(352, 252, 80, 72, 4), 'none', { stroke: '#77858f', sw: 3 }).l('M352 290H432', '#77858f', 2, { o: 0.6 }).p(blok(418, 276, 6, 26, 3), '#39434a');
});
/** Its arm that goes under the cow, with hoses along it. */
export const melkarm = teken('melkarm', (p) => {
  const stuk = (x: number, y: number, u: number, v: number, a: number, b: number) => { const h = Math.atan2(v - y, u - x); const [s, c] = [Math.sin(h), Math.cos(h)]; const d = `M${(x + s * a).toFixed(0)} ${(y - c * a).toFixed(0)}L${(u + s * b).toFixed(0)} ${(v - c * b).toFixed(0)}L${(u - s * b).toFixed(0)} ${(v + c * b).toFixed(0)}L${(x - s * a).toFixed(0)} ${(y + c * a).toFixed(0)}Z`; p.p(d, p.lin(x + s * a, y - c * a, x - s * a, y + c * a, [0, '#ffe58a'], [0.35, '#f0b41c'], [1, '#a36d08']), { stroke: '#7d5408', sw: 2 }); };
  p.l('M360 336C352 300 372 262 334 244C300 250 290 330 262 366', '#14181b', 9).l('M358 334C350 300 370 262 333 242', '#59666e', 2.6);
  p.l('M388 330L356 262', '#39434a', 15).l('M388 330L370 292', '#dfe6e9', 8); stuk(372, 370, 328, 264, 23, 19); stuk(328, 264, 264, 378, 19, 15);
  for (const [x, y, r] of [[372, 368, 30], [328, 264, 26], [264, 382, 21]]) p.e(x + 2, y + 4, r, r, '#0b0f12', { o: 0.4 }).e(x, y, r, r, p.lin(x - r, y - r, x + r, y + r, [0, '#93a1a9'], [0.4, '#39434a'], [1, '#14181b'])).e(x, y, r * 0.62, r * 0.62, p.lin(x - r, y - r, x + r, y + r, ...STAAL)).e(x, y, r * 0.22, r * 0.22, '#20282e');
});

/** A step ladder with one foot on a stone. */
export const wiebeltrap = teken('wiebeltrap', (p) => {
  p.grond(248, 424, 190, 12, 0.36);
  p.p('M302 420C300 400 312 386 330 380C346 372 366 378 374 394C382 402 384 412 382 420Z', p.rad(330, 390, 60, 44, [0, '#e4eaed'], [0.5, '#93a1a9'], [1, '#4a565e'])).l('M326 394L340 402L336 414M352 386L362 398', '#59666e', 3, { o: 0.7 });
  p.g('translate(342 376.800) rotate(-6.500) translate(-356 -388)', () => {
    const buis = (a: number, b: number, c: number, d: number, w: number, s: Stop[]) => p.p(`M${a - w} ${b}H${a + w}L${c + w} ${d}H${c - w}Z`, p.lin(Math.min(a, c) - w, 0, Math.max(a, c) + w, 0, ...s));
    const DIEP: Stop[] = [[0, '#59666e'], [0.5, '#93a1a9'], [1, '#39434a']];
    buis(202, 88, 164, 372, 8, DIEP); buis(278, 88, 318, 372, 8, DIEP); p.l('M180 260H302M172 330H312', '#59666e', 7);
    buis(190, 80, 124, 380, 13, [[0, '#a84a08'], [0.45, '#ffb06a'], [0.6, '#f0801e'], [1, '#a84a08']]); buis(290, 80, 356, 380, 13, [[0, '#a84a08'], [0.45, '#ffb06a'], [0.6, '#f0801e'], [1, '#8f3d06']]);
    for (const [y, h] of [[156, 67], [226, 82], [298, 97]]) { p.p(`M${240 - h} ${y - 9}H${240 + h}L${240 + h + 7} ${y + 7}H${240 - h - 7}Z`, p.lin(0, y - 9, 0, y + 7, [0, '#93a1a9'], [1, '#f4f7f8'])).p(`M${240 - h - 7} ${y + 7}H${240 + h + 7}V${y + 16}H${240 - h - 7}Z`, p.lin(0, y + 7, 0, y + 16, [0, '#93a1a9'], [1, '#39434a'])); let s = ''; for (let i = 1; i < 14; i++) s += `M${(240 - h + (i * h) / 7).toFixed(0)} ${y - 6}V${y + 4}`; p.l(s, '#77858f', 2, { o: 0.7 }); }
    p.p('M172 58H308L318 78H162Z', p.lin(0, 58, 0, 78, [0, '#93a1a9'], [1, '#59666e'])).p(blok(160, 76, 160, 20, 4), p.lin(0, 76, 0, 96, [0, '#4a565e'], [1, '#14181b'])).l('M172 66H308', '#c3cdd2', 3, { o: 0.6 });
    for (const x of [122, 358]) p.p(`M${x - 22} 376H${x + 22}L${x + 24} 390C${x + 24} 394 ${x - 24} 394 ${x - 24} 390Z`, p.lin(x - 22, 0, x + 22, 0, [0, '#59666e'], [1, '#14181b']));
  });
});

/** A burn in the palm: red skin round it, a raw spot with blisters. Its middle is (212, 304). */
export const brandplek = teken('brandplek', (p) => {
  p.gloed(212, 304, 82, 72, '#d8322c', 0.55).p('M164 306C160 280 182 264 204 270C224 258 254 272 258 294C268 316 250 342 224 338C200 350 168 334 164 306Z', p.rad(210, 300, 56, 48, [0, '#e2483b'], [0.7, '#c22f35'], [1, '#e8867a', 0.8])).p('M180 306C178 288 194 280 206 286C222 276 242 288 242 304C246 322 230 332 216 326C200 334 182 324 180 306Z', p.rad(206, 298, 44, 40, [0, '#a81c24'], [1, '#c93a3a']));
  for (const [x, y, a, b] of [[188, 286, 12, 9], [240, 318, 13, 10], [226, 278, 8, 6], [198, 326, 9, 7]]) p.e(x + 1, y + 3, a, b, '#7d1016', { o: 0.45 }).e(x, y, a, b, p.rad(x - 3, y - 3, a * 1.4, b * 1.4, [0, '#fff3dc'], [0.6, '#f5bfa0'], [1, '#d9826a'])).e(x - a * 0.35, y - b * 0.35, a * 0.25, b * 0.22, '#ffffff');
});

/** A canteen chair from the side, facing right: a blue shell on steel legs. The hip of who sits on it is at (136, 280), the floor at 422. */
export const kantinestoel = teken('kantinestoel', (p) => {
  p.grond(138, 422, 76, 9, 0.36);
  for (const [a, b, d] of [[104, 82, 1], [182, 206, 1], [112, 96, 0], [172, 190, 0]]) p.l(`M${a} 306L${b} ${d ? 418 : 408}`, d ? '#4a565e' : '#77858f', d ? 9 : 7).l(`M${a - 1} 306L${b - 1} ${d ? 416 : 406}`, '#dfe6e9', d ? 3 : 2);
  for (const x of [82, 206]) p.p(blok(x - 8, 412, 16, 9, 3), '#20282e');
  p.p('M66 148C64 138 82 134 86 144C92 192 92 244 106 276C126 288 176 280 206 288C218 292 218 306 204 306H112C88 304 78 286 76 262C70 224 68 186 66 148Z', p.lin(66, 140, 210, 306, [0, '#9fd2f7'], [0.35, '#4a94d6'], [1, '#1b5388'])).p('M66 148C64 138 82 134 86 144C92 192 92 244 106 276C126 288 176 280 206 288C186 288 134 298 104 286C88 276 82 200 74 148Z', '#ffffff', { o: 0.3 }).l('M112 303H204', '#123f63', 4, { o: 0.6 });
});
/** A canteen table from the side, seen a little from above, its top from x 196 to 384 at y 232. */
export const kantinetafel = teken('kantinetafel', (p) => {
  p.grond(290, 424, 96, 9, 0.32);
  p.p(blok(280, 246, 20, 164, 3), p.lin(280, 0, 300, 0, ...STAAL)).p('M230 418C232 406 262 402 280 398H300C318 402 348 406 350 418Z', p.lin(230, 0, 350, 0, [0, '#59666e'], [0.35, '#eef1f3'], [1, '#4a565e'])).p(blok(226, 416, 128, 7, 3), '#2b343a');
  p.p('M212 218H372L392 236H192Z', p.lin(192, 218, 392, 236, [0, '#f7dfb4'], [1, '#d3a266'])).l('M222 225H366M210 231H378', '#a8753c', 1.6, { o: 0.45 }).p(blok(190, 235, 204, 13, 4), p.lin(0, 235, 0, 248, [0, '#d9a566'], [1, '#8a5a30']));
});
/** A mug of coffee on it, at (286, 228). */
export const kantinemok = teken('kantinemok', (p) => {
  p.e(290, 229, 27, 5, '#5e3a1a', { o: 0.4 }).l('M303 198C320 194 322 216 304 217', '#c9d2d6', 6).p('M266 188V222C266 231 306 231 306 222V188Z', p.lin(266, 0, 306, 0, [0, '#dfe6e9'], [0.3, '#ffffff'], [1, '#a9b6bd'])).e(286, 188, 20, 5.4, '#f4f7f8').e(286, 189, 16.500, 3.8, '#5b3417');
});

/** A woollen blanket over two laps on a sofa (x 60 to 420, from y 372 down): two knees of the big one, two of the small one. */
export const plaid = teken('plaid', (p) => {
  const d = 'M64 400C80 378 108 372 134 376C156 366 190 366 214 380C236 372 262 378 282 388C300 378 330 376 350 384C372 380 398 386 416 402V490H64Z';
  p.p(d, p.lin(0, 366, 0, 480, [0, '#f2d9a4'], [0.5, '#e3b968'], [1, '#b98a3c']));
  p.v(d, 'none', () => {
    for (const x of [92, 168, 244, 320, 396]) p.p(`M${x} 360C${x - 6} 400 ${x - 8} 440 ${x - 6} 490H${x + 12}C${x + 10} 440 ${x + 12} 400 ${x + 14} 360Z`, '#c2513a', { o: 0.5 });
    for (const y of [398, 446]) p.p(`M50 ${y}C130 ${y - 14} 200 ${y - 16} 250 ${y}C310 ${y - 10} 370 ${y - 10} 430 ${y + 4}V${y + 18}C370 ${y + 4} 310 ${y + 4} 250 ${y + 14}C200 ${y - 2} 130 ${y} 50 ${y + 14}Z`, '#c2513a', { o: 0.45 });
    // The hollow between the legs and between the two of them
    p.p('M168 376C176 410 176 450 170 490H186C188 450 186 410 180 374Z', '#5c3a10', { o: 0.28 }).p('M262 382C274 410 278 450 274 490H300C300 450 294 412 284 388Z', '#5c3a10', { o: 0.36 }).p('M352 386C356 420 356 450 352 490H362C366 450 364 420 360 386Z', '#5c3a10', { o: 0.24 });
    p.p('M104 384C96 420 98 460 104 490H122C114 450 116 414 126 380Z', '#ffffff', { o: 0.22 }).p('M206 384C204 420 206 460 210 490H224C220 450 220 414 222 384Z', '#ffffff', { o: 0.2 }).p('M312 386C308 420 310 460 314 490H326C322 450 322 414 326 384Z', '#ffffff', { o: 0.18 });
  });
  p.l('M66 400C82 380 108 374 134 378C156 368 190 368 214 382C236 374 262 380 282 390C300 380 330 378 350 386C372 382 398 388 414 402', '#fff3d2', 3, { o: 0.7 });
});
