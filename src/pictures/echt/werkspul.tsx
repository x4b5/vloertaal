import { doos, pallet } from './doos';
import { vel, type Punt } from './bouw';
import { grond, kist } from './werkplaats';
import { kijk, voor, zij } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** More things from work in "Echt licht": flames, a fire door, a light bulb, a peeler, pliers, a saw, a tank, a fuel nozzle, compost, a number plate, King's Day, a building site. */

const TONG = 'M0 0C-46 -6 -64 -44 -48 -84C-40 -104 -30 -112 -30 -140C-12 -128 -6 -112 -8 -92C6 -116 10 -148 -4 -190C34 -168 52 -132 48 -96C56 -104 60 -114 60 -128C78 -98 80 -58 62 -30C48 -8 26 2 0 0Z';
/** One tongue of fire with its foot on (x, y), `h` high: dark orange outside, yellow to white in its heart. */
export function vlam(p: Teken, x: number, y: number, h: number, spiegel = 1, o = 1): void {
  const k = h / 190;
  p.g(`translate(${x} ${y}) scale(${k * spiegel} ${k})`, () => {
    p.gloed(4, -80, 110, 130, '#ff7a1c', 0.4 * o);
    p.p(TONG, p.lin(0, -190, 0, 0, [0, '#c4260f', 0.55], [0.25, '#e8441a', 0.95], [0.7, '#f57a1f'], [1, '#e85a18']), { o });
    p.p(TONG, p.lin(0, -190, 0, 0, [0, '#f0641d', 0.7], [0.4, '#ff9a2b'], [1, '#ffb43c']), { t: 'translate(3 -2) scale(.76 .78)', o });
    p.p(TONG, p.lin(0, -190, 0, 0, [0, '#ffb43c', 0.6], [0.45, '#ffd75e'], [1, '#ffe88c']), { t: 'translate(4 -3) scale(-.5 .54)', o });
    p.gloed(3, -24, 24, 34, '#fffbe0', 0.9 * o);
  });
}
/** The fire behind the box and the box that burns; the fire moves. */
export const vuur = teken('vuur', (p) => {
  p.gloed(236, 200, 220, 210, '#ff8a2a', 0.35);
  vlam(p, 132, 312, 190); vlam(p, 350, 306, 200, -1); vlam(p, 292, 300, 250); vlam(p, 206, 306, 290, -1); vlam(p, 250, 312, 220);
  for (const [x, y, s] of [[120, 96, 3.4], [330, 60, 3], [372, 120, 2.6], [176, 40, 2.6], [90, 160, 2.6]] as const) p.e(x, y, s, s, '#ffb347');
});
export const vuurdoos = teken('vuurdoos', (p) => {
  const r = kijk(300, 200, 150, { hoek: 28, neer: 15, ver: 1700 }, [70, 410, 432]);
  grond(p, r, 300, 200, 24, 0);
  doos(p, r, 0, 0, 0, 300, 200, 150, '#c08a50', false);
  // The upper edge is burnt, small flames lick over it
  p.op(zij(r, 150), () => p.p('M0 0H300V22C286 34 276 16 262 30C246 46 236 18 218 34C200 52 188 22 170 36C150 54 142 20 122 32C104 46 92 18 74 34C56 50 44 20 26 34C16 40 6 30 0 28Z', '#1f1510', { o: 0.86 }).l('M0 30C14 34 22 42 32 34C48 22 58 54 76 38C94 22 106 50 124 36C144 24 152 58 172 40C190 26 202 56 220 38C238 22 248 50 264 34C278 20 288 38 300 26', '#ff8a2a', 3, { o: 0.8 }));
  p.op(voor(r, 150, 300), () => p.p('M0 0H200V24C184 38 172 18 156 32C136 48 126 20 106 34C86 48 74 20 52 34C34 44 18 24 0 28Z', '#17100c', { o: 0.86 }));
  const [ax, ay] = r(60, 0, 146); const [bx, by] = r(210, 0, 146); const [cx, cy] = r(300, 110, 146);
  vlam(p, ax, ay + 8, 84); vlam(p, bx, by + 8, 104, -1); vlam(p, cx, cy + 8, 78);
});

/** The fire door in its steel frame; fire on the other side shows through the small wired window. */
const deurR = kijk(230, 60, 420, { hoek: 24, neer: 6, ver: 2000 }, [70, 330, 436]);
export const branddeurKozijn = teken('branddeurkozijn', (p) => {
  const r = deurR;
  p.gloed(390, 330, 92, 130, '#ff8a2a', 0.45);
  grond(p, r, 230, 60, 24, -10);
  kist(p, r, [0, 0, 0], 230, 60, 420, '#59656d');
  p.op(zij(r, 420), () => p.p(blok(14, 14, 202, 406), '#1d2429'));
  vlam(p, 392, 440, 190); vlam(p, 360, 442, 120, -1); vlam(p, 428, 442, 104);
});
export const branddeurBlad = teken('branddeurblad', (p) => p.op(zij(deurR, 420), () => {
  p.p(blok(18, 18, 194, 400, 2), p.lin(18, 18, 212, 418, [0, '#e9eef0'], [0.5, '#bcc7cd'], [1, '#87949c']));
  p.l('M22 22V414', '#ffffff', 4, { o: 0.8 }).l('M26 408H208', '#5b6770', 3, { o: 0.6 });
  // Three hinges, the wired glass with fire behind it
  for (const y of [60, 200, 340]) p.p(blok(12, y, 12, 40, 3), '#8d99a1').l(`M14 ${y + 13}H23M14 ${y + 26}H23`, '#39434a', 2);
  p.p(blok(128, 66, 58, 124, 3), '#59656d').p(blok(134, 72, 46, 112, 2), p.lin(134, 72, 134, 184, [0, '#ffcf6b'], [0.5, '#f58a2a'], [1, '#d9481c']));
  for (let i = 1; i < 6; i++) p.l(`M134 ${72 + i * 19}H180`, '#5b6770', 1.6, { o: 0.75 });
  for (const x of [145, 157, 169]) p.l(`M${x} 72V184`, '#5b6770', 1.6, { o: 0.75 });
  p.p('M134 72H156L142 184H134Z', '#ffffff', { o: 0.24 });
  // The push bar, the closer, the blue-white sign with the flame
  p.p(blok(34, 232, 26, 34, 4), '#4b565e').p(blok(170, 232, 26, 34, 4), '#4b565e').p(blok(40, 240, 150, 17, 8), p.lin(0, 240, 0, 257, [0, '#f26a55'], [0.4, '#d8301f'], [1, '#8c1d16']));
  p.p(blok(112, 26, 80, 24, 4), p.lin(0, 26, 0, 50, [0, '#97a3ab'], [1, '#4b565e'])).l('M122 26L60 14', '#77848c', 7);
  p.e(74, 122, 34, 34, '#8c1d16').e(74, 121, 32, 32, p.lin(50, 90, 98, 152, [0, '#ea4a3c'], [1, '#b41d16']));
  p.p('M74 144C58 142 54 126 62 114C65 118 68 119 70 118C68 108 72 98 82 92C80 102 90 108 92 120C94 134 86 143 74 144Z', '#ffffff');
}));

