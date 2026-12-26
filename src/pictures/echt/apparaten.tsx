import type { JSX } from 'react';
import { Hand, Move, PAL, SKIN } from '../kit';
import { tandwiel } from './dagelijks';
import { blok, plane, teken, tint, type Teken } from './teken';

/** Machines and appliances with their real build, whole pictures with their movement (review of 25 December 2026). In a box of 480. */

export const verf = (p: Teken, x1: number, y1: number, x2: number, y2: number, c: string) => p.lin(x1, y1, x2, y2, [0, tint(c, 0.32)], [0.4, c], [1, tint(c, -0.4)]);
export const staal = (p: Teken, x1: number, y1: number, x2: number, y2: number, c = '#a4b0b8') =>
  p.lin(x1, y1, x2, y2, [0, tint(c, -0.2)], [0.18, tint(c, 0.75)], [0.42, c], [0.8, tint(c, -0.42)], [1, tint(c, -0.1)]);

/** A cabinet of sheet steel: its front (x, y, w, h), going `dx` to the right and `dy` up at the back, with folded edges. */
export function kast(p: Teken, x: number, y: number, w: number, h: number, dx: number, dy: number, c: string, r = 8): void {
  const [R, B] = [x + w, y + h];
  p.p(`M${R - r} ${y + 1}L${R + dx - r} ${y - dy}Q${R + dx} ${y - dy} ${R + dx} ${y - dy + r}V${B - dy - r}Q${R + dx} ${B - dy} ${R + dx - r * 0.6} ${B - dy + r * 0.5}L${R - r} ${B}Z`, p.lin(R, 0, R + dx, 0, [0, tint(c, -0.3)], [1, tint(c, -0.55)]));
  p.p(`M${x + r * 0.4} ${y + r * 0.5}L${x + dx} ${y - dy + 2}Q${x + dx + 4} ${y - dy} ${x + dx + r} ${y - dy}H${R + dx - r}L${R - r * 0.3} ${y + r * 0.5}Z`, p.lin(x, y, R + dx, y - dy, [0, tint(c, 0.3)], [0.5, tint(c, 0.55)], [1, tint(c, 0.15)]));
  p.p(blok(x, y, w, h, r), p.lin(x, y, x + w * 0.55, B, [0, tint(c, 0.24)], [0.45, c], [1, tint(c, -0.26)])).l(`M${x + r} ${y + 1.5}H${R - r}L${R + dx - r} ${y - dy + 2}`, tint(c, 0.75), 2.6, { o: 0.75 });
}
/** The right side of such a cabinet as a plane of (0..1, 0..1). */
const zij = (x: number, y: number, w: number, h: number, dx: number, dy: number) => plane([x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]);
/** A round push button in its ring. */
function knop(p: Teken, x: number, y: number, r: number, c: string): void {
  p.e(x, y + 1.5, r + 4, r + 4, '#14191c', { o: 0.55 }).e(x, y, r + 3, r + 3, staal(p, x - r, y - r, x + r, y + r)).e(x, y, r, r, p.lin(x - r, y - r, x + r, y + r, [0, tint(c, 0.5)], [0.45, c], [1, tint(c, -0.4)])).e(x - r * 0.3, y - r * 0.4, r * 0.35, r * 0.2, '#ffffff', { o: 0.75 });
}
/** A bolt head from the front. */
export function bout(p: Teken, x: number, y: number, r = 5): void {
  p.e(x + 1, y + 1.5, r + 1, r + 1, '#000000', { o: 0.35 }).e(x, y, r, r, staal(p, x - r, y - r, x + r, y + r));
}

/* A car battery. */
export const accu = teken('accu', (p) => {
  p.grond(246, 414, 206, 22, 0.45);
  kast(p, 58, 190, 296, 214, 76, 46, '#30383e', 10);
  for (let x = 74; x < 350; x += 23) p.l(`M${x} 204V390`, '#14191c', 5, { o: 0.75 }).l(`M${x + 4} 204V390`, '#5b676f', 2, { o: 0.6 });
  p.p('M52 388H358V404H58Q52 404 52 396Z', '#1a2024').p('M358 388L436 342V356L358 404Z', '#0d1113');
  kast(p, 48, 148, 316, 46, 82, 50, '#414b52', 9);
  // Six filler caps in a recess on the lid
  p.op(plane([48, 148], [364, 148], [446, 98], [130, 98]), () => {
    p.p('M0.2 0.3H0.8V0.7H0.2Z', '#1f262b');
    for (let i = 0; i < 6; i++) p.e(0.29 + i * 0.088, 0.5, 0.034, 0.15, '#59656d').e(0.288 + i * 0.088, 0.53, 0.026, 0.11, '#7f8c95');
  });
  for (const [x, y, c] of [[108, 128, '#c9302c'], [378, 122, '#1b2125']] as const) {
    p.e(x, y + 10, 35, 13, tint(c, -0.45)).p(`M${x - 35} ${y - 4}V${y + 10}C${x - 30} ${y + 22} ${x + 30} ${y + 22} ${x + 35} ${y + 10}V${y - 4}Z`, p.buis(c, x - 35, 0, x + 35, 0)).e(x, y - 4, 35, 13, tint(c, 0.25));
    p.p(`M${x - 18} ${y - 6}L${x - 15} ${y - 48}H${x + 15}L${x + 18} ${y - 6}C${x + 12} ${y + 1} ${x - 12} ${y + 1} ${x - 18} ${y - 6}Z`, staal(p, x - 18, 0, x + 18, 0, '#aeb3b5')).e(x, y - 48, 15, 6, '#eef1f2').e(x + 1, y - 47.5, 10, 3.6, '#c3c9cc');
  }
  // The label: the signs of the two poles and the lightning bolt
  p.p(blok(84, 218, 244, 126, 8), p.lin(84, 218, 328, 344, [0, '#ffffff'], [1, '#d5dadd'])).p('M84 312H328V336Q328 344 320 344H92Q84 344 84 336Z', p.lin(84, 0, 328, 0, [0, '#ffd34f'], [1, '#e0a516']));
  p.l('M126 240V292M100 266H152', '#c9302c', 13, { cap: 'butt' }).l('M262 266H312', '#1b2125', 13, { cap: 'butt' }).p('M218 226L182 276H203L192 308L236 254H213L228 226Z', p.lin(182, 226, 236, 308, [0, '#ffcf3d'], [1, '#d98f06']));
  p.l('M104 328H176M190 328H232', '#5b4300', 6, { o: 0.65 });
});

