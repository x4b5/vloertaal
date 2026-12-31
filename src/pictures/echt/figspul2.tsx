import { blok, teken, tint, type Teken } from './teken';

/** Floors, walls and machines behind whole figures, second part (25 December 2026), in "Echt licht". */

/** Water on a floor: an uneven edge, a bright rim, what it mirrors. Round (248, 414), 380 wide. */
export const gladplas = teken('gladplas', (p) => {
  const d = 'M58 414C54 400 92 396 128 398C150 388 204 392 236 391C290 386 330 394 366 392C404 394 446 402 442 414C444 426 398 426 372 430C340 440 296 432 258 436C214 440 180 432 146 432C104 434 62 428 58 414Z';
  p.p(d, '#5f8ea6', { o: 0.55, t: 'translate(0 4)' }).p(d, p.lin(0, 390, 0, 438, [0, '#d8f0fa'], [0.45, '#9fd4ec'], [1, '#5aa9cf'])).l('M66 411C76 402 108 400 130 402C164 393 208 397 240 395', '#ffffff', 4, { o: 0.9 }).p('M176 412C214 402 300 402 346 410C312 420 214 422 176 412Z', '#2d5b78', { o: 0.22 }).l('M286 428C320 428 352 424 384 420M100 420C120 425 140 426 158 425', '#ffffff', 3, { o: 0.75 });
  p.e(462, 424, 10, 3.4, '#9fd4ec').e(30, 420, 9, 3, '#9fd4ec').l('M456 423H464M25 419H32', '#ffffff', 1.6);
});

/** A strip of lawn: earth under it, blades along the top edge and in the turf. From y 392 down to 432. */
export const grasstrook = teken('grasstrook', (p) => {
  p.p('M36 410C160 392 320 392 444 410C448 420 444 428 432 430C300 438 180 438 48 430C36 428 32 420 36 410Z', p.lin(0, 396, 0, 436, [0, '#74b84a'], [0.6, '#458a34'], [1, '#2a5a24']));
  let a = ''; let b = ''; let c = '';
  for (let i = 0; i < 96; i++) { const x = 38 + i * 4.24; const y = 410 - 15 * Math.sin(((x - 36) / 408) * Math.PI); const h = 7 + ((i * 37) % 11); const q = ((i * 53) % 9) - 4; const s = `M${x.toFixed(1)} ${(y + 3).toFixed(1)}q${q / 2} ${-h * 0.6} ${q} ${-h}`; if (i % 3 === 0) a += s; else if (i % 3 === 1) b += s; else c += s; }
  for (let i = 0; i < 40; i++) { const x = 56 + ((i * 97) % 370); const y = 410 + ((i * 41) % 18); b += `M${x} ${y}q1 -5 ${((i * 7) % 7) - 3} -9`; }
  p.l(a, '#2f6f2a', 2.6).l(b, '#8fce5c', 2).l(c, '#5a9f3e', 2.4);
});

/** Hills with a gravel path that goes back to a hedge line. From y 316 down to 432. */
export const wandelpad = teken('wandelpad', (p) => {
  const d = 'M16 356C96 322 180 326 252 344C330 362 400 330 464 326V424Q464 432 456 432H24Q16 432 16 424Z';
  p.p('M16 346C60 322 120 330 170 326C250 318 330 336 464 312V372H16Z', p.lin(0, 316, 0, 372, [0, '#9cc9a4'], [1, '#6fa86a'])).p(d, p.lin(0, 326, 0, 432, [0, '#8cc65a'], [0.5, '#5fa342'], [1, '#3c7a30']));
  const w = 'M40 432C120 388 230 384 464 372V398C320 402 220 408 168 432Z'; p.v(w, p.lin(0, 372, 0, 432, [0, '#d9c199'], [1, '#f0dcb8']), () => { for (let i = 0; i < 46; i++) p.e(50 + ((i * 89) % 414), 376 + ((i * 47) % 56), 2 + (i % 3), 1.2, i % 2 ? '#a88c60' : '#fff6e0', { o: 0.7 }); }).l('M40 432C120 388 230 384 464 372M168 432C220 408 320 402 464 398', '#4a7f34', 3, { o: 0.6 });
  let g = ''; for (let i = 0; i < 44; i++) { const x = 24 + ((i * 61) % 430); const y = 352 + ((i * 29) % 24); g += `M${x} ${y}q1 -5 ${(i % 5) - 2} -9`; } p.l(g, '#a6dc72', 1.9, { o: 0.9 });
});

