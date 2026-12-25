import { blok, teken, tint, type Teken } from './teken';

/** What whole figures stand beside, hold or wear (25 December 2026), in "Echt licht". */

/** A panel let into a door leaf: a dark upper edge, a light lower one. */
const paneel = (p: Teken, x: number, y: number, w: number, h: number, c: string) =>
  p.p(blok(x, y, w, h, 3), p.lin(x, y, x + w, y + h, [0, tint(c, -0.3)], [0.5, tint(c, -0.08)], [1, tint(c, 0.16)])).l(`M${x} ${y + h}V${y}H${x + w}`, tint(c, -0.5), 4, { o: 0.7 }).l(`M${x} ${y + h}H${x + w}V${y}`, tint(c, 0.45), 3, { o: 0.7 }).p(blok(x + 12, y + 12, w - 24, h - 24, 2), p.lin(x, y, x + w, y + h, [0, tint(c, 0.16)], [1, tint(c, -0.14)]));

/** A green front door in its white frame, on a stone step: a pane, a letter flap, a brass handle. From x 40 to 216, down to y 428. */
export const voordeurDicht = teken('voordeurdicht', (p) => {
  const c = '#23724f';
  p.p(blok(20, 408, 220, 22, 3), p.lin(0, 408, 0, 430, [0, '#d5dcdf'], [0.35, '#a9b4ba'], [1, '#6d7a82'])).p(blok(40, 52, 176, 358, 2), p.lin(40, 0, 216, 0, [0, '#ffffff'], [0.75, '#e2e8ea'], [1, '#b7c2c8'])).l('M56 410V68H200V410', '#98a6ae', 3);
  p.p(blok(58, 70, 140, 340), p.lin(58, 70, 198, 410, [0, tint(c, 0.22)], [0.5, c], [1, tint(c, -0.35)])).l('M60 72H196M60 72V408', tint(c, -0.6), 5, { o: 0.45 });
  p.p(blok(80, 92, 96, 92, 3), tint(c, -0.45)).p(blok(86, 98, 84, 80, 2), p.lin(86, 98, 170, 178, [0, '#dff1f8'], [0.5, '#8dbbd0'], [1, '#4d7f97'])).p('M86 150L128 98H150L86 178Z', '#ffffff', { o: 0.4 }).l('M128 98V178', tint(c, -0.2), 7);
  p.p(blok(84, 212, 88, 24, 4), p.lin(0, 212, 0, 236, [0, '#fff0bd'], [0.4, '#c99a34'], [1, '#7a5616'])).p(blok(94, 218, 68, 11, 2), '#4e360c').l('M94 219H162', '#fbe6a4', 2.4);
  paneel(p, 80, 262, 42, 122, c); paneel(p, 134, 262, 42, 122, c);
  p.p(blok(178, 232, 14, 46, 6), p.lin(178, 0, 192, 0, [0, '#fff0bd'], [1, '#8b641c'])).e(184, 247, 10, 10, p.rad(181, 243, 12, 12, [0, '#fff6d2'], [0.5, '#d6a63c'], [1, '#7a5616'])).e(185, 268, 2.6, 4, '#3a2808');
});