/* The tyre changer: cabinet with pedals, turning table with the wheel on it, column with the arm. */
const wisselOnder = teken('bandenwisselaar-onder', (p) => {
  p.grond(238, 426, 196, 20, 0.45);
  // Column at the back
  kast(p, 352, 62, 40, 260, 26, 16, '#c8332e', 5);
  p.p(blok(360, 150, 22, 60, 3), '#8f1f1c').e(372, 118, 13, 13, '#f4f6f7').e(372, 118, 13, 13, 'none', { stroke: '#39434b', sw: 3 }).l('M372 118L379 111', '#c9302c', 3);
  kast(p, 70, 312, 278, 108, 74, 44, '#c8332e', 8);
  p.p(blok(84, 326, 250, 40, 5), '#a32622', { o: 0.75 }).l('M100 346H214', '#ffffff', 8, { o: 0.85 }).l('M100 358H168', '#ffffff', 4, { o: 0.6 });
  p.p(blok(92, 386, 214, 26, 5), '#14191c');
  for (const x of [104, 158, 212, 262]) p.p(`M${x} 392H${x + 32}L${x + 36} 420H${x - 4}Z`, verf(p, x, 392, x + 32, 422, '#4b565e')).l(`M${x + 3} 401H${x + 30}M${x + 1} 409H${x + 32}`, '#14191c', 2.6);
  p.op(zij(70, 312, 278, 108, 74, 44), () => { for (let i = 0; i < 5; i++) p.l(`M0.2 ${0.3 + i * 0.1}H0.8`, '#5c1210', 3); });
  // The turning table with its clamps
  p.p('M176 284H224V310H176Z', staal(p, 176, 0, 224, 0, '#7d8a93')).p('M104 262V276C120 304 280 304 296 276V262Z', staal(p, 104, 0, 296, 0, '#8d99a1')).e(200, 262, 96, 26, '#6b7780');
});
const wisselWiel = teken('bandenwisselaar-wiel', (p) => {
  p.p('M56 196C52 212 52 236 58 250C78 292 322 292 342 250C348 236 348 212 344 196Z', p.lin(52, 0, 348, 0, [0, '#1a1f23'], [0.25, '#4a545b'], [0.5, '#2a3136'], [1, '#0d1012']));
  // Tread blocks on the side of the tyre
  for (let i = 0; i <= 21; i++) {
    const a = Math.PI * (0.07 + 0.84 * (i / 21));
    const [x, y] = [200 - 146 * Math.cos(a), 208 + 42 * Math.sin(a)];
    p.l(`M${Math.round(x)} ${Math.round(y)}L${Math.round(x + 4)} ${Math.round(y + 30)}`, '#0b0e10', 4.5, { cap: 'butt', o: 0.85 });
  }
  p.l('M56 230C80 272 320 272 344 230', '#0b0e10', 3.4);
  p.e(200, 196, 146, 46, p.lin(70, 160, 330, 236, [0, '#5b666e'], [0.35, '#333c42'], [1, '#14191c'])).e(200, 195, 122, 37, 'none', { stroke: '#6d7981', sw: 2, o: 0.7 }).e(200, 196, 98, 29, '#0d1012');
  // Rim: outer lip, the well, five spokes
  p.e(200, 194, 92, 27, staal(p, 110, 170, 290, 220, '#b9c3ca')).e(200, 197, 80, 22.5, '#4b565e');
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 + 0.35;
    p.p(`M${200 + 14 * Math.cos(a - 0.6)} ${199 + 4 * Math.sin(a - 0.6)}L${200 + 78 * Math.cos(a - 0.2)} ${196 + 22 * Math.sin(a - 0.2)}L${200 + 78 * Math.cos(a + 0.2)} ${196 + 22 * Math.sin(a + 0.2)}L${200 + 14 * Math.cos(a + 0.6)} ${199 + 4 * Math.sin(a + 0.6)}Z`.replace(/\d+\.\d+/g, (n) => (+n).toFixed(1)), staal(p, 130, 176, 270, 220, '#c8d0d6'));
  }
  p.e(200, 199, 24, 7.5, staal(p, 176, 192, 224, 206, '#c8d0d6')).e(200, 200, 10, 3.4, '#1b2125');
});
const wisselArm = teken('bandenwisselaar-arm', (p) => {
  p.e(268, 34, 10, 4, '#59656d').p('M258 34C262 38 274 38 278 34V172H258Z', staal(p, 258, 0, 278, 0)).l('M264 38V168', '#ffffff', 2, { o: 0.8 });
  p.p('M236 64L254 52H352V64Z', '#e88a84').p('M236 64H352V96H236Z', verf(p, 236, 60, 240, 100, '#c8332e')).p('M246 56H290V104H246Z', verf(p, 246, 56, 290, 104, '#39434b')).l('M290 80H312', '#14191c', 9).e(316, 80, 9, 9, '#14191c').e(314, 77, 4, 3, '#7d8a93');
});
const wisselKop = teken('bandenwisselaar-kop', (p) => {
  p.p('M250 140H286V166H250Z', verf(p, 250, 140, 286, 166, '#4b565e')).p('M240 164H288C300 164 306 172 304 182L298 206C286 214 262 212 256 204L250 186L236 178Z', verf(p, 240, 160, 300, 212, '#2b343a')).l('M246 169H288', '#8a969e', 4, { o: 0.8 });
});
export const bandenwisselaar = () => (
  <g>
    {wisselOnder()}
    {wisselWiel()}
    <Move kind="from" dy={-22}>{wisselKop()}</Move>
    {wisselArm()}
  </g>
);

/* The baler: cardboard under the press plate, the finished bale behind the door. */
const persAchter = teken('balenpers-achter', (p) => {
  p.grond(232, 434, 190, 20, 0.45);
  // Cylinder with its hoses and the pump
  p.p('M250 84H330V104H250Z', verf(p, 250, 84, 330, 104, '#4b565e')).p('M214 18H252V100H214Z', staal(p, 214, 0, 252, 0, '#8d99a1')).p('M208 12H258V26H208Z', staal(p, 208, 0, 258, 0, '#69747b')).l('M252 30C290 30 288 56 288 88', '#14191c', 7).p(blok(284, 58, 56, 34, 8), verf(p, 284, 58, 340, 92, '#4b565e')).l('M296 62V88M306 62V88M316 62V88', '#20272c', 3);
  kast(p, 92, 122, 236, 304, 82, 50, '#2f74ae', 7);
  p.op(zij(92, 122, 236, 304, 82, 50), () => {
    p.l('M0.1 0.4H0.9M0.1 0.9H0.9', '#0f3252', 3, { o: 0.7 }).p('M0.2 0.1H0.8V0.4H0.2Z', '#dfe4e7').e(0.5, 0.19, 0.17, 0.06, '#e8b93a').e(0.5, 0.185, 0.12, 0.045, '#c9302c').e(0.37, 0.31, 0.08, 0.03, '#3fae5a').e(0.63, 0.31, 0.08, 0.03, '#20272c');
  });
  p.p(blok(112, 156, 196, 124, 3), p.lin(0, 156, 0, 280, [0, '#0d1418'], [1, '#27323a']));
});
const persKarton = teken('balenpers-karton', (p) => {
  const c = '#c99a63';
  p.p('M112 280V250L150 244L196 252L240 243L308 250V280Z', verf(p, 0, 244, 0, 282, c)).p('M124 252L160 230L206 240L198 254L150 250Z', tint(c, 0.25)).p('M206 240L262 226L296 246L240 252Z', tint(c, 0.1));
  p.l('M112 262H308M112 271H308', '#8a5f31', 2.4, { o: 0.7 }).l('M160 230L150 250M262 226L250 248', '#8a5f31', 2);
});
const persPlaat = teken('balenpers-plaat', (p) => {
  p.p('M112 60H308V218H112Z', p.lin(112, 0, 308, 0, [0, '#59656d'], [0.3, '#a9b4bb'], [1, '#59656d'])).p('M190 60H230V212H190Z', staal(p, 190, 0, 230, 0)).p('M108 210H312V232H108Z', verf(p, 0, 208, 0, 234, '#69747b')).l('M112 213H308', '#dfe5e8', 3);
});
const persVoor = teken('balenpers-voor', (p) => {
  p.l('M112 280V156H308', '#0f3252', 5, { o: 0.7 }).l('M112 281H308V158', '#8dbfe6', 4, { o: 0.8 });
  // Safety strip and the bar of the sliding gate
  p.v(blok(104, 136, 212, 16, 2), '#efb82e', () => { for (let x = 90; x < 330; x += 28) p.p(`M${x} 152L${x + 16} 136H${x + 30}L${x + 14} 152Z`, '#20272c'); });
  // The door the bale comes out of: hinges, ribs and the locking wheel
  p.p(blok(108, 296, 204, 116, 4), '#143c60').p(blok(112, 300, 196, 108, 4), verf(p, 112, 300, 308, 408, '#3a82bd'));
  for (const y of [318, 354, 390]) p.p(`M118 ${y - 7}H302V${y + 7}H118Z`, verf(p, 0, y - 8, 0, y + 9, '#2a689f'));
  for (const y of [314, 392]) p.p(blok(98, y - 11, 22, 22, 3), staal(p, 98, y - 11, 98, y + 11, '#7d8a93'));
  p.e(264, 355, 27, 27, '#0f2b45', { o: 0.5 }).e(262, 352, 25, 25, 'none', { stroke: '#20272c', sw: 8 }).l('M262 328V376M238 352H286', '#20272c', 6).e(262, 352, 7, 7, '#a9b4bb').l('M244 336C250 329 258 327 264 328', '#8a969e', 3);
});
export const balenpers = () => (
  <g>
    <defs><clipPath id="echt-balenpers-mond"><path d="M28 39H77V70H28Z" /></clipPath></defs>
    {persAchter()}
    <g clipPath="url(#echt-balenpers-mond)">
      {persKarton()}
      <Move kind="from" dy={-20}>{persPlaat()}</Move>
    </g>
    {persVoor()}
  </g>
);