/** The floor of a hall that goes back to its wall, with joints; `pad` gives it a yellow line and a zebra crossing. */
const vloer = (p: Teken, pad: boolean) => {
  p.p(blok(16, 150, 448, 82, 0), p.lin(0, 150, 0, 232, [0, '#eef2f4'], [1, '#d3dce0'])).p(blok(16, 224, 448, 10), p.lin(0, 224, 0, 234, [0, '#8d9ba3'], [1, '#5f6d76']));
  const f = 'M16 232H464V424Q464 432 456 432H24Q16 432 16 424Z';
  p.v(f, p.lin(0, 232, 0, 432, [0, '#a9b3b8'], [0.5, '#c4ccd0'], [1, '#d8dee0']), () => {
    let v = 'M16 268H464M16 326H464'; for (let i = -4; i < 5; i++) v += `M${240 + i * 62} 232L${240 + i * 128} 432`; if (!pad) p.l(v, '#87949b', 2.6, { o: 0.6 }).l(v, '#ffffff', 1.4, { o: 0.6, t: 'translate(0 2)' });
    p.p('M60 432L190 232H250L170 432Z', '#ffffff', { o: 0.16 });
    if (pad) { p.p('M16 254H464V264H16Z', p.lin(16, 0, 464, 0, [0, '#ffd34d'], [1, '#e0a010'])); for (let i = 0; i < 5; i++) { const y = 282 + i * 30 + i * i * 1.6; const h = 15 + i * 1.8; const [u, w] = [112 + i * 8, 116 + i * 8]; p.p(`M${240 - u} ${y}H${240 + u}L${240 + w} ${y + h}H${240 - w}Z`, p.lin(0, y, 0, y + h, [0, '#f4f7f8'], [1, '#ffffff'])).l(`M${240 - u + 30 * (i % 3)} ${y + 6}h46M${240 + 20 - 26 * (i % 2)} ${y + 11}h34`, '#b7c2c8', 2, { o: 0.7 }); } }
  });
};
export const halvloer = teken('halvloer', (p) => vloer(p, false));

/** An empty room to look at: wall, skirting, oak boards, a window with a view, a radiator under it. */
export const legekamer = teken('legekamer', (p) => {
  p.p('M40 56H440V336H40Z', p.lin(40, 56, 440, 336, [0, '#fdf8ee'], [1, '#e8dcc6'])).p('M40 336H440L464 432H16Z', p.lin(0, 336, 0, 432, [0, '#b98a56'], [1, '#d9ae78']));
  p.in('M40 336H440L464 432H16Z', () => { let v = ''; for (let i = -6; i < 7; i++) v += `M${240 + i * 34} 336L${240 + i * 40} 432M${240 + i * 36} ${352 + ((i + 8) * 31) % 60}h36`; p.l(v, '#8a5e33', 2.2, { o: 0.75 }).p('M290 336H396L356 432H214Z', '#fff4d8', { o: 0.3 }); });
  p.p(blok(40, 324, 400, 13), p.lin(0, 324, 0, 337, [0, '#ffffff'], [1, '#cfc4b0'])).l('M40 337H440', '#7a5c38', 2.4, { o: 0.6 });
  p.p(blok(274, 84, 144, 152, 3), p.lin(274, 84, 418, 236, [0, '#ffffff'], [1, '#c4ced4'])); p.v(blok(288, 98, 116, 124), p.lin(0, 98, 0, 222, [0, '#7cc0ea'], [1, '#e6f5fc']), () => p.e(320, 128, 18, 6, '#ffffff').e(332, 122, 13, 7, '#ffffff').p('M330 222V176L366 158L404 178V222Z', '#c47a58').p('M324 180L366 154L410 180L404 186L366 164L330 186Z', '#59463c').p('M288 222V194C300 184 318 188 326 198V222Z', '#5f9f4c').p('M288 200L352 98H372L288 222Z', '#ffffff', { o: 0.3 })); p.l('M346 98V222', '#c4ced4', 10).l('M344 98V222', '#ffffff', 7).l('M289 222V99H403', '#7d929c', 2.6, { o: 0.7 }).p(blok(264, 234, 164, 12, 3), p.lin(0, 234, 0, 246, [0, '#ffffff'], [1, '#a9b7be']));
  p.p(blok(286, 262, 122, 60, 5), p.lin(0, 262, 0, 322, [0, '#ffffff'], [1, '#c4ced4'])); for (let i = 0; i < 9; i++) p.l(`M${298 + i * 12.4} 270V314`, '#9aa9b1', 4).l(`M${302 + i * 12.4} 270V314`, '#ffffff', 2.4); p.p(blok(276, 300, 12, 9, 3), '#7d8c95').l('M282 308V336', '#a9b7be', 5);
});

