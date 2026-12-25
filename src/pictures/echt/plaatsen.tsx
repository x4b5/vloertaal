import { metselwerk, kopwand } from './steen';
import { blok, teken, tint } from './teken';

/** Places seen a little from above and small scenes round a hand, in "Echt licht". */

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;

/** A graze on a forearm: broken skin, dark in the middle, the red round it, a drop that ran down. Middle at (200, 266). */
export const schaafwond = teken('plaats-wond', (p) => {
  p.gloed(200, 266, 96, 46, '#d6402e', 0.55);
  p.p('M146 268C150 250 168 248 182 242C202 236 222 242 240 250C256 256 262 268 250 276C240 288 218 288 200 290C178 294 150 286 146 268Z', p.rad(198, 266, 70, 36, [0, '#8f120a'], [0.6, '#b8281a'], [1, '#d65a48']));
  p.p('M166 268C172 256 194 254 212 258C228 260 236 266 226 272C212 280 188 280 174 276Z', '#5e0905');
  for (let i = 0; i < 22; i++) { const x = 156 + los(i, 88); const y = 250 + los(i + 9, 32); p.l(`M${x} ${y}l${10 + los(i + 3, 16)} ${los(i, 5) - 2}`, ['#6d0c06', '#e88474', '#8f120a'][i % 3], 1.6 + los(i, 1.6), { o: 0.75 }); }
  p.l('M176 256C190 250 208 250 222 254', '#ffd3ca', 3, { o: 0.7 });
  p.p('M212 284C214 296 208 306 211 318C214 328 220 334 218 342C214 348 206 344 206 336C206 324 202 312 206 300C208 294 208 290 206 286Z', p.lin(204, 0, 220, 0, [0, '#cf2f1f'], [1, '#7d0f09'])).e(212, 334, 1.8, 4, '#ffc4ba');
});

/** A red and white barrier plank on two feet, seen at an angle: nobody goes on here. */
export const afzethek = teken('plaats-hek', (p) => {
  p.grond(256, 408, 52, 11, 0.5);
  for (const [x, y] of [[236, 398], [276, 414]]) p.p(`M${x - 22} ${y}L${x + 20} ${y - 8}L${x + 24} ${y}L${x - 18} ${y + 9}Z`, '#39434a').p(`M${x - 5} 92H${x + 5}V${y}H${x - 5}Z`, p.lin(x - 5, 0, x + 5, 0, [0, '#e6ebee'], [1, '#76838b']));
  for (const y of [100, 210]) {
    p.v(`M222 ${y}L292 ${y + 26}V${y + 86}L222 ${y + 56}Z`, '#ffffff', () => { for (let i = -1; i < 4; i++) p.p(`M${214 + i * 34} ${y + 90}L${242 + i * 34} ${y - 6}H${259 + i * 34}L${231 + i * 34} ${y + 90}Z`, '#cf3b2a'); p.p(`M222 ${y}L292 ${y + 26}V${y + 86}L222 ${y + 56}Z`, p.lin(222, 0, 292, 0, [0, '#ffffff', 0.25], [1, '#1b1a2a', 0.3])); });
    p.p(`M292 ${y + 26}L300 ${y + 23}V${y + 82}L292 ${y + 86}Z`, '#8f9ba2').p(`M222 ${y}L230 ${y - 3}L300 ${y + 23}L292 ${y + 26}Z`, '#e6ebee');
  }
  p.p(blok(243, 74, 14, 22, 4), '#39434a').e(250, 70, 17, 17, '#a35606').e(250, 68, 16, 16, p.rad(244, 62, 22, 22, [0, '#fff0b0'], [0.5, '#ffb02e'], [1, '#c26a05']));
});

