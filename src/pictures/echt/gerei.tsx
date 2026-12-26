import { Move } from '../kit';
import { schaarAchter, schaarBout, schaarVoor, tros } from './gewas';
import { kist, grond } from './werkplaats';
import { vel, type Punt } from './bouw';
import { bovenop, kijk, voor, zij } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** Tools, tins and cloths in "Echt licht": the truss scissors, a tool box, a mallet, a jerrycan, tins, folded cloths, a hot lump, a site hut, a school. */

/** The scissors come in from the left and close on the truss's stalk; the front half moves. */
export const trosschaar = () => (
  <g>
    {tros()}
    <g transform="translate(49 40) rotate(-8) scale(.88)">{schaarAchter()}<Move kind="turn" turn={-22} at={[0, 0]}>{schaarVoor()}</Move>{schaarBout()}</g>
  </g>
);

/** The steel box with its lid open to the back: a tray with tools in it, the handle down, a clasp. */
export const gereedschapskist = teken('gereedschapskist', (p) => {
  const r = kijk(400, 190, 150, { hoek: 26, neer: 20, ver: 1500 }, [24, 460, 430]);
  const rood = '#c8332a';
  grond(p, r, 400, 190, 20, 0);
  // The lid stands open behind the box
  vel(p, r, [[0, 190, 150], [400, 190, 150], [400, 236, 262], [0, 236, 262]], p.lin(0, 100, 0, 240, [0, tint(rood, -0.1)], [1, tint(rood, -0.5)]));
  vel(p, r, [[12, 192, 158], [388, 192, 158], [388, 232, 254], [12, 232, 254]], p.lin(60, 110, 420, 230, [0, '#8c2019'], [0.5, '#a92a21'], [1, '#6a1510']));
  vel(p, r, [[400, 190, 150], [400, 236, 262], [400, 252, 256], [400, 206, 148]], tint(rood, 0.15));
  // The dark inside and the tray
  vel(p, r, [[0, 0, 150], [400, 0, 150], [400, 190, 150], [0, 190, 150]], tint(rood, 0.2));
  vel(p, r, [[10, 10, 150], [390, 10, 150], [390, 182, 150], [10, 182, 150]], '#2a1512');
  vel(p, r, [[10, 182, 150], [390, 182, 150], [390, 182, 112], [10, 182, 112]], '#5c1a15');
  vel(p, r, [[14, 14, 126], [386, 14, 126], [386, 180, 126], [14, 180, 126]], p.lin(0, 200, 0, 290, [0, '#4b565e'], [1, '#22292e']));
  // What lies in it: a hammer, two screwdrivers, a spanner, pliers
  const lijn = (a: Punt, b: Punt, k: string, w: number) => { const [q, s] = [r(...a), r(...b)]; const d = `M${q[0].toFixed(1)} ${q[1].toFixed(1)}L${s[0].toFixed(1)} ${s[1].toFixed(1)}`; p.l(d, tint(k, -0.45), w, { t: 'translate(1 4)' }).l(d, k, w).l(d, tint(k, 0.5), w * 0.26, { t: `translate(0 ${-w * 0.24})`, o: 0.8 }); };
  lijn([40, 150, 140], [210, 120, 150], '#c08a4e', 15);
  lijn([210, 92, 152], [222, 152, 152], '#59656d', 26);
  lijn([222, 152, 152], [240, 174, 150], '#4b565e', 14);
  lijn([250, 140, 142], [330, 160, 142], '#b9c3c9', 7); lijn([330, 160, 142], [374, 170, 142], '#f0b429', 19);
  lijn([40, 70, 142], [130, 84, 142], '#b9c3c9', 7); lijn([130, 84, 142], [186, 92, 142], '#2f7fc0', 18);
  lijn([230, 60, 142], [364, 84, 142], '#cfd7db', 12); { const [x, y] = r(230, 60, 142); p.e(x, y, 17, 12, '#cfd7db').e(x - 5, y, 10, 7, '#22292e'); }
  lijn([40, 28, 142], [180, 44, 142], '#8d99a1', 10);
  // Front and side of the box, pressed ribs, the clasp and the handle
  vel(p, r, [[0, 0, 0], [400, 0, 0], [400, 0, 150], [0, 0, 150]], p.lin(0, 230, 0, 430, [0, tint(rood, 0.16)], [0.3, rood], [1, tint(rood, -0.28)]));
  vel(p, r, [[400, 0, 0], [400, 190, 0], [400, 190, 150], [400, 0, 150]], p.lin(390, 0, 460, 0, [0, tint(rood, -0.35)], [1, tint(rood, -0.58)]));
  p.op(zij(r, 150), () => {
    p.p('M0 0H400V9H0Z', tint(rood, 0.4)).p('M0 9H400V13H0Z', '#6d150f', { o: 0.5 });
    for (const y of [112, 128]) p.p(blok(18, y, 364, 5, 2), '#7d1a13', { o: 0.7 }).p(blok(18, y + 5, 364, 3, 1), '#f07a68', { o: 0.7 });
    p.p(blok(176, 2, 50, 44, 6), '#6f7b83').p(blok(178, 2, 46, 40, 5), p.lin(178, 2, 220, 44, [0, '#f4f7f8'], [0.6, '#b9c5cc'], [1, '#87949c'])).p(blok(190, 20, 22, 12, 3), '#2b343a');
    p.l('M128 66V62Q128 56 136 56H266Q274 56 274 62V66', '#23292e', 13).l('M130 62Q131 58 138 57H264', '#76828a', 3.4);
    p.p(blok(120, 60, 17, 18, 3), '#8d99a1').p(blok(265, 60, 17, 18, 3), '#8d99a1');
    p.p('M20 22C80 16 120 18 160 20V30C110 26 60 28 20 34Z', '#ffffff', { o: 0.2 });
  });
  p.op(voor(r, 150, 400), () => p.p('M0 0H190V9H0Z', tint(rood, 0.05)));
});