/** A motion detector on a wall: a white rounded housing, seen a little from the side, with its bulging ribbed lens. */
export const beweeglens = teken('beweeglens', (p) => {
  p.p('M40 40H60V424H40Z', p.lin(40, 0, 60, 0, [0, '#c4ced4'], [1, '#7d8c95'])).p('M60 64H74V152H60Z', p.lin(0, 64, 0, 152, [0, '#eef2f4'], [1, '#8d9ba3']));
  p.p('M74 50H138C166 50 180 66 180 92V146C180 172 164 188 138 188H74Z', p.lin(74, 50, 180, 188, [0, '#ffffff'], [0.55, '#e3e9ec'], [1, '#98a6ae'])).p('M74 50H138C166 50 180 66 180 92C170 72 160 64 134 64H74Z', '#ffffff').l('M76 186H138C160 186 176 172 178 150', '#7d8c95', 3, { o: 0.7 });
  const d = 'M96 112C96 98 172 98 176 116C182 136 172 172 150 176C122 178 94 166 96 112Z';
  p.v(d, p.rad(130, 122, 66, 66, [0, '#ffffff'], [0.6, '#e6ecee'], [1, '#aab7be']), () => { p.l('M112 98C106 124 112 152 122 180M130 98C126 124 130 152 138 180M148 98C148 124 150 152 154 180M164 98C168 124 166 150 164 176M92 124C120 130 156 130 184 124M92 146C120 154 156 154 184 144', '#93a3ac', 2, { o: 0.75 }); }).p(d, 'none', { stroke: '#8d9ba3', sw: 3 });
  p.e(88, 160, 8, 8, '#39444c').e(87, 158, 3, 3, '#8d9ba3');
});
/** Its red light. */
export const beweeglicht = teken('beweeglicht', (p) => p.gloed(88, 160, 24, 24, '#ff4a36', 0.7).e(88, 160, 8, 8, '#ff3b28').e(86, 157, 3, 3, '#ffd9d2'));

/** The rack behind two who walk: blue uprights, orange beams, boxes; pale, because it is behind them. */
export const rekachter = teken('rekachter', (p) => {
  p.g(undefined, () => {
    for (const y of [150, 268, 386]) { for (let i = 0; i < 6; i++) { const [x, w, h] = [42 + i * 69, 52 + ((i * 7 + y) % 3) * 4, 58 + ((i * 5 + y) % 4) * 8]; if ((i + y) % 7 === 3) continue; p.p(blok(x, y - h, w, h, 2), p.lin(x, y - h, x + w, y, [0, '#e4c196'], [1, '#b98d5c'])).p(blok(x + w / 2 - 6, y - h, 12, 20), '#f0ddba').l(`M${x + 1} ${y - h + 2}H${x + w - 2}`, '#f6e2c2', 2.4); } p.p(blok(30, y, 420, 13, 2), p.lin(0, y, 0, y + 13, [0, '#f59a4a'], [1, '#c05f14'])).l(`M34 ${y + 3}H446`, '#ffc48c', 2.4); }
    for (const x of [24, 232, 440]) { p.p(blok(x, 50, 18, 372, 2), p.lin(x, 0, x + 18, 0, [0, '#4f8cc4'], [0.5, '#2f69a0'], [1, '#1d4670'])); for (let y = 62; y < 414; y += 20) p.e(x + 8, y, 2.4, 3.4, '#14304c'); p.p(blok(x - 5, 416, 28, 8, 2), '#1d4670'); }
  }, 0.45);
});