/** The pavement along a street, seen a little from above: grey slabs, the kerb, asphalt with its line. Walk at y 310. */
export const stoep = teken('plaats-stoep', (p) => {
  p.p('M16 250H464V342H16Z', '#8f8a80');
  const rij = [[250, 24], [274, 29], [303, 36]] as const;
  rij.forEach(([y, h], r) => { const w = 52 + r * 8; for (let i = -1; i < 9; i++) { const x = 16 + i * w + (r % 2 ? w / 2 : 0); const [a, b] = [Math.max(16, x + 1.5), Math.min(464, x + w - 1.5)]; if (b <= a) continue; const c = tint('#b9b4a9', los(r * 9 + i + 4, 0.26) - 0.13); p.p(`M${a} ${y + 1.5}H${b}V${y + h - 1.5}H${a}Z`, c).l(`M${a + 1} ${y + 2.5}H${b - 1}`, '#e6e2d8', 1.6, { o: 0.7 }); for (let k = 0; k < 7; k++) p.e(a + los(i * 7 + k + r, b - a), y + 4 + los(k + i, h - 8), 1.6, 1, k % 2 ? '#7d786e' : '#d9d5ca', { o: 0.7 }); } });
  p.p('M16 339H464V356H16Z', p.lin(0, 339, 0, 356, [0, '#dedbd3'], [1, '#c3bfb5'])).p('M16 356H464V378H16Z', p.lin(0, 356, 0, 378, [0, '#8f8b82'], [1, '#6a675f']));
  for (let i = 0; i < 5; i++) p.l(`M${64 + i * 92} 340V377`, '#5b5850', 2.4, { o: 0.7 });
  p.p('M16 378H464V452H16Z', p.lin(0, 378, 0, 452, [0, '#2f373d'], [0.3, '#4a5359'], [1, '#3a4248']));
  for (let i = 0; i < 160; i++) p.e(16 + los(i, 448), 382 + los(i + 60, 68), 1.5, 1.1, i % 3 ? '#6b757c' : '#1f262b', { o: 0.7 });
  for (let i = 0; i < 4; i++) p.p(`M${34 + i * 116} 412H${100 + i * 116}L${98 + i * 116} 421H${30 + i * 116}Z`, '#f4f2ea', { o: 0.92 });
  p.l('M88 380C92 384 120 384 124 380', '#14191c', 2).p(blok(300, 379, 52, 9, 1), '#14191c').l('M308 381V387M316 381V387M324 381V387M332 381V387M340 381V387', '#6b757c', 2.4);
});

