import { blok, teken, tint, type Teken } from './teken';

/** Tools with a long stick and a pair of scissors, redrawn in the round of 26 December 2026. In a box of 480. */

const staal = (p: Teken, x1: number, y1: number, x2: number, y2: number) => p.lin(x1, y1, x2, y2, [0, '#6f7c85'], [0.3, '#ffffff'], [0.6, '#b4bfc6'], [1, '#59646c']);

/** One half of the scissors, its screw at (240, 240): the blade to the right, the red loop below left. */
export const schaarhelft = teken('schaarhelft', (p) => {
  const oog = 'M222 238C196 244 172 262 146 264C104 264 64 284 60 320C58 354 96 368 132 356C168 344 182 314 192 296C206 280 226 272 250 262ZM142 288C162 298 152 322 128 332C106 340 84 336 86 318C88 298 118 282 142 288Z';
  p.p('M212 228C220 216 236 214 252 216L426 238Q434 242 426 247L252 266C236 268 224 262 214 250Z', p.lin(0, 214, 0, 266, [0, '#8b98a0'], [0.4, '#eef2f4'], [0.62, '#ffffff'], [0.66, '#a3afb7'], [1, '#d9e0e4'])).l('M252 249L420 243', '#6f7c85', 1.8);
  p.p(oog, '#6b1510', { t: 'translate(2 5)' }).p(oog, p.lin(90, 260, 150, 366, [0, '#f58d7d'], [0.35, '#d8402f'], [1, '#961f16']));
  p.l('M74 306C84 286 112 276 146 276C172 274 194 258 216 250', '#ffffff', 5, { o: 0.5 });
});
export const schaarschroef = teken('schaarschroef', (p) => { p.e(240, 240, 15, 15, '#39434a').e(238, 238, 12, 12, p.rad(233, 232, 16, 16, [0, '#ffffff'], [1, '#76838b'])).l('M231 244L246 232', '#39434a', 3.4); });
/** The branch the scissors cut, and the piece with leaves that falls off. */
const blaadje = (p: Teken, x: number, y: number, a: number, s: number) => p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => { p.p('M0 0C16 -34 62 -38 104 0C66 30 20 28 0 0Z', p.lin(20, -30, 60, 28, [0, '#a5d364'], [0.5, '#6aa83c'], [1, '#33701f'])).l('M2 0C34 -4 66 -4 98 0M28 -2L42 -18M50 -3L66 -17M30 -2L44 13M54 -3L68 11', '#d6eda8', 2.2, { o: 0.75 }); });
export const takBoven = teken('tak-boven', (p) => { blaadje(p, 352, 96, -26, 0.8); blaadje(p, 348, 130, 204, 0.8); p.p('M340 24H360L359 216L343 222Z', p.lin(340, 0, 360, 0, [0, '#9ccb62'], [0.5, '#5b9438'], [1, '#2f5f22'])); });
export const takOnder = teken('tak-onder', (p) => { p.p('M344 280L360 274L356 384H346Z', p.lin(342, 0, 360, 0, [0, '#9ccb62'], [0.5, '#5b9438'], [1, '#2f5f22'])).p('M344 280L360 274L359 281L345 286Z', '#e3f0c2'); blaadje(p, 352, 350, 12, 0.95); blaadje(p, 350, 366, 172, 0.95); blaadje(p, 351, 376, 78, 0.9); });

/** A wooden stick from (x1, y1) to (x2, y2). */
const stok = (p: Teken, x1: number, y1: number, x2: number, y2: number, w: number) => {
  const l = Math.hypot(x2 - x1, y2 - y1);
  p.g(`translate(${x1} ${y1}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})`, () => p.p(`M0 ${-w * 0.42}L${l - 8} ${-w / 2}Q${l + 6} 0 ${l - 8} ${w / 2}L0 ${w * 0.42}Z`, p.lin(0, -w / 2, 0, w / 2, [0, '#f0cf9a'], [0.35, '#c68d52'], [1, '#6e4319'])).l(`M20 -1C${l * 0.3} 3 ${l * 0.6} -4 ${l - 30} 0`, '#6e4319', 1.8, { o: 0.5 }));
};
export const hark = teken('hark', (p) => {
  stok(p, 226, 306, 396, 46, 23);
  // Flat spring tines out of the socket, each with its end bent down; the band that keeps them apart
  for (let i = 0; i < 13; i++) {
    const [x, y] = [58 + i * 19, 388 + Math.sin((i / 12) * Math.PI) * 26 - i * 1.4];
    const d = `M${214 + i * 0.8} 318C${190 + i * 2} 344 ${x + 14 - i} ${y - 40} ${x} ${y}L${x - 5} ${y + 17}`;
    p.l(d, '#39434a', 7.4).l(d, i % 2 ? '#a9b4bb' : '#cdd5da', 4.6);
  }
  p.l('M112 372C160 392 214 392 262 366', '#2b343a', 11).l('M112 369C160 389 214 389 262 363', '#8b98a0', 3);
  p.p('M206 322L228 288L250 302L230 336Q214 338 206 322Z', p.lin(210, 300, 244, 322, [0, '#8b98a0'], [0.4, '#4b565e'], [1, '#1d2429']));
});

