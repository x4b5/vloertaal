import { Move } from '../kit';
import { grond, kist } from './werkplaats';
import { vel, type Punt } from './bouw';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** Small buildings and big boxes in "Echt licht": a site hut, a primary school, a hospital, the doctors' night post, a chest freezer, a metal detector, storage bays. */

/** A window in a wall: frame, glass with a slanting light, sill. */
function raam(p: Teken, x: number, y: number, w: number, h: number, { n = 2, licht = false, lijst = '#f3f5f6' }: { n?: number; licht?: boolean; lijst?: string } = {}): void {
  p.p(blok(x - 5, y - 5, w + 10, h + 10, 1), lijst).p(blok(x, y, w, h), licht ? p.lin(x, y, x, y + h, [0, '#fff3c4'], [1, '#f2b83c']) : p.lin(x, y, x + w, y + h, [0, '#d8eef8'], [0.45, '#86b8d1'], [0.5, '#a9d0e2'], [1, '#3f6f89']));
  p.p(`M${x} ${y}H${x + w}V${y + 5}H${x}Z`, '#1d2a32', { o: 0.35 });
  for (let i = 1; i < n; i++) p.l(`M${x + (w * i) / n} ${y}V${y + h}`, lijst, 5);
  p.p(blok(x - 9, y + h + 5, w + 18, 7, 1), '#8d99a1');
}
/** The two walls we see and a flat roof with its edge. */
function hal(p: Teken, r: Plek, l: number, b: number, h: number, k: string, rand: string): void {
  vel(p, r, [[0, 0, 0], [l, 0, 0], [l, 0, h], [0, 0, h]], p.lin(0, r(0, 0, h)[1], 0, r(l, 0, 0)[1], [0, tint(k, 0.14)], [1, tint(k, -0.16)]));
  vel(p, r, [[l, 0, 0], [l, b, 0], [l, b, h], [l, 0, h]], p.lin(r(l, 0, 0)[0], 0, r(l, b, 0)[0], 0, [0, tint(k, -0.32)], [1, tint(k, -0.52)]));
  const u = 10;
  vel(p, r, [[-u, -u, h + 14], [l + u, -u, h + 14], [l + u, b + u, h + 14], [-u, b + u, h + 14]], p.lin(0, r(0, b, h)[1], 0, r(l, 0, h)[1], [0, tint(rand, 0.1)], [1, tint(rand, 0.34)]));
  vel(p, r, [[-u, -u, h - 4], [l + u, -u, h - 4], [l + u, -u, h + 14], [-u, -u, h + 14]], rand);
  vel(p, r, [[l + u, -u, h - 4], [l + u, b + u, h - 4], [l + u, b + u, h + 14], [l + u, -u, h + 14]], tint(rand, -0.4));
}