/** A switch cabinet from the front, its door swung open to the left: rails with breakers, terminals, wires; a red lamp. */
export const schakelkast = teken('schakelkast', (p) => {
  p.grond(150, 418, 140, 14, 0.4).p('M264 84L280 74V404L264 416Z', '#39444c').p('M60 84L78 74H280L264 84Z', '#c4ced4').p(blok(60, 84, 204, 332, 4), p.lin(60, 84, 264, 416, [0, '#a4b1b8'], [0.5, '#7f8e97'], [1, '#5b6971'])).l('M62 86H262', '#e6ecee', 3);
  p.v(blok(84, 128, 156, 240, 3), p.lin(84, 128, 240, 368, [0, '#c9d2d6'], [1, '#97a4ab']), () => {
    p.p(blok(84, 128, 156, 14), '#000000', { o: 0.3 }).p(blok(84, 128, 12, 240), '#000000', { o: 0.22 });
    for (const y of [160, 226]) { p.p(blok(100, y + 14, 130, 10), '#7d8c95'); for (let i = 0; i < 6; i++) { const x = 104 + i * 20; p.p(blok(x, y, 18, 40, 2), p.lin(x, 0, x + 18, 0, [0, '#ffffff'], [1, '#c4ced4'])).p(blok(x + 5, y + 12, 8, 15, 1), i === 2 && y > 200 ? '#c9372c' : '#20282e'); } }
    p.p(blok(100, 296, 128, 20, 2), '#4f8f5a'); for (let i = 0; i < 9; i++) p.e(108 + i * 14, 306, 4, 4, '#dfe6e9').l(`M${106 + i * 14} 308L${110 + i * 14} 304`, '#39444c', 1.8);
    for (const [i, c] of [[0, '#c9372c'], [1, '#2f69a0'], [2, '#3a2a1c'], [3, '#d6a020'], [4, '#2f69a0'], [5, '#2d8a4a']] as const) { const x = 113 + i * 20; p.l(`M${x} 266C${x} 284 ${100 + i * 22} 280 ${108 + i * 22} 298M${108 + i * 22} 314C${106 + i * 22} 340 ${170 - i * 5} 336 ${160 + i * 4} 372`, c, 4).l(`M${x} 200V226`, c, 4); }
  }).p(blok(84, 128, 156, 240, 3), 'none', { stroke: '#48555d', sw: 4 });
  p.p('M84 128L24 150V392L84 368Z', p.lin(24, 0, 84, 0, [0, '#5b6971'], [1, '#aab6bd'])).p('M76 142L32 158V378L76 360Z', p.lin(32, 0, 76, 0, [0, '#76848c'], [1, '#c4ced4'])).p('M24 150L18 148V394L24 392Z', '#39444c').p(blok(38, 262, 9, 26, 3), '#20282e').p('M50 188L68 226L46 232Z', '#f2b632').l('M58 200L56 214', '#20282e', 3.4);
  p.e(228, 106, 13, 13, '#39444c').e(228, 105, 10, 10, p.rad(224, 101, 13, 13, [0, '#ffc08a'], [1, '#d9540e']));
});

/** A screwdriver that lies to the right of (0, 240): handle at x 0 to 46, blade to 100. */
export const draaier = teken('draaier', (p) => p.p('M44 235H92L100 237V243L92 245H44Z', p.lin(0, 235, 0, 245, [0, '#ffffff'], [1, '#66747c'])).p('M-8 230C-2 226 30 226 40 230L48 234V246L40 250C30 254 -2 254 -8 250C-13 246 -13 234 -8 230Z', p.lin(0, 227, 0, 253, [0, '#ff9484'], [0.4, '#cf3d30'], [1, '#7e1c15'])).l('M-4 235H34M-4 244H34', '#7e1c15', 2.6));

/** The vacuum tube lifter. Three parts: the rail with its trolley; the ribbed hose; the head with its handle, pad and plate. */
export const liftrail = teken('liftrail', (p) => {
  p.p('M40 48L62 26H318L296 48Z', p.lin(40, 0, 318, 0, [0, '#e6ecee'], [1, '#a4b1b8'])).p('M296 48L318 26V54L296 76Z', '#39444c').p(blok(40, 48, 256, 28, 2), p.lin(0, 48, 0, 76, [0, '#93a3ac'], [0.4, '#5f6d76'], [1, '#39444c'])).l('M42 62H294', '#262f35', 4);
  p.p(blok(136, 72, 96, 20, 6), p.lin(0, 72, 0, 92, [0, '#f2b632'], [1, '#b67c0a'])).e(154, 78, 9, 9, '#39444c').e(214, 78, 9, 9, '#39444c').e(154, 78, 3.4, 3.4, '#c4ced4').e(214, 78, 3.4, 3.4, '#c4ced4');
});
export const zuigslang = teken('zuigslang', (p) => { p.p(blok(150, 88, 68, 186, 8), p.lin(150, 0, 218, 0, [0, '#8d9ba3'], [0.3, '#ffffff'], [0.6, '#c4ced4'], [1, '#66747c'])); for (let i = 0; i < 17; i++) { const y = 96 + i * 10.6; p.p(`M146 ${y}C164 ${y + 6} 204 ${y + 6} 222 ${y}C224 ${y + 3} 224 ${y + 5} 222 ${y + 7}C204 ${y + 13} 164 ${y + 13} 146 ${y + 7}C144 ${y + 5} 144 ${y + 3} 146 ${y}Z`, p.lin(146, 0, 222, 0, [0, '#a4b1b8'], [0.3, '#ffffff'], [0.65, '#c9d3d8'], [1, '#76848c'])); } });
export const zuigkop = teken('zuigkop', (p) => {
  // The cardboard box that hangs under it
  p.p('M48 318L88 272H336L300 318Z', p.lin(60, 272, 300, 318, [0, '#e8bd86'], [1, '#cf9c60'])).p('M300 318L336 272V356L300 406Z', p.lin(300, 0, 336, 0, [0, '#a8743a'], [1, '#7d5226'])).p(blok(48, 318, 252, 88), p.lin(48, 318, 300, 406, [0, '#dcab70'], [1, '#bd8748']));
  p.p('M166 318L194 272H212L186 318V350H166Z', '#ead7b4', { o: 0.85 }).l('M48 318H300', '#f6dcb4', 3).p(blok(66, 356, 56, 34, 2), '#ffffff').l('M74 366H112M74 374H104M74 382H110', '#59656c', 3);
  p.e(184, 302, 84, 17, '#0d1215', { o: 0.5, t: 'translate(3 4)' }).p('M102 296C102 280 266 280 266 296L272 302C272 318 96 318 96 302Z', p.lin(96, 0, 272, 0, [0, '#39444c'], [0.3, '#59656d'], [1, '#12181c'])).l('M106 294C120 284 180 282 214 284', '#8d9ba3', 3);
  p.p('M140 246H228L244 284H124Z', p.lin(124, 0, 244, 0, [0, '#59656d'], [0.3, '#a4b1b8'], [1, '#2d373e'])).p(blok(134, 230, 100, 20, 7), p.lin(134, 0, 234, 0, [0, '#76848c'], [0.3, '#eef2f4'], [1, '#48555d']));
  p.l('M228 262H276C286 262 290 256 290 246V206', '#20282e', 19).l('M228 260H274C284 260 288 254 288 246V206', '#6d7b83', 11).l('M230 257H272', '#c4ced4', 3).p(blok(270, 142, 38, 72, 13), p.lin(270, 0, 308, 0, [0, '#ffb37a'], [0.35, '#f07a1e'], [1, '#9c4308'])).l('M278 156V200', '#ffd9b8', 4).p(blok(280, 132, 18, 12, 4), '#c9372c');
});