/* The pipe rail trolley of a greenhouse: it drives on the heating pipes, with a scissor lift. */
function railbuis(p: Teken, x0: number, x1: number, y: number, r: number): void {
  p.p(`M${x0} ${y - r}H${x1}C${x1 + r * 0.6} ${y - r} ${x1 + r * 0.6} ${y + r} ${x1} ${y + r}H${x0}Z`, p.lin(0, y - r, 0, y + r, [0, '#c9d1d5'], [0.25, '#ffffff'], [0.5, '#dfe5e8'], [0.85, '#8a969e'], [1, '#b4bfc6'])).e(x0, y, r * 0.42, r, '#aab5bc').e(x0 + 1, y, r * 0.28, r * 0.68, '#20272c');
  for (const x of [x0 + 70, x1 - 60]) p.p(`M${x} ${y + r - 2}H${x + 10}V${y + r + 20}H${x + 24}V${y + r + 26}H${x - 14}V${y + r + 20}H${x}Z`, '#59656d');
}
function flenswiel(p: Teken, x: number, y: number, r: number): void {
  p.e(x + 4, y, r + 5, r + 5, '#14191c').e(x, y, r + 4, r + 4, staal(p, x - r, y - r, x + r, y + r, '#69747b')).e(x, y, r - 2, r - 2, verf(p, x - r, y - r, x + r, y + r, '#39434b')).e(x, y, 6, 6, '#c8d0d6');
}
const railOnder = teken('buisrailkar-onder', (p) => {
  p.grond(240, 436, 214, 14, 0.4);
  railbuis(p, 72, 448, 344, 14);
  flenswiel(p, 160, 312, 18);
  flenswiel(p, 366, 312, 18);
});
const railBak = teken('buisrailkar-bak', (p) => {
  kast(p, 88, 298, 252, 42, 62, 38, '#3f8f52', 5);
  p.p(blok(104, 306, 74, 26, 3), '#1c4a29').l('M112 314H168M112 323H156', '#8bd096', 3).p(blok(196, 304, 60, 30, 3), verf(p, 196, 304, 256, 334, '#20272c')).e(282, 319, 9, 9, '#efb82e').e(282, 318, 6.5, 6.5, '#c9302c');
});
const railSchaar = teken('buisrailkar-schaar', (p) => {
  for (const [dx, dy, o] of [[46, -28, -0.35], [0, 0, 0]] as const) p.g(`translate(${dx} ${dy})`, () => {
    for (const d of ['M112 296L308 206', 'M308 296L112 206']) p.l(d, '#39434b', 17).l(d, tint('#a4b0b8', o), 12).l(d, '#ffffff', 2.4, { o: o ? 0.3 : 0.7, t: 'translate(0 -3)' });
    p.e(210, 251, 10, 10, '#39434b').e(209, 250, 6, 6, '#dfe5e8');
  });
});
const railPlateau = teken('buisrailkar-plateau', (p) => {
  const c = '#e9b12a';
  const buisje = (d: string, w = 9) => p.l(d, tint(c, -0.5), w + 2).l(d, c, w).l(d, tint(c, 0.65), 2.6, { o: 0.8, t: 'translate(-1.5 -1.5)' });
  buisje('M152 142V46H404V142');
  buisje('M152 94H404M278 142V46', 7);
  kast(p, 88, 178, 256, 28, 62, 38, c, 4);
  p.op(plane([88, 178], [344, 178], [406, 140], [150, 140]), () => {
    p.p('M0 0.1H1V0.9H0Z', '#8a969e');
    for (let i = 0; i < 12; i++) p.l(`M${0.06 + i * 0.08} 0.1V0.9`, '#59656d', 2.4);
  });
  p.v('M96 184H336V200H96Z', c, () => { for (let x = 90; x < 340; x += 32) p.p(`M${x} 200L${x + 12} 184H${x + 26}L${x + 14} 200Z`, '#20272c', { o: 0.85 }); });
  buisje('M344 178V82L404 46M344 130L404 94');
  buisje('M94 178V82H344');
  buisje('M94 130H344M94 82L152 46', 7);
});
const railVoor = teken('buisrailkar-voor', (p) => {
  railbuis(p, 34, 408, 392, 17);
  flenswiel(p, 126, 354, 22);
  flenswiel(p, 306, 354, 22);
});
export const buisrailkar = () => (
  <g>
    {railOnder()}
    {railBak()}
    <Move kind="sag" grow={0.3} once>{railSchaar()}</Move>
    <Move kind="slow" dy={20}>{railPlateau()}</Move>
    {railVoor()}
  </g>
);

/* The machine of the workshop: a cabinet with a window on the gears, a screen with buttons, the stack light. */
const machineKast = (storing: boolean) => teken(storing ? 'machine-storing' : 'machine-aan', (p) => {
  const c = storing ? '#8b969d' : '#2f74ae';
  p.grond(240, 428, 214, 18, 0.45);
  for (const x of [76, 322]) p.p(blok(x, 398, 48, 24, 4), verf(p, x, 398, x + 48, 422, '#39434b'));
  // Stack light
  p.p('M330 88H342V122H330Z', staal(p, 330, 0, 342, 0));
  for (const [y, k, aan] of [[24, '#d6352f', storing], [46, '#f0a526', false], [68, '#3fae5a', !storing]] as const) {
    if (aan) p.gloed(336, y + 10, 46, 34, k, 0.55);
    p.p(blok(320, y, 32, 21, 3), p.buis(aan ? tint(k, 0.25) : tint(k, -0.35), 320, 0, 352, 0));
  }
  p.p('M318 22C318 12 354 12 354 22V26H318Z', '#39434b').p('M318 88H354V96H318Z', '#39434b');
  kast(p, 46, 140, 328, 260, 66, 42, '#d9dfe3', 9);
  p.p('M46 346H374V391Q374 400 365 400H55Q46 400 46 391Z', verf(p, 46, 346, 300, 400, c)).p('M374 346L440 304V350Q440 358 434 361L374 400Z', tint(c, -0.45)).p('M46 162H374V172H46Z', c).p('M374 162L440 120V130L374 172Z', tint(c, -0.4));
  p.op(zij(46, 140, 328, 260, 66, 42), () => { for (let i = 0; i < 6; i++) p.l(`M0.2 ${0.28 + i * 0.055}H0.8`, '#59656d', 3.4); });
  // Door with its window and handle
  p.p(blok(62, 186, 190, 148, 8), '#8a969e').p(blok(66, 189, 182, 142, 7), verf(p, 66, 189, 248, 331, '#c3ccd1')).p(blok(80, 202, 154, 116, 6), '#0f1519').p(blok(84, 206, 146, 108, 4), p.lin(0, 206, 0, 314, [0, '#1d272e'], [1, '#39464f']));
  // Control panel
  p.p(blok(268, 186, 92, 148, 6), '#59656d').p(blok(271, 188, 86, 142, 5), verf(p, 271, 188, 357, 330, '#39434b')).p(blok(279, 197, 70, 46, 3), '#0d1418').p(blok(282, 200, 64, 40, 2), storing ? '#5a1a18' : p.lin(282, 200, 346, 240, [0, '#5fb7e0'], [1, '#1d5f8a']));
  if (storing) p.p('M314 206L330 233H298Z', '#f6c342').l('M314 215V223M314 228V228.5', '#20272c', 3.4);
  else p.l('M288 231L300 218L310 225L324 209L340 214', '#d8f2c4', 3.6).l('M288 207H304', '#ffffff', 3, { o: 0.8 });
  for (let i = 0; i < 6; i++) p.p(blok(281 + (i % 3) * 24, 250 + Math.floor(i / 3) * 14, 18, 9, 2), '#aab5bc');
  knop(p, 292, 304, 11, storing ? '#5f7a66' : '#3fae5a');
  p.e(334, 304, 18, 18, '#efb82e');
  knop(p, 334, 303, 11, '#d6352f');
});
const machineAan = machineKast(false);
const machineStuk = machineKast(true);
const wielGroot = teken('machine-wiel', (p) => tandwiel(p, 0, 0, 46, 14, 0));
const wielKlein = teken('machine-wieltje', (p) => tandwiel(p, 0, 0, 28, 9, 0.35));
const machineRuit = teken('machine-ruit', (p) => {
  p.p('M84 206H140L98 314H84Z', '#ffffff', { o: 0.14 }).p('M156 206H176L134 314H114Z', '#ffffff', { o: 0.1 }).p(blok(240, 236, 9, 50, 4), staal(p, 240, 0, 249, 0, '#69747b'));
});
export function machine({ fault = false, run = false }: { fault?: boolean; run?: boolean }): JSX.Element {
  const groot = <g transform="translate(35 65.5)">{wielGroot()}</g>;
  return (
    <g>
      {fault ? machineStuk() : machineAan()}
      <g transform="translate(51 58)">{wielKlein()}</g>
      {run ? <Move kind="turn" turn={-100} at={[35, 65.5]}>{groot}</Move> : groot}
      {machineRuit()}
    </g>
  );
}