/** A station platform in perspective: a yellow train in the distance, the platform with its safety line, the roof and a sign. Stand at about (300, 400). */
export const perron = teken('plaats-perron', (p) => {
  const [vx, vy] = [96, 214];
  p.v(blok(12, 30, 456, 420, 8), p.lin(0, 30, 0, 260, [0, '#a9d3ee'], [1, '#e9f3f6']), () => {
    p.e(60, 220, 120, 26, '#7a9c68').e(180, 224, 70, 18, '#5f8653');
    // Ballast, sleepers and the rails
    p.p(`M${vx - 14} ${vy}L${vx + 12} ${vy}L230 460H-160V340Z`, p.lin(0, 214, 0, 450, [0, '#a59c8d'], [1, '#756c5f']));
    for (let i = 0; i < 12; i++) { const t = (i / 12) ** 2.1; const y = vy + 4 + t * 250; const b = 10 + t * 170; p.p(`M${vx - 6 - b - t * 76} ${y}H${vx + 2 + b * 0.62 - t * 34}V${y + 3 + t * 13}H${vx - 6 - b - t * 76}Z`, '#5a4636'); }
    for (const [a, b] of [[-150, -138], [118, 132]]) p.p(`M${vx - 3} ${vy}L${vx - 1} ${vy}L${b} 470H${a}Z`, p.lin(0, 214, 0, 460, [0, '#cfd7db'], [1, '#6b767e']));
    // The train that comes in
    p.p('M58 158Q60 146 72 145H104Q116 146 118 158L120 214Q120 220 114 220H62Q56 220 56 214Z', p.lin(56, 0, 120, 0, [0, '#ffd44a'], [0.6, '#f2b50f'], [1, '#b87f04'])).p('M64 160Q65 152 72 152H104Q111 152 112 160L113 180H63Z', p.lin(64, 152, 112, 180, [0, '#6f8fa6'], [0.5, '#22323e'], [1, '#101a22'])).p('M56 200H120V214Q120 220 114 220H62Q56 220 56 214Z', '#1d3a78').e(67, 192, 5, 4, '#fffbe0').e(109, 192, 5, 4, '#fffbe0').gloed(67, 192, 14, 11, '#fff3b0', 0.8).gloed(109, 192, 14, 11, '#fff3b0', 0.8);
    // The platform: its top and its edge down to the track
    p.p(`M${vx + 24} ${vy + 4}L480 270V460H236Z`, p.lin(120, 214, 440, 460, [0, '#c9c4b9'], [1, '#aaa498']));
    p.p(`M${vx + 20} ${vy + 4}L${vx + 24} ${vy + 4}L236 460H202Z`, '#6a645a');
    p.v(`M${vx + 24} ${vy + 4}L480 270V460H236Z`, 'none', () => {
      for (let i = 1; i < 12; i++) p.l(`M${vx + 24} ${vy + 4}L${236 + i * 44} 460`, '#8c867a', 2, { o: 0.55 });
      for (const y of [232, 246, 266, 294, 334, 392]) p.l(`M100 ${y}H480`, '#8c867a', 1 + (y - 220) / 90, { o: 0.55 });
      p.p(`M${vx + 30} ${vy + 4}L${vx + 33} ${vy + 4}L292 460H262Z`, '#f6f3ea');
      for (let i = 0; i < 26; i++) { const t = ((i + 1) / 26) ** 2; p.e(vx + 37 + t * 210, vy + 6 + t * 242, 1 + t * 9, 0.7 + t * 4, '#f6f3ea', { o: 0.9 }); }
    });
    // The roof on its posts, going away
    p.p('M480 20H214L140 176L146 188L480 118Z', p.lin(200, 20, 300, 180, [0, '#56636c'], [1, '#2f3940'])).p('M146 188L480 118V138L148 194Z', '#8f9ba2').l('M150 180L480 100M176 128L480 66', '#76838b', 3, { o: 0.6 });
    for (const [x, y, b, o] of [[196, 236, 5, 178], [252, 258, 8, 166], [366, 306, 14, 142]]) p.p(`M${x} ${o}H${x + b}V${y}H${x}Z`, p.lin(x, 0, x + b, 0, [0, '#c3cdd3'], [0.4, '#7b8890'], [1, '#39434a'])).p(`M${x - b * 0.5} ${y - b * 0.5}H${x + b * 1.5}V${y + b * 0.3}H${x - b * 0.5}Z`, '#39434a');
    // The sign
    p.g('translate(-22 3)', () => { p.l('M286 154V176M340 142V176', '#39434a', 4).p(blok(270, 174, 88, 48, 3), '#14284f').p(blok(270, 172, 88, 48, 3), p.lin(270, 172, 358, 220, [0, '#2c56a8'], [1, '#173572']));
    p.p('M286 208V188Q286 180 294 180H308Q316 180 316 188V208ZM290 214L295 208H307L312 214Z', '#ffffff').p('M291 185H311V195H291Z', '#1f4590').e(293, 202, 2.6, 2.6, '#1f4590').e(309, 202, 2.6, 2.6, '#1f4590').p('M326 196H342V189L354 199L342 209V202H326Z', '#ffd44a'); });
  });
});
/** Her suitcase, its bottom right at (420, 408). */
export const rolkoffer = teken('plaats-koffer', (p) => {
  p.grond(396, 410, 34, 7, 0.45);
  p.l('M382 316V268Q382 262 388 262H404Q410 262 410 268V316', '#59656d', 5).e(374, 407, 6, 6, '#14191c').e(414, 407, 6, 6, '#14191c');
  p.p(blok(366, 310, 60, 94, 8), p.lin(366, 310, 426, 404, [0, '#4d86c4'], [0.5, '#25538f'], [1, '#12305a'])).l('M378 316V398M390 316V398M402 316V398M414 316V398', '#123058', 3, { o: 0.6 }).l('M375 316V398M387 316V398', '#9cc4e6', 1.6, { o: 0.6 }).p(blok(386, 306, 20, 7, 2), '#c3cdd3');
});