/** A door post with height marks on it, the wall beside it. */
export const meetpost = teken('meetpost', (p) => {
  p.p('M288 36H380V424H288Z', p.lin(288, 0, 380, 0, [0, '#d8e4de'], [1, '#f2f6f2'])).p(blok(240, 36, 48, 388, 2), p.lin(240, 0, 288, 0, [0, '#ffffff'], [0.6, '#eef2f2'], [1, '#c4ced0'])).l('M250 38V422M278 38V422', '#aab7ba', 2.6).p(blok(288, 398, 92, 26), p.lin(0, 398, 0, 424, [0, '#ffffff'], [1, '#c4ced0']));
  p.l('M242 328H284M242 264H282M242 200H286', '#39444c', 5).l('M160 128H288', '#8f1f17', 9, { o: 0.4, t: 'translate(0 3)' }).l('M160 128H288', '#d8402f', 8);
});

/** A temp agency as a little shop: an orange awning, a window with job cards, a glass door. */
export const uitzendwinkel = teken('uitzendwinkel', (p) => {
  p.p('M172 312L188 304V408L172 418Z', '#a08a6c').p(blok(44, 300, 128, 118, 2), p.lin(44, 300, 172, 418, [0, '#fbf4e6'], [1, '#d9c8aa'])).p(blok(44, 406, 128, 12), '#8d7a60');
  p.p(blok(54, 330, 70, 60, 2), '#39444c').p(blok(58, 334, 62, 52), p.lin(58, 334, 120, 386, [0, '#e8f5fb'], [1, '#9cc4d6'])); for (const [x, y, c] of [[63, 340, '#f2b632'], [83, 340, '#e8792a'], [103, 340, '#2f8fd0'], [63, 363, '#2d8a4a'], [83, 363, '#f2b632'], [103, 363, '#c9372c']] as const) p.p(blok(x, y, 14, 18, 1), '#ffffff').p(blok(x, y, 14, 7, 1), c).l(`M${x + 3} ${y + 12}H${x + 11}`, '#8d9ba3', 1.8);
  p.p(blok(132, 332, 32, 78, 2), '#39444c').p(blok(136, 336, 24, 74), p.lin(136, 336, 160, 410, [0, '#d8ecf4'], [1, '#6f9db2'])).l('M157 366V382', '#ffffff', 3);
  p.p('M50 286H166L182 322H34Z', '#c45f14'); for (let i = 0; i < 7; i++) if (i % 2 === 0) p.p(`M${50 + i * 16.6} 286H${66.6 + i * 16.6}L${55.1 + i * 21.1} 322H${34 + i * 21.1}Z`, '#fff6ea'); p.p('M34 322H182V328H34Z', '#8f420a').p('M50 286H166L170 296H46Z', '#ffffff', { o: 0.25 });
});