/* The mixing tank with its stirrer; also the source of a batch. */
const vatOnder = teken('mengvat-onder', (p) => {
  p.grond(240, 432, 190, 18, 0.42);
  for (const [x, k] of [[176, -0.35], [304, -0.35], [112, 0], [368, 0]] as const) {
    const y = k ? 408 : 426;
    p.p(`M${x - 9} 330H${x + 9}V${y}H${x - 9}Z`, staal(p, x - 9, 0, x + 9, 0, tint('#a4b0b8', k))).p(`M${x - 18} ${y}C${x - 18} ${y - 8} ${x + 18} ${y - 8} ${x + 18} ${y}V${y + 5}H${x - 18}Z`, '#39434b');
  }
  p.p('M226 360H254V392H226Z', staal(p, 226, 0, 254, 0)).p('M220 386H260V396H220Z', '#59656d').l('M254 376H282', '#c9302c', 9);
  p.p('M92 176V318C100 362 170 376 240 376C310 376 380 362 388 318V176Z', p.lin(92, 0, 388, 0, [0, '#8a969e'], [0.12, '#f7f9fa'], [0.24, '#cfd7dc'], [0.5, '#aab5bc'], [0.62, '#dfe5e8'], [0.85, '#7d8991'], [1, '#aab5bc']));
  for (const y of [236, 318]) p.l(`M92 ${y}C100 ${y + 40} 380 ${y + 40} 388 ${y}`, '#5f6b73', 5, { o: 0.8 }).l(`M92 ${y - 3}C100 ${y + 37} 380 ${y + 37} 388 ${y - 3}`, '#ffffff', 2.4, { o: 0.8 });
  p.p(blok(132, 284, 58, 26, 3), '#39434b', { t: 'skewY(6) translate(0 -14)' }).l('M142 296H180M142 303H168', '#dfe5e8', 3, { t: 'skewY(6) translate(0 -14)' });
  // The rim and the paint a little below it
  p.e(240, 176, 150, 42, staal(p, 90, 140, 390, 214, '#c3ccd1')).e(240, 178, 138, 36, '#4b565e').p('M103 184C110 154 170 146 240 146C310 146 370 154 377 184C370 210 310 218 240 218C170 218 110 210 103 184Z', p.lin(103, 0, 377, 0, [0, '#c98a0c'], [0.35, '#f7c23c'], [0.7, '#eda92a'], [1, '#b87708']));
});
const vatDraai = teken('mengvat-draai', (p) => {
  // Streaks of the second colour, seen from right above; the picture lays them flat
  for (const a of [0, 180]) p.g(`rotate(${a})`, () => {
    p.p('M8 -10C34 -30 60 -20 74 6C92 44 60 92 6 96C-40 98 -84 74 -104 30C-86 66 -44 84 0 78C44 72 66 40 52 14C44 -2 26 -4 8 -10Z', '#e8711b').p('M20 -30C54 -44 92 -20 104 16C100 -30 62 -66 14 -64Z', '#ffe08a', { o: 0.8 }).l('M-20 58C10 62 34 48 42 30', '#fff0bd', 5, { o: 0.8 });
  });
});
const vatRoerder = teken('mengvat-roerder', (p) => {
  p.e(240, 188, 26, 8, '#a8650a', { o: 0.7 }).p('M232 92H248V188C246 191 234 191 232 188Z', staal(p, 232, 0, 248, 0, '#8d99a1'));
  // The beam across the tank, the gearbox and the motor with its cooling ribs
  p.p('M84 116H396V136H84Z', verf(p, 0, 112, 0, 138, '#59656d')).p('M84 116L92 108H404L396 116Z', '#aab5bc').p('M84 136H102V178H84ZM378 136H396V178H378Z', '#4b565e');
  p.p(blok(206, 82, 68, 40, 6), verf(p, 206, 82, 274, 122, '#2a689f')).p('M212 24C212 14 268 14 268 24V84H212Z', p.buis('#2f74ae', 212, 0, 268, 0));
  for (let x = 219; x < 266; x += 8) p.l(`M${x} 34V78`, '#143c60', 3, { o: 0.75 });
  p.p('M210 22C210 8 270 8 270 22V32H210Z', p.buis('#39434b', 210, 0, 270, 0)).p(blok(266, 44, 26, 28, 4), verf(p, 266, 44, 292, 72, '#39434b')).l('M292 62C330 62 334 100 352 110', '#14191c', 6);
  bout(p, 216, 114, 4); bout(p, 264, 114, 4);
});
/** The tank; `draait`: the paint goes round in it. */
export const mengvat = (draait = true) => {
  const verfje = vatDraai();
  return (
    <g>
      <defs><clipPath id="echt-mengvat-verf"><path d="M26.5 46C27.5 38.5 42.5 36.8 60 36.8S92.5 38.5 93.5 46C92.5 52.5 77.5 54.3 60 54.3S27.5 52.5 26.5 46Z" /></clipPath></defs>
      {vatOnder()}
      <g clipPath="url(#echt-mengvat-verf)">
        <g transform="translate(60 45.6) scale(1.15 0.3)">{draait ? <Move kind="turn" turn={-120} at={[0, 0]}>{verfje}</Move> : verfje}</g>
      </g>
      {vatRoerder()}
    </g>
  );
};

/* The mortar mixer: a two-handed tool with a spiral paddle, in a builder's bucket. */
const MORTEL = '#9a958a';
const kuip = teken('mixer-kuip', (p) => {
  p.grond(240, 432, 164, 18, 0.45);
  p.e(240, 274, 142, 36, '#0f1315').e(240, 282, 128, 30, p.lin(112, 0, 368, 0, [0, '#6f6a60'], [0.4, '#b5b0a4'], [1, '#6a655b']));
  p.l('M150 280C180 262 300 262 334 282M172 292C200 276 280 278 308 294', '#d2cdc1', 5, { o: 0.65 }).l('M160 290C190 304 290 304 322 288', '#6a655b', 5, { o: 0.6 });
});
const spindel = teken('mixer-spindel', (p) => {
  p.p('M233 116H247V330H233Z', staal(p, 233, 0, 247, 0));
  for (const [y, k] of [[196, 0], [236, 0], [276, 0]] as const) {
    p.l(`M186 ${y}C200 ${y - 16} 280 ${y - 18} 296 ${y - 4}`, '#4e5960', 11, { o: 1 - k });
    p.l(`M296 ${y - 4}C300 ${y + 16} 190 ${y + 22} 184 ${y + 40}`, '#59656d', 15, { cap: 'butt' }).l(`M296 ${y - 6}C300 ${y + 13} 190 ${y + 19} 184 ${y + 37}`, '#c3ccd1', 9, { cap: 'butt' }).l(`M290 ${y + 2}C270 ${y + 12} 220 ${y + 18} 196 ${y + 26}`, '#ffffff', 2.6, { o: 0.8 });
  }
  p.p('M224 92H256L252 124H228Z', staal(p, 224, 0, 256, 0, '#69747b'));
});
const mixerHuis = teken('mixer-huis', (p) => {
  // The frame with its two grips, then the motor in the middle
  for (const s of [1, -1]) p.g(s > 0 ? undefined : 'translate(480 0) scale(-1 1)', () => {
    p.l('M262 74C300 78 330 72 352 46', '#14191c', 22).l('M262 72C300 76 330 70 352 44', '#4b565e', 14).l('M352 52L372 10', '#0d1012', 28).l('M351 48L370 10', '#39434b', 19).l('M346 42L361 12', '#8a969e', 3.4, { o: 0.7 });
  });
  p.p(blok(360, 26, 12, 24, 4), '#c9302c', { t: 'rotate(24 366 38)' });
  p.p('M202 8C202 -6 278 -6 278 8V62L268 98H212L202 62Z', p.lin(202, 0, 278, 0, [0, '#1f7c84'], [0.25, '#5fc0c6'], [0.5, '#26919a'], [1, '#0d4a50'])).p('M202 6C202 -10 278 -10 278 6V18H202Z', p.buis('#39434b', 202, 0, 278, 0));
  for (let y = 28; y < 50; y += 8) p.l(`M214 ${y}H266`, '#0a3539', 3.4);
  p.p(blok(218, 58, 44, 18, 2), '#ffffff', { o: 0.92 }).l('M225 67H254', '#26919a', 6);
});
const kuipVoor = teken('mixer-kuipvoor', (p) => {
  p.p('M112 284C128 316 352 316 368 284L366 296H114Z', MORTEL).l('M130 298C180 312 300 312 350 298', '#c6c1b5', 4, { o: 0.7 });
  p.p('M98 274C108 324 372 324 382 274L352 416C346 436 134 436 128 416Z', p.lin(98, 0, 382, 0, [0, '#20272c'], [0.16, '#6a767e'], [0.34, '#39434b'], [0.75, '#171d21'], [1, '#2b343a'])).l('M99 276C112 324 368 324 381 276', '#7d8a93', 5).l('M106 304C124 346 356 346 374 304', '#0d1113', 5, { o: 0.8 });
  p.p('M112 300C100 298 92 306 96 318H114ZM368 300C380 298 388 306 384 318H366Z', '#20272c').l('M104 312C112 372 170 398 240 398C310 398 368 372 376 312', '#8a969e', 5).p('M196 392H284V404H196Z', verf(p, 0, 392, 0, 404, '#59656d'));
});
const roerPijl = teken('mixer-pijl', (p) => {
  p.l('M168 286C196 304 276 306 312 290', '#ffffff', 12, { o: 0.9 }).l('M168 286C196 304 276 306 306 293', '#e8711b', 8).p('M298 278L330 280L308 304Z', '#e8711b', { stroke: '#ffffff', sw: 3 });
});
export const mixer = () => (
  <g transform="translate(6 10.5) scale(.9)">
    {kuip()}
    <Move kind="from" dy={-26}>
      <defs><clipPath id="echt-mixer-diep"><path d="M0 -40H120V73C90 77 30 77 0 73Z" /></clipPath></defs>
      <g clipPath="url(#echt-mixer-diep)">{spindel()}</g>
      {mixerHuis()}
    </Move>
    {kuipVoor()}
    <Move kind="show">{roerPijl()}</Move>
  </g>
);