/** The hut on a building site: a steel container with ribs, a door with a step, a window. */
export const keet = teken('keet', (p) => {
  const r = kijk(600, 240, 270, { hoek: 28, neer: 11, ver: 2100 }, [10, 470, 428]);
  const k = '#3a78ad';
  grond(p, r, 600, 240, 24, 0);
  for (const [x, y] of [[40, 200], [530, 200], [40, 10], [530, 10]] as const) kist(p, r, [x, y, 0], 44, 30, 26, '#8c8f8e');
  const t: Plek = (x, y, z) => r(x, y, z + 26);
  hal(p, t, 600, 240, 230, k, '#2b4f70');
  p.op(zij(t, 230), () => {
    for (let x = 14; x < 596; x += 17) p.l(`M${x} 6V226`, tint(k, -0.42), 5, { o: 0.7 }).l(`M${x + 5} 6V226`, tint(k, 0.42), 3, { o: 0.6 });
    p.p('M0 220H600V230H0Z', '#1f3a54').p('M0 0H8V230H0ZM592 0H600V230H592Z', '#2b4f70');
    p.p(blok(60, 34, 118, 192, 3), '#1f3a54').p(blok(66, 40, 106, 186, 2), p.lin(66, 40, 172, 226, [0, '#ffffff'], [1, '#c9d2d7'])).p(blok(84, 58, 70, 60, 2), '#5b6770').p(blok(88, 62, 62, 52), p.lin(88, 62, 150, 114, [0, '#cfe8f4'], [1, '#4f819c']));
    p.l('M150 142H132', '#39434a', 7).e(150, 142, 6, 6, '#6f7b83').l('M71 48V222', '#ffffff', 3, { o: 0.8 });
    raam(p, 270, 66, 150, 82, { n: 2 });
    p.p(blok(480, 60, 76, 58, 3), '#f3cf5a').p(blok(486, 66, 64, 46, 2), '#ffffff').e(518, 89, 15, 15, '#2674b4').p('M508 90Q508 80 518 80Q528 80 528 90L531 93H505Z', '#ffffff');
  });
  p.op(voor(t, 230, 600), () => { for (let y = 14; y < 238; y += 17) p.l(`M${y} 6V226`, '#122a40', 5, { o: 0.6 }).l(`M${y + 5} 6V226`, '#5f8fb8', 2.4, { o: 0.4 }); });
  // The grid step before the door
  kist(p, r, [56, -56, 0], 128, 56, 20, '#a9b4bb');
  p.op(bovenop(r, 20), () => { for (let x = 64; x < 184; x += 11) p.l(`M${x} -52V-4`, '#59656d', 3); });
  // A lamp over the door
  { const [x, y] = t(119, -6, 212); p.gloed(x, y + 6, 40, 26, '#ffe08a', 0.7).e(x, y, 11, 7, '#fff6d6'); }
});