/** A bulb that is on: glass with the wire in it, a screw cap. */
export const lamp = teken('gloeilamp', (p) => {
  p.gloed(240, 200, 220, 210, '#ffd34d', 0.55);
  p.p('M240 78C316 78 366 130 366 198C366 252 330 284 312 316C302 334 300 348 298 360H182C180 348 178 334 168 316C150 284 114 252 114 198C114 130 164 78 240 78Z', p.rad(228, 210, 150, 170, [0, '#fffef0'], [0.4, '#ffed9c'], [0.78, '#f7c93c'], [1, '#d99a1c']));
  p.p('M240 78C316 78 366 130 366 198C366 252 330 284 312 316C302 334 300 348 298 360H282C286 334 292 318 306 294C326 262 346 240 346 200C346 140 302 96 240 90C178 96 134 140 134 200C134 210 136 220 140 230C124 224 114 214 114 198C114 130 164 78 240 78Z', '#c98a12', { o: 0.35 });
  p.p('M222 360L216 270L232 252L240 264L248 252L264 270L258 360Z', '#ffffff', { o: 0.4 });
  p.l('M224 358L212 236M256 358L268 236', '#8a6a1c', 4).l('M212 236L222 218L231 238L240 216L249 238L258 218L268 236', '#ff8a1c', 5).l('M212 236L222 218L231 238L240 216L249 238L258 218L268 236', '#fffbe0', 2.4);
  p.p('M150 180C152 144 176 118 206 108C186 130 172 156 170 190C168 204 150 200 150 180Z', '#ffffff', { o: 0.8 });
  const m = p.lin(182, 0, 298, 0, [0, '#59656d'], [0.25, '#f2f5f6'], [0.55, '#a9b5bc'], [1, '#4b565e']);
  p.p('M180 356H300L294 426C290 436 190 436 186 426Z', m);
  for (const y of [366, 384, 402]) p.l(`M182 ${y + 8}C220 ${y + 16} 262 ${y + 12} 298 ${y}`, '#3b464d', 7, { o: 0.75 }).l(`M182 ${y + 2}C220 ${y + 10} 262 ${y + 6} 298 ${y - 6}`, '#ffffff', 3, { o: 0.7 });
  p.p('M206 430H274L260 452C252 460 228 460 220 452Z', '#22292e').e(240, 455, 14, 6, '#c9a24a');
});

/** The peeler with its swivel blade over a curl of peel. */
export const schilmes = teken('schilmes', (p) => {
  p.grond(220, 424, 180, 20, 0.4);
  // The peel: one long curl, its white inside showing
  p.p('M250 404C250 372 300 352 340 368C380 384 384 418 352 424C326 428 312 406 330 394C340 388 352 394 350 402C346 396 338 398 338 404C340 414 360 412 360 398C358 380 326 372 300 382C276 392 276 412 262 418C254 420 250 414 250 404Z', '#e8d3a0', { t: 'translate(1 5)' }).p('M250 404C250 372 300 352 340 368C380 384 384 418 352 424C326 428 312 406 330 394C340 388 352 394 350 402C346 396 338 398 338 404C340 414 360 412 360 398C358 380 326 372 300 382C276 392 276 412 262 418C254 420 250 414 250 404Z', p.lin(250, 360, 380, 424, [0, '#d49a5c'], [0.6, '#a8713a'], [1, '#7c4e24']));
  p.g('translate(70 384) rotate(-45)', () => {
    p.p('M0 -24C40 -34 130 -30 178 -20C190 -16 190 16 178 20C130 32 40 34 0 24C-30 20 -30 -20 0 -24Z', p.lin(0, -30, 0, 30, [0, '#ffb469'], [0.4, '#ee7a1c'], [1, '#9c4308']));
    p.l('M8 -16C50 -24 120 -22 168 -13', '#ffe0bb', 5, { o: 0.75 });
    for (let i = 0; i < 6; i++) p.l(`M${40 + i * 16} -10V14`, '#7a3605', 4, { o: 0.45 });
    p.e(4, 0, 10, 9, '#6b2f06').e(4, 1, 7, 6, '#fffef9');
    p.p('M178 -13H214C222 -13 226 -20 234 -34C244 -48 262 -48 276 -44H388C408 -44 418 -28 414 -14H396C396 -24 392 -26 382 -26H272C262 -26 256 -22 250 -10C246 -2 244 2 250 10C256 22 262 26 272 26H382C392 26 396 24 396 14H414C418 28 408 44 388 44H276C262 48 244 48 234 34C226 20 222 13 214 13H178Z', p.lin(0, -46, 0, 46, [0, '#ffffff'], [0.3, '#bac6cd'], [0.6, '#8b98a1'], [1, '#4b565e']));
    p.p('M262 -9C300 -17 360 -17 404 -9V9C360 17 300 17 262 9Z', p.lin(0, -14, 0, 14, [0, '#5b6770'], [0.3, '#f7fafb'], [0.46, '#9aa7af'], [0.5, '#1b2227'], [0.62, '#1b2227'], [0.66, '#f7fafb'], [1, '#6f7c85']));
    p.e(262, 0, 5, 5, '#39434a').e(404, 0, 5, 5, '#39434a');
  });
});