/** The mallet: a beech head with its grain, a round-edged handle through it. */
const hamerkop = (p: Teken) => {
  const r = kijk(270, 130, 130, { hoek: 30, neer: 18, ver: 1200 }, [92, 420, 214]);
  const hout = '#d9a566';
  p.p('M232 170C236 250 232 330 226 424C226 440 274 440 274 424C268 330 266 250 270 170Z', p.lin(226, 0, 274, 0, [0, '#8f5c2c'], [0.3, '#e3b174'], [0.7, '#c48a4c'], [1, '#754619']));
  p.l('M246 210C250 280 246 360 244 428M258 220C260 300 260 350 262 424', '#8a5626', 1.8, { o: 0.6 }).l('M240 200C241 280 238 350 236 420', '#f7d6a6', 3, { o: 0.6 });
  p.p('M231 176H273L270 226C256 232 244 230 233 222Z', '#3a210c', { o: 0.5 });
  vel(p, r, [[0, 0, 0], [270, 0, 0], [270, 0, 130], [0, 0, 130]], p.lin(0, 110, 0, 214, [0, tint(hout, 0.16)], [0.5, hout], [1, tint(hout, -0.28)]));
  vel(p, r, [[270, 0, 0], [270, 130, 0], [270, 130, 130], [270, 0, 130]], p.lin(330, 60, 420, 200, [0, '#c0894a'], [1, '#8a5a2a']));
  vel(p, r, [[0, 0, 130], [270, 0, 130], [270, 130, 130], [0, 130, 130]], p.lin(0, 40, 0, 110, [0, '#e9be86'], [1, '#f6d6a4']));
  p.op(zij(r, 130), () => { for (const [y, b] of [[18, 6], [34, 10], [52, 8], [70, 12], [88, 8], [106, 6]]) p.l(`M6 ${y}C70 ${y - b} 150 ${y + b} 264 ${y - 2}`, '#9b6630', 1.8, { o: 0.55 }); p.l('M4 3H266', '#fff0d2', 3, { o: 0.7 }); });
  p.op(voor(r, 130, 270), () => { for (const s of [54, 40, 27, 14]) p.l(`M65 ${70 - s}C${65 + s} ${70 - s} ${65 + s} ${70 + s} 65 ${70 + s}C${65 - s} ${70 + s} ${65 - s} ${70 - s} 65 ${70 - s}Z`, '#6f431b', 2, { o: 0.6 }); p.l('M65 70L96 26M65 70L30 104', '#5a3413', 1.6, { o: 0.5 }); });
  p.op(bovenop(r, 130), () => { p.p(blok(112, 44, 50, 44, 5), '#7a4a20').p(blok(115, 47, 44, 38, 4), '#caa06c').l('M137 48V84', '#5a3413', 5); for (const y of [16, 30, 108, 120]) p.l(`M6 ${y}C80 ${y - 4} 180 ${y + 5} 262 ${y}`, '#b98448', 1.6, { o: 0.6 }); });
};
export const houtenhamer = teken('houtenhamer', hamerkop);