/** The primary school: a low brick building with a bright door, big windows with the children's work, a slide on the square. */
export const basisschool = teken('basisschool', (p) => {
  const r = kijk(640, 220, 230, { hoek: 24, neer: 12, ver: 2300 }, [34, 474, 366]);
  const k = '#d98a4a';
  grond(p, r, 640, 220, 30, -60);
  vel(p, r, [[-10, -170, 0], [650, -170, 0], [650, 0, 0], [-10, 0, 0]], p.lin(0, 360, 0, 462, [0, '#cdd4d6'], [1, '#aeb8bc']));
  p.op(bovenop(r, 0), () => { for (const y of [-130, -90, -50]) p.l(`M-10 ${y}H650`, '#8f9aa0', 1.6, { o: 0.6 }); for (let x = 30; x < 650; x += 40) p.l(`M${x} -170V0`, '#8f9aa0', 1.6, { o: 0.45 }); });
  hal(p, r, 640, 220, 170, k, '#2f7f8c');
  p.op(zij(r, 170), () => {
    for (let y = 12; y < 168; y += 12) p.l(`M0 ${y}H640`, '#8c4f20', 1.4, { o: 0.4 });
    p.p('M0 156H640V170H0Z', '#7d8a92');
    for (const x of [30, 150, 420, 540]) raam(p, x, 34, 78, 84, { n: 2 });
    // The children's drawings and stars behind the glass
    p.e(50, 100, 11, 11, '#e8483a').e(86, 98, 11, 11, '#f0b429').p('M160 114L176 88L192 114Z', '#3a86c8').e(208, 100, 12, 12, '#4c9a4a').p('M432 114V92L446 80L460 92V114Z', '#d8433a').e(480, 99, 12, 12, '#8f5fc4').e(560, 100, 12, 12, '#f07a1a').p('M584 116C580 100 588 90 598 90C608 90 612 102 606 116Z', '#e0508a');
    p.p(blok(262, 24, 130, 146, 2), '#f3f5f6').p(blok(270, 40, 56, 130, 1), p.lin(270, 40, 326, 170, [0, '#e85a3c'], [1, '#b42f1c'])).p(blok(328, 40, 56, 130, 1), p.lin(328, 40, 384, 170, [0, '#d94c30'], [1, '#a32715'])).p(blok(280, 52, 36, 56, 2), '#bfe0ef').p(blok(338, 52, 36, 56, 2), '#a7cfe2').l('M320 116V136M334 116V136', '#f3cf5a', 5);
  });
  p.op(voor(r, 170, 640), () => { raam(p, 30, 34, 66, 84); raam(p, 124, 34, 66, 84); p.p('M0 156H220V170H0Z', '#59656d'); });
  // The hopscotch, the low fence and the slide in front
  const vloer = bovenop(r, 0);
  p.op(vloer, () => { for (const [x, y, c] of [[270, -60, '#ffffff'], [302, -60, '#f3cf5a'], [334, -76, '#e8787a'], [334, -44, '#7fb8dc'], [366, -60, '#ffffff'], [398, -76, '#8fc97f'], [398, -44, '#f0a24a']] as const) p.p(blok(x, y, 28, 28, 2), c, { o: 0.9 }); });
  const s: Plek = (x, y, z) => r(x + 430, y - 130, z);
  p.gloed(...s(80, 20, 0), 90, 14, '#2a3338', 0.4);
  const buis = (a: Punt, b: Punt, c: string, w = 6) => { const [m, n] = [s(...a), s(...b)]; p.l(`M${m[0].toFixed(1)} ${m[1].toFixed(1)}L${n[0].toFixed(1)} ${n[1].toFixed(1)}`, c, w); };
  buis([0, 40, 0], [18, 40, 120], '#2a5f94'); buis([44, 40, 0], [44, 40, 84], '#2a5f94');
  buis([0, 0, 0], [18, 0, 120], '#3a86c8'); buis([44, 0, 0], [44, 0, 84], '#3a86c8');
  for (const z of [18, 38, 58]) buis([z * 0.14, 0, z], [z * 0.14, 40, z], '#e9edef', 5);
  vel(p, s, [[12, 0, 82], [48, 0, 82], [48, 40, 82], [12, 40, 82]], '#f0b429');
  vel(p, s, [[48, 0, 82], [150, 0, 12], [176, 0, 10], [176, 40, 10], [150, 40, 12], [48, 40, 82]], p.lin(s(48, 0, 82)[0], 0, s(176, 0, 0)[0], 0, [0, '#f26a55'], [0.5, '#e0402d'], [1, '#c02f1e']));
  { const d = (y: number) => [[48, y, 94], [150, y, 24], [178, y, 21]].map((q) => s(...(q as Punt)).map((v) => v.toFixed(1)).join(' ')).join('L'); p.l(`M${d(40)}`, '#a32715', 5).l(`M${d(0)}`, '#ff9080', 6); }
});

/** A red cross on a lit white plate, standing on a wall or a roof. */
const kruis = (p: Teken, x: number, y: number, s: number) => {
  p.p(blok(x - s, y - s, 2 * s, 2 * s, s * 0.24), '#8f9aa1', { t: 'translate(3 4)' }).p(blok(x - s, y - s, 2 * s, 2 * s, s * 0.24), p.lin(x - s, y - s, x + s, y + s, [0, '#ffffff'], [1, '#dde4e7']));
  const [a, b] = [s * 0.24, s * 0.7];
  p.p(`M${x - a} ${y - b}H${x + a}V${y - a}H${x + b}V${y + a}H${x + a}V${y + b}H${x - a}V${y + a}H${x - b}V${y - a}H${x - a}Z`, p.lin(x - b, y - b, x + b, y + b, [0, '#ea4a3c'], [1, '#b41d16']));
};