/** A glass shop door in a dark metal frame, a light shop behind it, a long steel pull. From x 48 to 272, down to y 416. */
export const winkeldeur = teken('winkeldeur', (p) => {
  p.p(blok(48, 56, 224, 362, 5), p.lin(48, 0, 272, 0, [0, '#5b6871'], [0.12, '#39444c'], [0.85, '#2a333a'], [1, '#161c21'])).l('M52 62H266', '#8b98a1', 3);
  const r = blok(74, 80, 172, 318);
  p.v(r, p.lin(74, 80, 246, 398, [0, '#e9f4f8'], [0.55, '#bcd8e3'], [1, '#8fb2c1']), () => {
    p.p('M74 330H246V398H74Z', p.lin(0, 330, 0, 398, [0, '#b9a98e', 0.55], [1, '#8d7c62', 0.7]));
    for (const y of [120, 178, 236, 292]) { p.l(`M74 ${y + 32}H246`, '#7e9aa8', 5, { o: 0.65 }); for (let i = 0; i < 8; i++) p.p(blok(80 + i * 21, y + 6 - (i % 3) * 5, 15, 24 + (i % 3) * 5, 2), ['#d98a5a', '#7fae7a', '#d9b862', '#7c9fc4'][(i + y / 2) % 4], { o: 0.45 }); }
    p.p('M74 250L180 80H226L74 330Z', '#ffffff', { o: 0.42 }).p('M150 398L246 236V276L172 398Z', '#ffffff', { o: 0.25 });
  });
  p.l('M76 398V82H244', '#12181c', 4, { o: 0.6 }).l('M228 214V318', '#20282e', 13, { o: 0.4, t: 'translate(4 4)' }).l('M228 210V314', '#98a5ad', 12).l('M225 212V312', '#ffffff', 4);
});

/** The way into a food hall: a white tiled wall, a green door with a round pane and a steel kick plate. */
export const sluismuur = teken('sluismuur', (p) => {
  const m = blok(16, 40, 448, 372, 4);
  p.v(m, p.lin(16, 40, 464, 412, [0, '#ffffff'], [0.6, '#eaf0f2'], [1, '#cfd9de']), () => {
    let v = ''; for (let i = 1; i < 11; i++) v += `M${16 + i * 41} 40V412`; for (let i = 1; i < 11; i++) v += `M16 ${40 + i * 34}H464`;
    p.l(v, '#b7c4cb', 2.4, { o: 0.75 }).p(blok(16, 388, 448, 24), p.lin(0, 388, 0, 412, [0, '#8fa0a9'], [1, '#62727b']));
  });
  p.p(blok(298, 76, 130, 336, 3), p.lin(298, 0, 428, 0, [0, '#f4f7f8'], [0.3, '#aeb9c0'], [1, '#5f6d76']));
  p.p(blok(312, 90, 102, 322), p.lin(312, 90, 414, 412, [0, '#4fae78'], [0.5, '#2f8a5a'], [1, '#1d5f3d'])).l('M314 410V92H412', '#123f28', 4, { o: 0.5 });
  p.e(363, 156, 31, 31, p.lin(332, 125, 394, 187, [0, '#ffffff'], [0.5, '#98a5ad'], [1, '#4a5760'])).e(363, 156, 23, 23, p.lin(345, 134, 380, 178, [0, '#e4f4fb'], [1, '#76a6bd'])).p('M346 168L368 135H378L352 176Z', '#ffffff', { o: 0.6 });
  p.p(blok(318, 346, 90, 60, 2), p.lin(318, 346, 408, 406, [0, '#f1f5f6'], [0.5, '#b4c0c6'], [1, '#7d8c95'])); for (const [x, y] of [[325, 353], [401, 353], [325, 399], [401, 399]]) p.e(x, y, 2.6, 2.6, '#53616a');
  p.p(blok(320, 236, 13, 52, 5), '#dfe6e9').l('M327 254H354', '#4a5760', 9, { t: 'translate(1 3)' }).l('M327 253H354', '#dfe6e9', 7);
});
/** A steel hand basin on a foot: the tall bent tap, water, the soap bottle. The rim from x 158 to 292 at y 212. */
export const wasbakje = teken('wasbakje', (p) => {
  p.p('M210 262H242L246 414H206Z', p.lin(206, 0, 246, 0, [0, '#7d8c95'], [0.3, '#f4f7f8'], [1, '#5f6d76'])).p('M192 414C196 406 256 406 262 414V420H192Z', '#5f6d76');
  p.l('M268 206V150C268 122 222 122 222 150V160', '#5b6971', 15).l('M268 206V150C268 122 222 122 222 150V160', '#b4c0c6', 11).l('M265 204V150C265 126 226 126 224 146', '#ffffff', 3.4);
  p.p('M158 208C160 252 184 272 226 272C268 272 290 252 292 208Z', p.lin(158, 0, 292, 0, [0, '#93a1a9'], [0.25, '#f6f8f9'], [0.6, '#bcc7cd'], [1, '#64727a'])).e(225, 208, 67, 14, p.lin(158, 0, 292, 0, [0, '#ffffff'], [1, '#98a5ad'])).e(225, 210, 58, 10, p.lin(0, 200, 0, 220, [0, '#66747c'], [1, '#c9d3d8']));
  p.p('M218 164H227L229 208H216Z', p.lin(216, 0, 229, 0, [0, '#7cc3e8', 0.9], [0.45, '#f0fbff'], [1, '#4d9fce', 0.9]));
});