/* The pressure washer: machine on wheels, hose, lance. */
const spuitMachine = teken('hogedrukspuit-machine', (p) => {
  p.grond(170, 430, 150, 17, 0.42);
  p.l('M178 330C300 340 300 230 236 214C190 202 160 190 160 158', '#0b0e10', 15).l('M178 327C296 336 296 230 234 212C188 200 158 188 158 158', '#39434b', 6);
  // Push handle, back wheel
  p.l('M84 260V132C84 118 92 112 104 112H176C188 112 196 118 196 132V260', '#20272c', 15).l('M82 260V132C82 116 92 110 104 110H176', '#7d8a93', 4).e(212, 398, 26, 28, '#0f1315');
  p.p('M62 262C60 228 78 212 104 210H180C206 212 224 228 224 262L232 372C232 392 222 400 206 400H78C62 400 52 392 54 372Z', p.lin(54, 0, 232, 0, [0, '#d99a12'], [0.18, '#ffe07a'], [0.42, '#f7c12e'], [0.8, '#c4830a'], [1, '#8f5c05'])).l('M72 256C74 234 86 222 106 220H160', '#fff3c4', 5, { o: 0.8 });
  p.p('M86 238H200V292C200 300 194 304 186 304H100C92 304 86 300 86 292Z', p.lin(86, 238, 200, 304, [0, '#4b565e'], [1, '#14191c']));
  p.e(122, 270, 21, 21, '#0b0e10').e(121, 268, 18, 18, staal(p, 104, 250, 138, 286, '#7d8a93')).l('M121 268L132 257', '#c9302c', 6).e(172, 270, 17, 17, '#f4f6f7').e(172, 270, 17, 17, 'none', { stroke: '#8a969e', sw: 3 }).l('M172 270L163 260', '#c9302c', 3);
  p.p('M70 326H216L218 344H68Z', '#8f5c05', { o: 0.5 }).l('M78 356H208M78 368H208M80 380H206', '#8f5c05', 4, { o: 0.7 });
  p.e(178, 328, 13, 11, '#59656d').e(177, 327, 8, 7, '#c8d0d6');
  p.e(88, 396, 34, 35, '#0f1315').e(84, 395, 33, 34, p.lin(54, 364, 114, 428, [0, '#59656d'], [0.4, '#2b343a'], [1, '#0b0e10'])).e(84, 395, 19, 20, verf(p, 66, 376, 102, 414, '#f0b62a')).e(84, 395, 6, 6, '#39434b');
});
const spuitStraal = teken('hogedrukspuit-straal', (p) => {
  const w = p.lin(330, 0, 470, 0, [0, '#ffffff', 0.95], [0.35, '#a9dcf5', 0.75], [1, '#6cbbe6', 0.15]);
  p.p('M326 108C366 96 420 68 466 44C474 84 474 140 464 178C420 152 366 126 326 114Z', w);
  p.l('M340 108L440 66M344 110L456 94M344 112L456 130M340 114L436 156', '#ffffff', 4, { o: 0.9 }).l('M356 104L446 80M360 116L450 146M400 111H462', '#3f9fd6', 3, { o: 0.7 });
  for (const [x, y, r] of [[452, 52, 5], [470, 78, 4], [462, 112, 5], [474, 142, 4], [448, 164, 5], [430, 74, 3], [436, 142, 3]] as const) p.e(x, y, r, r, '#4fa9dc', { o: 0.85 }).e(x - r * 0.3, y - r * 0.3, r * 0.35, r * 0.35, '#ffffff');
});
const spuitLans = teken('hogedrukspuit-lans', (p) => {
  p.p('M176 104H316V118H176Z', staal(p, 0, 104, 0, 118)).p('M306 99H330L334 104V118L330 123H306Z', verf(p, 0, 98, 0, 124, '#39434b')).p('M170 98H196V124H170Z', verf(p, 0, 98, 0, 124, '#20272c'));
  p.p('M112 92C124 82 160 82 182 96V124C168 130 160 130 152 134L174 186C178 198 164 206 152 200L142 190L122 134C108 126 102 104 112 92Z', p.lin(112, 84, 160, 196, [0, '#59656d'], [0.4, '#2b343a'], [1, '#0f1315'])).p('M118 96C130 88 158 90 176 100V108C158 100 130 98 116 106Z', '#f7c12e').p('M160 132C176 140 184 156 182 174L174 172C174 158 168 146 154 138Z', '#c9302c');
});
export const hogedrukspuit = () => (
  <g>
    {spuitMachine()}
    <Move kind="grow" grow={0.15}>{spuitStraal()}</Move>
    {spuitLans()}
    {/* The user's hand round the grip */}
    <Hand pose="fist" x={27} y={39} rotate={72} scale={0.6} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={60} />
  </g>
);

/* The turning table of assembly work: a round table with clamping slots, a flanged housing bolted on it. */
const tafelVoet = teken('draaitafel-voet', (p) => {
  p.grond(240, 424, 178, 20, 0.45);
  p.p('M124 392C124 372 180 362 240 362C300 362 356 372 356 392V404C356 424 300 432 240 432C180 432 124 424 124 404Z', '#14191c').e(240, 390, 116, 28, verf(p, 140, 366, 330, 414, '#4b565e'));
  for (const [x, y] of [[146, 390], [334, 390], [190, 408], [290, 408]]) bout(p, x, y, 7);
  p.p('M186 296H294L304 390C286 400 194 400 176 390Z', p.lin(176, 0, 304, 0, [0, '#1c5587'], [0.25, '#6fb0df'], [0.5, '#2f74ae'], [1, '#123657'])).p(blok(276, 332, 84, 42, 9), verf(p, 276, 332, 360, 374, '#39434b')).l('M296 338V368M308 338V368M320 338V368M332 338V368', '#14191c', 4).e(360, 353, 8, 20, '#59656d');
  p.p('M60 262V290C78 334 402 334 420 290V262Z', p.lin(60, 0, 420, 0, [0, '#59656d'], [0.15, '#e9eef0'], [0.32, '#a4b0b8'], [0.55, '#7d8991'], [0.7, '#b9c3ca'], [1, '#4b565e'])).l('M62 288C84 330 396 330 418 288', '#39434b', 4, { o: 0.7 });
  p.e(240, 262, 180, 54, p.lin(80, 220, 400, 304, [0, '#f4f7f8'], [0.4, '#b9c3ca'], [0.6, '#dfe5e8'], [1, '#8a969e'])).e(240, 262, 172, 50, 'none', { stroke: '#8a969e', sw: 2 });
});
const tafelBlad = teken('draaitafel-blad', (p) => {
  for (let i = 0; i < 6; i++) p.l('M92 0H164', '#39434b', 15, { t: `rotate(${i * 60 + 12})`, cap: 'butt' }).l('M92 3H164', '#8a969e', 5, { t: `rotate(${i * 60 + 12})`, cap: 'butt' });
  for (let i = 0; i < 6; i++) p.e(134 * Math.cos(i * 1.0472 + 0.73), 134 * Math.sin(i * 1.0472 + 0.73), 7, 7, '#39434b');
});
const huisFlens = teken('draaitafel-flens', (p) => {
  p.p('M154 236V250C166 280 314 280 326 250V236Z', p.lin(154, 0, 326, 0, [0, '#a5400a'], [0.25, '#f59a4e'], [0.5, '#dd6b1f'], [1, '#7a2d05'])).e(240, 236, 86, 26, p.lin(160, 214, 320, 260, [0, '#ffb77a'], [0.5, '#e8782a'], [1, '#b34a0c']));
});
const flensBouten = teken('draaitafel-bouten', (p) => {
  for (let i = 0; i < 6; i++) p.e(70 * Math.cos(i * 1.0472), 70 * Math.sin(i * 1.0472), 9, 9, '#4b565e').e(70 * Math.cos(i * 1.0472) - 1, 70 * Math.sin(i * 1.0472) - 3, 6, 6, '#dfe5e8');
});
const huisKap = teken('draaitafel-kap', (p) => {
  p.p('M186 236C188 214 190 190 190 128H290C290 190 292 214 294 236C280 250 200 250 186 236Z', p.lin(186, 0, 294, 0, [0, '#a5400a'], [0.22, '#ffb77a'], [0.45, '#e8782a'], [0.8, '#a5400a'], [1, '#7a2d05'])).l('M190 158C206 170 274 170 290 158M190 196C206 208 274 208 291 196', '#8a3507', 4, { o: 0.6 });
  p.e(240, 128, 50, 15, p.lin(190, 114, 290, 142, [0, '#ffd0a6'], [1, '#d5651d'])).e(240, 128, 36, 10.5, staal(p, 204, 118, 276, 138, '#c3ccd1')).e(240, 129.5, 27, 7.5, '#14191c');
});
const draaiPijl = teken('draaitafel-pijl', (p) => {
  p.l('M52 332C96 380 366 384 420 338', '#ffffff', 17, { o: 0.9 }).l('M52 332C96 380 366 384 414 342', '#2f8fce', 11).p('M392 332L440 314L430 364Z', '#2f8fce', { stroke: '#ffffff', sw: 3 });
});
export const draaitafel = () => (
  <g>
    {tafelVoet()}
    <g transform="translate(60 65.5) scale(1 0.29)"><Move kind="turn" turn={30} at={[0, 0]}>{tafelBlad()}</Move></g>
    {huisFlens()}
    <g transform="translate(60 59) scale(1 0.29)"><Move kind="turn" turn={30} at={[0, 0]}>{flensBouten()}</Move></g>
    {huisKap()}
    {draaiPijl()}
  </g>
);