/** The hospital: two high wings, rows of windows, an entrance under a canopy with an ambulance bay. */
export const ziekenhuis = teken('ziekenhuis', (p) => {
  const r = kijk(560, 260, 400, { hoek: 30, neer: 13, ver: 2400 }, [8, 472, 430]);
  const k = '#e6e2d8';
  grond(p, r, 560, 260, 24, -40);
  const achter: Plek = (x, y, z) => r(x + 250, y + 40, z);
  hal(p, achter, 310, 220, 380, k, '#5b87a5');
  p.op(zij(achter, 380), () => { for (let v = 0; v < 7; v++) { p.p(blok(6, 24 + v * 50, 298, 34, 1), '#f6f4ee'); for (let i = 0; i < 6; i++) p.p(blok(14 + i * 48, 28 + v * 50, 40, 26, 1), p.lin(14 + i * 48, 0, 54 + i * 48, 26, [0, '#bfe0ef'], [0.5, '#6fa6c2'], [1, '#3f6f89'])); } });
  p.op(voor(achter, 380, 310), () => { for (let v = 0; v < 7; v++) for (let i = 0; i < 4; i++) p.p(blok(14 + i * 50, 28 + v * 50, 36, 26, 1), (i + v) % 5 ? '#3f6f89' : '#8fb8cc'); });
  hal(p, r, 340, 200, 190, k, '#5b87a5');
  p.op(zij(r, 190), () => {
    for (let i = 0; i < 6; i++) p.p(blok(16 + i * 54, 24, 42, 34, 1), p.lin(16 + i * 54, 24, 58 + i * 54, 58, [0, '#cfe9f6'], [0.5, '#7fb4cf'], [1, '#3e6e88']));
    for (const i of [0, 1, 5]) p.p(blok(16 + i * 54, 84, 42, 34, 1), p.lin(16 + i * 54, 84, 58 + i * 54, 118, [0, '#cfe9f6'], [0.5, '#7fb4cf'], [1, '#3e6e88']));
    p.p(blok(130, 88, 142, 102, 1), '#5b6770').p(blok(136, 96, 62, 94), p.lin(136, 96, 198, 190, [0, '#bfe0ef'], [1, '#4a7a94'])).p(blok(204, 96, 62, 94), p.lin(204, 96, 266, 190, [0, '#a9d0e2'], [1, '#3a647c'])).l('M190 140V160M212 140V160', '#f3f5f6', 5);
  });
  p.op(voor(r, 190, 340), () => { for (let i = 0; i < 3; i++) for (const y of [24, 84]) p.p(blok(18 + i * 60, y, 40, 34, 1), '#4a7a94'); });
  // The canopy
  kist(p, r, [120, -70, 104], 166, 70, 14, '#c8332a');
  for (const x of [128, 270]) { const [a, b] = [r(x, -64, 104), r(x, -64, 0)]; p.l(`M${a.map((v) => v.toFixed(1)).join(' ')}L${b.map((v) => v.toFixed(1)).join(' ')}`, '#8d99a1', 6); }
  const [cx, cy] = r(170, 0, 252);
  kruis(p, cx, cy + 4, 40);
});