/** The wire strippers: two toothed jaws round the cable; the piece that comes off is apart. */
/** The wire, bare where its jacket came off: its cut is on the hole of the jaws, the copper below them. */
export const stripDraad = teken('stripdraad', (p) => p.g('translate(236 214) rotate(-32)', () => {
  p.l('M96 -260C96 -190 92 -130 92 -70', '#123f66', 27, { cap: 'butt' }).l('M94 -260C94 -190 90 -130 90 -70', '#2f7fc0', 21, { cap: 'butt' }).l('M88 -260C88 -190 84 -130 84 -70', '#a8d2ee', 4, { cap: 'butt', o: 0.8 });
  p.l('M92 -70V62', '#8a4a1e', 13, { cap: 'butt' }); for (const x of [87, 91, 95]) p.l(`M${x} -70V61`, ['#f0b184', '#d98a55', '#b5652f'][(x - 87) / 4], 3.4);
}));
/** The two halves of the pliers, the upper one first; `t` opens them about the pin. */
export const stripHelft = [1, -1].map((s) => {
  const art = teken(`striptang-${s}`, (p) => p.g(`translate(236 214) rotate(-32) scale(1 ${s})`, () => {
    p.p('M10 -30C-30 -36 -70 -54 -120 -64C-180 -76 -236 -76 -262 -70C-280 -64 -280 -40 -262 -36C-200 -40 -150 -34 -110 -24C-70 -14 -30 0 14 6Z', p.lin(0, -76, 0, 0, s > 0 ? [0, '#ffb469'] : [0, '#a34a08'], [0.5, '#ee7a1c'], s > 0 ? [1, '#a34a08'] : [1, '#ffb469']));
    p.l('M-256 -62C-210 -66 -160 -62 -118 -54', s > 0 ? '#ffe0bb' : '#7a3605', 5, { o: 0.7 });
    p.p('M20 -40C-10 -46 -34 -52 -54 -50L-62 -26C-36 -16 -8 -2 22 6Z', p.lin(0, -52, 0, 6, [0, '#f2f5f6'], [0.5, '#a5b1b8'], [1, '#5b6770']));
    p.p('M4 -44C40 -58 100 -52 150 -34C176 -24 184 -12 184 0H0Z', s > 0 ? p.lin(0, -54, 0, 0, [0, '#ffffff'], [0.4, '#c3ced4'], [1, '#87949c']) : p.lin(0, -54, 0, 0, [0, '#4b565e'], [0.5, '#8b98a1'], [1, '#d5dde1']));
    p.l('M30 -1H182', s > 0 ? '#ffffff' : '#1c2429', 3);
    for (const [x, k] of [[56, 6], [122, 7], [148, 5]] as const) p.p(`M${x - k} 0A${k} ${k} 0 0 1 ${x + k} 0Z`, '#1c2429');
    p.p('M80 0A12 12 0 0 1 104 0Z', '#1c2429');
    if (s > 0) p.l('M22 -42C60 -50 110 -44 146 -30', '#ffffff', 4, { o: 0.9 });
  }));
  return (t: string) => <g transform={t}>{art()}</g>;
});
export const stripPen = teken('striptang-pen', (p) => p.g('translate(236 214) rotate(-32)', () => {
  p.e(16, 0, 26, 26, '#4b565e').e(15, -1, 21, 21, p.rad(8, -8, 28, 28, [0, '#ffffff'], [0.6, '#a5b1b8'], [1, '#59656d'])).l('M4 -10L26 9', '#39434a', 5);
}));
export const striptangHuls = teken('striptanghuls', (p) => p.g('translate(236 214) rotate(-32)', () => {
  p.p('M79 96H106V150C106 156 79 156 79 150Z', p.lin(79, 0, 106, 0, [0, '#5fa9dc'], [0.4, '#2f7fc0'], [1, '#123f66'])).e(92.500, 96, 13.500, 5, '#4c9ad6').e(92.500, 96, 7, 2.600, '#0d2c47').l('M84 102V148', '#cfe6f6', 3, { o: 0.8 });
}));