/* The notched trowel, combing the glue on a floor. */
const lijmVloer = teken('lijmkam-vloer', (p) => {
  p.p('M34 378L150 216H452L340 378Z', p.lin(60, 220, 380, 380, [0, '#b9bdbe'], [1, '#93999c'])).p('M34 378H340V390H34Z', '#787e82').p('M340 378L452 216V228L340 390Z', '#666c70');
  p.p('M70 368C60 360 78 348 80 336L154 236C166 224 190 230 214 226C262 224 330 222 420 228C430 236 414 246 406 258L334 356C322 370 300 364 280 368C230 372 150 366 70 368Z', '#b3aa98').p('M70 364C62 356 78 344 80 332L154 232C166 220 190 226 214 222C262 220 330 218 420 224C428 232 414 242 406 254L334 352C322 366 300 360 280 364C230 368 150 362 70 364Z', '#ded6c4');
});
const lijmRillen = teken('lijmkam-rillen', (p) => {
  for (let i = 0; i < 11; i++) {
    const x = 86 + i * 23.5;
    const d = `M${x} 360C${x + 24} 330 ${x + 20} 318 ${x + 48} 290S${x + 82} 244 ${x + 92} 232`;
    p.l(d, '#a59a84', 12, { t: 'translate(4 2)' }).l(d, '#ece5d6', 11).l(d, '#fffdf6', 3.4, { t: 'translate(-3 -2)', o: 0.9 });
  }
});
const kam = teken('lijmkam-kam', (p) => {
  const m = plane([176, 118], [444, 118], [400, 268], [124, 268]);
  let tanden = 'M0 0H1V1';
  for (let i = 12; i >= 0; i--) tanden += `H${((i + 0.5) / 13).toFixed(3)}V0.93H${(i / 13).toFixed(3)}V${i ? 1 : 0.93}`;
  p.gloed(270, 274, 170, 20, '#3a3426', 0.55);
  p.op(m, () => {
    p.p(`${tanden}Z`, '#59656d', { t: 'translate(0.008 0.012)' }).p(`${tanden}Z`, p.lin(0, 0, 1, 1, [0, '#8a969e'], [0.2, '#f7f9fa'], [0.38, '#b9c3ca'], [0.6, '#dfe5e8'], [0.85, '#7d8991'], [1, '#aab5bc']));
    p.l('M0.01 0.02H0.99', '#ffffff', 3).l('M0.06 0.86H0.94', '#69747b', 1.6, { o: 0.6 });
    p.p('M0.1 0.9H0.4V0.8C0.3 0.8 0.2 0.8 0.1 0.8Z', '#ded6c4', { o: 0.9 });
  });
  // The back plate, its two arms and the turned wooden grip
  p.p('M206 172H380L376 196H200Z', verf(p, 200, 170, 380, 200, '#69747b'));
  for (const x of [226, 344]) p.p(`M${x} 182C${x - 6} 160 ${x - 16} 140 ${x - 14} 118H${x + 4}C${x + 4} 140 ${x + 14} 160 ${x + 20} 182Z`, staal(p, x - 14, 0, x + 16, 0));
  p.gloed(284, 186, 100, 14, '#20272c', 0.4);
  p.p('M182 104C184 88 200 84 220 88C250 94 310 94 342 88C364 84 384 88 386 104C388 122 368 128 342 124C310 118 250 118 220 124C200 128 180 122 182 104Z', p.lin(0, 84, 0, 128, [0, '#c98d52'], [0.25, '#f0c491'], [0.5, '#c48647'], [1, '#6f3f1a'])).l('M200 98C240 104 320 104 368 98M214 110C260 106 310 108 350 112', '#8a5427', 2.4, { o: 0.55 }).l('M196 94C214 90 232 96 250 97', '#fff0dc', 4, { o: 0.8 });
});
export const lijmkam = () => (
  <g>
    {lijmVloer()}
    <Move kind="sag" grow={0.12}>{lijmRillen()}</Move>
    <Move kind="slow" dx={-12} dy={16}>{kam()}</Move>
  </g>
);
/** The same trowel, lying still beside something else. */
export const lijmkamStil = () => <g>{lijmVloer()}{lijmRillen()}{kam()}</g>;

/* The burr: a ragged edge of thin steel left on a sawn tube. */
export const braam = teken('braam', (p) => {
  p.grond(286, 408, 176, 18, 0.45);
  const [cx, cy, rx, ry] = [166, 262, 86, 128];
  p.p(`M${cx} ${cy - ry}L408 ${cy - ry - 34}C446 ${cy - ry - 26} 462 ${cy - 90} 462 ${cy - 34}C462 ${cy + 28} 446 ${cy + ry - 42} 408 ${cy + ry - 34}L${cx} ${cy + ry}Z`, p.lin(260, 130, 290, 384, [0, '#7d8991'], [0.12, '#c3ccd1'], [0.26, '#ffffff'], [0.42, '#aab5bc'], [0.72, '#59656d'], [0.92, '#39434b'], [1, '#69747b']));
  p.l('M220 150L430 120M226 190L446 160M214 330L440 300', '#ffffff', 2, { o: 0.35 });
  const rafel = (a: number, b: number, k: number, n: number) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const u = t + (Math.PI / n) * (0.7 + 0.5 * Math.sin(i * 7.3));
      const h = k * (0.25 + 0.75 * Math.abs(Math.sin(i * 2.7 + 0.6) * Math.cos(i * 1.3)));
      d += `${d ? 'L' : 'M'}${(cx + a * Math.cos(t)).toFixed(1)} ${(cy + b * Math.sin(t)).toFixed(1)}Q${(cx + (a + h * 0.9) * Math.cos(t)).toFixed(1)} ${(cy + (b + h * 0.9) * Math.sin(t)).toFixed(1)} ${(cx + (a + h) * Math.cos(u)).toFixed(1)} ${(cy + (b + h) * Math.sin(u)).toFixed(1)}`;
    }
    return `${d}Z`;
  };
  // Outer burr behind the cut face, the sawn face with its fine lines, then the bore with the inner burr
  p.p(rafel(rx, ry, 9, 46), '#39434b', { t: 'translate(3 3)' }).p(rafel(rx, ry, 9, 46), p.lin(80, 130, 250, 390, [0, '#ffffff'], [0.5, '#c3ccd1'], [1, '#7d8991']));
  p.e(cx, cy, rx, ry, p.lin(90, 140, 240, 384, [0, '#eef2f4'], [0.45, '#aab5bc'], [0.55, '#dfe5e8'], [1, '#7d8991']));
  for (let i = 0; i < 7; i++) p.l(`M${98 + i * 6} ${190 + i * 30}L${120 + i * 14} ${158 + i * 34}`, '#69747b', 1.8, { o: 0.45 });
  p.e(cx + 2, cy, 60, 98, p.lin(100, 0, 226, 0, [0, '#0b0e10'], [0.6, '#39434b'], [1, '#8a969e']));
  p.p(rafel(61, 99, -22, 30), '#c3ccd1', { o: 0 }).l(rafel(61, 99, -20, 30), '#f7f9fa', 5).l(rafel(61, 99, -20, 30), '#8a969e', 1.8, { t: 'translate(1.5 2)' });
  // Filings on the floor
  p.l('M112 412Q118 402 128 408M150 420Q160 412 166 420M88 398L98 392M182 410Q190 404 196 410', '#69747b', 4);
});

/* The petrol pump. */
export const benzine = teken('benzine', (p) => {
  p.grond(238, 432, 184, 18, 0.45);
  p.p('M60 402H292L352 366H378V382L304 426H60Z', '#8a9297').p('M60 402L120 366H378L304 402Z', '#c3c8ca');
  // Hose behind, from the top of the pump down in a loop to the nozzle
  p.l('M322 96C392 70 446 130 440 240C436 330 420 372 390 372C360 372 356 330 358 288', '#0b0e10', 17).l('M322 94C390 68 442 130 436 240C432 328 416 368 390 368C364 366 360 328 361 288', '#4b565e', 6);
  kast(p, 82, 64, 196, 334, 62, 38, '#2f9152', 12);
  p.p('M82 64H278V104H82Z', p.lin(0, 64, 0, 104, [0, '#57b574'], [1, '#1f6b3a'])).p(blok(94, 116, 172, 106, 8), '#14401f').p(blok(98, 119, 164, 100, 6), verf(p, 98, 119, 262, 219, '#20272c'));
  p.p(blok(110, 130, 140, 34, 3), p.lin(110, 130, 250, 164, [0, '#d9e8c8'], [1, '#a9c08f'])).p(blok(110, 172, 140, 34, 3), p.lin(110, 172, 250, 206, [0, '#d9e8c8'], [1, '#a9c08f'])).l('M124 147H166M176 147H214M124 189H150M160 189H200', '#39434b', 8, { cap: 'butt' }).p('M110 130H170L140 164H110Z', '#ffffff', { o: 0.35 });
  // The white panel with the drop of fuel, three grade buttons
  p.p(blok(98, 236, 164, 138, 8), p.lin(98, 236, 262, 374, [0, '#ffffff'], [1, '#ccd4d8']));
  p.p('M180 252C196 278 214 296 214 322C214 344 198 358 180 358C162 358 146 344 146 322C146 296 164 278 180 252Z', p.lin(146, 260, 214, 358, [0, '#ffd873'], [0.4, '#f2ac1e'], [1, '#b36a05'])).p('M170 286C160 300 156 312 158 326C164 330 168 326 168 320C166 308 168 298 174 290Z', '#ffffff', { o: 0.75 });
  // Holster on the side with the nozzle in it
  p.op(zij(82, 64, 196, 334, 62, 38), () => p.p('M0.2 0.2H0.9V0.6H0.2Z', '#14401f').p('M0.2 0.3H0.8V0.4H0.2Z', '#0b0e10'));
  p.p('M300 168C296 150 306 142 322 144L356 152V170L324 164C318 164 316 168 318 176Z', staal(p, 300, 142, 330, 176));
  p.p('M334 146C340 136 360 134 376 142C392 150 398 160 396 176L380 288C378 298 348 298 346 288L352 190L334 180Z', p.lin(334, 0, 398, 0, [0, '#59656d'], [0.35, '#2b343a'], [1, '#0b0e10'])).l('M346 188C318 190 312 252 348 262', '#20272c', 8).l('M350 194C334 206 332 232 344 246', '#a4b0b8', 6).p('M342 150C354 144 370 148 382 160L378 176C366 164 352 160 340 164Z', '#2f9152').l('M372 190L364 276', '#7d8a93', 4, { o: 0.8 });
});