/** The red jerrycan: pressed ribs that cross, three handles, the spout with its cap. */
export const jerrycan = teken('jerrycan', (p) => {
  const r = kijk(270, 120, 350, { hoek: 30, neer: 14, ver: 1700 }, [104, 380, 432]);
  const rood = '#c93127';
  grond(p, r, 270, 120, 20, 0);
  vel(p, r, [[270, 0, 0], [270, 120, 0], [270, 120, 352], [270, 0, 352]], p.lin(330, 0, 392, 0, [0, tint(rood, -0.3)], [1, tint(rood, -0.62)]));
  vel(p, r, [[0, 0, 322], [26, 0, 350], [270, 0, 351], [270, 120, 352], [30, 120, 352], [0, 120, 326]], tint(rood, 0.24));
  vel(p, r, [[0, 0, 0], [270, 0, 0], [270, 0, 350], [26, 0, 350], [0, 0, 322]], p.lin(100, 60, 330, 430, [0, tint(rood, 0.22)], [0.45, rood], [1, tint(rood, -0.3)]));
  p.op(zij(r, 350), () => {
    p.l('M30 40H242V322H30Z', tint(rood, -0.42), 9).l('M34 43H240', tint(rood, 0.45), 3, { o: 0.8 }).l('M33 44V318', tint(rood, 0.45), 3, { o: 0.6 });
    for (const d of ['M44 54L228 308', 'M228 54L44 308']) p.l(d, tint(rood, -0.42), 17).l(d, tint(rood, 0.05), 10).l(d, tint(rood, 0.5), 2.6, { t: 'translate(-3 -2)', o: 0.75 });
    p.e(136, 181, 26, 26, tint(rood, -0.42)).e(136, 181, 21, 21, p.rad(128, 172, 26, 26, [0, tint(rood, 0.3)], [1, tint(rood, -0.15)]));
    p.l('M4 12V340M4 344H266', tint(rood, 0.35), 3, { o: 0.6 });
  });
  p.op(voor(r, 350, 270), () => p.l('M60 8V346', tint(rood, -0.72), 4).l('M64 8V346', tint(rood, 0), 2.4, { o: 0.7 }));
  // The three handles on top
  for (const y of [98, 60, 22]) {
    const pt = (x: number, z: number) => r(x, y, z).map((v) => v.toFixed(1)).join(' ');
    const d = `M${pt(98, 350)}L${pt(104, 390)}L${pt(236, 390)}L${pt(250, 350)}`;
    p.l(d, tint(rood, -0.55), 17, { t: 'translate(2 3)' }).l(d, p.lin(0, 40, 0, 90, [0, tint(rood, 0.35)], [1, tint(rood, -0.2)]), 15).l(d, '#ff9c8d', 2.6, { t: 'translate(-1 -4)', o: 0.7 });
  }
  // The spout and its cap
  const [x, y] = r(20, 60, 340);
  p.g(`translate(${x} ${y}) rotate(-32) scale(.86)`, () => {
    p.p('M-20 6L-17 -26H17L20 6Z', p.lin(-20, 0, 20, 0, [0, '#8d99a1'], [0.35, '#eef2f4'], [1, '#5b6770']));
    p.p(blok(-23, -48, 46, 25, 6), p.lin(-23, 0, 23, 0, [0, '#3a444b'], [0.35, '#7c8890'], [1, '#1c2226']));
    for (let i = -18; i < 22; i += 7) p.l(`M${i} -44V-27`, '#12171a', 2, { o: 0.6 });
    p.l('M21 -34C38 -34 40 -14 28 2', '#6f7b83', 5);
  });
});