/** The branch, half sawn through, and the pruning saw with its curved blade. */
export const tak = teken('tak', (p) => {
  p.p('M118 480C136 380 158 250 186 130C194 96 202 60 216 20H262C250 70 240 110 232 150C212 260 196 380 186 480Z', p.lin(130, 0, 236, 40, [0, '#c89a68'], [0.35, '#9a6a3c'], [1, '#553418']));
  for (const d of ['M150 470C164 380 180 280 202 170', 'M168 460C178 400 186 330 204 250M196 210C204 160 216 110 230 60', 'M140 440C146 400 152 370 158 340M176 300C182 260 190 220 196 190']) p.l(d, '#4a2c13', 2.6, { o: 0.5 });
  p.e(178, 366, 15, 20, '#6b4322').e(177, 365, 9, 13, '#8a5c30').e(176, 364, 4, 6, '#4a2c13');
  p.p('M222 78C246 56 274 46 306 40C300 54 288 62 270 70C252 78 240 88 232 104Z', '#8a5c30');
  for (const [x, y, h, s] of [[300, 46, -20, 1], [286, 54, 60, 0.8], [206, 60, 200, 0.9], [226, 26, 262, 0.8], [252, 22, 300, 0.9]] as const) p.g(`translate(${x} ${y}) rotate(${h}) scale(${s})`, () => p.p('M0 0C16 -26 56 -30 84 -4C60 22 20 24 0 0Z', p.lin(0, -22, 0, 18, [0, '#9ccb5e'], [0.5, '#5f9a3a'], [1, '#33691e'])).l('M2 0C28 -4 54 -6 78 -4M22 -2L34 -14M22 -2L34 9M46 -4L56 -14M46 -4L56 6', '#d6eeae', 2, { o: 0.7 }));
  // The cut
  p.p('M150 262L226 244L223 256L148 274Z', '#2b180a').p('M150 262L226 244', '#e8c79a').l('M150 260L226 242', '#f3dcb8', 4);
});
export const handzaag = teken('handzaag', (p) => {
  const tand: string[] = []; for (let i = 0; i < 27; i++) { const t = i / 27; const x = 46 + t * 262; const y = 280 - 22 * Math.sin(t * 2.6) + 4 * t; tand.push(`L${x.toFixed(1)} ${y.toFixed(1)}L${(x + 3).toFixed(1)} ${(y + 11).toFixed(1)}L${(x + 9.700).toFixed(1)} ${(y - 0.500).toFixed(1)}`); }
  p.p(`M34 274C96 214 200 192 320 204L322 262${tand.reverse().map((s) => { const n = s.slice(1).split('L'); return `L${n[2]}L${n[1]}L${n[0]}`; }).join('')}Z`, p.lin(0, 196, 0, 290, [0, '#ffffff'], [0.35, '#c3ced4'], [0.75, '#93a0a9'], [1, '#59656d']));
  p.l('M52 262C110 220 204 202 314 212', '#ffffff', 4, { o: 0.9 }).l('M66 268C130 238 210 232 316 246', '#59656d', 2.4, { o: 0.4 });
  p.p('M300 190H372C404 190 414 206 420 232C428 268 444 306 448 336C450 354 440 362 424 362H410C396 362 390 354 386 340L370 280C366 268 360 266 348 266H300C292 266 288 258 288 248V206C288 196 292 190 300 190Z', p.lin(300, 190, 420, 350, [0, '#ffb469'], [0.4, '#ee7a1c'], [1, '#9c4308']));
  p.p('M396 232C404 262 420 306 424 338C424 346 408 348 404 338L386 264C382 246 390 226 396 232Z', '#2b343a', { o: 0.9 }); for (let i = 0; i < 6; i++) p.l(`M${393 + i * 4} ${262 + i * 13}l14 -4`, '#77848c', 3);
  p.l('M304 198H370C390 198 400 206 406 220', '#ffe0bb', 5, { o: 0.8 }).e(312, 228, 13, 13, '#39434a').e(310, 226, 9, 9, '#c3ced4').l('M304 231L317 221', '#39434a', 3);
});

