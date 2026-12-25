import { trostomaat } from './gewas';
import { grond, kist } from './werkplaats';
import { bord } from './stoffen';
import { bovenop, kijk, zij } from './ruimte';
import { teken, type Teken } from './teken';

/** Food, good and gone off, in "Echt licht": a ripe and a green tomato, mould, raw meat, rice, scrambled egg, suds, a potato. */

/** Pseudo-random, the same each time, so nothing looks stamped. */
const los = (i: number, n: number) => ((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1 + 1) % 1 * n;

export const rijpeTomaat = teken('rijpe-tomaat', (p) => {
  p.grond(170, 424, 160, 22, 0.45).grond(388, 424, 74, 14, 0.4);
  trostomaat(p, 170, 296, 122, '#d8301f');
  trostomaat(p, 386, 372, 52, '#7fae45');
});

/** Mould: a grey-green felt with a white edge and fine threads, the skin sunk and brown round it. */
function pluis(p: Teken, x: number, y: number, r: number): void {
  p.gloed(x, y, r * 1.7, r * 1.5, '#4a1a0c', 0.75);
  for (let i = 0; i < 26; i++) { const a = los(i, 6.28); const s = r * (0.94 + los(i + 40, 0.3)); p.l(`M${x + Math.cos(a) * r * 0.6} ${y + Math.sin(a) * r * 0.55}L${x + Math.cos(a) * s} ${y + Math.sin(a) * s * 0.9}`, '#f3f6f2', 2.4, { o: 0.8 }); }
  p.gloed(x, y, r * 1.16, r * 1.04, '#f4f7f1', 1).gloed(x, y, r * 0.9, r * 0.8, '#e6ece4', 0.9);
  p.gloed(x + r * 0.05, y + r * 0.05, r * 0.72, r * 0.62, '#6f8f7c', 0.95).gloed(x - r * 0.1, y - r * 0.1, r * 0.4, r * 0.34, '#4c6b5c', 0.7);
  for (let i = 0; i < 44; i++) { const a = los(i + 7, 6.28); const s = r * Math.sqrt(los(i + 90, 1)) * 0.92; p.e(x + Math.cos(a) * s, y + Math.sin(a) * s * 0.88, 2 + los(i, 3), 2 + los(i, 2.4), i % 3 ? '#ffffff' : '#3f5a4c', { o: i % 3 ? 0.7 : 0.55 }); }
}
export const schimmelTomaat = teken('schimmel-tomaat', (p) => {
  p.grond(240, 440, 180, 24, 0.45);
  trostomaat(p, 240, 268, 158, '#c92e1e');
  p.l('M250 352C280 372 320 372 350 350M120 330C130 350 146 364 166 372', '#6b140c', 5, { o: 0.5 });
  pluis(p, 296, 262, 62); pluis(p, 168, 336, 34); pluis(p, 214, 220, 17);
});

/** The mottled, wet brown apple, its flesh fallen in; the fly sits on it. */
export const vlieg = teken('vlieg', (p) => {
  p.g('translate(196 176) rotate(24)', () => {
    p.l('M-20 12L-44 30M-4 16L-10 38M14 12L34 32M-18 -8L-40 -22M12 -10L30 -26', '#12161a', 3.4);
    p.e(0, 0, 32, 17, p.rad(-8, -7, 38, 24, [0, '#7f97a3'], [0.4, '#34434c'], [1, '#0d1215'])).e(34, 1, 13, 13, '#1b2328').e(39, -6, 7, 6, '#b8322a').e(39, 7, 6, 5, '#8c1d16').l('M-24 -10V10M-12 -14V14M0 -15V15', '#0d1215', 2.4, { o: 0.7 });
    p.p('M8 -6C-10 -34 -48 -38 -58 -24C-54 -8 -20 0 8 -6Z', '#dcebf2', { o: 0.75, stroke: '#7f97a3', sw: 1.6 }).p('M8 4C-8 28 -44 34 -56 22C-54 8 -20 0 8 4Z', '#dcebf2', { o: 0.7, stroke: '#7f97a3', sw: 1.6 }).l('M4 -7L-46 -26M4 5L-44 22', '#7f97a3', 1.4);
  });
});

/** Raw beef on a plate: deep red, a rim of fat, fine white grain. */
export const rauwVlees = teken('rauw-vlees', (p) => bord(p, 304, () => {
  p.gloed(250, 330, 170, 44, '#6b1712', 0.5);
  const d = 'M104 254C96 196 150 160 214 166C262 150 336 154 372 196C396 226 384 276 344 294C300 316 262 300 222 314C170 330 112 306 104 254Z';
  p.p(d, '#5c100c', { t: 'translate(3 30)' }).p(d, '#7d1a14', { t: 'translate(2 18)' }).p(d, '#f0d9c8', { t: 'translate(0 6)' });
  p.v(d, p.lin(110, 160, 380, 310, [0, '#fbeee2'], [1, '#e6c4ae']), () => {
    p.p('M120 250C116 204 160 178 214 182C262 166 326 170 356 204C376 230 364 264 334 280C296 298 258 284 220 298C174 312 126 294 120 250Z', p.rad(210, 220, 180, 100, [0, '#e24a40'], [0.55, '#c22a26'], [1, '#8a1613']));
    p.l('M148 262C170 240 196 244 214 226M176 284C198 262 232 268 252 246C268 232 290 238 306 222M206 204C228 212 244 196 270 206M286 268C304 258 318 262 336 246M150 222C164 214 176 218 188 208M250 280C262 272 274 276 284 268', '#fbd9cf', 5, { o: 0.8 }).l('M196 250C208 252 214 262 228 260M304 196C312 206 326 204 336 214M236 232C244 240 256 238 262 228M160 240C166 248 178 246 182 254', '#f5b9ad', 3, { o: 0.8 });
    p.gloed(190, 206, 56, 15, '#ffffff', 0.7, 'rotate(-16 190 206)').gloed(312, 232, 34, 10, '#ffffff', 0.45);
  });
  // A sprig of rosemary
  p.l('M348 350C376 336 404 318 424 292', '#4a5c2a', 4);
  for (let i = 0; i < 12; i++) { const x = 354 + i * 6; const y = 346 - i * 4.4; p.l(`M${x} ${y}l${-10 + i * 0.3} -13M${x} ${y}l13 7`, i % 2 ? '#5f8a3a' : '#3f6b28', 5); }
}));

/** Rice heaped in a bowl, each grain apart, with chopsticks. */
export const rijstkom = teken('rijstkom', (p) => {
  p.grond(240, 436, 170, 22, 0.45);
  const berg = 'M62 232C74 140 150 84 240 82C332 82 406 142 418 232C380 268 100 268 62 232Z';
  p.v(berg, p.lin(120, 90, 380, 250, [0, '#ffffff'], [0.6, '#f0ece2'], [1, '#c9c1b0']), () => {
    for (let i = 0; i < 330; i++) { const x = 56 + los(i, 368); const y = 80 + los(i + 500, 176); const h = los(i + 900, 180); p.e(x + 1.5, y + 3, 11, 4.2, '#a89c86', { o: 0.5, t: `rotate(${h.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})` }).e(x, y, 10.5, 4, i % 4 ? '#ffffff' : '#f4efe4', { t: `rotate(${h.toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})` }); }
    p.gloed(370, 210, 90, 90, '#8a7c62', 0.4).gloed(170, 130, 80, 40, '#ffffff', 0.6);
  });
  for (const [a, b] of [[[262, 150], [392, 24]], [[292, 164], [440, 60]]] as const) p.l(`M${a.join(' ')}L${b.join(' ')}`, '#5a2f12', 14).l(`M${a[0] - 1} ${a[1] - 2}L${b[0] - 1} ${b[1] - 2}`, '#a5652f', 9).l(`M${a[0] - 3} ${a[1] - 4}L${b[0] - 3} ${b[1] - 4}`, '#e0a566', 2.6);
  for (const [x, y, h] of [[258, 152, 30], [272, 160, 80], [288, 168, 10], [300, 170, 60], [250, 160, 100]]) p.e(x, y, 11, 4.4, '#ffffff', { t: `rotate(${h} ${x} ${y})` });
  p.p('M44 224C60 262 420 262 436 224C432 330 366 414 294 422H186C114 414 48 330 44 224Z', p.lin(44, 0, 436, 0, [0, '#8c1d16'], [0.2, '#e4513f'], [0.45, '#c8332a'], [1, '#6a130e']));
  p.p('M44 224C60 262 420 262 436 224L434 238C414 274 66 274 46 238Z', '#f7e9d4').l('M44 224C60 262 420 262 436 224', '#ffffff', 3);
  p.l('M52 280C90 322 390 322 428 280', '#f3cf5a', 6, { o: 0.9 }).l('M56 292C94 332 386 332 424 292', '#f3cf5a', 2.4, { o: 0.8 });
  p.p('M186 418H294L286 438C260 444 220 444 194 438Z', '#7a1610').p('M80 286C96 340 128 382 164 404C140 402 90 364 70 300Z', '#ffffff', { o: 0.22 });
});

/** Scrambled egg in a steel tray: soft curds, no two alike, a serving spoon in it. */
export const roereiBak = teken('roerei-bak', (p) => {
  const r = kijk(440, 270, 80, { hoek: 26, neer: 34, ver: 1600 }, [14, 466, 420]);
  grond(p, r, 214, 135, 440, 290);
  kist(p, r, [14, 12, 0], 412, 246, 66, '#97a3ab');
  p.op(bovenop(r, 70), () => { p.p('M8 0H432Q440 0 440 8V262Q440 270 432 270H8Q0 270 0 262V8Q0 0 8 0Z', p.lin(0, 0, 440, 270, [0, '#ffffff'], [0.4, '#c3ced4'], [1, '#7f8c95'])).p('M30 18H410Q422 18 422 30V240Q422 252 410 252H30Q18 252 18 240V30Q18 18 30 18Z', '#4b565e'); });
  const q = [[22, 22], [418, 22], [418, 248], [22, 248]].map(([x, y]) => r(x, y, 64).map((v) => v.toFixed(1)).join(' '));
  p.v(`M${q.join('L')}Z`, '#c98f1c', () => {
    for (let y = 246, i = 0; y > 14; y -= 19) for (let x = 16 + ((y / 19) % 2 < 1 ? 0 : 14); x < 430; x += 29, i++) {
      const [cx, cy] = r(x + los(i, 16), y + los(i + 60, 12), 66 + los(i + 200, 14)); const s = 0.8 + los(i + 20, 0.6); const h = los(i + 300, 360);
      const d = ['M-22 2C-26 -14 -8 -20 2 -14C12 -22 28 -10 22 2C26 14 8 18 -2 12C-12 18 -24 12 -22 2Z', 'M-24 0C-20 -16 0 -12 8 -18C22 -18 26 -2 18 6C20 16 2 18 -6 10C-16 14 -26 8 -24 0Z', 'M-18 6C-28 -4 -14 -18 -2 -12C6 -20 24 -14 22 -2C30 8 14 18 4 12C-4 20 -16 16 -18 6Z'][i % 3];
      p.g(`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s.toFixed(2)} ${(s * 0.74).toFixed(2)})`, () => p.p(d, '#a56a0c', { t: `translate(1 9) rotate(${h.toFixed(0)})`, o: 0.75 }).p(d, p.rad(-6, -8, 32, 26, [0, '#fff6bd'], [0.5, '#fbd84e'], [1, '#e0a01e']), { t: `rotate(${h.toFixed(0)})` }).gloed(-7, -8, 9, 5, '#ffffff', 0.75));
    }
    for (let i = 0; i < 34; i++) { const [x, y] = r(30 + los(i, 380), 26 + los(i + 70, 216), 84); p.l(`M${x.toFixed(1)} ${y.toFixed(1)}l${(5 + los(i, 4)).toFixed(1)} ${(los(i + 9, 6) - 3).toFixed(1)}`, i % 2 ? '#3f8a35' : '#6cb33e', 4.4); }
  });
  // The spoon: its bowl in the egg, the handle out over the rim
  p.gloed(262, 262, 66, 26, '#7a4a08', 0.55);
  p.p('M282 240L434 60C442 52 456 62 450 72L306 256Z', p.lin(340, 130, 372, 160, [0, '#ffffff'], [0.4, '#aab6bd'], [1, '#4b565e']));
  p.p('M196 262C200 234 240 214 276 222C304 228 316 246 304 262C284 286 236 296 212 286C200 280 194 272 196 262Z', p.lin(200, 220, 300, 290, [0, '#8d9aa3'], [0.5, '#e9eef0'], [1, '#6b7881'])).p('M208 262C214 242 246 226 272 232C292 238 300 248 292 258C274 276 238 282 220 276C210 272 206 268 208 262Z', p.rad(250, 262, 60, 34, [0, '#fff6bd'], [0.6, '#fbd84e'], [1, '#d99a1c'])).gloed(236, 246, 18, 7, '#ffffff', 0.7);
});

/** Meat on the hook: a leg of lamb by its shank, on the steel hook over the rail. */
export const vleesAanHaak = teken('vlees-aan-haak', (p) => {
  p.p('M20 30H460V52H20Z', p.lin(0, 30, 0, 52, [0, '#59656d'], [0.3, '#e3e9ec'], [1, '#2b343a']));
  // The hook: one bent bar, twice over
  const h = 'M206 56C196 24 226 6 250 14C276 22 276 52 262 70C246 92 240 110 240 132C240 154 256 168 274 166C296 164 304 142 296 126';
  p.l(h, '#39434a', 16).l(h, '#a5b1b8', 11).l(h, '#ffffff', 3.4, { t: 'translate(-2 -2)' });
  p.p('M288 130L292 104L304 124Z', '#a5b1b8');
  // The leg
  const been = 'M252 150C264 146 280 150 284 162C288 186 282 210 290 232C310 262 356 300 356 366C356 424 314 456 256 456C194 456 146 422 146 366C146 316 184 280 214 250C234 230 244 206 242 176C240 162 244 152 252 150Z';
  p.p(been, '#7d1a14', { t: 'translate(5 4)' });
  p.v(been, p.lin(150, 260, 356, 440, [0, '#f6ddcf'], [0.4, '#e6b49e'], [1, '#a5523f']), () => {
    p.p('M232 262C258 250 300 280 326 322C348 360 330 420 284 436C240 448 190 428 178 388C168 344 196 290 232 262Z', p.rad(230, 330, 120, 120, [0, '#dc4a40'], [0.6, '#b82a24'], [1, '#7d1511']));
    p.l('M222 300C246 316 236 346 262 362C280 376 276 398 294 412M206 340C222 350 216 374 234 388C246 398 244 414 258 422M262 292C280 306 284 330 304 344M196 380C206 390 206 404 220 412', '#fbd9cf', 6, { o: 0.8 }).l('M246 330C258 336 262 350 274 352M288 366C298 374 300 386 312 390', '#f5b9ad', 3.4, { o: 0.8 });
    p.gloed(196, 316, 18, 60, '#ffffff', 0.6, 'rotate(24 196 316)').gloed(340, 400, 40, 70, '#4a0c08', 0.45);
  });
  p.p('M244 158C242 138 258 128 270 134C284 128 296 142 288 162C280 172 252 172 244 158Z', p.rad(260, 142, 28, 24, [0, '#ffffff'], [1, '#d6c5a8'])).p('M240 178C254 188 276 188 288 176L289 196C274 206 254 206 243 198Z', '#e9d3c2', { o: 0.7 });
});

/** The dead plant in its cracked pot, for "ugly". */
export const dodePlant = teken('dode-plant', (p) => {
  p.grond(246, 428, 130, 20, 0.45);
  const st = 'M236 270C230 200 226 120 276 74C312 46 352 62 360 108';
  p.l(st, '#3f2a14', 13).l(st, '#8a6236', 8).l(st, '#c29a60', 2.4, { t: 'translate(-2 -1)' });
  p.p('M360 104C334 116 326 150 340 182C346 170 350 160 354 152C352 172 356 190 366 200C368 184 368 168 370 154C378 166 388 174 398 178C404 144 392 112 360 104Z', p.lin(330, 104, 398, 200, [0, '#a37a42'], [0.5, '#7a5226'], [1, '#432a10'])).l('M360 110C352 132 346 152 342 172M362 112C362 140 364 168 366 190M366 110C378 128 388 152 394 170', '#3a240c', 2.4, { o: 0.7 });
  p.p('M232 214C198 176 156 180 138 214C152 210 160 214 168 222C180 214 196 220 206 232C216 230 226 224 232 214Z', p.lin(138, 180, 232, 230, [0, '#b98c4c'], [1, '#6b4a20'])).l('M230 214C200 200 172 198 146 210', '#4a3010', 2.6);
  p.p('M238 180C262 168 290 176 300 206C286 200 276 202 270 210C262 198 248 192 238 192Z', p.lin(238, 170, 300, 210, [0, '#a37a42'], [1, '#5a3a18']));
  p.p('M152 268H332L308 404C304 418 294 424 280 424H204C190 424 180 418 176 404Z', p.lin(152, 0, 332, 0, [0, '#8f4a2c'], [0.24, '#d98a5e'], [0.5, '#b9643c'], [1, '#5c2a14']));
  p.p('M142 246C170 236 206 250 214 244L226 262L242 242C280 240 314 240 340 248V284H142Z', p.lin(142, 0, 340, 0, [0, '#a3593a'], [0.24, '#e8a078'], [0.5, '#c8724a'], [1, '#6b3218'])).p('M146 284H336V294H148Z', '#4a2010', { o: 0.5 });
  p.p('M160 250C190 242 208 254 216 250L227 266L240 248C276 246 304 246 326 252C290 262 200 264 160 250Z', '#2b180a');
  p.l('M226 262L216 292L238 318L220 350L240 376L234 420M238 318L266 332L276 360M216 292L190 304', '#2b1208', 6).l('M229 262L219 292L241 318L223 350L243 376', '#f0b894', 2, { o: 0.6 });
  p.p('M330 402L364 388L372 418L340 424Z', p.lin(330, 388, 372, 424, [0, '#d98a5e'], [1, '#7a3a1c'])).p('M112 414L138 404L144 424H116Z', '#a3593a');
  for (const [x, y, h] of [[104, 396, 20], [388, 418, -24]] as const) p.g(`translate(${x} ${y}) rotate(${h})`, () => p.p('M-24 0C-10 -14 14 -12 26 0C10 8 -10 10 -24 0Z', '#8a6236').l('M-20 0H22', '#4a3010', 2));
});

/** One bubble of the suds: a thin film, a window's light in it. */
const bel = (p: Teken, x: number, y: number, r: number) => p.e(x, y, r, r, p.rad(x - r * 0.3, y - r * 0.35, r * 1.5, r * 1.5, [0, '#ffffff', 0.96], [0.5, '#eef6fa', 0.94], [0.82, '#b9d3e2', 0.95], [1, '#8fb3c8'])).l(`M${x - r * 0.62} ${y - r * 0.2}C${x - r * 0.55} ${y - r * 0.55} ${x - r * 0.3} ${y - r * 0.66} ${x - r * 0.1} ${y - r * 0.7}`, '#ffffff', r * 0.16, { o: 0.95 });
export const schuimEmmer = teken('schuim-emmer', (p) => {
  p.grond(240, 440, 150, 22, 0.45);
  p.l('M98 214C90 60 170 34 240 34C312 34 390 60 382 214', '#4b565e', 9).l('M96 214C88 58 170 32 240 32C312 32 388 58 380 214', '#dbe2e6', 3.4);
  p.p('M90 214H390L356 422C352 440 128 440 124 422Z', p.lin(90, 0, 390, 0, [0, '#154a76'], [0.2, '#5aa6dc'], [0.44, '#2f7fc0'], [1, '#0f3a60'])).p('M84 204H396V230H84Z', p.lin(84, 0, 396, 0, [0, '#1c5c94'], [0.25, '#8cc6ee'], [1, '#134066']));
  p.l('M112 330C190 346 290 346 366 330', '#0f3a60', 3, { o: 0.6 }).p('M116 240L140 414C146 420 156 422 164 424L140 240Z', '#ffffff', { o: 0.22 });
  // The heap: a soft body, then bubbles from big at the bottom to small on top
  p.gloed(240, 180, 190, 110, '#a9c8d8', 0.6);
  p.p('M70 212C54 176 84 150 108 152C108 112 150 90 178 104C196 70 260 64 288 96C322 80 364 104 366 146C400 146 426 176 410 212C424 240 396 262 372 250C352 272 318 268 306 252C284 276 244 272 232 254C206 274 170 268 160 250C136 266 100 258 100 236C82 236 72 226 70 212Z', p.lin(110, 90, 380, 270, [0, '#ffffff'], [0.6, '#eef5f8'], [1, '#a9c4d3']));
  const b: [number, number, number][] = [[96, 206, 27], [134, 232, 25], [174, 238, 29], [220, 244, 25], [262, 246, 28], [306, 240, 26], [346, 236, 27], [384, 210, 27], [120, 176, 24], [158, 196, 28], [204, 200, 30], [252, 204, 29], [300, 198, 28], [342, 190, 25], [370, 166, 21], [150, 146, 25], [190, 154, 26], [236, 156, 31], [286, 152, 27], [328, 142, 25], [180, 116, 21], [218, 108, 25], [262, 106, 26], [300, 116, 19], [240, 78, 17], [208, 82, 12], [112, 148, 14], [270, 74, 11], [355, 124, 13]];
  b.forEach(([x, y, r]) => { p.gloed(x + 3, y + 7, r * 1.15, r * 1.05, '#7fa3b8', 0.5); bel(p, x, y, r); });
  for (let i = 0; i < 46; i++) bel(p, 92 + los(i, 300), 104 + los(i + 33, 148), 4 + los(i + 80, 6));
  // One long run of foam over the bucket's side
  p.gloed(340, 296, 26, 40, '#0f3a60', 0.3); bel(p, 344, 270, 16); bel(p, 340, 294, 12); bel(p, 343, 314, 8); bel(p, 146, 268, 13); bel(p, 150, 288, 8);
});
export const zweefBellen = teken('zweefbellen', (p) => { for (const [x, y, r] of [[368, 86, 20], [414, 126, 14], [102, 108, 16], [66, 150, 10], [400, 52, 9]] as const) p.e(x, y, r, r, p.rad(x - r * 0.2, y - r * 0.2, r * 1.2, r * 1.2, [0, '#ffffff', 0.35], [0.7, '#cfe8f4', 0.5], [1, '#6fa6c2', 0.95])).e(x - r * 0.36, y - r * 0.4, r * 0.26, r * 0.2, '#ffffff').l(`M${x + r * 0.2} ${y + r * 0.68}Q${x + r * 0.6} ${y + r * 0.5} ${x + r * 0.7} ${y + r * 0.1}`, '#f7c8e0', r * 0.14); });

/** The potato that is being peeled: thin skin with eyes, a bare yellow strip where the knife has been. */
export const aardappel = teken('aardappel', (p) => {
  p.grond(196, 428, 160, 22, 0.42);
  const d = 'M70 232C62 146 118 78 194 84C268 88 326 158 322 252C320 340 272 412 196 412C120 412 78 330 70 232Z';
  p.v(d, p.rad(150, 190, 220, 250, [0, '#e6bf86'], [0.5, '#c79556'], [1, '#7c5226']), () => {
    for (let i = 0; i < 60; i++) p.e(76 + los(i, 240), 92 + los(i + 77, 310), 1.6 + los(i, 2), 1.4 + los(i, 1.4), i % 3 ? '#8a5c2a' : '#f3d9ac', { o: 0.6 });
    for (const [x, y, h] of [[120, 190, 20], [150, 300, -14], [112, 340, 30], [176, 140, -20]] as const) p.g(`translate(${x} ${y}) rotate(${h})`, () => p.p('M-14 0C-6 -7 8 -7 14 0C6 6 -8 6 -14 0Z', '#6b4320').l('M-16 -5C-6 -13 8 -13 17 -5', '#f0d3a2', 3, { o: 0.7 }));
    p.p('M214 74C262 110 282 170 280 240C278 316 256 372 226 420H292C340 360 346 160 286 90Z', p.lin(214, 0, 320, 0, [0, '#fff3bf'], [0.4, '#f6dc86'], [1, '#cfa23f'])).l('M214 78C262 112 282 170 280 240C278 316 256 372 228 416', '#7c5226', 5, { o: 0.75 });
    p.l('M262 130C292 190 296 290 262 372M286 130C312 200 312 290 284 366', '#fffbe0', 4, { o: 0.65 }).gloed(136, 160, 44, 60, '#ffffff', 0.35, 'rotate(24 136 160)');
  });
});

/** The colour chart: tomatoes from green to red, the pointer under the one that counts; the tomato to compare. */
export const kleurkaart = teken('kleurkaart', (p) => {
  const m = kijk(430, 20, 190, { hoek: 14, neer: 4, ver: 2200 }, [10, 470, 236]);
  p.gloed(250, 238, 210, 18, '#1c2a33', 0.35);
  kist(p, m, [0, 0, 0], 430, 12, 190, '#f1ede2');
  p.op(zij(m, 190), () => {
    p.p('M0 0H430V34H0Z', '#2f7a4c').l('M16 17H150M170 17H230', '#d8f0dc', 6);
    for (const [i, k] of (['#6f9f3a', '#a9b83f', '#e6a63a', '#e8702a', '#cf2a1b'] as const).entries()) { const x = 46 + i * 84; p.p(`M${x - 38} 44H${x + 38}V150H${x - 38}Z`, '#ffffff').p(`M${x - 38} 126H${x + 38}V150H${x - 38}Z`, k); }
    p.p('M286 156H310L298 180Z', '#1c2429', { t: 'translate(596 336) scale(-1 -1)' });
  });
  for (const [i, k] of (['#6f9f3a', '#a9b83f', '#e6a63a', '#e8702a', '#cf2a1b'] as const).entries()) { const [x, y] = m(46 + i * 84, 0, 106); trostomaat(p, x, y + 2, 29, k); }
  p.grond(296, 440, 96, 16, 0.45);
  trostomaat(p, 296, 364, 74, '#e8702a');
});