/** A valve pipe on a foot with a big six-sided nut, for a spanner at (266, 218). */
export const pijpmoer = teken('pijpmoer', (p) => {
  p.p('M206 410C208 398 324 398 326 410V422H206Z', p.lin(0, 398, 0, 422, [0, '#a4b1b8'], [1, '#48555d'])).e(224, 408, 6, 3, '#39444c').e(308, 408, 6, 3, '#39444c').p(blok(249, 62, 34, 344, 3), p.lin(249, 0, 283, 0, [0, '#8d9ba3'], [0.3, '#ffffff'], [0.55, '#b4c0c6'], [1, '#5f6d76'])).e(266, 62, 17, 5, '#48555d');
  for (const y of [150, 270]) p.p(blok(242, y, 48, 14, 3), p.lin(242, 0, 290, 0, [0, '#7d8c95'], [0.3, '#ffffff'], [1, '#48555d']));
  p.p('M240 200L254 188H279L292 200V236L279 248H254L240 236Z', p.lin(240, 0, 292, 0, [0, '#d99a2c'], [0.3, '#ffe39a'], [0.5, '#e0a63a'], [1, '#8a5a10'])).l('M254 190V246M279 190V246', '#8a5a10', 2.6);
});
/** An open spanner whose jaws hold that nut from the left; its handle starts at x 164. */
export const pijpsleutel = teken('pijpsleutel', (p) => {
  const d = 'M166 217C160 222 162 236 170 238L224 232C232 250 252 264 284 260L306 244L298 238L290 242H240V196H290L300 200L306 192L284 176C252 174 230 186 224 208Z';
  p.p(d, '#1b2329', { o: 0.45, t: 'translate(3 5)' }).p(d, p.lin(230, 180, 246, 262, [0, '#ffffff'], [0.5, '#b4c0c6'], [1, '#66747c'])).l('M176 230L222 225', '#7d8c95', 4).l('M226 208C234 190 252 180 282 180', '#ffffff', 3);
});

/** A slatted concrete stable floor in depth, wet, with a smear where the scraper went. */
export const roostervloer = teken('roostervloer', (p) => {
  const d = 'M44 392H440L464 432H16Z'; p.v(d, p.lin(0, 392, 0, 432, [0, '#a9b0ae'], [1, '#c9cfcc']), () => { for (let i = 0; i < 13; i++) p.p(`M${246 + i * 17} 392h7l${4 + i * 0.6} 40h-9Z`, '#262d30'); p.p('M80 414C140 402 210 404 262 412C210 422 130 426 80 414Z', '#5c3d1e', { o: 0.55 }).l('M96 412C150 406 200 407 244 412', '#8a6238', 3, { o: 0.8 }); }).p('M16 432H464V437H16Z', '#6d7674');
});

/** A stopped belt with its end drums and legs, from the front corner; the signal tower beside it, red lit. */
export const stilleband = teken('stilleband', (p) => {
  p.p(blok(66, 368, 18, 52), p.lin(66, 0, 84, 0, [0, '#dfe6e9'], [1, '#66747c'])).p(blok(272, 368, 18, 52), p.lin(272, 0, 290, 0, [0, '#dfe6e9'], [1, '#66747c'])).p(blok(58, 416, 34, 7, 2), '#48555d').p(blok(264, 416, 34, 7, 2), '#48555d').p(blok(76, 392, 206, 9), '#8d9ba3');
  p.p('M52 322L76 300H330L312 322Z', p.lin(0, 300, 0, 322, [0, '#39444c'], [1, '#59656d'])).p('M312 322L330 300C340 304 340 336 330 342L312 372Z', '#12181c').p('M54 322H312C338 324 338 370 312 372H54C28 370 28 324 54 322Z', p.lin(0, 322, 0, 372, [0, '#48555d'], [0.5, '#262f35'], [1, '#12181c'])).p(blok(62, 332, 242, 30, 3), p.lin(0, 332, 0, 362, [0, '#eef2f4'], [0.5, '#a4b1b8'], [1, '#76848c']));
  for (const x of [54, 312]) p.e(x, 347, 17, 17, p.lin(x - 17, 330, x + 17, 364, [0, '#ffffff'], [0.5, '#a4b1b8'], [1, '#48555d'])).e(x, 347, 6, 6, '#39444c'); for (const x of [96, 150, 204, 258]) p.e(x, 347, 4, 4, '#48555d'); p.p('M170 338L190 347L170 356Z', '#66747c');
  p.p(blok(54, 144, 11, 160), p.lin(54, 0, 65, 0, [0, '#ffffff'], [1, '#66747c'])).gloed(60, 76, 62, 58, '#ff4a36', 0.5); const s = (y: number, c: string) => p.p(blok(38, y, 44, 32, 3), p.lin(38, 0, 82, 0, [0, tint(c, 0.1)], [0.3, tint(c, 0.6)], [0.55, c], [1, tint(c, -0.4)])).l(`M38 ${y + 32}H82`, '#262f35', 4);
  p.p('M40 60C42 48 78 48 80 60Z', '#39444c'); s(60, '#ff4030'); s(94, '#8a7440'); s(128, '#3f6f50'); p.p(blok(42, 160, 36, 10, 2), '#39444c');
});