const ring = (p: Teken, cx: number, y: number, rx: number, ry: number, bodem: number, kleuren: string): void => { p.p(`M${cx - rx} ${y}V${bodem}A${rx} ${ry} 0 0 0 ${cx + rx} ${bodem}V${y}Z`, kleuren); };
/** An opened tin with its paper label and its lid bent up, and a drinks can beside it. */
export const blikken = teken('blikken', (p) => {
  p.grond(180, 424, 150, 22, 0.45).grond(380, 418, 86, 16, 0.4);
  const staal = (a: number, b: number) => p.lin(a, 0, b, 0, [0, '#6f7c85'], [0.16, '#f3f7f8'], [0.4, '#b4c0c7'], [0.72, '#8b98a1'], [0.86, '#dbe2e6'], [1, '#58646c']);
  // The lid behind, bent open, with its sharp edge and rings
  p.p('M92 170C74 90 132 34 206 44C250 52 268 92 256 150L200 156C206 116 186 98 160 108C140 116 136 142 140 168Z', '#5b6770', { t: 'translate(3 3)' });
  p.p('M92 170C74 90 132 34 206 44C250 52 268 92 256 150C236 132 178 130 140 168Z', p.lin(100, 60, 250, 150, [0, '#ffffff'], [0.4, '#b9c5cc'], [0.7, '#eef2f4'], [1, '#7f8c95']));
  p.l('M118 156C108 104 150 66 202 74C226 80 236 104 234 128M134 146C130 114 160 92 198 98', '#8896a0', 3, { o: 0.8 });
  ring(p, 178, 176, 122, 32, 398, staal(56, 300));
  p.e(178, 176, 122, 32, '#eef2f4').e(178, 178, 113, 27, p.lin(65, 0, 291, 0, [0, '#39434a'], [0.5, '#77848c'], [1, '#c3ccd1'])).e(178, 188, 106, 19, '#3b464d');
  p.p('M56 212A122 32 0 0 0 300 212V372A122 32 0 0 1 56 372Z', p.lin(56, 0, 300, 0, [0, '#8c1d16'], [0.18, '#e4513f'], [0.42, '#cf3527'], [1, '#7a1610']));
  p.p('M56 222A122 32 0 0 0 300 222V232A122 32 0 0 1 56 232Z', '#f3cf5a').p('M56 354A122 32 0 0 0 300 354V362A122 32 0 0 1 56 362Z', '#f3cf5a');
  p.e(162, 312, 44, 42, '#f6ead0');
  p.g('translate(160 316)', () => { p.p('M0 -24C18 -32 34 -18 33 2C32 20 18 30 0 30C-18 30 -32 20 -33 2C-34 -18 -18 -32 0 -24Z', p.rad(-8, -8, 44, 44, [0, '#f0624c'], [1, '#a81f15'])).p('M0 -22C-8 -26 -16 -24 -20 -20C-12 -30 -6 -30 -2 -36L4 -36C4 -30 14 -30 20 -20C12 -24 6 -26 0 -22Z', '#3f7a2a'); });
  p.p('M78 224A122 32 0 0 0 96 232V384A122 32 0 0 1 78 376Z', '#ffffff', { o: 0.26 });
  // The drinks can
  p.p('M326 150C330 138 342 132 382 132C422 132 434 138 438 150L446 172V396C444 412 424 420 382 420C340 420 320 412 318 396V172Z', staal(318, 446));
  p.p('M318 176A64 14 0 0 0 446 176V392A64 14 0 0 1 318 392Z', p.lin(318, 0, 446, 0, [0, '#0f3f69'], [0.2, '#4c9ad6'], [0.45, '#2674b4'], [1, '#0d3558']));
  p.p('M318 300C350 262 400 330 446 280V322C400 372 350 304 318 342Z', '#eef4f7', { o: 0.92 });
  p.e(382, 146, 54, 13, '#6f7c85').e(382, 145, 50, 11, p.lin(332, 0, 432, 0, [0, '#dfe6e9'], [0.5, '#a7b4bc'], [1, '#eef2f4'])).e(382, 148, 17, 5, '#59656d').e(394, 143, 12, 4, '#f7fafb').e(396, 143, 6, 2, '#77848c');
});