/** Webbing over a path: the dark edge, the strap, its light and its stitches. */
const band = (p: Teken, d: string, w: number) => p.l(d, '#7a5208', w + 5, { cap: 'butt' }).l(d, '#eab024', w, { cap: 'butt' }).l(d, '#ffe08a', w * 0.24, { cap: 'butt', o: 0.75, t: `translate(${-w * 0.24} 0)` }).l(d, '#8a5f0c', 1.8, { cap: 'butt', dash: '7 6', t: `translate(${w * 0.26} 0)` });
const gesp = (p: Teken, x: number, y: number, w: number, h: number) => p.p(blok(x - w / 2, y - h / 2, w, h, 5), p.lin(x - w / 2, y - h / 2, x + w / 2, y + h / 2, [0, '#ffffff'], [0.5, '#a4b0b7'], [1, '#4a5760'])).p(blok(x - w / 2 + 9, y - h / 2 + 9, w - 18, h - 18, 3), '#39444c').l(`M${x} ${y - h / 2 + 4}V${y + h / 2 - 4}`, '#dfe6e9', 6);
/** A fall harness on a Figure: x = 240 + 16 fx, y = 1136 + 16 fy. Place with translate(-15 -71) scale(.25). */
export const valtuig = teken('valtuig', (p) => {
  band(p, 'M96 398C104 500 150 556 226 566', 32); band(p, 'M384 398C378 500 330 556 262 566', 32);
  band(p, 'M128 -58C122 20 142 74 214 122C198 220 156 300 96 382', 34); band(p, 'M352 -58C358 20 338 74 266 122C282 220 324 300 384 382', 34);
  band(p, 'M200 124H280', 28); band(p, 'M66 388C150 420 330 420 414 388', 40);
  p.e(240, 126, 24, 27, '#4a5760').e(240, 126, 24, 27, 'none', { stroke: '#dfe6e9', sw: 9 }).e(240, 126, 11, 14, '#39444c');
  gesp(p, 240, 410, 62, 58); gesp(p, 148, 36, 46, 34); gesp(p, 332, 36, 46, 34);
});
/** The rope of the harness: from the back down to its snap hook, beside the figure (same places as `valtuig`). */
export const vallijn = teken('vallijn', (p) => {
  const d = 'M44 20C-60 40 -196 150 -188 330';
  p.l(d, '#7e1c15', 34).l(d, '#cf3d30', 26).l(d, '#ff9484', 5, { dash: '14 12', o: 0.8, t: 'translate(-5 0)' });
  p.p(blok(-212, 318, 48, 62, 10), p.lin(-212, 0, -164, 0, [0, '#59656d'], [0.4, '#2d373e'], [1, '#12181c']));
  p.l('M-188 384C-226 400 -230 470 -190 486C-150 492 -136 452 -146 420', '#4a5760', 25).l('M-188 384C-226 400 -230 470 -190 486C-150 492 -136 452 -146 420', '#c4ced4', 17).l('M-200 396C-222 414 -220 462 -190 476', '#ffffff', 5).l('M-184 388L-146 424', '#76848c', 13);
});

