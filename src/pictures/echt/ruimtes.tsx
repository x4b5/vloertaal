import { Move } from '../kit';
import { prisma, stang, vel } from './bouw';
import { bovenop, kijk, zij, type Plek } from './ruimte';
import { at, blok, teken, tint, type Teken, type Pt } from './teken';

/** Places seen at an angle: a doorway with its door, an open window, the meeting room, a shelf with its price card. */

/** Bricks on a wall of `w` by `h`. */
function stenen(p: Teken, w: number, h: number, stap = 16): void {
  for (let y = stap, i = 0; y < h; y += stap, i++) {
    p.l(`M0 ${y}H${w}`, '#f0cdb6', 1.4, { o: 0.45 });
    for (let x = i % 2 ? 0 : 22; x < w; x += 44) p.l(`M${x} ${y - stap}V${y}`, '#f0cdb6', 1.4, { o: 0.4 });
  }
}

const deurR = kijk(400, 260, 410, { hoek: 20, neer: 9, ver: 1500 }, [28, 452, 446]);
/** The wall with the doorway in it: light comes out of the room behind. The door itself is `deurblad`. */
export const deuropening = teken('deuropening', (p) => {
  const r = deurR;
  vel(p, r, [[-40, -60, 0], [440, -60, 0], [440, 0, 0], [-40, 0, 0]], p.lin(...r(200, 0, 0), ...r(200, -60, 0), [0, '#c3cbd0'], [1, '#e6eaec']));
  vel(p, r, [[0, 0, 0], [400, 0, 0], [400, 0, 410], [0, 0, 410]], p.lin(...r(0, 0, 410), ...r(400, 0, 0), [0, '#f1e9da'], [1, '#c9bda6']));
  // The wall is thick: its end and its top show
  vel(p, r, [[400, 0, 0], [400, 60, 0], [400, 60, 410], [400, 0, 410]], '#9d927d');
  vel(p, r, [[0, 0, 410], [400, 0, 410], [400, 60, 410], [0, 60, 410]], '#f8f4ea');
  p.op(zij(r, 410, 0), () => {
    p.p('M0 396H98V410H0ZM302 396H400V410H302Z', '#8a969e').p('M94 34H306V410H94Z', '#f8fafb').p('M112 52H288V410H112Z', p.lin(112, 60, 288, 410, [0, '#fff6d2'], [0.6, '#f8dc94'], [1, '#e2b45a']));
    // The room: its far wall with a picture and a plant, the floor
    p.p('M112 52H288V320H112Z', '#fbe9b8').p('M112 320H288V410H112Z', p.lin(0, 320, 0, 410, [0, '#b98a52'], [1, '#d9ae74'])).l('M112 320H288', '#ffffff', 6).l('M150 322L124 408M200 322V408M250 322L276 408', '#8a6238', 2, { o: 0.6 });
    p.p(blok(176, 110, 70, 86, 2), '#7c5a34').p(blok(183, 117, 56, 72), '#cfe9f6').p('M183 189V166L204 142L218 158L228 148L239 162V189Z', '#5f9a4c').gloed(200, 160, 110, 130, '#ffffff', 0.35);
    p.p('M112 52H126V410H112Z', '#cfd6da').p('M112 52H288V64H112Z', '#dfe4e6');
  });
});
/** The door on its hinges at the left of the doorway, open by `hoek` degrees toward us (90: straight out). */
function blad(p: Teken, graden: number, kleur = '#2f7a4c'): void {
  const r = deurR;
  const a = (graden * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const vlak = (u: number, v: number, d = 0) => r(114 + u * c + d * s, -u * s + d * c - 2, 352 - v);
  const W = 172;
  const kant = (d: number) => (u: number, v: number) => vlak(u, v, d);
  p.gloed(...r(114 + (W / 2) * c, (-W / 2) * s, 0), 100, 20, '#20303c', 0.35);
  // The edge of the leaf, then the side that faces us
  p.p(`M${[kant(0)(W, 0), kant(12)(W, 0), kant(12)(W, 350), kant(0)(W, 350)].map(at).join('L')}Z`, tint(kleur, -0.45)).p(`M${[kant(0)(0, 0), kant(12)(0, 0), kant(12)(W, 0), kant(0)(W, 0)].map(at).join('L')}Z`, tint(kleur, 0.4));
  p.op(kant(0), () => {
    p.p(blok(0, 0, W, 350), p.lin(0, 0, W, 350, [0, tint(kleur, 0.28)], [0.5, kleur], [1, tint(kleur, -0.32)]));
    for (const [y, h] of [[24, 128], [176, 146]]) p.p(blok(24, y, W - 48, h, 3), p.lin(24, y, W - 24, y + h, [0, tint(kleur, -0.34)], [0.3, kleur], [1, tint(kleur, 0.2)])).l(`M24 ${y + h}V${y}H${W - 24}`, tint(kleur, -0.6), 4, { o: 0.6 }).l(`M${W - 24} ${y}V${y + h}H24`, tint(kleur, 0.5), 3, { o: 0.6 });
    p.p(blok(W - 26, 158, 16, 46, 5), '#8a969e').l(`M${W - 18} 170H${W - 54}`, '#39434b', 11).l(`M${W - 18} 168H${W - 54}`, '#eef2f4', 8);
  });
}
/** The door at any angle; its handle is at `deurkruk`. */
export const deurOp = (graden: number) => teken(`deur-${graden}`, (p) => blad(p, graden))();
export const deurkruk = (graden: number): Pt => {
  const a = (graden * Math.PI) / 180;
  const [x, y] = deurR(114 + 134 * Math.cos(a), -134 * Math.sin(a) - 2, 182);
  return [x / 4, y / 4];
};
export const deurOpen = () => deurOp(48);

/** A window with one sash swung open; a curtain blows, the garden is behind it. */
export const openRaam = teken('open-raam', (p) => {
  const r = kijk(340, 240, 380, { hoek: 18, neer: 8, ver: 1500 }, [70, 440, 448]);
  const raam = zij(r, 380, 0);
  vel(p, r, [[340, 0, 0], [340, 36, 0], [340, 36, 380], [340, 0, 380]], '#9aa6ad');
  vel(p, r, [[0, 0, 380], [340, 0, 380], [340, 36, 380], [0, 36, 380]], '#ffffff');
  p.op(raam, () => {
    p.p(blok(0, 0, 340, 380, 4), p.lin(0, 0, 340, 380, [0, '#ffffff'], [1, '#d5dce0']));
    p.p(blok(22, 22, 296, 336), p.lin(0, 22, 0, 358, [0, '#7fc4e8'], [0.6, '#d9f0fa'], [1, '#eef8fc']));
    p.gloed(250, 76, 70, 60, '#fff2b0', 0.9).e(250, 78, 26, 26, p.rad(244, 70, 30, 30, [0, '#fffbe0'], [1, '#f6c93e']));
    p.gloed(110, 90, 60, 22, '#ffffff', 0.95).gloed(146, 80, 44, 24, '#ffffff', 0.9);
    p.p('M22 280C70 236 120 262 160 250C210 226 260 244 318 226V358H22Z', p.lin(0, 230, 0, 358, [0, '#8fc46a'], [1, '#4b8436'])).p('M22 320C100 296 200 318 318 296V358H22Z', '#3f7a35', { o: 0.7 });
    // The fixed half: its glass before the garden
    p.p(blok(166, 14, 16, 352), p.lin(166, 0, 182, 0, [0, '#ffffff'], [1, '#b9c3c9'])).p('M22 22H166V358H22Z', '#d9f0fa', { o: 0.32 }).p('M22 240L150 22H166L22 296Z', '#ffffff', { o: 0.35 });
    p.l('M22 358V22H318', '#8a969e', 5, { o: 0.5 });
  });
  vel(p, r, [[-16, -34, 0], [356, -34, 0], [356, 0, 0], [-16, 0, 0]], '#ffffff');
  prisma(p, r, [[-16, 0], [356, 0], [356, -16], [-16, -16]], -34, 0, '#e3e8eb');
  // The sash, hinged at the right, swung toward us
  const a = (68 * Math.PI) / 180;
  const kant = (d: number) => (u: number, v: number) => r(322 - u * Math.cos(a) - d * Math.sin(a), -u * Math.sin(a) + d * Math.cos(a), 362 - v);
  p.op(kant(10), () => p.p(`${blok(0, 0, 152, 344)}M18 18V326H134V18Z`, '#93a0a9'));
  p.op(kant(0), () => {
    p.p('M18 18H134V326H18Z', p.lin(18, 18, 134, 326, [0, '#d9f0fa', 0.55], [0.5, '#a9d8ee', 0.35], [1, '#7fb4cf', 0.5])).p('M18 200L120 18H134V60L18 270Z', '#ffffff', { o: 0.5 });
    p.p('M0 0H152V344H0ZM18 18V326H134V18Z', p.lin(0, 0, 152, 344, [0, '#ffffff'], [1, '#cfd6da'])).l('M143 176V214', '#59646c', 9).l('M143 178H118', '#8a969e', 8);
  });
});
/** The curtain at the left that is blown into the room. */
export const gordijn = teken('gordijn', (p) => {
  p.l('M44 44H330', '#6b4a2c', 11).l('M44 41H330', '#c89a66', 4).e(42, 44, 11, 11, '#8a6238');
  p.v('M52 48H150C146 120 172 180 158 250C150 300 96 330 60 400C46 420 28 414 32 392C48 320 18 260 34 180C44 130 50 90 52 48Z', p.lin(30, 100, 160, 130, [0, '#f0a860'], [0.3, '#e07f34'], [0.55, '#f3b878'], [0.8, '#d06c22'], [1, '#e8954a']), () => p.l('M78 48C82 130 58 200 74 270S56 360 44 400M104 48C104 130 96 200 110 270M128 48C124 130 146 190 134 262', '#9c4a12', 7, { o: 0.45 }).l('M66 48C68 130 44 200 58 270', '#ffe0b8', 6, { o: 0.6 }));
});

/** An office chair seen from behind or before: seat, back, its foot. */
function stoel(p: Teken, r: Plek, x: number, y: number, achter: boolean): void {
  const K = '#3d5876';
  const [a, b] = r(x + 32, y + 30, 0);
  p.gloed(a, b, 46, 13, '#20303c', 0.4);
  for (const [dx, dy] of [[4, 4], [60, 4], [4, 56], [60, 56]]) stang(p, r, [[x + dx, y + dy, 78], [x + dx, y + dy, 0]], 6, '#9aa6ad');
  const rug = () => {
    const d = achter ? y + 58 : y - 2;
    prisma(p, r, [[x, 172], [x + 8, 184], [x + 56, 184], [x + 64, 172], [x + 64, 108], [x, 108]], d, d + 9, K);
    p.op(zij(r, 200, d), () => p.gloed(x + 24, 40, 24, 24, '#a9c4e0', 0.5));
  };
  if (achter) rug();
  prisma(p, r, [[x, 90], [x + 64, 90], [x + 64, 78], [x, 78]], y, y + 60, K);
  if (!achter) rug();
}
/** The meeting room: a long table with chairs round it, papers and cups, a screen on the wall. */
export const vergaderzaal = teken('vergaderzaal', (p) => {
  const r = kijk(520, 420, 320, { hoek: 24, neer: 20, ver: 1700 }, [4, 476, 456]);
  vel(p, r, [[0, 0, 0], [520, 0, 0], [520, 420, 0], [0, 420, 0]], p.lin(...r(260, 420, 0), ...r(260, 0, 0), [0, '#b9c3c9'], [1, '#e3e8ea']));
  vel(p, r, [[0, 420, 0], [520, 420, 0], [520, 420, 320], [0, 420, 320]], p.lin(...r(0, 420, 320), ...r(520, 420, 0), [0, '#f3efe6'], [1, '#d5cfc1']));
  p.op(zij(r, 320, 420), () => {
    p.p(blok(0, 308, 520, 12), '#ffffff').p(blok(150, 32, 220, 130, 6), '#1c2226').p(blok(158, 40, 204, 114, 2), p.lin(158, 40, 362, 154, [0, '#4b9ad0'], [1, '#1f5c86']));
    p.l('M176 134H344M176 134V58', '#cfe9f6', 3).p('M190 134V112H212V134ZM224 134V98H246V134ZM258 134V84H280V134ZM292 134V66H314V134Z', '#f3cf5a').gloed(200, 60, 80, 30, '#ffffff', 0.35);
    // A plant in the corner, a window
    p.p(blok(410, 30, 86, 140, 2), '#ffffff').p(blok(418, 38, 70, 124), p.lin(418, 38, 488, 162, [0, '#dff2fb'], [1, '#8fc6e6']));
  });
  for (const x of [80, 180, 280, 380]) stoel(p, r, x, 270, true);
  // The table on its two feet
  const [a, b] = r(260, 180, 0);
  p.gloed(a, b, 200, 44, '#20303c', 0.4);
  for (const x of [110, 410]) prisma(p, r, [[x - 9, 104], [x + 9, 104], [x + 9, 0], [x - 9, 0]], 130, 230, '#8a969e');
  prisma(p, r, [[40, 118], [480, 118], [480, 104], [40, 104]], 90, 260, '#b07a40');
  p.op(bovenop(r, 118), () => {
    p.p(blok(40, 90, 440, 170, 12), p.lin(40, 260, 480, 90, [0, '#ecc994'], [0.5, '#d3a062'], [1, '#b07a40']));
    for (const y of [116, 146, 178, 208, 236]) p.l(`M50 ${y}C180 ${y + 6} 320 ${y - 7} 470 ${y + 3}`, '#93602c', 1.8, { o: 0.4 });
    for (const [x, y, d] of [[100, 112, 0], [210, 106, 0.1], [320, 112, 0], [400, 108, -0.1], [150, 200, 0], [270, 206, 0.1], [380, 200, 0]]) p.p(`M${x} ${y}L${x + 38} ${y + d * 38}V${y + 44}H${x}Z`, '#ffffff').l(`M${x + 6} ${y + 14}H${x + 30}M${x + 6} ${y + 24}H${x + 26}`, '#9aa6ad', 2.4);
  });
  for (const [x, y] of [[180, 130], [300, 216], [362, 140]] as const) { const [q, s] = r(x, y, 118); p.p(`M${q - 9} ${s - 16}H${q + 9}L${q + 7} ${s}H${q - 7}Z`, p.lin(q - 9, 0, q + 9, 0, [0, '#ffffff'], [1, '#a9b4ba'])).e(q, s - 16, 9, 3, '#6b3f1c'); }
  for (const x of [70, 175, 280, 385]) stoel(p, r, x, 14, false);
});

/** A shop shelf close by: full tins, the dark edge with one price card clipped in it. */
export const schap = teken('schap', (p) => {
  const r = kijk(440, 190, 300, { hoek: 20, neer: 12, ver: 1500 }, [-14, 494, 420]);
  const Z = 90;
  prisma(p, r, [[0, Z], [440, Z], [440, Z - 14], [0, Z - 14]], 0, 190, '#aeb8be');
  const blikken = [['#c9402f', '#fff3df'], ['#3f8a47', '#eef6dc'], ['#e0a02a', '#fff6dc'], ['#2f7fb5', '#e8f3fa']];
  for (const rij of [1, 0]) blikken.forEach(([k, l], i) => {
    const [x, y] = [56 + i * 106, 52 + rij * 90];
    const [a, b] = [r(x, y, Z), r(x, y, Z + 178)];
    const w = 45 * (rij ? 0.95 : 1);
    p.gloed(a[0] + 6, a[1] + 2, w * 1.3, 15, '#1c2226', 0.5);
    p.p(`M${a[0] - w} ${b[1]}V${a[1]}A${w} 11 0 0 0 ${a[0] + w} ${a[1]}V${b[1]}Z`, p.lin(a[0] - w, 0, a[0] + w, 0, [0, '#7e8a93'], [0.2, '#f6f8f9'], [0.45, '#b9c3c9'], [0.8, '#6b767e'], [1, '#aab6bd']));
    const [y0, y1] = [b[1] + 22, a[1] - 14];
    p.p(`M${a[0] - w} ${y0}A${w} 11 0 0 0 ${a[0] + w} ${y0}V${y1}A${w} 11 0 0 1 ${a[0] - w} ${y1}Z`, p.lin(a[0] - w, 0, a[0] + w, 0, [0, tint(k, -0.35)], [0.24, tint(k, 0.35)], [0.5, k], [1, tint(k, -0.55)]));
    p.p(`M${a[0] - w * 0.94} ${y0 + 40}A${w} 11 0 0 0 ${a[0] + w * 0.8} ${y0 + 44}V${y1 - 24}A${w} 11 0 0 1 ${a[0] - w * 0.94} ${y1 - 28}Z`, l).e(a[0] - 6, (y0 + y1) / 2 + 12, 17, 15, p.rad(a[0] - 12, (y0 + y1) / 2 + 4, 20, 18, [0, tint(k, 0.45)], [1, tint(k, -0.25)]));
    p.e(b[0], b[1], w, 12, p.lin(b[0] - w, 0, b[0] + w, 0, [0, '#8a969e'], [0.4, '#ffffff'], [1, '#93a0a9'])).e(b[0], b[1], w * 0.82, 9, 'none', { stroke: '#8a969e', sw: 2.4 }).e(b[0] + 8, b[1], 13, 4, '#dfe5e8', { stroke: '#7e8a93', sw: 2 });
  });
  // The edge of the shelf and the price card, tilted a little toward us
  prisma(p, r, [[0, Z], [440, Z], [440, 8], [0, 8]], -8, 0, '#39434b');
  p.op(zij(r, Z, -10), () => p.p(blok(0, 4, 440, 10), '#6b767e').p(blok(0, 70, 440, 12), '#22292e'));
  p.op((u, v) => r(u, -20 - v * 0.06, Z - 2 - v), () => {
    p.p(blok(118, -4, 190, 112, 7), '#8d6a1a', { t: 'translate(4 6)', o: 0.6 }).p(blok(118, -4, 190, 112, 7), p.lin(118, 0, 308, 108, [0, '#ffe58a'], [0.5, '#f8cf3e'], [1, '#dfa81a']));
    p.p(blok(134, 14, 104, 42, 6), '#1c2226').text(266, 52, 42, '€', '#1c2226').l('M132 74H214M132 88H190', '#8d6a1a', 6);
    [236, 243, 248, 256, 262, 267, 275, 281, 288].forEach((x, i) => p.l(`M${x} 70V98`, '#1c2226', i % 3 ? 2.6 : 4.6, { cap: 'butt' }));
  });
});

/** The wall beside the front door with the bell: the brass plate and its button at (72, 41) in card units. */
export const belwand = teken('belwand', (p) => {
  p.v(blok(8, 8, 464, 464, 10), p.lin(0, 0, 480, 480, [0, '#d28a68'], [1, '#a4553b']), () => {
    p.g('translate(180 0) scale(1.5)', () => stenen(p, 220, 330, 24));
    p.p('M8 8H176V472H8Z', p.lin(8, 0, 176, 0, [0, '#ffffff'], [0.86, '#f3f5f6'], [1, '#9aa6ad'])).p('M8 8H148V472H8Z', p.lin(0, 0, 148, 480, [0, '#3f8a5c'], [1, '#1f5638']));
    p.p(blok(8, 40, 108, 150), p.lin(8, 40, 116, 190, [0, '#e4f3fa'], [1, '#7fb0c8']), { stroke: '#17402a', sw: 6 }).p('M8 150L90 40H112L8 184Z', '#ffffff', { o: 0.45 });
    p.p(blok(8, 226, 108, 210), p.lin(8, 226, 116, 436, [0, '#1f5638'], [0.3, '#2f7a4c'], [1, '#4a9a68'])).p(blok(118, 226, 20, 70, 6), '#c3cdd3').l('M128 244H92', '#39434b', 15).l('M128 241H92', '#eef2f4', 10);
    p.gloed(180, 240, 30, 260, '#2a1206', 0.4);
  });
  p.p(blok(230, 84, 118, 178, 16), '#5a3a12', { t: 'translate(8 10)', o: 0.45 }).p(blok(230, 84, 118, 178, 16), p.lin(230, 84, 348, 262, [0, '#fff3c4'], [0.3, '#d9b24a'], [0.7, '#a87a22'], [1, '#e0c06a']));
  p.p(blok(240, 94, 98, 158, 10), 'none', { stroke: '#8d6a1a', sw: 3, o: 0.7 }).p(blok(252, 214, 74, 26, 3), '#fffdf3').l('M262 227H314', '#59646c', 5);
  p.e(289, 158, 41, 41, '#6b4c10').e(289, 156, 37, 37, p.rad(276, 142, 46, 46, [0, '#ffffff'], [0.6, '#dfe5e8'], [1, '#93a0a9'])).e(289, 156, 23, 23, p.rad(281, 148, 30, 30, [0, '#fff7cf'], [0.5, '#f6c93e'], [1, '#b98106']));
});

/** The broken window: a white frame, a real hole in the glass, shards that still stand in it. */
export const ruit = teken('kapotte-ruit', (p) => {
  const r = kijk(330, 190, 380, { hoek: 22, neer: 9, ver: 1500 }, [46, 400, 446]);
  vel(p, r, [[330, 0, 0], [330, 40, 0], [330, 40, 380], [330, 0, 380]], '#8a969e');
  vel(p, r, [[0, 0, 380], [330, 0, 380], [330, 40, 380], [0, 40, 380]], '#ffffff');
  p.op(zij(r, 380, 0), () => {
    p.p(blok(0, 0, 330, 380, 3), p.lin(0, 0, 330, 380, [0, '#ffffff'], [1, '#ccd4d8']));
    p.p(blok(26, 26, 278, 328), p.lin(26, 26, 304, 354, [0, '#2f4256'], [1, '#121b24']));
    // The dark room behind; the glass with its hole
    p.gloed(210, 130, 60, 80, '#4a6078', 0.5);
    const gat = 'M160 108L196 92L206 124L250 118L236 160L278 186L240 206L262 252L216 244L204 296L172 256L128 280L134 232L84 224L118 190L76 148L128 152Z';
    p.p(`${blok(26, 26, 278, 328)}${gat}`, p.lin(26, 26, 304, 354, [0, '#e4f3fa', 0.92], [0.5, '#a9d0e2', 0.8], [1, '#6fa3bd', 0.86]));
    p.p('M26 220L150 26H200L26 300Z', '#ffffff', { o: 0.28 });
    p.l(gat, '#ffffff', 5).l(gat, '#5f8ba2', 1.8, { t: 'translate(3 3)' });
    p.l('M196 92L214 26M206 124L238 60M250 118L304 84M278 186L304 180M262 252L304 292M216 244L250 354M172 256L160 354M128 280L84 354M84 224L26 250M76 148L26 116M160 108L120 26M118 190L60 186M240 206L290 226M134 232L100 282', '#ffffff', 3, { o: 0.9 });
    p.l('M112 60C160 44 226 50 262 76M56 300C100 336 220 344 276 300', '#ffffff', 2, { o: 0.6 });
    p.l('M26 354V26H304', '#59646c', 6, { o: 0.6 }).p('M288 200H304V250H288Z', '#8a969e');
  });
  prisma(p, r, [[-14, 0], [344, 0], [344, -16], [-14, -16]], -36, 0, '#dfe5e8');
  for (const [x, y, s, a] of [[120, 452, 1, 10], [190, 462, 0.8, -30], [66, 440, 0.7, 40], [250, 470, 1.1, 80]] as const) p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => p.p('M-20 8L-4 -18L22 4L6 12Z', p.lin(-16, -14, 18, 10, [0, '#ffffff'], [0.5, '#a9d8ee'], [1, '#5f8ba2'])));
});
/** The crowbar: a bent claw, the hexagonal bar. Its claw at (300, 210), 480 box. */
export const breekijzer = teken('breekijzer', (p) => {
  const d = 'M286 236C270 214 288 194 310 200C326 206 330 222 338 236L436 416C444 432 452 440 466 440';
  p.l(d, '#5c0b06', 22, { cap: 'butt' }).l(d, '#c4271b', 16, { cap: 'butt' }).l(d, '#ff9a8a', 4.500, { t: 'translate(-4 -3)', cap: 'butt', o: 0.9 });
  p.p('M298 236L276 252C268 238 266 226 272 214Z', '#8a969e').p('M458 430L480 432L482 446L458 450Z', '#8a969e');
});
export const inbraak = () => (
  <g>
    {ruit()}
    <Move kind="turn" turn={14} at={[72, 52]} once>{breekijzer()}</Move>
  </g>
);