export const grijperStok = teken('grijper-stok', (p) => {
  p.g('translate(160 320) rotate(-48)', () => {
    p.p('M0 -11H270V11H0Z', p.buis('#aeb9c0', 0, -11, 0, 11)).l('M10 14C100 18 180 18 264 13', '#39434a', 3);
    // The hand grip with its trigger
    p.g('translate(-60 0)', () => {
    p.p('M322 -20H372Q396 -20 398 4L404 92Q404 108 388 108T368 94L358 38Q352 22 336 22H322Z', p.lin(322, -20, 400, 60, [0, '#6b777f'], [0.4, '#39434a'], [1, '#14181b'])).l('M334 -12H370Q386 -10 388 8', '#a3aeb5', 5, { o: 0.8 });
    p.l('M334 20C330 44 336 62 350 78', '#8a620a', 15).l('M333 20C329 44 335 62 349 77', '#f6c62c', 11);
    });
    p.p('M-22 -20H22L30 -11V11L22 20H-22Z', p.buis('#4b565e', 0, -20, 0, 20));
  });
});
/** The upper jaw from the hinge at (160, 320), bowed out to its rubber cup; turn it over the stick's line for the lower one. */
export const grijperBek = teken('grijper-bek', (p) => p.g('translate(160 320) rotate(-48)', () => {
  p.l('M0 0C-10 -44 -44 -62 -84 -44', '#14181b', 21).l('M-3 -5C-14 -44 -46 -64 -82 -50', '#6b777f', 6);
  p.p('M-76 -58L-104 -46Q-116 -34 -106 -22L-84 -24Q-72 -34 -76 -58Z', p.lin(-110, -50, -76, -24, [0, '#f58d7d'], [0.5, '#d8402f'], [1, '#961f16']));
  p.e(0, 0, 14, 14, '#aeb9c0').e(0, 0, 6, 6, '#39434a');
}));