/** A pile of folded cloths: soft folds, a woven edge, no two the same. */
export const doekstapel = teken('doekstapel', (p) => {
  p.grond(240, 424, 212, 26, 0.45);
  const lagen: [number, number, string][] = [[352, 0, '#e8e4da'], [286, 8, '#5b9fc9'], [222, -6, '#f1eee6'], [160, 5, '#5b9fc9']];
  for (const [y, dx, k] of lagen) p.g(`translate(${dx} 0)`, () => {
    // The side: the layers of the cloth, then the front with its round fold
    p.p(`M352 ${y + 4}C392 ${y - 14} 424 ${y - 34} 448 ${y - 50}C456 ${y - 30} 456 ${y - 2} 446 ${y + 14}C420 ${y + 34} 384 ${y + 52} 352 ${y + 68}Z`, p.lin(352, 0, 452, 0, [0, tint(k, -0.2)], [1, tint(k, -0.45)]));
    p.l(`M356 ${y + 24}C392 ${y + 8} 422 ${y - 10} 450 ${y - 30}M356 ${y + 44}C392 ${y + 28} 424 ${y + 10} 451 ${y - 10}`, tint(k, -0.6), 3.4, { o: 0.7 });
    p.p(`M52 ${y + 6}C120 ${y - 6} 260 ${y + 4} 346 ${y - 2}C366 ${y + 8} 368 ${y + 56} 348 ${y + 68}C260 ${y + 76} 130 ${y + 64} 50 ${y + 70}C24 ${y + 62} 24 ${y + 14} 52 ${y + 6}Z`, p.lin(0, y, 0, y + 72, [0, tint(k, 0.3)], [0.4, k], [1, tint(k, -0.32)]));
    p.l(`M58 ${y + 18}C130 ${y + 8} 250 ${y + 18} 340 ${y + 12}`, '#ffffff', 5, { o: 0.4 });
    p.l(`M70 ${y + 48}C120 ${y + 40} 150 ${y + 54} 210 ${y + 48}M240 ${y + 54}C280 ${y + 48} 300 ${y + 52} 336 ${y + 46}`, tint(k, -0.4), 2.6, { o: 0.5 });
  });
  const b = '#5b9fc9';
  p.p('M57 166C100 130 130 112 158 102C260 98 360 108 453 110C424 130 392 148 356 160C260 168 140 156 57 166Z', p.lin(100, 100, 340, 170, [0, tint(b, 0.5)], [1, tint(b, 0.06)]));
  p.l('M94 156C124 134 146 122 166 114C250 110 340 116 420 119', '#ffffff', 7, { o: 0.75 }).l('M104 158C132 138 152 126 172 119C250 116 330 121 404 124', '#c4442f', 3, { o: 0.9 });
  p.gloed(250, 140, 90, 12, '#ffffff', 0.3).l('M200 134C240 142 300 138 340 146M150 146C180 150 220 146 250 152', tint(b, -0.3), 2.4, { o: 0.4 });
});

/** The pack of wipes: a full soft pack with creases, its lid up; the wipe itself is apart. */
export const doekjespak = teken('doekjespak', (p) => {
  p.grond(240, 420, 214, 24, 0.45);
  p.p('M150 262L170 158C172 150 178 148 186 148H318C326 148 330 152 332 160L346 262Z', '#c7d3d9').p('M160 256L178 164C179 160 182 158 188 158H314C320 158 323 160 324 166L336 256Z', p.lin(0, 158, 0, 262, [0, '#ffffff'], [1, '#dbe5ea'])).l('M184 172H316', '#ffffff', 3);
  p.p('M40 262C70 248 150 244 240 246C330 244 410 248 440 262C452 290 448 340 442 392C440 410 420 416 392 416C300 422 180 422 88 416C60 416 40 410 38 392C32 340 28 290 40 262Z', p.lin(0, 246, 0, 420, [0, '#a8dcf2'], [0.35, '#58b2dc'], [1, '#1f6d9c']));
  p.p('M40 262L20 274L34 290L18 306L32 322L18 340L34 356L22 374L40 392C44 340 44 300 40 262Z', '#3f94bf').p('M440 262L460 274L446 290L462 306L448 322L462 340L446 356L458 374L440 392C436 340 436 300 440 262Z', '#1c608a');
  p.l('M64 300C100 312 120 330 150 334M420 292C390 312 370 330 330 336M80 386C160 398 320 398 400 384', '#14567f', 3, { o: 0.45 }).l('M66 296C100 306 124 324 152 328M62 270C130 256 200 254 240 254', '#ffffff', 5, { o: 0.5 });
  p.e(240, 284, 112, 28, '#eef4f7').e(240, 286, 106, 25, '#ffffff').e(240, 288, 82, 17, p.lin(0, 272, 0, 304, [0, '#1d2f3a'], [1, '#48606d']));
  p.g('translate(104 366)', () => { for (const [x, y, s] of [[0, 0, 1], [36, 6, 0.7]] as const) p.p(`M${x} ${y - 20 * s}C${x + 6 * s} ${y - 8 * s} ${x + 13 * s} ${y} ${x + 11 * s} ${y + 9 * s}C${x + 7 * s} ${y + 19 * s} ${x - 7 * s} ${y + 19 * s} ${x - 11 * s} ${y + 9 * s}C${x - 13 * s} ${y} ${x - 6 * s} ${y - 8 * s} ${x} ${y - 20 * s}Z`, '#ffffff', { o: 0.85 }); });
});
export const doekje = teken('doekje', (p) => {
  p.p('M172 300C160 250 176 214 164 172C158 140 184 128 202 146C212 104 244 88 262 122C282 96 316 112 308 150C330 160 320 200 312 226C304 254 312 276 306 300Z', p.lin(160, 110, 320, 300, [0, '#ffffff'], [0.6, '#eef3f5'], [1, '#b9c9d1']));
  p.p('M262 122C268 170 252 210 262 300H306C312 276 304 254 312 226C320 200 330 160 308 150C316 112 282 96 262 122Z', '#c3d1d8', { o: 0.55 });
  p.l('M202 146C210 190 196 230 206 292M232 118C240 170 226 220 236 296M286 116C282 170 294 220 284 296M180 168C186 200 180 220 184 244', '#93a7b2', 3, { o: 0.55 }).l('M196 160C202 196 190 236 198 286', '#ffffff', 5, { o: 0.9 });
});