/** A steel process tank with a manhole, a gauge and a pipe with flanges going down on the left. */
export const procesketel = teken('procesketel', (p) => {
  p.grond(366, 416, 96, 14, 0.4);
  const buis = 'M56 412V182C56 158 68 148 92 148H312';
  p.l(buis, '#5b6971', 37, { cap: 'butt' }).l(buis, '#a4b1b8', 32, { cap: 'butt' }).l(buis, '#dfe6e9', 15, { cap: 'butt', t: 'translate(-5 -5)' }).l(buis, '#ffffff', 5, { cap: 'butt', t: 'translate(-7 -7)' });
  for (const [x, y, w, h] of [[30, 236, 52, 9], [30, 247, 52, 9], [132, 122, 9, 52], [143, 122, 9, 52], [28, 404, 56, 12]]) p.p(blok(x, y, w, h, 2), w > h ? p.lin(x, 0, x + w, 0, [0, '#66747c'], [0.35, '#f4f7f8'], [1, '#53616a']) : p.lin(0, y, 0, y + h, [0, '#f4f7f8'], [1, '#53616a']));
  for (const x of [318, 404]) p.p(`M${x - 9} 366H${x + 9}L${x + 7} 416H${x - 7}Z`, p.lin(x - 9, 0, x + 9, 0, [0, '#dfe6e9'], [1, '#4a5760']));
  const l = 'M300 116C300 82 326 70 366 70S432 82 432 116V360C432 384 398 394 366 394S300 384 300 360Z';
  p.v(l, p.lin(300, 0, 432, 0, [0, '#76848c'], [0.18, '#eef2f4'], [0.3, '#ffffff'], [0.55, '#b4c0c6'], [0.85, '#6d7b83'], [1, '#8d9ba3']), () => {
    p.p('M300 70H432V112C400 124 332 124 300 112Z', '#ffffff', { o: 0.25 });
    for (const y of [114, 236, 352]) p.l(`M298 ${y}C330 ${y + 12} 402 ${y + 12} 434 ${y}`, '#59676f', 4).l(`M298 ${y + 4}C330 ${y + 16} 402 ${y + 16} 434 ${y + 4}`, '#ffffff', 2.4, { o: 0.7 });
  });
  p.p(blok(352, 48, 28, 26, 3), p.lin(352, 0, 380, 0, [0, '#eef2f4'], [1, '#5f6d76'])).p(blok(344, 44, 44, 9, 3), '#8d9ba3');
  p.e(366, 296, 34, 36, '#53616a', { t: 'translate(2 3)' }).e(366, 296, 34, 36, p.lin(332, 260, 400, 332, [0, '#ffffff'], [0.5, '#a9b5bc'], [1, '#66747c'])).e(366, 296, 25, 27, p.lin(341, 270, 391, 323, [0, '#aab6bd'], [1, '#e6ecee'])).l('M348 296H384M366 277V315', '#4a5760', 6);
  p.e(366, 176, 21, 21, '#39444c').e(366, 176, 16, 16, '#fbfcfc').l('M366 176L375 166', '#c9372c', 4);
});