/** One print of a work shoe on the floor, going right: the sole's treads and its heel. Round (0, 0) in the box of 480. */
const zool = (p: Teken, x: number, y: number, o: number) => p.g(`translate(${x} ${y})`, () => p.p('M-6 -5C4 -9 22 -7 25 0C22 6 4 8 -6 5C-9 3 -9 -3 -6 -5ZM-22 -5H-12V5H-22C-27 3 -27 -3 -22 -5Z', '#76848c').l('M-2 -4L1 5M6 -5L9 6M14 -5L17 4M-18 -4V4', '#c4ced4', 2.2), o);
/** Two prints one after the other, the left foot further back: the left one round (6, 107) in the box of 120. */
export const voetspoor = teken('voetspoor', (p) => { zool(p, 26, 438, 0.6); zool(p, 62, 426, 0.85); });

/** A way out: a dark frame, evening light outside, a path with grass, the wooden door turned into the hall. */
export const buitendeur = teken('buitendeur', (p) => {
  p.p(blok(32, 56, 208, 368, 3), p.lin(32, 0, 240, 0, [0, '#6d7b83'], [0.15, '#48555d'], [1, '#262f35'])).l('M35 59H236', '#a4b1b8', 3);
  p.v(blok(56, 80, 160, 344), p.lin(0, 80, 0, 352, [0, '#8cc8ea'], [0.6, '#dff0f6'], [1, '#fdf0d8']), () => p.e(96, 130, 26, 8, '#ffffff', { o: 0.85 }).e(114, 122, 18, 9, '#ffffff', { o: 0.85 }).p('M56 330C80 304 100 316 116 308C140 296 160 312 180 304C196 298 210 306 216 312V360H56Z', p.lin(0, 300, 0, 350, [0, '#7fb56a'], [1, '#4d8a46'])).p('M56 348H216V424H56Z', p.lin(0, 348, 0, 424, [0, '#8cc65a'], [1, '#4d9038'])).p('M118 348H160L206 424H68Z', p.lin(0, 348, 0, 424, [0, '#c9c4b8'], [1, '#e6e1d4'])).l('M114 362H168M106 378H178M94 398H190M139 348V362M128 362V378M152 362L156 378M116 378L112 398M144 378V398M174 378L182 398', '#a39d8e', 2)).l('M58 424V82H214', '#12181c', 4, { o: 0.55 });
  p.p('M216 80L268 100V414L216 424Z', p.lin(216, 0, 268, 0, [0, '#7a4f28'], [1, '#c08a50'])).p('M226 100L258 112V230L226 234Z', p.lin(226, 100, 258, 230, [0, '#6a431f'], [1, '#a87440'])).p('M226 254L258 250V390L226 400Z', p.lin(226, 254, 258, 390, [0, '#6a431f'], [1, '#a87440'])).p('M268 100L274 102V412L268 414Z', '#4e3015').e(262, 262, 5, 7, '#e8c04a').e(261, 260, 2, 3, '#fff3c4');
});

/** Black and yellow warning tape stuck on the floor, going back. */
export const vloertape = teken('vloertape', (p) => {
  const d = 'M196 432L252 292H284L240 432Z'; p.p(d, '#8a5a10', { t: 'translate(3 2)' }).v(d, p.lin(196, 0, 284, 0, [0, '#ffd34d'], [1, '#e0a010']), () => { for (const [y, h] of [[300, 15], [330, 18], [364, 21], [402, 25]]) p.p(`M180 ${y + h + 14}L300 ${y - 6}V${y + h - 12}L180 ${y + h * 2 + 6}Z`, '#20282e'); p.p('M196 432L252 292H258L206 432Z', '#ffffff', { o: 0.35 }); });
});