/** A flat roof with its edge seen close: gravel, the low rim, the brick front going down to the street. Stand at about (130, 214). */
export const dakrand = teken('plaats-dakrand', (p) => {
  p.p('M300 452H470V440L420 428H300Z', p.lin(300, 428, 470, 452, [0, '#9aa3a9'], [1, '#6b757c'])).p('M392 446L416 432H424L404 446Z', '#f4f2ea');
  metselwerk(p, 24, 232, 252, 212, { sl: 44, sh: 14, voeg: 3 });
  kopwand(p, 276, 232, 56, 212, 24, 14);
  for (const [x, y] of [[52, 268], [128, 268], [204, 268], [52, 356], [128, 356], [204, 356]]) { p.p(blok(x - 4, y - 4, 52, 66, 1), '#f4f2ea').p(blok(x, y, 44, 56, 1), p.lin(x, y, x + 44, y + 56, [0, '#cfe6f3'], [0.5, '#5d87a4'], [1, '#22384a'])).l(`M${x + 22} ${y}V${y + 56}`, '#f4f2ea', 3).p(blok(x - 7, y + 60, 58, 7, 1), '#c9c4b9').p(blok(x, y, 44, 6, 0), '#14232f', { o: 0.4 }); }
  // The roof, its gravel and the rim
  p.p('M24 222L82 172H336L276 222Z', '#8f897d');
  p.v('M24 222L82 172H336L276 222Z', '#a19b8e', () => { for (let i = 0; i < 260; i++) p.e(20 + los(i, 316), 172 + los(i + 70, 52), 2.4, 1.5, ['#c9c4b8', '#7d776b', '#b5afa2', '#5e594f'][i % 4]); });
  p.p('M18 220H282V238H18Z', p.lin(0, 220, 0, 238, [0, '#eef1f2'], [0.4, '#b4bfc5'], [1, '#76838b'])).p('M282 220L342 170V184L282 238Z', p.lin(282, 200, 342, 190, [0, '#76838b'], [1, '#59656d'])).p('M18 220L24 214L276 214L334 166L342 170L282 220Z', '#ffffff', { o: 0.75 });
  // The warning line painted along the edge
  for (let i = 0; i < 5; i++) p.p(`M${252 + i * 13} ${207 - i * 10.4}L${262 + i * 13} ${199 - i * 10.4}L${250 + i * 13} ${199 - i * 10.4}L${240 + i * 13} ${207 - i * 10.4}Z`, i % 2 ? '#1b2226' : '#ffc51f');
  // How deep it goes
  p.l('M364 190V418', '#cf3b2a', 5, { dash: '14 10' }).p('M364 432L352 406H376Z', '#cf3b2a').l('M350 178H378', '#cf3b2a', 5);
});

/** A bare lower leg with a support stocking half on: skin (its `licht` and `donker`), the woven stocking with its darker heel and toe, the turned band at y 208. */
export const steunbeen = teken('plaats-steunbeen', (p) => {
  const been = 'M164 -10H284C288 34 296 70 296 118C298 182 280 236 266 292C258 326 268 344 300 356C340 368 384 374 414 390C430 400 430 416 418 424C380 432 330 420 276 420C250 430 216 430 196 424C182 416 182 392 188 368C194 344 198 326 194 300C184 246 146 192 148 114C150 66 162 32 164 -10Z';
  p.grond(306, 432, 130, 11, 0.4);
  p.p(been, p.lin(150, 0, 296, 0, [0, '#a4694a'], [0.35, '#8c5538'], [0.75, '#6d3f28'], [1, '#4f2c1a']));
  p.l('M196 10C190 60 184 110 194 168', '#cf9a78', 9, { o: 0.35 });
  p.v('M130 206H320V440H440V440H130ZM130 206H470V440H130Z', 'none', () => {
    p.v(been, p.lin(150, 200, 300, 420, [0, '#f0d9b4'], [0.45, '#dcbb8c'], [1, '#a67f4f']), () => {
      for (let i = 0; i < 40; i++) p.l(`M130 ${214 + i * 5.6}C190 ${222 + i * 5.6} 250 ${222 + i * 5.6} 310 ${212 + i * 5.6}`, i % 2 ? '#8f6a3c' : '#fff3da', 1.4, { o: 0.4 });
      p.p('M186 372C200 366 226 376 232 396C236 412 226 426 212 432H178Z', '#a87c48', { o: 0.75 }).p('M372 372C384 386 386 412 374 432H440V372Z', '#a87c48', { o: 0.75 });
      p.l('M196 372C212 372 226 384 230 402M372 376C382 392 382 412 374 428', '#7a5527', 2, { dash: '4 4', o: 0.8 });
      p.gloed(286, 280, 26, 130, '#6b4a22', 0.45).l('M206 236C206 262 212 286 214 312', '#fff8e8', 8, { o: 0.5 });
      // Loose folds that still have to be smoothed out
      p.l('M168 246C196 258 240 258 274 244M184 282C206 292 240 292 262 282M192 322C210 334 236 336 258 328', '#8f6a3c', 5, { o: 0.45 }).l('M170 251C198 263 240 262 272 249M186 287C208 297 240 296 260 287', '#fff3da', 3, { o: 0.6 });
    });
  });
  p.p('M146 194C190 208 252 208 296 194C300 206 298 222 292 232C252 244 192 244 152 232C146 222 144 206 146 194Z', p.lin(146, 0, 296, 0, [0, '#ecd2a8'], [0.4, '#d9b683'], [1, '#93693a']));
  for (let i = 0; i < 22; i++) p.l(`M${152 + i * 6.6} ${199 + Math.sin((i / 21) * 3.14) * 7}V${230 + Math.sin((i / 21) * 3.14) * 9}`, '#8f6a3c', 1.8, { o: 0.55 });
});