/* The pipe cutter, seen along the pipe it goes round. */
const buisAchter = teken('pijpsnijder-achter', (p) => {
  p.p('M206 126L420 40C446 40 466 66 466 94C466 120 452 134 440 138L236 224Z', p.lin(300, 72, 336, 178, [0, '#b8622f'], [0.14, '#ffd9bf'], [0.3, '#d98a5a'], [0.6, '#a5502a'], [0.9, '#6b2c12'], [1, '#a5502a'])).l('M260 112L430 44', '#fff3ea', 4, { o: 0.7 });
});
const snijder = teken('pijpsnijder-lijf', (p) => {
  const c = '#c8332e';
  const lijf = 'M176 92C196 48 306 40 348 88C384 130 384 214 350 254L330 280H188C178 280 174 272 176 262L182 240C184 234 190 232 196 232H274C310 206 312 138 284 114C262 98 232 102 212 124C202 134 188 130 182 122C176 112 172 102 176 92Z';
  p.p(lijf, tint(c, -0.6), { t: 'translate(12 -7)' }).p(lijf, p.lin(180, 60, 370, 270, [0, tint(c, 0.4)], [0.35, c], [1, tint(c, -0.42)])).l('M184 94C206 58 300 52 338 94C366 126 368 196 346 236', '#ffc9c4', 5, { o: 0.65 }).p('M322 128C344 158 344 198 326 226C334 192 334 160 322 128Z', tint(c, -0.5), { o: 0.6 });
  // Rollers on their pins, the slide with the cutting wheel
  for (const [x, y] of [[214, 108], [280, 104]]) p.e(x + 3, y + 2, 17, 17, '#39434b').e(x, y, 16, 16, staal(p, x - 16, y - 16, x + 16, y + 16)).e(x, y, 5, 5, '#39434b');
  p.p(blok(212, 238, 76, 34, 5), staal(p, 212, 238, 288, 272, '#8d99a1')).e(252, 240, 32, 32, '#39434b').e(250, 238, 31, 31, staal(p, 220, 208, 280, 268, '#c3ccd1')).e(250, 238, 22, 22, 'none', { stroke: '#7d8991', sw: 2 }).e(250, 238, 8, 8, '#39434b').l('M229 218C236 210 246 207 256 208', '#ffffff', 3.4);
  p.p('M236 280H266V312H236Z', staal(p, 236, 0, 266, 0)).l('M236 288L266 284M236 296L266 292M236 304L266 300', '#59656d', 2.6);
  p.p('M206 322C206 310 296 310 296 322V410C290 432 212 432 206 410Z', p.lin(206, 0, 296, 0, [0, tint(c, -0.2)], [0.22, tint(c, 0.5)], [0.45, c], [1, tint(c, -0.55)])).e(251, 320, 45, 9, tint(c, 0.35));
  for (const x of [218, 232, 246, 260, 274, 286]) p.l(`M${x} 336V414`, tint(c, -0.55), 4, { o: 0.7 });
});
const buisVoor = teken('pijpsnijder-voor', (p) => {
  // The end of the pipe comes toward us, past the cutter
  p.p('M222 118C250 122 268 148 266 178C264 200 254 214 242 220L166 252C132 252 112 226 112 196C112 170 128 154 142 150Z', p.lin(170, 130, 206, 238, [0, '#c26d3f'], [0.14, '#ffe3cf'], [0.32, '#d98a5a'], [0.65, '#a5502a'], [1, '#6b2c12']));
  p.l('M222 118C250 122 268 148 266 178C264 200 254 214 242 220', '#4a1c0a', 4, { o: 0.75 });
  p.e(152, 200, 44, 52, p.lin(110, 150, 196, 252, [0, '#ffe3cf'], [0.5, '#d98a5a'], [1, '#a5502a'])).e(153, 200, 34, 42, p.lin(120, 0, 190, 0, [0, '#3a1206'], [0.7, '#8a4424'], [1, '#b8683e']));
});
const snijPijl = teken('pijpsnijder-pijl', (p) => {
  const d = 'M392 58C436 122 440 214 402 276';
  p.l(d, '#ffffff', 17, { o: 0.9 }).l(d, '#2f8fce', 11).p('M418 264L382 312L380 256Z', '#2f8fce', { stroke: '#ffffff', sw: 3 });
});
export const pijpsnijder = () => (
  <g>
    {buisAchter()}
    {snijder()}
    {buisVoor()}
    <Move kind="turn" turn={-80} at={[62, 42]}>{snijPijl()}</Move>
  </g>
);

/* The hand rivet gun, lying along x with its nose to the right. */
const popOnder = teken('popnageltang-onder', (p) => {
  p.p('M276 236L300 262L196 326C186 330 176 318 182 308Z', staal(p, 230, 260, 250, 296, '#8d99a1')).p('M222 288C206 290 186 300 168 308L30 352C8 358 4 388 26 394C36 396 44 394 52 390L196 338C214 330 228 322 236 312Z', p.lin(110, 310, 130, 376, [0, '#e0504a'], [0.35, '#b72823'], [1, '#5e100d'])).l('M40 364L186 318', '#ffb3ae', 4, { o: 0.55 }).l('M70 352L78 376M96 344L104 368M122 336L130 360M148 326L156 350', '#5e100d', 5, { o: 0.6 });
});
const popBoven = teken('popnageltang-boven', (p) => {
  p.p('M150 206L262 190V246L150 252Z', staal(p, 0, 194, 0, 250, '#8d99a1')).p('M196 196C170 198 130 200 100 204L26 212C4 216 4 256 26 260L120 262C150 264 178 260 200 256C208 240 208 212 196 196Z', p.lin(0, 200, 0, 262, [0, '#ef6d67'], [0.35, '#c9302c'], [1, '#6b1411'])).l('M34 222C90 214 140 208 188 206', '#ffc9c4', 5, { o: 0.7 }).l('M62 236V256M86 234V256M110 234V258M134 234V258', '#6b1411', 5, { o: 0.6 });
  // Cast head, tapering to the nose, with its spare nose pieces and the pivot
  p.p('M244 192C250 178 266 172 284 172H372C388 172 396 180 402 192L420 204V256L402 268C396 282 386 288 372 288H286C262 288 246 276 242 258Z', p.lin(0, 172, 0, 288, [0, '#d5dce0'], [0.2, '#ffffff'], [0.42, '#a9b4bb'], [0.8, '#5f6b73'], [1, '#8a969e'])).l('M262 190H384', '#ffffff', 5, { o: 0.85 }).p('M300 200H378L388 210V226H300C292 226 288 204 300 200Z', '#59656d', { o: 0.35 });
  for (const x of [334, 366]) p.p(blok(x, 246, 18, 22, 4), '#39434b').p(blok(x + 2, 248, 13, 18, 3), '#c9a23a');
  p.e(284, 254, 23, 23, '#39434b').e(282, 252, 20, 20, staal(p, 262, 232, 302, 272)).e(282, 252, 8, 8, '#39434b');
  p.p('M402 200L446 212V246L402 260Z', staal(p, 0, 200, 0, 260, '#7d8991')).p('M446 214H460V244H446Z', staal(p, 0, 214, 0, 244, '#39434b'));
  // Blind rivet: flange and sleeve, the head of the mandrel at its tip
  p.p('M460 194C470 196 474 214 474 230C474 246 470 262 460 264Z', staal(p, 0, 194, 0, 264, '#c3ccd1')).p('M472 210H524V248H472Z', staal(p, 0, 210, 0, 248, '#c3ccd1')).p('M524 208C536 212 540 220 540 229C540 238 536 246 524 250Z', staal(p, 0, 208, 0, 250, '#8a969e'));
});
export const popnageltang = () => (
  <g>
    <Move kind="turn" turn={-28} at={[70, 65]}>{popOnder()}</Move>
    {popBoven()}
  </g>
);