export const bosmaaier = teken('bosmaaier', (p) => {
  // The toothed disc and the guard
  p.e(120, 382, 76, 22, '#39434a');
  for (let i = 0; i < 16; i++) { const a = i * 0.3927; p.p(`M${120 + Math.cos(a) * 70} ${378 + Math.sin(a) * 19}L${120 + Math.cos(a + 0.12) * 86} ${378 + Math.sin(a + 0.12) * 24}L${120 + Math.cos(a + 0.36) * 70} ${378 + Math.sin(a + 0.36) * 19}Z`, '#aeb9c0'); }
  p.e(120, 378, 72, 20, staal(p, 50, 360, 190, 396)).e(120, 378, 20, 6, '#39434a');
  p.g('translate(126 356) rotate(-44)', () => {
    p.p('M0 -10H300V10H0Z', p.buis('#aeb9c0', 0, -10, 0, 10));
    p.p('M190 -14H236V14H190Z', p.buis('#4b565e', 0, -14, 0, 14));
    // Clutch housing, the motor with its cooling ribs, the tank, the starter
    p.p('M286 -24L312 -34V34L286 24Z', p.buis('#4b565e', 0, -34, 0, 34));
    p.p('M312 -46Q312 -56 324 -56H384Q408 -52 408 -24V26Q406 48 384 50H324Q312 50 312 40Z', p.lin(330, -56, 370, 50, [0, tint('#ef7d22', 0.45)], [0.4, '#ef7d22'], [1, tint('#ef7d22', -0.5)]));
    for (let i = 0; i < 5; i++) p.l(`M${328 + i * 11} -44V-18`, '#7a3605', 4.6);
    p.e(362, 16, 26, 26, '#20272c').e(360, 14, 21, 21, p.rad(352, 6, 28, 28, [0, '#8b98a0'], [1, '#39434a'])).p('M330 50H384L378 68H336Z', '#e9eef0').p('M352 -72H384V-54H352Z', '#20272c');
  });
  // The guard and the gear head
  p.p('M56 362C58 316 104 298 146 306C178 312 192 330 194 350C158 336 100 340 56 362Z', p.lin(80, 300, 150, 360, [0, tint('#ef7d22', 0.4)], [0.5, '#ef7d22'], [1, tint('#ef7d22', -0.45)])).p('M106 340L140 334L146 368L112 374Z', p.lin(106, 0, 146, 0, [0, '#8b98a0'], [1, '#2b343a']));
  // The handlebar
  const stuur = 'M184 160C176 208 214 244 262 242C308 240 330 226 350 206';
  p.l(stuur, '#14181b', 14).l(stuur, '#7b878f', 5, { t: 'translate(-1 -3)' }).l('M176 132L186 172M334 222L368 190', '#14181b', 27).l('M171 134L180 168M334 214L362 187', '#6b777f', 6);
});
export const hoofdset = teken('hoofdset', (p) => {
  const band = 'M176 196C160 86 214 46 270 50C322 54 348 96 346 158';
  p.l(band, '#14181b', 17).l(band, '#7b878f', 5, { t: 'translate(-2 -3)' });
  p.p('M154 180Q156 166 174 166H190Q204 168 206 184L208 232Q206 250 190 250H172Q156 248 154 232Z', p.lin(154, 0, 208, 0, [0, '#8b98a0'], [0.4, '#39434a'], [1, '#14181b'])).p('M162 186Q164 176 174 176H182V240H174Q164 238 162 230Z', '#aeb9c0', { o: 0.35 });
  p.l('M182 246C190 280 222 292 262 280', '#20272c', 8).p('M254 268Q276 264 280 276T262 292Q250 290 254 268Z', '#14181b');
});

/** The control room's desk with a screen turned to the one who sits at its left, and the office chair (its hip at (104, 312)). */
export const meldtafel = teken('meldtafel', (p) => {
  p.grond(250, 428, 216, 14, 0.4);
  // The chair
  p.l('M104 340V398M62 414L104 398L148 414M104 398V414', '#39434a', 9).e(62, 419, 7, 7, '#14181b').e(104, 420, 7, 7, '#14181b').e(148, 419, 7, 7, '#14181b');
  p.p('M44 214C44 202 64 202 66 214L78 330H58Z', p.lin(44, 0, 78, 0, [0, '#2b343a'], [0.5, '#59646c'], [1, '#20272c'])).p(blok(56, 326, 104, 20, 9), p.lin(0, 326, 0, 346, [0, '#6b777f'], [1, '#20272c']));
  // The desk
  p.p('M196 292H210V424H196ZM400 292H440V424H400Z', p.lin(196, 0, 440, 0, [0, '#8b98a0'], [1, '#59646c'])).p('M172 276L198 260H462L444 276Z', p.lin(0, 260, 0, 276, [0, '#f4f6f7'], [1, '#cfd6da'])).p('M172 276H444V292H172Z', p.lin(0, 276, 0, 292, [0, '#aeb9c0'], [1, '#6f7c85'])).p('M444 276L462 260V274L444 292Z', '#4b565e');
  p.p('M198 272L212 264H284L274 272Z', '#20272c').l('M212 267H278M206 270H274', '#8b98a0', 1.6);
  // The screen, its picture to the left: a plan of the building with the alarm
  p.e(362, 268, 36, 6, '#20272c').p('M354 240H374L378 268H348Z', '#4b565e').p('M408 146L418 150V244L408 250Z', '#0b0e10').p('M306 166L408 146V250L306 242Z', '#20272c');
  p.p('M313 172L401 155V242L313 236Z', p.lin(313, 155, 401, 242, [0, '#2f6f9f'], [1, '#16384f'])).l('M326 186L386 176V226L326 222ZM352 182V198M326 204L352 202M386 204L366 204V225', '#cfe6f3', 2.6).e(376, 190, 6, 7, '#ef4a38').e(376, 190, 11, 12, 'none', { stroke: '#ef4a38', sw: 2 });
});