/** A wall with rough fresh plaster above the straightedge and smooth plaster under it, and the straightedge with the plaster it pushes up. */
export const pleistermuur = teken('plaats-pleister', (p) => {
  p.v(blok(48, 44, 384, 400, 3), p.lin(48, 44, 432, 444, [0, '#f3ece0'], [1, '#d3c8b5']), () => {
    p.p('M48 44H432V236H48Z', '#c9bda9');
    for (let i = 0; i < 190; i++) { const [x, y, a] = [48 + los(i, 384), 48 + los(i + 90, 186), 10 + los(i + 7, 20)]; p.p(`M${x} ${y}q${a * 0.5} ${-a * 0.55} ${a} ${-a * 0.1}q${a * 0.2} ${a * 0.4} ${-a * 0.3} ${a * 0.5}q${-a * 0.5} ${a * 0.1} ${-a * 0.7} ${-a * 0.4}Z`, ['#e6dccb', '#b3a690', '#d6cab5', '#a39680'][i % 4], { o: 0.75 }); }
    for (let i = 0; i < 9; i++) p.l(`M${66 + i * 42} 268C${70 + i * 42} 320 ${62 + i * 42} 380 ${68 + i * 42} 444`, '#c1b49d', 1.6, { o: 0.5 });
    p.gloed(130, 330, 100, 90, '#ffffff', 0.5);
  });
  p.p('M432 44L444 38V438L432 444Z', '#a39680').p('M48 44L60 38H444L432 44Z', '#ffffff');
});
export const rei = teken('plaats-rei', (p) => {
  p.p('M70 206C96 188 120 200 150 190C190 178 226 194 262 184C300 176 332 192 366 184C392 180 408 192 418 206Z', p.lin(0, 180, 0, 206, [0, '#f0e7d8'], [1, '#b3a690'])).l('M92 196C130 190 180 190 220 190M260 190C310 186 350 190 390 194', '#ffffff', 3, { o: 0.7 });
  p.p('M34 262H424L440 252V262L424 276H34Z', '#4d3f2a', { o: 0.3 });
  p.p('M34 208L50 200H440L424 208Z', '#f7f9fa').p('M424 208L440 200V252L424 262Z', p.lin(0, 200, 0, 262, [0, '#a9b4ba'], [1, '#59656d']));
  p.p('M34 208H424V262H34Z', p.lin(0, 208, 0, 262, [0, '#ffffff'], [0.18, '#c9d2d7'], [0.5, '#e6ebee'], [0.55, '#a3afb6'], [1, '#7b8890']));
  p.l('M34 236H424', '#6b767e', 2.4).l('M34 239H424', '#ffffff', 1.6, { o: 0.8 }).p('M428 212L436 208V226L428 231ZM428 236L436 232V246L428 252Z', '#1b2226');
});