/** An opened machine: a cabinet seen from its corner; behind the open cover two gears that mesh, a belt and a red lamp. */
const tand = (p: Teken, x: number, y: number, r: number, n: number, c: string) => {
  let d = ''; for (let i = 0; i < n * 4; i++) { const a = ((i - 0.5) / (n * 4)) * Math.PI * 2; const q = i % 4 < 2 ? r : r * 0.8; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }
  p.p(`${d}Z`, tint(c, -0.6), { t: 'translate(4 5)' }).p(`${d}Z`, p.lin(x - r, y - r, x + r, y + r, [0, tint(c, 0.5)], [0.5, c], [1, tint(c, -0.4)])).e(x, y, r * 0.58, r * 0.58, p.lin(x - r, y - r, x + r, y + r, [0, tint(c, -0.4)], [1, tint(c, 0.25)])).e(x, y, r * 0.3, r * 0.3, '#dfe6e9').e(x, y, r * 0.14, r * 0.14, '#20282e');
};
export const openmachine = teken('openmachine', (p) => {
  p.grond(352, 418, 116, 14, 0.4);
  p.p('M416 156L448 128V396L416 416Z', p.lin(416, 0, 448, 0, [0, '#47545c'], [1, '#262f35'])).p('M264 156L298 128H448L416 156Z', p.lin(280, 128, 400, 156, [0, '#f4f7f8'], [1, '#aeb9c0'])).p(blok(264, 156, 152, 260, 3), p.lin(264, 156, 416, 416, [0, '#a9b8c1'], [0.5, '#82939d'], [1, '#5c6b74'])).l('M266 158H414', '#ffffff', 3, { o: 0.8 });
  p.v(blok(280, 176, 122, 128, 4), p.lin(280, 176, 402, 304, [0, '#0d1215'], [1, '#2d373e']), () => {
    p.l('M318 180L384 176M306 262L388 300', '#05080a', 9).l('M318 180L384 176M306 262L388 300', '#3b464d', 4);
    tand(p, 378, 226, 27, 11, '#98a5ad'); tand(p, 336, 252, 36, 14, '#cf9a34'); p.p('M336 238L348 245V259L336 266L324 259V245Z', '#39444c', { t: 'translate(2 2)' }).p('M336 238L348 245V259L336 266L324 259V245Z', p.lin(324, 238, 348, 266, [0, '#ffffff'], [1, '#7d8c95']));
    p.p(blok(280, 176, 122, 12), '#000000', { o: 0.35 });
  });
  p.l('M280 304H402V176', '#c4d0d6', 3).p(blok(280, 322, 122, 72, 3), p.lin(280, 322, 402, 394, [0, '#93a3ac'], [1, '#697982'])).l('M281 393V323H401', '#4a5760', 3); for (let i = 0; i < 5; i++) p.l(`M298 ${338 + i * 10}H356`, '#39444c', 4.4);
  p.e(382, 344, 9, 9, '#20282e').e(382, 343, 7, 7, p.rad(380, 340, 9, 9, [0, '#ffb3a6'], [1, '#c4261a'])).e(382, 372, 9, 9, '#20282e').e(382, 371, 7, 7, '#1c5c33');
});

/** An adrenaline pen, upright: the orange tip down, a yellow label with a leg on it, the blue cap. In a box of 40 by 120 at (180, 100). */
export const prikpen = teken('prikpen', (p) => {
  p.p('M188 258H212L208 286C206 292 194 292 192 286Z', p.lin(188, 0, 212, 0, [0, '#ffc08a'], [0.4, '#f07a1e'], [1, '#a84a08'])).p(blok(182, 142, 36, 118, 9), p.lin(182, 0, 218, 0, [0, '#f1f4f5'], [0.3, '#ffffff'], [0.7, '#c4ced4'], [1, '#7e8c95'])).p(blok(182, 158, 36, 84, 2), p.lin(182, 0, 218, 0, [0, '#ffe58a'], [0.35, '#f7c531'], [1, '#b67c0a'])).l('M190 172H209M190 182H204', '#5c3d06', 3.4).l('M206 198V212L196 222V234', '#5c3d06', 5).p(blok(187, 116, 26, 28, 7), p.lin(187, 0, 213, 0, [0, '#9ed4f5'], [0.4, '#2f8fd0'], [1, '#17527f'])).l('M190 150V252', '#ffffff', 3, { o: 0.7 });
});