/** The compost heap in its bin of planks: earth, peel, leaves, egg shells; steam off the top. */
export const compostbak = teken('compostbak', (p) => {
  const r = kijk(360, 250, 210, { hoek: 28, neer: 17, ver: 1700 }, [18, 462, 434]);
  grond(p, r, 360, 250, 24, 0);
  const plank = (pts: Punt[], k: string) => vel(p, r, pts, k);
  for (const z of [0, 54, 108, 162]) { plank([[0, 250, z], [360, 250, z], [360, 250, z + 42], [0, 250, z + 42]], '#6b4322'); plank([[0, 0, z], [0, 250, z], [0, 250, z + 42], [0, 0, z + 42]], '#5a3819'); }
  const q = (x: number, y: number, z: number) => r(x, y, z).map((v) => v.toFixed(1)).join(' ');
  const [tx, ty] = r(180, 110, 262);
  p.v(`M${q(6, 6, 0)}L${q(6, 6, 170)}C${tx - 170} ${ty + 40} ${tx - 90} ${ty - 14} ${tx} ${ty}C${tx + 90} ${ty - 6} ${tx + 150} ${ty + 30} ${q(354, 244, 170)}L${q(354, 6, 0)}Z`, p.lin(0, ty, 0, 420, [0, '#7a5232'], [0.4, '#4d2f1a'], [1, '#26150b']), () => {
    for (let i = 0; i < 60; i++) { const x = 40 + ((i * 67) % 400); const y = ty + 10 + ((i * 41) % 190); p.e(x, y, 7 + (i % 5), 5 + (i % 4), ['#3a2211', '#8a5f3b', '#5c3a20', '#2a180c'][i % 4], { o: 0.8 }); }
    for (const [x, y, h, k] of [[-120, 58, 20, '#d9a02b'], [-60, 34, -30, '#b5642a'], [40, 26, 10, '#7fae45'], [110, 50, 40, '#c98a2b'], [-10, 66, -14, '#6f9a3a'], [80, 84, 16, '#a8562c'], [-90, 96, -20, '#8a9a3a']] as const) p.g(`translate(${tx + x} ${ty + y}) rotate(${h})`, () => p.p('M-26 0C-12 -17 14 -16 28 0C14 13 -12 13 -26 0Z', p.lin(0, -14, 0, 12, [0, tint(k, 0.25)], [1, tint(k, -0.3)])).l('M-22 0H24', tint(k, -0.45), 2));
    // A banana skin, an egg shell, an apple core, orange peel
    p.p(`M${tx - 40} ${ty + 14}C${tx - 54} ${ty + 30} ${tx - 74} ${ty + 34} ${tx - 90} ${ty + 30}C${tx - 76} ${ty + 20} ${tx - 62} ${ty + 8} ${tx - 46} ${ty + 6}C${tx - 34} ${ty - 2} ${tx - 28} ${ty - 2} ${tx - 26} ${ty + 6}C${tx - 12} ${ty + 12} ${tx - 2} ${ty + 24} ${tx - 2} ${ty + 40}C${tx - 16} ${ty + 34} ${tx - 28} ${ty + 24} ${tx - 40} ${ty + 14}Z`, p.lin(0, ty, 0, ty + 40, [0, '#ffe071'], [1, '#c98f1c']));
    p.p(`M${tx + 44} ${ty + 58}C${tx + 40} ${ty + 34} ${tx + 58} ${ty + 24} ${tx + 74} ${ty + 34}L${tx + 66} ${ty + 40}L${tx + 78} ${ty + 46}L${tx + 72} ${ty + 58}C${tx + 64} ${ty + 66} ${tx + 50} ${ty + 66} ${tx + 44} ${ty + 58}Z`, p.lin(tx + 40, ty + 26, tx + 80, ty + 64, [0, '#fffaf0'], [1, '#cdbba0']));
    p.p(`M${tx + 10} ${ty + 6}C${tx + 22} ${ty + 10} ${tx + 22} ${ty + 34} ${tx + 10} ${ty + 40}H${tx + 40}C${tx + 28} ${ty + 34} ${tx + 28} ${ty + 10} ${tx + 40} ${ty + 6}C${tx + 34} ${ty - 2} ${tx + 16} ${ty - 2} ${tx + 10} ${ty + 6}Z`, '#f3e3b8').p(`M${tx + 10} ${ty + 6}C${tx + 16} ${ty - 2} ${tx + 34} ${ty - 2} ${tx + 40} ${ty + 6}C${tx + 30} ${ty + 9} ${tx + 20} ${ty + 9} ${tx + 10} ${ty + 6}ZM${tx + 10} ${ty + 40}C${tx + 20} ${ty + 36} ${tx + 30} ${ty + 36} ${tx + 40} ${ty + 40}C${tx + 32} ${ty + 47} ${tx + 18} ${ty + 47} ${tx + 10} ${ty + 40}Z`, '#c8332a').l(`M${tx + 25} ${ty}L${tx + 30} ${ty - 14}`, '#4a2c13', 4);
  });
  for (const z of [0, 54, 108]) {
    const v = p.lin(0, 200, 460, 400, [0, '#d9ab74'], [0.5, '#b98448'], [1, '#8f5f30']);
    plank([[-8, -8, z], [368, -8, z], [368, -8, z + 42], [-8, -8, z + 42]], v);
    plank([[368, -8, z], [368, 258, z], [368, 258, z + 42], [368, -8, z + 42]], '#7a4f28');
    plank([[-8, -8, z + 42], [368, -8, z + 42], [368, 4, z + 42], [-8, 4, z + 42]], '#eac796');
    p.op(zij(r, z + 42, -8), () => p.l('M4 12C90 6 180 18 360 10M4 26C120 32 220 20 360 30', '#7a4f28', 2, { o: 0.6 }));
  }
  for (const [x, y] of [[-14, -16], [350, -16], [350, 240]] as const) kist(p, r, [x, y, 0], 26, 22, 186, '#a8713a');
  for (const x of [-1, 363]) for (const z of [20, 74, 128]) { const [a, b] = r(x, -16, z); p.e(a, b, 3.6, 3.6, '#4a2c13'); }
});

/** The number plate: a thin pressed sheet, yellow, with the blue band; bars stand for its signs. */
export const nummerbord = teken('nummerbord', (p) => {
  const m = (u: number, v: number): [number, number] => [20 + u * 0.88 * (1 - 0.00006 * u), 168 + v * (1 - u * 0.0003) + u * 0.085];
  p.gloed(250, 330, 220, 26, '#1c2a33', 0.35);
  p.op(m, () => {
    p.p(blok(6, 8, 500, 112, 12), '#5a4a12').p(blok(0, 0, 500, 112, 12), p.lin(0, 0, 500, 112, [0, '#ffdf6b'], [0.4, '#f5c22c'], [1, '#d99a12']));
    p.l('M12 6H488Q494 6 494 14V98Q494 106 488 106H12Q6 106 6 98V14Q6 6 12 6Z', '#1f1a08', 5).l('M12 3H488', '#fff3c4', 2.4, { o: 0.9 });
    p.p(blok(8, 8, 54, 96, 5), p.lin(8, 8, 62, 104, [0, '#3a78d0'], [1, '#123a86']));
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; p.e(35 + 15 * Math.cos(a), 36 + 15 * Math.sin(a), 2.6, 2.6, '#ffe071'); }
    p.p(blok(24, 68, 22, 24, 3), '#ffffff');
    p.text(273, 92, 98, 'VT-00-TV', '#8a6410', { o: 0.7 }, 'middle', 376).text(271, 89, 98, 'VT-00-TV', '#1f1a08', {}, 'middle', 376);
    for (const x of [72, 476]) p.e(x, 56, 6, 6, '#8a6410').e(x - 1, 55, 4.500, 4.500, '#e9eef0').l(`M${x - 4} 57L${x + 2} 52`, '#4b565e', 1.8);
    p.p('M60 8H190L150 104H20Z', '#ffffff', { o: 0.16 });
  });
});