/** The doctors' post at night: a small practice, all lights on, the sign lit over the door. */
export const nachtpost = teken('nachtpost', (p) => {
  const r = kijk(480, 220, 300, { hoek: 28, neer: 11, ver: 2000 }, [16, 464, 430]);
  grond(p, r, 480, 220, 26, -30);
  const k = '#6d5a5c';
  vel(p, r, [[0, 0, 0], [480, 0, 0], [480, 0, 180], [0, 0, 180]], p.lin(0, 200, 0, 430, [0, tint(k, 0.05)], [1, tint(k, -0.2)]));
  vel(p, r, [[480, 0, 0], [480, 220, 0], [480, 220, 180], [480, 110, 292], [480, 0, 180]], p.lin(r(480, 0, 0)[0], 0, r(480, 220, 0)[0], 0, [0, tint(k, -0.42)], [1, tint(k, -0.6)]));
  p.op(zij(r, 180), () => {
    for (let y = 12; y < 180; y += 12) p.l(`M0 ${y}H480`, '#3a2c30', 1.5, { o: 0.5 });
    for (const x of [34, 340]) raam(p, x, 58, 104, 70, { licht: true, n: 2, lijst: '#dfe3e2' });
    p.p(blok(188, 52, 104, 128, 2), '#dfe3e2').p(blok(196, 60, 42, 120), p.lin(196, 60, 238, 180, [0, '#fff6d2'], [1, '#f2b83c'])).p(blok(242, 60, 42, 120), p.lin(242, 60, 284, 180, [0, '#fff0bd'], [1, '#e9a92c'])).l('M234 118V136M246 118V136', '#5b6770', 5);
  });
  p.op(voor(r, 292, 480), () => { p.p(blok(86, 86, 48, 44, 2), '#dfe3e2').p(blok(91, 91, 38, 34), '#f2c65a').p(blok(80, 178, 60, 60, 2), '#dfe3e2').p(blok(86, 184, 48, 48), '#f2c65a'); });
  // The tiled roof, its near side and the edge
  vel(p, r, [[-14, -16, 168], [494, -16, 168], [494, 110, 298], [-14, 110, 298]], p.lin(0, 100, 0, 250, [0, '#4b5a66'], [1, '#2a353d']));
  p.op((u, v) => r(u, -16 + (v / 180) * 126, 168 + (v / 180) * 130), () => { for (let y = 18; y < 178; y += 18) p.l(`M-14 ${y}H494`, '#141b20', 3, { o: 0.55 }).l(`M-14 ${y + 3}H494`, '#7f909c', 1.6, { o: 0.4 }); });
  vel(p, r, [[494, -16, 168], [494, 110, 298], [494, 110, 286], [494, -16, 156]], '#cfd6da');
  vel(p, r, [[-14, -16, 156], [494, -16, 156], [494, -16, 168], [-14, -16, 168]], '#e3e8ea');
  // Light falls on the path, the sign glows
  const [dx, dy] = r(240, -26, 0);
  p.gloed(dx, dy + 2, 92, 20, '#ffd36b', 0.75);
  const [sx, sy] = r(240, -18, 214);
  p.gloed(sx, sy, 88, 78, '#ffffff', 0.35);
  kruis(p, sx, sy, 36);
});