/** A plain wooden chair from the side, its back on the left: the seat's top at y 304. */
export const houtstoel = teken('houtstoel', (p) => {
  const c = '#b9824a'; const h = (x: number, w: number) => p.lin(x, 0, x + w, 0, [0, tint(c, 0.35)], [0.45, c], [1, tint(c, -0.45)]);
  p.grond(146, 420, 116, 13, 0.4).p('M78 322H94L90 418H78ZM204 322H220L222 418H210Z', tint(c, -0.4)).p('M50 160C46 154 60 150 64 156L82 418H66L58 312Z', h(52, 28)).p('M222 318H240L238 418H224Z', h(222, 18)).l('M78 376H228', tint(c, -0.5), 11).l('M78 373H228', tint(c, 0.12), 5);
  p.p('M56 304C100 296 200 296 248 304C254 308 254 318 248 322H60C54 318 54 308 56 304Z', p.lin(0, 298, 0, 322, [0, tint(c, 0.45)], [0.4, c], [1, tint(c, -0.4)])).p('M52 166L60 164L68 288L62 290Z', tint(c, 0.3), { o: 0.6 });
});

/** A steel examination table with a thin black mat, on a lifting column. The top at y 288, from x 208 to 440. */
export const behandeltafel = teken('behandeltafel', (p) => {
  p.grond(324, 418, 120, 13, 0.4).p('M246 408C250 396 398 396 402 408V418H246Z', p.lin(0, 396, 0, 418, [0, '#dfe6e9'], [1, '#5f6d76'])).p(blok(296, 316, 56, 84), p.lin(296, 0, 352, 0, [0, '#6d7b83'], [0.3, '#eef2f4'], [1, '#4a5760'])).p(blok(290, 350, 68, 50, 3), p.lin(290, 0, 358, 0, [0, '#8d9ba3'], [0.3, '#ffffff'], [1, '#5f6d76'])).p('M250 312H398L364 332H284Z', '#5f6d76');
  p.p(blok(208, 294, 232, 20, 6), p.lin(0, 294, 0, 314, [0, '#ffffff'], [0.4, '#b4c0c6'], [1, '#5f6d76'])).p(blok(216, 286, 216, 11, 5), p.lin(0, 286, 0, 297, [0, '#53616a'], [1, '#20282e'])).l('M222 288H426', '#8d9ba3', 2);
});

/** A prayer rug on the floor, seen from the side: a niche, borders, fringes at both ends. */
export const bidkleed = teken('bidkleed', (p) => {
  p.grond(240, 420, 226, 16, 0.36); let f = ''; for (let i = 0; i < 14; i++) f += `M${66 - i * 2.9} ${356 + i * 5.6}l-15 ${(i % 3) - 1}M${422 - i * 2.9} ${356 + i * 5.6}l15 ${(i % 3) + 1}`;
  p.l(f, '#efe4c6', 3).p('M68 352H424L384 436H28Z', '#4d1512', { t: 'translate(0 4)' });
  const v = 'M68 352H424L384 436H28Z'; p.v(v, p.lin(60, 352, 380, 436, [0, '#a8322a'], [1, '#7c1d19']), () => {
    p.p('M84 361H402L371 427H53Z', '#1f3a5a').p('M100 369H384L360 419H76Z', '#c9a24a').p('M106 372H376L354 416H85Z', p.lin(100, 372, 360, 416, [0, '#c43c32'], [1, '#962621'])).p('M150 380H330C356 382 356 404 318 409H138Z', '#1f3a5a').p('M166 385H322C340 387 338 400 312 404H156Z', '#a8322a');
    for (let i = 0; i < 13; i++) p.e(98 + i * 24, 365, 4, 2.2, '#efe4c6').e(70 + i * 24, 423, 4.6, 2.6, '#efe4c6'); let w = ''; for (let i = 0; i < 20; i++) w += `M20 ${354 + i * 4.2}H430`; p.l(w, '#1a0808', 1.2, { o: 0.2 });
  });
});