/* The air gun of the workshop, lying along x with its nozzle to the left. */
export const blaaspistool = teken('persluchtpistool', (p) => {
  const c = '#e07b20';
  p.p('M-216 -8H-60V8H-216Z', staal(p, 0, -8, 0, 8)).p('M-218 -9H-200V9H-218C-222 4 -222 -4 -218 -9Z', staal(p, 0, -9, 0, 9, '#39434b')).p('M-84 -14H-70V14H-84Z', staal(p, 0, -14, 0, 14, '#d0a03a')).p('M-72 -19H-44V19H-72Z', staal(p, 0, -19, 0, 19, '#69747b')).l('M-64 -18V18M-56 -18V18', '#39434b', 2.4);
  // Inlet with its hose coupling
  p.g('rotate(27 -36 160)', () => p.p('M-52 138H-20V158H-52Z', staal(p, -52, 0, -20, 0)).p('M-46 156H-26V178H-46Z', staal(p, -46, 0, -26, 0, '#d0a03a')));
  p.l('M-28 18C-44 48 -60 78 -84 104', '#14191c', 21).l('M-30 18C-46 46 -62 74 -84 98', '#59656d', 11).l('M-36 20C-50 46 -66 70 -86 92', '#c3ccd1', 3, { o: 0.8 });
  p.p('M-48 -22C-30 -36 40 -38 66 -26C84 -16 84 10 68 26C58 40 44 62 34 88L10 144C2 158 -46 144 -44 126L-22 60C-16 40 -20 30 -34 24H-48Z', p.lin(-40, -34, 50, 90, [0, tint(c, 0.55)], [0.3, c], [0.75, tint(c, -0.35)], [1, tint(c, -0.55)])).l('M-38 -20C-14 -28 34 -28 58 -18', '#fff0dc', 5, { o: 0.8 }).p('M48 40C36 58 24 90 14 118L-14 108C-4 78 8 52 20 34Z', '#20272c', { o: 0.75 }).l('M36 54L16 46M30 70L8 62M24 86L2 78M18 102L-6 94', '#69747b', 3);
  p.e(38, -36, 18, 9, 'none', { stroke: '#8a969e', sw: 6 });
});

/* The pneumatic screwdriver, lying along x with its bit to the right. */
export const luchtschroever = teken('schroefmachine', (p) => {
  const c = '#2f74ae';
  p.p('M70 -10H192V10H70Z', staal(p, 0, -10, 0, 10)).l('M150 -4H186M150 4H186', '#59656d', 2.4).p('M62 -30L112 -18V18L62 30Z', staal(p, 0, -30, 0, 30, '#59656d')).l('M76 -26V26M88 -23V23M100 -20V20', '#20272c', 3);
  p.p('M-62 24C-50 60 -36 92 -22 118C-14 136 40 126 30 100L8 34Z', p.lin(-60, 60, 20, 60, [0, tint(c, 0.2)], [0.4, tint(c, -0.15)], [1, tint(c, -0.6)])).p('M-46 40C-36 70 -24 96 -14 114L14 106C2 82 -6 60 -12 36Z', '#1b2125', { o: 0.8 }).l('M-36 54L-10 47M-29 70L-3 63M-22 86L4 79M-14 101L10 94', '#69747b', 3);
  p.p('M-26 116L30 104L36 134C26 146 -10 154 -18 146Z', verf(p, -20, 110, 30, 150, '#39434b')).p('M14 34L36 38C40 52 38 64 30 74L20 70C24 58 20 46 12 40Z', '#c9302c');
  p.p('M-136 -34C-126 -42 40 -44 66 -36C74 -26 74 26 66 36C40 44 -126 42 -136 34C-144 20 -144 -20 -136 -34Z', p.lin(0, -42, 0, 42, [0, tint(c, 0.25)], [0.2, tint(c, 0.7)], [0.42, c], [0.85, tint(c, -0.5)], [1, tint(c, -0.3)])).p('M-136 -34C-130 -38 -118 -39 -108 -40V40C-118 39 -130 38 -136 34C-144 20 -144 -20 -136 -34Z', staal(p, 0, -40, 0, 40, '#4b565e')).l('M-88 -22H-42M-88 -12H-42M-88 -2H-42', '#0f2b45', 5).p(blok(-26, -20, 72, 24, 3), '#ffffff', { o: 0.9 }).l('M-18 -12H18M-18 -4H36', c, 4);
  p.p('M-168 -14H-140V14H-168Z', staal(p, 0, -14, 0, 14, '#d0a03a'));
});

/* The dough mixer of a bakery: a big steel bowl, the spiral hook, the machine behind it. */
export const kneedmachine = teken('kneedmachine', (p) => {
  const c = '#e3e7e9';
  p.grond(246, 434, 208, 18, 0.45);
  kast(p, 62, 386, 330, 38, 40, 24, '#c3ccd1', 8);
  for (const x of [84, 350]) p.p(blok(x, 420, 28, 12, 3), '#20272c');
  kast(p, 296, 112, 104, 280, 40, 24, c, 12);
  p.op(zij(296, 112, 104, 280, 40, 24), () => { for (let i = 0; i < 6; i++) p.l(`M0.22 ${0.5 + i * 0.05}H0.78`, '#59656d', 3.4); });
  // Bowl, dough and hook under the head
  p.e(188, 232, 134, 34, '#59656d').e(188, 236, 122, 28, '#20272c');
  p.p('M70 244C66 214 92 198 118 196C138 180 170 184 188 192C214 178 246 186 258 200C288 202 310 220 306 244C290 268 90 268 70 244Z', p.rad(160, 200, 160, 80, [0, '#fff6df'], [0.5, '#f0d9aa'], [1, '#c79c5c'])).p('M112 222C132 208 150 214 160 224C148 232 126 234 112 222ZM216 214C240 206 262 212 272 226C250 234 228 230 216 214Z', '#c79c5c', { o: 0.45 }).l('M100 214C112 204 128 202 138 204M226 198C240 196 250 200 256 206', '#ffffff', 5, { o: 0.7 });
  p.p('M182 120H202V160H182Z', staal(p, 182, 0, 202, 0)).l('M192 156C232 160 236 176 202 184C166 192 164 206 196 212C214 216 218 224 206 232', '#4b565e', 19).l('M191 155C230 159 234 174 200 182C164 190 162 204 194 210C212 214 216 222 204 230', '#c3ccd1', 12).l('M196 153C222 156 228 166 208 174M172 194C168 200 178 206 190 207', '#ffffff', 3.4);
  p.p('M258 122H272V236H258Z', staal(p, 258, 0, 272, 0));
  p.p('M54 236C60 282 74 338 96 380C120 398 256 398 280 380C302 338 316 282 322 236C300 272 76 272 54 236Z', p.lin(54, 0, 322, 0, [0, '#7d8991'], [0.1, '#eef2f4'], [0.24, '#ffffff'], [0.42, '#aab5bc'], [0.6, '#dfe5e8'], [0.85, '#6b7780'], [1, '#aab5bc'])).l('M55 236C74 274 302 274 321 236', '#ffffff', 6).l('M56 243C76 281 300 281 320 243', '#59656d', 3).l('M76 330C110 352 266 352 300 330', '#59656d', 3, { o: 0.6 });
  // The head, with the wire guard hanging from it
  for (const [x, y] of [[72, 246], [104, 257], [142, 263], [188, 265], [234, 263]]) p.l(`M${x} ${y}C${x} 190 ${x + (188 - x) * 0.3} 150 ${x + (188 - x) * 0.4} 126`, '#59656d', 5).l(`M${x - 1} ${y}C${x - 1} 190 ${x + (188 - x) * 0.3 - 1} 150 ${x + (188 - x) * 0.4 - 1} 126`, '#dfe5e8', 1.8);
  p.l('M70 206C100 226 200 232 246 222', '#59656d', 5).l('M70 205C100 225 200 231 246 221', '#dfe5e8', 1.8);
  p.p('M118 132C96 128 90 108 96 84C104 58 132 46 164 46H372C404 48 420 62 424 88L400 112V136H150Z', p.lin(0, 46, 0, 136, [0, '#ffffff'], [0.45, c], [1, '#8a969e'])).p('M118 132C108 130 100 124 96 114H400V136H150Z', '#69747b', { o: 0.5 }).l('M112 84C120 66 138 58 164 58H360', '#ffffff', 6, { o: 0.9 });
  p.p(blok(312, 158, 74, 132, 8), verf(p, 312, 158, 386, 290, '#39434b')).p(blok(322, 168, 54, 26, 3), '#a9c08f').l('M330 181H352', '#39434b', 6, { cap: 'butt' });
  knop(p, 336, 218, 11, '#3fae5a');
  p.e(349, 258, 19, 19, '#efb82e');
  knop(p, 349, 257, 12, '#d6352f');
  p.e(367, 218, 8, 8, '#a9b4bb');
});

/** A steel stand for the tank of a batch, with the tap in the middle. */
export const vatRek = teken('batch-rek', (p) => {
  for (const x of [18, 268]) p.p(`M${x} 254H${x + 14}V418H${x}Z`, staal(p, x, 0, x + 14, 0)).p(blok(x - 6, 414, 26, 8, 2), '#39434b');
  p.p('M6 244H294V262H6Z', verf(p, 0, 244, 0, 262, '#7d8991')).p('M6 244L18 236H306L294 244Z', '#dfe5e8').p('M294 244L306 236V254L294 262Z', '#59656d');
  p.p('M140 262H164V276H140Z', staal(p, 140, 0, 164, 0)).p(blok(134, 270, 36, 14, 3), staal(p, 134, 270, 170, 284, '#8d99a1')).l('M168 276H192', '#c9302c', 8).p('M145 284H159V320C158 326 146 326 145 320Z', p.lin(145, 0, 159, 0, [0, '#ffdf82'], [0.5, '#eda92a'], [1, '#b87708']));
});