/** The chest freezer in the shop: a glass top in a steel frame, frozen food heaped in it, frost on the edge. */
export const vrieskist = teken('vrieskist', (p) => {
  const [L, B, H] = [420, 220, 210];
  const r = kijk(L, B, H, { hoek: 30, neer: 27, ver: 1600 }, [14, 466, 432]);
  grond(p, r, L, B, 24, 0);
  vel(p, r, [[0, 0, 0], [L, 0, 0], [L, 0, H], [0, 0, H]], p.lin(0, 220, 0, 430, [0, '#ffffff'], [1, '#c3cdd3']));
  vel(p, r, [[L, 0, 0], [L, B, 0], [L, B, H], [L, 0, H]], p.lin(r(L, 0, 0)[0], 0, r(L, B, 0)[0], 0, [0, '#a5b1b8'], [1, '#77848c']));
  p.op(zij(r, H), () => {
    p.p('M0 182H420V210H0Z', '#39434a').l('M16 192H404M16 200H404', '#12171a', 3);
    p.p('M0 60H420V112H0Z', p.lin(0, 60, 420, 112, [0, '#3f94cf'], [1, '#1c5c94'])).l('M0 62H420', '#a8dcf2', 3);
    for (const x of [60, 210, 360]) { for (const a of [0, 60, 120]) p.l(`M${x - 17} 86H${x + 17}M${x - 11} 80L${x - 17} 86L${x - 11} 92M${x + 11} 80L${x + 17} 86L${x + 11} 92`, '#ffffff', 4, { t: `rotate(${a} ${x} 86)` }); }
  });
  p.op(voor(r, H, L), () => p.p('M0 60H220V112H0Z', '#123f66').p('M0 182H220V210H0Z', '#1c2226').l('M150 130H196M150 142H196M150 154H196', '#4b565e', 4));
  // Inside: cold white walls, then the goods, standing and lying across each other
  vel(p, r, [[0, 0, H], [L, 0, H], [L, B, H], [0, B, H]], '#dfe5e8');
  const d = [[20, 18], [L - 20, 18], [L - 20, B - 18], [20, B - 18]].map(([x, y]) => r(x, y, H).map((v) => v.toFixed(1)).join(' '));
  p.v(`M${d.join('L')}Z`, '#2c5a78', () => {
    vel(p, r, [[20, B - 18, H], [L - 20, B - 18, H], [L - 20, B - 18, 60], [20, B - 18, 60]], p.lin(0, 60, 0, 230, [0, '#f2fbff'], [1, '#8fc3dc']));
    vel(p, r, [[20, 18, H], [20, B - 18, H], [20, B - 18, 60], [20, 18, 60]], '#cfeaf6');
    const pak = (x: number, y: number, z: number, l: number, b: number, h: number, k: string, op: () => void) => { kist(p, r, [x, y, z], l, b, h, k); p.op(bovenop((u, v, w) => r(u + x, v + y, w + z), h), op); };
    vel(p, r, [[20, 18, 130], [L - 20, 18, 130], [L - 20, B - 18, 130], [20, B - 18, 130]], '#9fd0e6');
    pak(30, 104, 130, 118, 92, 30, '#c8332a', () => p.e(59, 46, 38, 34, '#f0c06a').e(59, 46, 31, 27, '#e8783a').e(48, 38, 7, 6, '#f7e6b0').e(70, 48, 7, 6, '#f7e6b0').e(56, 60, 6, 5, '#7fae45'));
    pak(156, 100, 130, 100, 96, 26, '#2f8a4c', () => { for (let i = 0; i < 16; i++) p.e(20 + (i % 5) * 15, 22 + Math.floor(i / 5) * 18, 8, 7, i % 2 ? '#8fce5a' : '#6cb33e'); });
    pak(268, 104, 130, 122, 90, 24, '#2a6fae', () => p.p('M20 46C40 22 74 22 92 44L108 32V60L92 50C74 70 40 70 20 46Z', '#e9f2f6').e(36, 43, 4, 4, '#1c2226'));
    pak(40, 24, 130, 96, 70, 54, '#8a4fb0', () => p.p(blok(8, 8, 80, 54, 6), '#e9d7f5').e(34, 36, 15, 14, '#f7b6c8').e(58, 34, 15, 14, '#fff1cf'));
    pak(150, 24, 130, 110, 66, 32, '#e6922a', () => { for (let i = 0; i < 9; i++) p.l(`M${14 + i * 10} ${14 + (i % 3) * 8}L${26 + i * 9} ${44 + (i % 2) * 8}`, '#f7dc8a', 7); });
    pak(272, 26, 130, 112, 66, 40, '#d9dfe2', () => p.p(blok(10, 10, 92, 46, 3), '#2f8a4c').e(56, 33, 26, 15, '#c8e6a8'));
  });
  // The sliding glass: a rail, two panes with light on them, frost along the edge
  vel(p, r, [[20, 18, H], [214, 18, H], [214, B - 18, H], [20, B - 18, H]], '#d8f1fb', 0.2);
  vel(p, r, [[60, 18, H], [110, 18, H], [170, B - 18, H], [120, B - 18, H]], '#ffffff', 0.3);
  vel(p, r, [[126, 18, H], [140, 18, H], [200, B - 18, H], [186, B - 18, H]], '#ffffff', 0.25);
  vel(p, r, [[208, 12, H + 4], [222, 12, H + 4], [222, B - 12, H + 4], [208, B - 12, H + 4]], '#8d99a1');
  p.op(bovenop(r, H + 1), () => { p.p('M20 18H400V25C380 32 370 24 350 30C330 24 310 34 290 27C262 32 240 25 214 30C190 25 170 33 144 27C120 32 90 25 66 31C46 25 34 30 20 26Z', '#ffffff', { o: 0.95 }); p.p(blok(180, 80, 14, 54, 5), '#39434a').p(blok(236, 80, 14, 54, 5), '#39434a'); });
});