/** The room of a waiting place: a soft wall with its skirting, and a light floor that goes back. */
export const wachtruimte = teken('wachtruimte', (p) => {
  p.p('M16 40Q16 32 24 32H456Q464 32 464 40V366H16Z', p.lin(16, 32, 464, 366, [0, '#eef5f1'], [0.6, '#dbe8e2'], [1, '#bfd2ca'])).p('M16 366H464V420Q464 428 456 428H24Q16 428 16 420Z', p.lin(0, 366, 0, 428, [0, '#b99a72'], [1, '#d8b98d']));
  let v = 'M16 384H464M16 406H464'; for (let i = -7; i < 8; i++) v += `M${240 + i * 34} 366L${240 + i * 46} 428`; p.in('M16 366H464V428H16Z', () => p.l(v, '#8f7350', 2, { o: 0.5 })).p(blok(16, 354, 448, 13), p.lin(0, 354, 0, 367, [0, '#ffffff'], [1, '#b4c2bc'])).l('M16 367H464', '#6f5a3e', 3, { o: 0.6 });
});

/** A sprig growing out of a little heap of earth: a bent stem, veined leaves. The foot at (360, 416). */
export const jongplantje = teken('jongplantje', (p) => {
  p.grond(360, 416, 70, 9, 0.36).p('M306 416C316 398 336 394 352 396C378 388 404 400 416 416Z', p.lin(0, 392, 0, 416, [0, '#7a5330'], [1, '#3f2814'])).l('M360 402C356 376 364 350 358 322', '#2d6b2c', 7).l('M358 402C354 376 362 350 356 324', '#7dbb5a', 2.4);
  for (const [x, y, a, s] of [[359, 384, -152, 0.95], [361, 374, -24, 1], [360, 354, -140, 0.85], [361, 344, -38, 0.85], [358, 326, -98, 0.8]] as const) p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => p.p('M0 0C12 -20 38 -20 58 -2C40 14 14 14 0 0Z', p.lin(0, -16, 20, 14, [0, '#9ad46a'], [0.5, '#4f9a3c'], [1, '#245c24'])).l('M2 0C20 -3 38 -4 54 -2M18 -2L26 -12M32 -3L40 -11M20 -1L30 7', '#cdeaa6', 1.8, { o: 0.75 }));
});

/** An open spanner in a hand, its jaws round a nut at (336, 252). */
export const moersleutel = teken('moersleutel', (p) => {
  const d = 'M196 224C190 218 184 228 188 234L304 254C308 270 322 282 340 280L338 268L324 260V244L340 236L346 224C328 218 312 226 306 240Z';
  p.p(d, '#20282e', { o: 0.5, t: 'translate(3 5)' }).p(d, p.lin(250, 226, 246, 262, [0, '#ffffff'], [0.5, '#b4c0c6'], [1, '#66747c'])).l('M206 232L296 247', '#7d8c95', 5).l('M206 230L296 245', '#ffffff', 2);
});

/** A house window with a plant-free sill, the sky and a tree top behind the glass. In the box from (248, 40) to (424, 190). */
export const huisraam = teken('huisraam', (p) => {
  p.p(blok(248, 44, 176, 132, 3), p.lin(248, 44, 424, 176, [0, '#ffffff'], [0.6, '#e6ecee'], [1, '#b7c4cb']));
  p.v(blok(262, 58, 148, 104), p.lin(0, 58, 0, 162, [0, '#7cc0ea'], [1, '#e2f3fb']), () => p.p('M330 162C326 132 350 122 362 130C368 108 398 108 402 126C420 128 420 150 414 162Z', p.lin(340, 110, 400, 162, [0, '#7fbf6a'], [1, '#3c7a3a'])).e(296, 88, 20, 7, '#ffffff', { o: 0.9 }).e(310, 82, 15, 8, '#ffffff', { o: 0.9 }).p('M262 140L330 58H350L262 162Z', '#ffffff', { o: 0.3 }));
  p.l('M336 58V162M262 104H410', '#c4d0d6', 9).l('M334 58V162M262 102H410', '#ffffff', 6).l('M263 162V59H409', '#6f8590', 2.6, { o: 0.7 }).p(blok(238, 174, 196, 13, 3), p.lin(0, 174, 0, 187, [0, '#ffffff'], [1, '#a9b7be']));
});