/** The milk tank: a lying steel drum on legs, a hatch, a motor, a tap below its front. */
export const melktank = teken('melktank', (p) => {
  p.grond(246, 428, 206, 22, 0.45);
  for (const [x, o] of [[330, 1], [140, 1], [396, 0.8], [206, 0.8]] as const) p.p(blok(x, 316, 17, 102), p.lin(x, 0, x + 17, 0, [0, '#59656d'], [0.35, '#e3e9ec'], [1, '#39434a']), { o }).e(x + 8, 420, 17, 5, '#2b343a', { o });
  const staal = p.lin(0, 118, 0, 352, [0, '#a5b1b8'], [0.14, '#ffffff'], [0.3, '#dfe6e9'], [0.52, '#98a5ad'], [0.72, '#6b7881'], [0.86, '#a9b5bc'], [1, '#4b565e']);
  p.p('M118 118H386C424 118 450 168 450 234C450 302 424 352 386 352H118Z', staal);
  p.l('M212 118C246 150 246 320 212 352M346 118C382 150 382 320 346 352', '#4b565e', 5, { o: 0.5 }).l('M208 118C242 150 242 320 208 352M342 118C378 150 378 320 342 352', '#ffffff', 2.6, { o: 0.7 });
  // The dished front, with its ring and the sight glass
  p.e(118, 235, 78, 117, '#59656d').e(116, 235, 74, 113, p.rad(92, 180, 110, 150, [0, '#ffffff'], [0.4, '#cbd5da'], [0.8, '#8d9aa3'], [1, '#6b7881']));
  p.l('M66 178C78 144 104 132 126 138', '#ffffff', 7, { o: 0.85 }).p(blok(82, 178, 18, 110, 8), '#4b565e').p(blok(86, 184, 10, 98, 5), '#eef4f7').p(blok(86, 214, 10, 68, 4), '#ffffff').l('M104 200H114M104 224H114M104 248H114M104 272H114', '#39434a', 3);
  p.e(146, 236, 20, 20, '#59656d').e(145, 235, 15, 15, '#ffffff').l('M145 235L153 227', '#d8301f', 3).l('M135 240A11 11 0 0 1 155 240', '#39434a', 2);
  // On top: the hatch, the stirring motor, the pipe
  p.e(222, 122, 58, 15, '#59656d').e(222, 116, 56, 14, p.lin(166, 0, 278, 0, [0, '#8d9aa3'], [0.35, '#ffffff'], [1, '#77848c'])).e(222, 106, 40, 10, '#dfe6e9').l('M206 102C206 84 238 84 238 102', '#39434a', 7).p(blok(172, 108, 10, 22, 3), '#39434a').p(blok(262, 108, 10, 22, 3), '#39434a');
  p.p(blok(312, 104, 48, 18, 3), '#8d99a1').p(blok(318, 62, 36, 46, 6), p.lin(318, 0, 354, 0, [0, '#2a5f94'], [0.35, '#6fa9d8'], [1, '#143a5e'])).l('M320 74H352M320 84H352M320 94H352', '#143a5e', 3);
  p.l('M398 126V76C398 60 408 52 424 52H458', '#4b565e', 17, { cap: 'butt' }).l('M398 126V76C398 60 408 52 424 52H458', '#c3ced4', 11, { cap: 'butt' }).l('M395 126V76C395 58 406 49 424 49H458', '#ffffff', 3, { cap: 'butt' });
  // The tap: a pipe out of the front's lowest point, a red lever, a drop of milk
  p.l('M92 336L74 352V372', '#4b565e', 20, { cap: 'butt' }).l('M92 336L74 352V372', '#c3ced4', 13, { cap: 'butt' }).p(blok(61, 368, 26, 9, 3), '#59656d').l('M80 350L46 332', '#8c1d16', 12).l('M80 348L46 330', '#e4513f', 8);
  p.p('M74 386C80 398 86 404 86 412C86 420 80 424 74 424C68 424 62 420 62 412C62 404 68 398 74 386Z', '#ffffff', { stroke: '#a9b9c2', sw: 3 });
});

/** The rubber mat with its raised studs, a pallet standing on it. */
export const ruwmat = teken('ruwmat', (p) => {
  const r = kijk(480, 330, 150, { hoek: 28, neer: 26, ver: 1700 }, [10, 470, 436]);
  grond(p, r, 480, 330, 18, 0);
  kist(p, r, [0, 0, 0], 480, 330, 16, '#39434b');
  for (let y = 312; y > 6; y -= 22) for (let x = 14; x < 470; x += 26) { if (x > 196 && y > 116) continue; const [a, b] = r(x + ((y / 22) % 2 < 1 ? 0 : 6), y, 17); p.e(a, b + 2, 8, 4.600, '#12181c').e(a, b - 1, 7.400, 4.200, '#59666e').e(a - 1.500, b - 2, 3.600, 1.700, '#a9b6bd'); }
  pallet(p, r, 214, 130, 16, 250, 190);
  const [x, y] = r(20, 20, 17); p.gloed(x + 60, y, 120, 30, '#ffffff', 0.14);
});