/** A lump of steel from the fire on the anvil's table: white-hot in its heart, dark skin where it cools. */
export const gloeistaal = teken('gloeistaal', (p) => {
  const r = kijk(420, 200, 150, { hoek: 28, neer: 20, ver: 1500 }, [24, 460, 436]);
  p.gloed(240, 230, 230, 170, '#ff8a2a', 0.42);
  for (const [x, y] of [[390, 180], [24, 180], [390, 14], [24, 14]] as const) kist(p, r, [x - 10, y - 10, 0], 24, 24, 116, '#5b666e');
  kist(p, r, [0, 0, 112], 420, 200, 34, '#7f8b93');
  const [mx, my] = r(210, 100, 146);
  p.gloed(mx, my, 190, 48, '#ff7a1c', 0.85).gloed(mx, my + 4, 120, 26, '#ffd36b', 0.75);
  const d = `M${mx - 118} ${my + 8}C${mx - 132} ${my - 34} ${mx - 96} ${my - 74} ${mx - 60} ${my - 80}C${mx - 28} ${my - 104} ${mx + 40} ${my - 100} ${mx + 64} ${my - 78}C${mx + 108} ${my - 70} ${mx + 134} ${my - 26} ${mx + 116} ${my + 10}C${mx + 80} ${my + 34} ${mx - 80} ${my + 34} ${mx - 118} ${my + 8}Z`;
  p.v(d, p.rad(mx, my - 26, 134, 82, [0, '#fff8d6'], [0.3, '#ffdf6e'], [0.58, '#ff9a2b'], [0.84, '#e2461a'], [1, '#8d1f10']), () => {
    for (const [x, y, a, b, h] of [[-84, -52, 34, 15, -28], [62, -66, 40, 14, 18], [98, -14, 16, 30, 0], [-104, -4, 14, 24, 8], [-10, 24, 60, 9, 0], [2, -90, 38, 9, 0]] as const) p.e(mx + x, my + y, a, b, '#4a1710', { o: 0.62, t: `rotate(${h} ${mx + x} ${my + y})` });
    p.l(`M${mx - 60} ${my - 50}C${mx - 30} ${my - 30} ${mx - 36} ${my - 6} ${mx - 6} ${my + 6}M${mx + 20} ${my - 70}C${mx + 26} ${my - 40} ${mx + 58} ${my - 32} ${mx + 66} ${my - 4}`, '#fffbe6', 4, { o: 0.75 });
  });
  p.gloed(mx - 6, my - 32, 60, 32, '#ffffff', 0.7);
  for (const [x, y] of [[-150, -60], [140, -96], [166, -30], [-126, -110], [30, -130]]) p.e(mx + x, my + y, 3.4, 3.4, '#ffb347');
});