/** The metal detector on the line: a steel arch over a belt; the pack that rides is apart. */
const L = 520;
const lijnR = kijk(L, 170, 330, { hoek: 26, neer: 16, ver: 1900 }, [10, 470, 432]);
const pak = (p: Teken, x: number) => { kist(p, lijnR, [x, 48, 122], 92, 78, 34, '#e8dcc2'); p.op(bovenop(lijnR, 156), () => p.p(blok(x + 6, 54, 80, 66, 5), '#c8332a').e(x + 46, 87, 25, 20, '#f0c06a').e(x + 46, 87, 17, 13, '#a8562c')); };
const lijn = teken('detectorband', (p) => {
  grond(p, lijnR, L, 170, 20, 0);
  for (const [x, y] of [[470, 140], [20, 140]] as const) kist(p, lijnR, [x, y, 0], 26, 24, 92, '#7f8b93');
  for (const [x, y] of [[20, 8], [470, 8]] as const) kist(p, lijnR, [x, y, 0], 26, 24, 92, '#97a3ab');
  kist(p, lijnR, [0, 0, 88], L, 170, 26, '#a9b4bb');
  kist(p, lijnR, [4, 14, 114], L - 8, 142, 8, '#3b6fa0');
  p.op(bovenop(lijnR, 122), () => { for (let x = 24; x < 512; x += 24) p.l(`M${x} 16V154`, '#245076', 2.4, { o: 0.7 }); });
  // The far half of the arch
  kist(p, lijnR, [196, 138, 88], 130, 30, 200, '#b9c4ca');
});
const poort = teken('detectorpoort', (p) => {
  const r = lijnR;
  vel(p, r, [[326, 16, 122], [326, 140, 122], [326, 140, 232], [326, 16, 232]], p.lin(r(326, 16, 0)[0], 0, r(326, 140, 0)[0], 0, [0, '#1c2429'], [1, '#3a464e']));
  kist(p, r, [196, -8, 60], 130, 26, 232, '#cfd8dc');
  kist(p, r, [196, -8, 232], 130, 178, 62, '#cfd8dc');
  p.op(zij(r, 294, -8), () => {
    p.l('M204 8V226M318 8V226', '#ffffff', 3, { o: 0.8 });
    p.p(blok(214, 14, 94, 72, 6), '#22282c').p(blok(222, 22, 54, 40, 3), p.lin(222, 22, 276, 62, [0, '#bfe6c8'], [1, '#3f9a5a'])).l('M228 48L238 38L246 46L256 30L268 44', '#0f4a28', 3.4).e(291, 32, 8, 8, '#4cd07a').e(289, 30, 3, 3, '#e6ffee').e(291, 54, 7, 7, '#d8433a').l('M224 74H298', '#6f7b83', 4);
    for (const y of [100, 220]) p.e(208, y, 3.4, 3.4, '#77848c').e(314, y, 3.4, 3.4, '#77848c');
  });
  p.gloed(...r(261, 60, 300), 44, 30, '#4cd07a', 0.5);
  { const [x, y] = r(261, 70, 294); p.p(blok(x - 10, y - 26, 20, 28, 6), p.lin(x - 10, 0, x + 10, 0, [0, '#2f9a55'], [0.4, '#b9ffd0'], [1, '#1f6e3a'])).e(x, y + 2, 14, 5, '#59656d'); }
});
const wachtend = teken('detectorpak1', (p) => pak(p, 26));
const erdoor = teken('detectorpak2', (p) => pak(p, 400));
export const metaaldetector = () => <g>{lijn()}{wachtend()}<Move kind="from" dx={-56} dy={-12}>{erdoor()}</Move>{poort()}</g>;