/** The fuel nozzle in the filler of a car: the flap open, the hose hanging down. */
export const tankvlak = teken('tankvlak', (p) => {
  p.p('M0 60C110 34 250 36 336 74C360 160 366 300 350 420C240 446 100 446 0 430Z', p.lin(0, 40, 330, 430, [0, '#7db4de'], [0.35, '#3a83c0'], [0.7, '#235f94'], [1, '#123a5e']));
  p.p('M0 96C110 72 236 74 332 104', 'none').l('M0 100C110 76 236 78 336 110', '#cfe8f8', 9, { o: 0.65 }).l('M0 336C120 350 250 346 356 330', '#0d2c47', 4, { o: 0.6 }).l('M0 342C120 356 250 352 356 336', '#8cc0e6', 3, { o: 0.5 });
  // The round recess with the filler neck, the flap open on its hinge
  p.e(196, 196, 92, 90, '#0d2c47').e(194, 194, 86, 84, p.rad(180, 170, 100, 100, [0, '#1a4a72'], [1, '#0a2238'])).e(196, 196, 48, 47, '#77848c').e(195, 195, 44, 43, p.rad(180, 180, 54, 54, [0, '#f2f5f6'], [0.6, '#9aa7af'], [1, '#4b565e'])).e(196, 196, 31, 30, '#0c1114');
  p.p('M112 128C84 110 48 116 34 140C20 176 24 226 42 252C60 270 92 268 110 250C96 214 96 166 112 128Z', p.lin(24, 120, 112, 260, [0, '#a8d2ee'], [0.5, '#4c93cc'], [1, '#1c5486'])).p('M104 138C82 126 56 130 46 150C36 180 40 218 52 238C66 250 88 248 102 238C90 206 92 170 104 138Z', '#163f62').p(blok(100, 184, 22, 26, 5), '#59656d');
  p.p(blok(54, 168, 34, 44, 4), '#f3cf5a', { t: 'rotate(4 70 190)' }).l('M62 182H80M62 192H80M62 202H74', '#5a4a12', 3, { t: 'rotate(4 70 190)' });
  p.l('M196 236C200 262 184 270 188 290', '#0c1114', 5);
});
export const vulpistool = teken('vulpistool', (p) => {
  p.l('M438 246C462 330 420 372 408 480', '#0c1114', 27).l('M434 246C458 330 416 372 404 480', '#39434a', 14).l('M430 252C452 330 412 372 399 480', '#8d99a1', 3, { o: 0.8 });
  p.p('M194 206L198 184L300 140L312 168L214 214C204 218 194 216 194 206Z', p.lin(240, 150, 262, 196, [0, '#f2f5f6'], [0.4, '#a5b1b8'], [1, '#39434a']));
  // The trigger guard and trigger, then the body and grip
  p.l('M344 178C340 226 372 256 420 250', '#1c2429', 14).l('M342 180C338 226 370 252 418 246', '#77848c', 4, { o: 0.8 }).l('M372 172C370 196 382 214 400 222', '#c3ced4', 9);
  p.p('M296 128C318 110 362 88 394 84C420 82 430 96 436 116L460 224C466 248 454 262 438 262C424 262 414 254 410 240L394 178C390 166 384 162 372 164L320 184C304 188 288 150 296 128Z', p.lin(330, 90, 400, 250, [0, '#7fd08c'], [0.35, '#2f9a55'], [1, '#125a2c']));
  p.l('M306 132C330 114 364 98 394 94C408 94 416 100 420 112', '#dcf7e0', 6, { o: 0.75 }).p('M420 130L446 232C440 240 430 240 426 232L402 150Z', '#0f4a24', { o: 0.55 });
  for (let i = 0; i < 5; i++) p.l(`M${419 + i * 4} ${172 + i * 13}l18 -5`, '#0c3a1c', 4, { o: 0.7 });
  p.p('M320 122L372 100L380 122L330 144Z', '#ffffff', { o: 0.9 }).l('M332 126L364 112M336 134L368 120', '#2f9a55', 4);
});

const vlagbaan = (p: Teken, y: number, k: string) => p.p(`M84 ${y}C140 ${y - 26} 190 ${y + 26} 246 ${y + 2}C270 ${y - 8} 286 ${y - 8} 300 ${y - 2}V${y + 42}C286 ${y + 36} 270 ${y + 36} 246 ${y + 46}C190 ${y + 70} 140 ${y + 18} 84 ${y + 44}Z`, p.lin(84, 0, 300, 0, [0, tint(k, -0.18)], [0.26, tint(k, 0.2)], [0.5, k], [0.7, tint(k, -0.28)], [0.88, tint(k, 0.1)], [1, tint(k, -0.1)]));
/** The flag with the orange pennant, and a paper crown in front of it. */
export const koningsdag = teken('koningsdag', (p) => {
  p.grond(306, 430, 160, 18, 0.45);
  p.p(blok(64, 34, 16, 436, 4), p.lin(64, 0, 80, 0, [0, '#8a5a2a'], [0.35, '#f0cfa0'], [1, '#6b4322'])).e(72, 28, 15, 15, p.rad(66, 22, 20, 20, [0, '#fff3c4'], [0.5, '#e6b23a'], [1, '#8a5f12']));
  vlagbaan(p, 142, '#24509a'); vlagbaan(p, 98, '#eef1f2'); vlagbaan(p, 54, '#c42a2a');
  p.p('M80 44C130 30 176 60 226 44C280 28 330 42 392 26C340 48 290 58 236 62C180 68 130 42 80 58Z', p.lin(80, 0, 392, 0, [0, '#c65a0c'], [0.3, '#ffa64d'], [0.6, '#f07a1a'], [1, '#e8781c']));
  p.g('translate(16 22) scale(.94)', () => {
  // The crown: a ring seen from a little above, its back points behind
  p.p('M158 318L184 250L216 304L306 232L396 304L428 250L454 318C420 344 192 344 158 318Z', p.lin(0, 230, 0, 340, [0, '#d86a10'], [1, '#8f3f04'])).e(306, 324, 146, 26, '#7a3503');
  p.p('M140 276L160 318L222 250L250 330L306 226L362 330L390 250L452 318L472 276L458 402C430 430 182 430 154 402Z', p.lin(140, 0, 472, 0, [0, '#c65a0c'], [0.22, '#ffb05a'], [0.45, '#f5861f'], [0.75, '#dd6a10'], [1, '#9c4308']));
  p.p('M150 366C190 390 422 390 462 366L458 402C430 430 182 430 154 402Z', p.lin(150, 0, 462, 0, [0, '#a34a08'], [0.25, '#f7a24c'], [0.6, '#d5650f'], [1, '#7a3503'])).l('M150 366C190 390 422 390 462 366', '#ffd9ae', 4, { o: 0.8 });
  for (const [x, y] of [[140, 274], [222, 248], [306, 224], [390, 248], [472, 274]]) p.e(x, y, 13, 13, p.rad(x - 4, y - 4, 18, 18, [0, '#ffffff'], [0.5, '#f3cf5a'], [1, '#a8741c']));
  for (const [x, y, k] of [[196, 398, '#c42a2a'], [250, 406, '#f4f6f7'], [306, 409, '#24509a'], [362, 406, '#f4f6f7'], [416, 398, '#c42a2a']] as const) p.e(x, y, 13, 11, tint(k, -0.4)).e(x, y - 1, 11, 9, p.rad(x - 4, y - 5, 15, 13, [0, tint(k, 0.7)], [1, k]));
  });
});