/** The painter's hand kettle: a steel pot with its handle, paint in it, runs on the outside. The brush stands in it (`kwast`). */
export const vaatje = teken('plaats-vaatje', (p) => {
  p.l('M122 158C90 60 366 54 340 158', '#59656d', 9).l('M121 156C90 60 364 54 338 156', '#dfe5e8', 3.4);
  p.p('M116 152H348L332 292C326 312 138 312 132 292Z', p.lin(116, 0, 348, 0, [0, '#8d99a1'], [0.2, '#f4f7f8'], [0.45, '#c3cdd3'], [0.8, '#7b8890'], [1, '#4a555d']));
  p.p('M116 152H348L346 170C300 186 164 186 118 170Z', '#39434a', { o: 0.25 }).l('M124 214C170 230 294 230 341 214', '#76838b', 3, { o: 0.6 });
  p.e(232, 152, 118, 30, '#59656d').e(232, 150, 118, 30, p.lin(114, 0, 350, 0, [0, '#ffffff'], [0.5, '#b4bfc5'], [1, '#6b767e'])).e(232, 152, 106, 24, '#2b3338').e(232, 156, 100, 20, p.lin(132, 140, 332, 176, [0, '#4fa3dd'], [0.6, '#1f6fae'], [1, '#123f68']));
  p.p('M158 152C186 144 226 146 250 150C226 156 184 160 158 152Z', '#bfe2f8', { o: 0.75 });
  p.p('M150 172C158 176 172 179 186 180C187 196 183 204 184 222C185 234 173 236 172 224C172 212 170 206 166 206C162 206 163 214 161 222C158 230 152 226 152 216C152 200 148 186 150 172Z', p.lin(150, 0, 188, 0, [0, '#4fa3dd'], [1, '#17588e'])).l('M157 180C156 190 157 200 156 212', '#d6effd', 3, { o: 0.8 });
  for (const x of [120, 342]) p.e(x, 158, 11, 13, '#7b8890').e(x - 1, 157, 7, 9, '#e6ebee').e(x - 1, 157, 3, 4, '#4a555d');
});
/** The brush: bristles in the paint at the lower right, its beech handle up to the left. */
export const kwastje = teken('plaats-kwastje', (p) => p.g('translate(236 158) rotate(-34)', () => {
  p.p('M-25 -52H25L22 2C10 8 -10 8 -22 2Z', p.lin(-25, 0, 25, 0, [0, '#e6cf9c'], [0.5, '#c39a56'], [1, '#7a5726']));
  for (let i = 0; i < 9; i++) p.l(`M${-20 + i * 5} -50L${-18 + i * 4.5} 2`, '#7a5726', 1.4, { o: 0.6 });
  p.p('M-24 -14H24L22 2C10 8 -10 8 -22 2Z', '#1f6fae');
  p.p('M-27 -88H27V-50H-27Z', p.lin(-27, 0, 27, 0, [0, '#8d99a1'], [0.3, '#ffffff'], [0.6, '#a9b5bc'], [1, '#4a555d'])).l('M-26 -78H26M-26 -60H26', '#59656d', 2, { o: 0.7 });
  p.p('M-26 -88C-24 -112 -13 -122 -11 -142C-9 -168 -13 -186 -10 -202C-7 -212 7 -212 10 -202C13 -186 9 -168 11 -142C13 -122 24 -112 26 -88Z', p.lin(-20, 0, 20, 0, [0, '#e8b46a'], [0.4, '#cf9244'], [1, '#7d4f1a'])).l('M-8 -196C-10 -176 -4 -156 -8 -138C-10 -122 -18 -112 -19 -94', '#ffe6bd', 4, { o: 0.7 }).e(0, -194, 4.4, 4.4, '#4d2f0c');
}));

/** A brown egg standing on its round end, its middle at (240, 240): 150 by 196. */
export const heelEi = teken('plaats-ei', (p) => {
  const ei = 'M240 140C286 140 316 206 316 254C316 304 284 338 240 338C196 338 164 304 164 254C164 206 194 140 240 140Z';
  p.v(ei, p.rad(212, 204, 130, 150, [0, '#fbe6cf'], [0.35, '#e9bd92'], [0.75, '#c98d5c'], [1, '#8f5a31']), () => {
    for (let i = 0; i < 120; i++) p.e(164 + los(i, 152), 140 + los(i + 50, 198), 0.8 + los(i + 3, 1.8), 0.8 + los(i + 8, 1.4), i % 4 ? '#a56a3c' : '#fff0de', { o: 0.55 });
    p.gloed(208, 196, 26, 38, '#ffffff', 0.7, 'rotate(24 208 196)').p('M280 330C306 310 318 280 312 236C330 290 312 330 262 344Z', '#ffd9b0', { o: 0.35 });
  });
});