/** A care bed from the side: steel frame on a lift, wheels, wooden ends, a mattress (its top at y 280) and a pillow. */
export const zorgbed = teken('zorgbed', (p) => {
  p.grond(240, 424, 210, 14, 0.4).l('M150 392L306 352M306 392L150 352', '#66747c', 11).l('M150 390L306 350M306 390L150 350', '#c4ced4', 4).p(blok(70, 388, 320, 11, 3), p.lin(0, 388, 0, 399, [0, '#eef2f4'], [1, '#66747c']));
  for (const x of [92, 368]) p.p(`M${x - 6} 396H${x + 6}V408H${x - 6}Z`, '#48555d').e(x, 413, 15, 15, '#20282e').e(x, 413, 8, 8, '#a4b1b8').e(x, 413, 3, 3, '#39444c');
  p.p(blok(44, 338, 392, 18, 4), p.lin(0, 338, 0, 356, [0, '#ffffff'], [0.4, '#aab6bd'], [1, '#5f6d76']));
  const hout = (x: number, y: number, h: number) => p.p(blok(x, y, 18, h, 6), p.lin(x, 0, x + 18, 0, [0, '#d9ab74'], [0.4, '#b9824a'], [1, '#7a4f28'])).l(`M${x + 5} ${y + 8}V${y + h - 8}`, '#f2d3a4', 2.6, { o: 0.7 });
  hout(30, 176, 192); hout(438, 226, 142);
  p.p('M50 286C50 280 56 278 62 278H424C432 278 436 282 436 288V332C436 338 432 340 424 340H62C54 340 50 338 50 332Z', p.lin(0, 278, 0, 340, [0, '#ffffff'], [0.3, '#e9eef0'], [1, '#aab7be'])).l('M52 298C160 302 320 302 434 298', '#98a6ae', 2.4, { o: 0.8 });
  p.p('M62 276C52 262 54 238 70 232C96 226 140 228 160 236C174 244 172 268 164 278C130 284 90 284 62 276Z', p.lin(60, 230, 160, 282, [0, '#ffffff'], [0.6, '#eef2f4'], [1, '#b7c4cb'])).l('M78 244C92 238 116 238 134 242M140 262C150 258 158 254 162 248', '#b7c4cb', 3);
});

/** The slippery sheet on the mattress: blue, shiny, with soft folds; its front edge comes over the side. */
export const glijdoek = teken('glijdoek', (p) => {
  const d = 'M104 268C200 262 340 262 428 268C434 282 436 296 438 310C400 318 380 306 344 314C300 322 270 308 226 316C186 322 150 308 94 314C94 298 98 282 104 268Z';
  p.p(d, '#123e63', { o: 0.35, t: 'translate(0 6)' }).v(d, p.lin(0, 262, 0, 318, [0, '#8fd0f2'], [0.4, '#4aa6dc'], [1, '#1f6fa8']), () => { p.l('M150 262C142 280 146 300 138 318M232 262C244 280 226 298 236 318M318 262C308 282 326 298 316 318M390 262C400 282 390 300 398 318', '#175a8c', 5, { o: 0.4 }).l('M160 264C152 282 156 298 150 312M244 264C254 280 238 298 248 312M330 264C320 282 336 296 328 312M402 264C410 282 402 300 410 310', '#e4f6ff', 4, { o: 0.75 }); }).l('M96 310C150 304 186 318 226 312C270 304 300 318 344 310C380 302 400 314 436 306', '#d3eefc', 3.4);
});
/** The blanket over his legs, with a white turned-over edge. */
export const beendeken = teken('beendeken', (p) => {
  const d = 'M282 264C280 238 284 210 304 202C330 196 352 206 380 202C408 196 440 200 446 222C450 240 446 256 446 266C400 270 330 270 282 264Z';
  p.v(d, p.lin(290, 200, 440, 268, [0, '#a4c8e8'], [0.5, '#6d9fca'], [1, '#3c6c98']), () => p.l('M346 206C338 226 344 246 336 268M398 200C404 224 392 244 400 268M424 200C434 224 426 246 432 266', '#2f5a84', 6, { o: 0.4 }).l('M354 208C346 226 352 246 346 264M408 204C414 224 402 244 410 264', '#dcebf8', 3.4, { o: 0.7 })).p('M282 264C280 238 284 210 304 202C312 200 320 200 326 201C312 218 314 244 316 267C304 267 292 266 282 264Z', p.lin(282, 0, 326, 0, [0, '#ffffff'], [1, '#d3dce0']));
});

/** Sick into a bucket: a ragged stream from the mouth at (222, 226) with drops, down to y 318. */
export const overgeefsel = teken('overgeefsel', (p) => {
  p.p('M222 222C238 220 254 226 266 240C280 256 288 276 294 296C298 306 298 314 296 320H262C264 308 258 300 260 288C256 276 248 270 246 258C238 248 230 242 220 238Z', p.lin(230, 230, 290, 300, [0, '#dcd08a'], [0.5, '#c2b05c'], [1, '#94823a']));
  p.l('M228 228C246 230 262 248 270 268C276 284 282 300 284 316', '#f4ecc0', 4.4, { o: 0.8 }).l('M238 240C250 254 258 272 266 294C268 302 270 310 270 318', '#8a7630', 3, { o: 0.55 });
  p.e(248, 286, 4, 5.4, '#c2b05c').e(302, 282, 3.4, 4.6, '#c2b05c').e(240, 268, 2.6, 3.4, '#d8ca84');
});