/** The building site: a wall going up, a heap of sand with a spade in it, a striped barrier in front. */
export const bouwplaats = teken('bouwplaats', (p) => {
  const r = kijk(560, 300, 320, { hoek: 26, neer: 14, ver: 2000 }, [22, 466, 436]);
  vel(p, r, [[-10, -40, 0], [570, -40, 0], [570, 320, 0], [-10, 320, 0]], p.lin(0, 300, 0, 440, [0, '#cbb591'], [1, '#a98f66']));
  const steen = ['#c9694a', '#b8573a', '#d67c5a', '#a94c32', '#c36246'];
  const hoogte = (x: number) => (x < 90 ? 300 : x < 180 ? 240 : x < 300 ? 180 : 120);
  // Each brick apart, bond by bond, on grey mortar
  for (let z = 0, i = 0; z < 300; z += 30, i++) for (let x = i % 2 ? -30 : 0, j = 0; x < 420; x += 60, j++) {
    const a = Math.max(0, x); const b = Math.min(420, x + 60);
    if (hoogte((a + b) / 2) <= z || b - a < 10) continue;
    const k = steen[(i * 3 + j * 2) % 5];
    vel(p, r, [[a, 170, z], [b, 170, z], [b, 170, z + 30], [a, 170, z + 30]], '#c9c5bb');
    vel(p, r, [[a + 2, 170, z + 2], [b - 2, 170, z + 2], [b - 2, 170, z + 27], [a + 2, 170, z + 27]], k);
    vel(p, r, [[a + 2, 170, z + 23], [b - 2, 170, z + 23], [b - 2, 170, z + 27], [a + 2, 170, z + 27]], tint(k, 0.3));
    if (hoogte((a + b) / 2) <= z + 30) vel(p, r, [[a, 170, z + 30], [b, 170, z + 30], [b, 215, z + 30], [a, 215, z + 30]], tint(k, 0.28));
    if (b === 420 || hoogte(b + 20) <= z) vel(p, r, [[b, 170, z], [b, 215, z], [b, 215, z + 30], [b, 170, z + 30]], tint(k, -0.45));
  }
  // The sand and the spade
  const [sx, sy] = r(420, 60, 0);
  p.gloed(sx, sy + 4, 130, 26, '#3a2a14', 0.45);
  p.v(`M${sx - 118} ${sy + 4}C${sx - 70} ${sy - 30} ${sx - 44} ${sy - 104} ${sx - 6} ${sy - 112}C${sx + 30} ${sy - 104} ${sx + 60} ${sy - 36} ${sx + 104} ${sy + 8}C${sx + 40} ${sy + 24} ${sx - 60} ${sy + 22} ${sx - 118} ${sy + 4}Z`, p.lin(sx - 90, sy - 90, sx + 90, sy + 10, [0, '#f3d79e'], [0.45, '#dcb56e'], [1, '#a37c3e']), () => { for (let i = 0; i < 70; i++) p.e(sx - 110 + ((i * 53) % 210), sy - 100 + ((i * 37) % 116), 2, 1.500, i % 2 ? '#8f6a30' : '#fff0c8', { o: 0.6 }); });
  p.l(`M${sx + 6} ${sy - 84}L${sx + 40} ${sy - 236}`, '#6b4322', 13).l(`M${sx + 4} ${sy - 84}L${sx + 38} ${sy - 236}`, '#d9a566', 8).l(`M${sx + 22} ${sy - 242}L${sx + 58} ${sy - 232}`, '#6b4322', 14).l(`M${sx + 22} ${sy - 244}L${sx + 58} ${sy - 234}`, '#d9a566', 8);
  p.p(`M${sx - 14} ${sy - 74}L${sx + 24} ${sy - 66}L${sx + 28} ${sy - 98}L${sx - 6} ${sy - 106}Z`, p.lin(sx - 14, 0, sx + 28, 0, [0, '#e3e9ec'], [1, '#6f7c85']));
  // The barrier
  for (const x of [40, 470]) { kist(p, r, [x, -30, 0], 16, 14, 104, '#39434a'); kist(p, r, [x - 20, -46, 0], 56, 44, 12, '#22292e'); }
  kist(p, r, [6, -40, 60], 530, 10, 44, '#f4f6f7');
  p.op(zij(r, 104, -40), () => { for (let x = 6; x < 520; x += 106) p.p(`M${x} 44L${x + 34} 0H${x + 84}L${x + 50} 44Z`, p.lin(0, 0, 0, 44, [0, '#ea4a3c'], [1, '#b41d16'])); p.l('M6 3H536', '#ffffff', 3, { o: 0.8 }); });
  for (const x of [48, 478]) { const [a, b] = r(x, -34, 118); p.gloed(a, b, 26, 24, '#ffb347', 0.6).e(a, b, 11, 12, p.rad(a - 3, b - 4, 14, 14, [0, '#fff3c4'], [0.5, '#ffa62b'], [1, '#c05f0a'])); }
});