/** Three bays between concrete walls: rubble, wood, green waste. */
export const bunkers = teken('bunkers', (p) => {
  const r = kijk(620, 230, 230, { hoek: 16, neer: 20, ver: 1700 }, [8, 472, 420]);
  const beton = '#b9bdbb';
  grond(p, r, 620, 230, 20, 0);
  vel(p, r, [[0, 0, 0], [620, 0, 0], [620, 230, 0], [0, 230, 0]], p.lin(0, 300, 0, 420, [0, '#8f9694'], [1, '#c6cbc9']));
  kist(p, r, [0, 200, 0], 620, 30, 200, beton);
  p.op(zij(r, 200, 200), () => { for (const y of [50, 100, 150]) p.l(`M0 ${y}H620`, '#6f7674', 3).l(`M0 ${y + 3}H620`, '#dfe3e1', 1.6, { o: 0.7 }); for (let i = 0; i < 4; i++) for (let x = i % 2 ? 50 : 100; x < 620; x += 100) p.l(`M${x} ${i * 50}V${i * 50 + 50}`, '#6f7674', 2.6); });
  const hoop = (x: number, k: string, stuk: (a: number, b: number, i: number) => void) => {
    const q = (a: number, y: number, z: number) => r(x + a, y, z).map((v) => v.toFixed(1)).join(' ');
    const d = `M${q(0, 30, 0)}C${q(20, 60, 70)} ${q(46, 150, 128)} ${q(92, 150, 132)}C${q(134, 150, 124)} ${q(150, 60, 60)} ${q(168, 24, 0)}Z`;
    const [mx, my] = r(x + 84, 60, 60);
    p.v(d, p.lin(0, my - 90, 0, my + 70, [0, tint(k, 0.1)], [1, tint(k, -0.4)]), () => {
      for (let i = 0; i < 46; i++) { const a = ((i * 61) % 170) - 85; const b = ((i * 37) % 128) - 74; stuk(mx + a, my + b + 14, i); }
      p.gloed(mx + 60, my + 40, 60, 70, '#10161a', 0.45);
    });
  };
  const wand = (x: number) => kist(p, r, [x, 0, 0], 26, 200, 190, beton);
  wand(0);
  hoop(26, '#9a8f86', (x, y, i) => { const s = 9 + (i % 4) * 3; const c = ['#b8b0a8', '#8f8a86', '#b5654a', '#cfc8bf'][i % 4]; p.p(`M${x - s} ${y}L${x - s * 0.4} ${y - s * 0.9}L${x + s * 0.8} ${y - s * 0.6}L${x + s} ${y + s * 0.4}L${x} ${y + s * 0.8}Z`, tint(c, -0.35), { t: 'translate(1 3)' }).p(`M${x - s} ${y}L${x - s * 0.4} ${y - s * 0.9}L${x + s * 0.8} ${y - s * 0.6}L${x + s} ${y + s * 0.4}L${x} ${y + s * 0.8}Z`, c); });
  wand(198);
  hoop(224, '#9b6a3c', (x, y, i) => { const h = ((i * 47) % 150) - 75; const c = ['#d9a566', '#b98448', '#e6c08a', '#8f5c2c'][i % 4]; p.p(blok(x - 34, y - 5, 68, 11, 1), tint(c, -0.45), { t: `translate(1 4) rotate(${h} ${x} ${y})` }).p(blok(x - 34, y - 5, 68, 11, 1), c, { t: `rotate(${h} ${x} ${y})` }).l(`M${x - 28} ${y}H${x + 26}`, tint(c, -0.3), 1.6, { t: `rotate(${h} ${x} ${y})`, o: 0.7 }); });
  wand(396);
  hoop(422, '#3f7a2f', (x, y, i) => { const h = (i * 73) % 360; const c = ['#6fae3f', '#4b8f38', '#8cc152', '#8a6a3a'][i % 4]; if (i % 6 === 0) p.l(`M${x - 24} ${y + 6}C${x - 8} ${y - 6} ${x + 8} ${y + 4} ${x + 26} ${y - 8}`, '#7a5230', 5); p.p(`M${x - 17} ${y}C${x - 8} ${y - 12} ${x + 8} ${y - 11} ${x + 18} ${y}C${x + 8} ${y + 9} ${x - 8} ${y + 9} ${x - 17} ${y}Z`, c, { t: `rotate(${h} ${x} ${y})` }).l(`M${x - 14} ${y}H${x + 14}`, tint(c, -0.35), 1.6, { t: `rotate(${h} ${x} ${y})` }); });
  wand(594);
});
