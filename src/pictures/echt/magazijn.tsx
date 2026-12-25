import type { JSX } from 'react';
import { Move } from '../kit';
import { doos } from './achterkant';
import { hoekje, prisma, stang, vel, wiel, type Punt } from './bouw';
import { kijk, zij, type Plek } from './ruimte';
import { at, blok, teken, tint, type Pt, type Teken } from './teken';

/** Racks, a scaffold and small trolleys, and what stands outside a café, from their front corner. */

const BLAUW = '#2f6fb5';
const ORANJE = '#ee7a1f';
const HOUT = '#c98d4e';
const grond = (p: Teken, r: Plek, x: number, y: number, w: number, h: number): void => {
  const [mx, my] = r(x, y, 0);
  p.grond(mx, my, w, h, 0.4);
};

/* ---- The rack ---- */

export interface RekSoort {
  /** The levels with boxes on them, from the top: 0, 1, 2. */
  dozen?: number[];
  /** Two boxes on a level, or one. */
  vol?: boolean;
  /** How long it is: 330 is the whole card. */
  lang?: number;
  /** The place on the left of the middle level: ringed in blue, or empty with a dashed ring. */
  vak?: 'kies' | 'leeg';
}
const NIVEAUS = [268, 142, 16];
function rekArt(p: Teken, { dozen = [0, 1, 2], vol = true, lang: L = 330, vak }: RekSoort): void {
  const B = 120;
  const r = kijk(L, B, 390, { hoek: 28, neer: 9, ver: 2000 }, [8, 472, 424]);
  grond(p, r, L / 2, B / 2, L * 0.58, 34);
  const staander = (x: number, y: number) => {
    doos(p, r, x, y, 0, 18, 14, 390, BLAUW, false);
    p.op(zij(r, 390, y - 0.5), () => {
      for (let z = 14; z < 384; z += 20) p.e(x + 9, z, 2.6, 4, tint(BLAUW, -0.6));
    });
  };
  const schoor = (x: number) => {
    let d = '';
    for (let z = 20; z < 340; z += 80) d += `M${at(r(x, 8, z))}L${at(r(x, B - 8, z + 40))}L${at(r(x, 8, z + 80))}`;
    p.l(d, tint(BLAUW, -0.2), 5);
  };
  staander(0, B - 14);
  schoor(9);
  staander(L - 18, B - 14);
  for (const [i, z] of [...NIVEAUS.entries()].reverse()) {
    doos(p, r, 16, B - 12, z, L - 32, 10, 18, tint(ORANJE, -0.2), false);
    doos(p, r, 14, 8, z + 12, L - 28, B - 16, 6, '#dfc39a', false);
    if (dozen.includes(i)) {
      if (vol) {
        const h = [84, 66, 88][i];
        const m = L / 2;
        if (vak !== 'leeg' || i !== 1) doos(p, r, 26, 16, z + 18, m - 40, 88, h, i === 1 ? '#dcae78' : undefined);
        doos(p, r, m + 6, 16, z + 18, m - 42, 88, h - [14, -14, 22][i], i === 1 ? undefined : '#c99258');
      } else doos(p, r, L / 2 - 56, 14, z + 18, 112, 90, 86);
    }
    doos(p, r, 16, 0, z, L - 32, 10, 18, ORANJE, false);
  }
  schoor(L - 4);
  staander(L - 18, 0);
  staander(0, 0);
  if (vak) {
    const [a, b, c, d] = [[14, 158], [L / 2 + 1, 158], [L / 2 + 1, 262], [14, 262]].map(([x, z]) => at(r(x, 0, z)));
    p.l(`M${a}L${b}L${c}L${d}Z`, '#ffffff', 17).l(`M${a}L${b}L${c}L${d}Z`, vak === 'kies' ? '#1f86cf' : '#d5382c', 10, vak === 'kies' ? {} : { dash: '16 15' });
  }
}
const rekken: Record<string, () => JSX.Element> = {};
/** The rack, over the whole card; place it with a transform. */
export function Rek(soort: RekSoort) {
  const key = `rek${(soort.dozen ?? [0, 1, 2]).join('')}${soort.vol === false ? 'e' : 'v'}${soort.lang ?? ''}${soort.vak ?? ''}`;
  rekken[key] ??= teken(key, (p) => rekArt(p, soort));
  return rekken[key]();
}

/** The scaffold: two decks of planks in a frame of tubes, a ladder in it. */
export const steiger = teken('steiger', (p) => {
  const [L, B] = [380, 130];
  const r = kijk(L, B, 390, { hoek: 28, neer: 9, ver: 2000 }, [10, 470, 424]);
  const S = '#3f7fc4';
  grond(p, r, L / 2, B / 2, 220, 36);
  const staander = (x: number, y: number) => {
    const [a, b] = r(x, y, 0);
    p.p(blok(a - 15, b - 7, 30, 10, 3), p.lin(0, b - 7, 0, b + 3, [0, '#aab5bc'], [1, '#4c575e']));
    stang(p, r, [[x, y, 2], [x, y, 388]], 13, S);
  };
  const XS = [6, L / 2, L - 6];
  for (const x of XS) staander(x, B - 6);
  stang(p, r, [[6, B - 6, 30], [L / 2, B - 6, 170]], 8, '#aab5bc');
  stang(p, r, [[L / 2, B - 6, 190], [L - 6, B - 6, 340]], 8, '#aab5bc');
  for (const z of [290, 352]) stang(p, r, [[6, B - 6, z], [L - 6, B - 6, z]], 9, S);
  const dek = (z: number) => {
    for (let i = 0; i < 4; i++) doos(p, r, -12, B - 34 - i * 31, z, L + 24, 28, 10, i % 2 ? '#d3a067' : '#c98d4e', false);
    for (const x of [6, L - 6]) stang(p, r, [[x, B, z - 4], [x, 0, z - 4]], 9, S);
  };
  dek(52);
  // The ladder from the lower deck through to the upper one
  for (const y of [92, 60]) stang(p, r, [[70, y, 62], [128, y, 236]], 9, '#e7a51f');
  for (let t = 0.1; t < 1; t += 0.16) stang(p, r, [[70 + 58 * t, 92, 62 + 174 * t], [70 + 58 * t, 60, 62 + 174 * t]], 7, '#e7a51f');
  dek(212);
  // A pot of tools on it, the near rails and posts
  const [bx, by] = r(286, 60, 222);
  p.p(`M${bx - 24} ${by - 40}H${bx + 24}L${bx + 18} ${by}Q${bx} ${by + 8} ${bx - 18} ${by}Z`, p.buis('#59656d', bx - 24, 0, bx + 24, 0)).e(bx, by - 40, 24, 8, '#22292e').l(`M${bx - 24} ${by - 42}Q${bx} ${by - 84} ${bx + 24} ${by - 42}`, '#aab5bc', 4);
  for (const x of [6, L - 6]) for (const z of [290, 352]) stang(p, r, [[x, B - 6, z], [x, 6, z]], 9, S);
  for (const z of [290, 352]) stang(p, r, [[6, 6, z], [L - 6, 6, z]], 11, S);
  for (const x of XS) staander(x, 6);
  for (const x of XS)
    for (const z of [46, 206, 290, 352]) {
      const [a, b] = r(x, 4, z);
      p.p(blok(a - 9, b - 8, 18, 16, 4), p.lin(a - 9, b - 8, a + 9, b + 8, [0, '#dfe5e8'], [1, '#6d7981']));
    }
});

/* ---- Trolleys ---- */

export const rolletjes = teken('rolletjes', (p) => {
  const r = kijk(330, 220, 260, { hoek: 36, neer: 17, ver: 1600 }, [70, 474, 420]);
  grond(p, r, 165, 110, 190, 44);
  p.l('M8 214H70M0 270H66M20 326H78', '#a9b3b9', 12, { o: 0.75 });
  for (const x of [44, 290]) wiel(p, r, x, 176, 26, 26, { dik: 20 });
  for (let i = 0; i < 4; i++) doos(p, r, i * 84, 0, 58, 78, 220, 18, i % 2 ? '#d3a067' : HOUT, false);
  for (const y of [190, 0]) doos(p, r, 0, y, 50, 330, 30, 10, tint(HOUT, -0.25), false);
  doos(p, r, 44, 26, 76, 240, 168, 176);
  p.op(zij(r, 252, 25), () => p.p(blok(196, 112, 70, 46, 3), '#ffffff').l('M206 126H256M206 140H240', '#59656d', 5));
  for (const x of [44, 290]) {
    stang(p, r, [[x, 24, 52], [x, 24, 36]], 14, '#6d7981');
    wiel(p, r, x, 12, 26, 26, { dik: 20 });
  }
});

export const hulpmiddel = teken('schaartafel', (p) => {
  const [L, B] = [360, 190];
  const r = kijk(L, B, 400, { hoek: 34, neer: 14, ver: 1700 }, [24, 474, 424]);
  grond(p, r, L / 2, B / 2, 200, 44);
  for (const x of [50, 320]) wiel(p, r, x, B - 24, 26, 26, { dik: 18 });
  doos(p, r, 10, 0, 44, L - 10, B, 18, BLAUW, false);
  for (const y of [B - 24, 24]) {
    stang(p, r, [[40, y, 62], [320, y, 196]], 14, '#aab5bc');
    if (y > 100) stang(p, r, [[90, B / 2, 66], [200, B / 2, 140]], 20, '#39434a');
    stang(p, r, [[320, y, 62], [40, y, 196]], 14, '#c3ccd2');
    const [a, b] = r(180, y, 129);
    p.e(a, b, 10, 10, '#59656d').e(a - 2, b - 2, 5, 5, '#dfe5e8');
  }
  // The push bar at the back, the table with its load
  for (const y of [B - 20, 20]) stang(p, r, [[12, y, 60], [-6, y, 330], [-22, y, 352]], 12, '#59656d', 18);
  doos(p, r, 10, 0, 196, L - 10, B, 20, BLAUW, false);
  doos(p, r, 90, 22, 216, 210, 144, 132);
  stang(p, r, [[-22, B - 20, 352], [-22, 20, 352]], 22, '#22292e');
  for (const x of [50, 320]) wiel(p, r, x, 4, 26, 26, { dik: 18 });
});

/* ---- Outside the café, and the laid table ---- */

function ronde(p: Teken, x: number, y: number, rx: number, ry: number, h: number, c: string): void {
  p.p(`M${x - rx} ${y}V${y + h}C${x - rx} ${y + h + ry * 1.33} ${x + rx} ${y + h + ry * 1.33} ${x + rx} ${y + h}V${y}Z`, p.buis(c, x - rx, 0, x + rx, 0)).e(x, y, rx, ry, p.lin(x - rx, y - ry, x + rx, y + ry, [0, tint(c, 0.5)], [1, tint(c, 0.15)]));
}
/** A café chair: its seat's middle at (0, 0), looking to the right; the box is 90 wide. */
function stoeltje(p: Teken, r: Plek, x: number, y: number, om: 1 | -1, c: string): void {
  const q = (a: number, b: number, z: number): Punt => [x + a * om, y + b, z];
  for (const b of [36, -36]) stang(p, r, [q(-38, b, 0), q(-34, b, 100)], 9, c);
  if (om > 0) stang(p, r, [q(-34, 36, 96), q(-44, 36, 206), q(-44, -36, 206), q(-34, -36, 96)], 10, c, 18);
  stang(p, r, [q(38, 36, 0), q(32, 36, 100)], 9, c);
  doos(p, r, x - 42, y - 42, 98, 84, 84, 9, c, false);
  stang(p, r, [q(38, -36, 0), q(32, -36, 100)], 9, c);
  for (const z of [130, 156, 182]) stang(p, r, [q(-38 - (z - 130) * 0.08, 34, z), q(-38 - (z - 130) * 0.08, -34, z)], 9, tint(c, 0.15));
  if (om < 0) stang(p, r, [q(-34, 36, 96), q(-44, 36, 206), q(-44, -36, 206), q(-34, -36, 96)], 10, c, 18);
}
export const terras = teken('terras', (p) => {
  const r = kijk(440, 200, 440, { hoek: 26, neer: 14, ver: 1800 }, [6, 474, 426]);
  grond(p, r, 220, 100, 226, 44);
  stoeltje(p, r, 60, 112, 1, '#3f7fc4');
  // Foot, pole, table
  const [vx, vy] = r(220, 100, 0);
  ronde(p, vx, vy - 12, 50, 14, 10, '#4c575e');
  stang(p, r, [[220, 100, 10], [220, 100, 410]], 13, '#aab5bc');
  const [tx, ty] = r(220, 100, 146);
  ronde(p, tx, ty, 92, 25, 9, HOUT);
  p.l(`M${tx} ${ty + 4}V${ty - 60}`, '#7d8a92', 13).l(`M${tx - 3} ${ty + 2}V${ty - 60}`, '#dfe5e8', 4);
  for (const [dx, dy, c] of [
    [-46, 2, '#f0a02a'],
    [44, 6, '#cf3b2f'],
  ] as const) {
    p.p(`M${tx + dx - 12} ${ty + dy - 34}H${tx + dx + 12}L${tx + dx + 9} ${ty + dy}Q${tx + dx} ${ty + dy + 5} ${tx + dx - 9} ${ty + dy}Z`, '#cfe6f2', { o: 0.75 }).p(`M${tx + dx - 11} ${ty + dy - 25}H${tx + dx + 11}L${tx + dx + 8} ${ty + dy - 2}Q${tx + dx} ${ty + dy + 2} ${tx + dx - 8} ${ty + dy - 2}Z`, p.buis(c, tx + dx - 11, 0, tx + dx + 11, 0));
  }
  stoeltje(p, r, 384, 92, -1, '#3f7fc4');
  // The parasol: eight panels round the pole, the far ones seen from below
  const [px, py] = r(220, 100, 424);
  const rand = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI * (1 - i / 8);
    return [px + Math.cos(a) * 214, py + 112 + Math.sin(a) * 38] as Pt;
  });
  p.p(`M${px - 214} ${py + 112}Q${px} ${py + 62} ${px + 214} ${py + 112}Q${px} ${py + 172} ${px - 214} ${py + 112}Z`, '#8a4408');
  rand.slice(1).forEach((b, i) => {
    const a = rand[i];
    const c = i % 2 ? '#f6c445' : '#ee7a1f';
    const k = [0.18, 0.28, 0.2, 0.06, -0.06, -0.16, -0.26, -0.36][i];
    const top = `${px} ${py}`;
    const buig = (q: Pt) => `${px + (q[0] - px) * 0.62} ${py + (q[1] - py) * 0.28}`;
    p.p(`M${top}Q${buig(a)} ${at(a)}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 - 10} ${at(b)}Q${buig(b)} ${top}Z`, tint(c, k), { stroke: tint(c, k - 0.12), sw: 1.5 });
    p.p(`M${at(a)}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 - 10} ${at(b)}V${b[1] + 15}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 10} ${a[0]} ${a[1] + 15}Z`, tint(c, k - 0.2));
  });
  p.p(blok(px - 6, py - 18, 12, 22, 5), p.buis('#aab5bc', px - 6, 0, px + 6, 0));
});

export const tafel = teken('tafel', (p) => {
  p.grond(240, 420, 170, 26, 0.42);
  // Under the cloth: the foot
  p.p('M214 330H266V396H214Z', p.buis(HOUT, 214, 0, 266, 0));
  ronde(p, 240, 398, 86, 17, 12, tint(HOUT, -0.1));
  // The cloth falls in folds
  const n = 13;
  const plooi = Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI * (1 - i / n);
    return [240 + Math.cos(a) * 200, 190 + Math.sin(a) * 62] as Pt;
  });
  plooi.slice(1).forEach((b, i) => {
    const a = plooi[i];
    const c = '#dfe5ea';
    const k = 0.5 - (i / n) * 0.75;
    const [ax, bx] = [a[0] + (a[0] - 240) * 0.05, b[0] + (b[0] - 240) * 0.05];
    p.p(`M${at(a)}L${at(b)}L${bx} ${b[1] + 128}Q${(ax + bx) / 2} ${(a[1] + b[1]) / 2 + 152} ${ax} ${a[1] + 128}Z`, p.lin(a[0], 0, b[0] + 1, 0, [0, tint(c, Math.min(0.9, k - 0.16))], [0.45, tint(c, Math.min(0.95, k + 0.16))], [1, tint(c, k - 0.26)]));
  });
  p.e(240, 190, 201, 64, p.lin(60, 140, 400, 250, [0, '#ffffff'], [1, '#e9eef1']));
  p.p('M60 178C90 140 160 126 240 126S400 142 424 180C380 150 320 138 240 138S100 150 60 178Z', '#ffffff', { o: 0.7 });
  // The plate, cutlery, napkin, a glass
  p.gloed(244, 206, 92, 28, '#38505f', 0.35).e(240, 196, 84, 27, p.lin(160, 170, 320, 226, [0, '#ffffff'], [1, '#b9c5cc'])).e(240, 194, 80, 25, '#ffffff').e(240, 195, 58, 17.5, p.lin(190, 180, 290, 214, [0, '#cfd8dd'], [1, '#ffffff'])).e(240, 194, 71, 21.5, 'none', { stroke: '#2f78c0', sw: 4 });
  p.p('M92 186L140 172L150 206L100 222Z', p.lin(92, 172, 150, 222, [0, '#ee8a6a'], [1, '#c4472c']));
  p.l('M112 212L126 184', '#7d8a92', 6).l('M110 211L124 183', '#eef2f4', 2.5).l('M124 184L128 170M130 186L133 172M118 182L122 168', '#8d999f', 3);
  p.l('M348 214L334 186', '#7d8a92', 6).l('M334 188L326 168', '#c3ccd2', 9).l('M346 212L333 187', '#eef2f4', 2.5);
  p.e(356, 176, 24, 8, '#38505f', { o: 0.25 });
  p.p('M330 84H378L372 172Q354 180 336 172Z', p.lin(330, 0, 378, 0, [0, '#a9cbdc'], [0.25, '#f4fbfe'], [0.6, '#d3e8f1'], [1, '#8fb3c6']), { o: 0.8 });
  p.p('M333 112H375L371.500 168Q354 175 336.500 168Z', p.lin(333, 0, 375, 0, [0, '#4f9fd0'], [0.3, '#bfe2f5'], [1, '#3f86b5']), { o: 0.8 }).e(354, 112, 21, 6, '#d9f0fb').e(354, 84, 24, 7, 'none', { stroke: '#ffffff', sw: 3 }).e(354, 84, 24, 7, 'none', { stroke: '#8fb3c6', sw: 1 });
});

/** The pram: a purple carrycot with its hood up. */
export const kinderwagen = teken('kinderwagen', (p) => {
  const r = kijk(400, 190, 400, { hoek: 34, neer: 13, ver: 1700 }, [14, 466, 424]);
  const P = '#7b4fa8';
  grond(p, r, 190, 95, 190, 42);
  const as = (y: number) => {
    wiel(p, r, 84, y, 52, 52, { dik: 18, band: 14, spaken: 12 });
    wiel(p, r, 318, y, 40, 40, { dik: 18, band: 13, spaken: 10 });
  };
  as(172);
  for (const y of [178, 30]) {
    stang(p, r, [[84, y, 52], [250, y, 176]], 11, '#8d999f');
    stang(p, r, [[318, y, 40], [130, y, 190], [20, y, 330], [-8, y, 350]], 12, '#c3ccd2', 26);
    if (y > 100) {
      doos(p, r, 110, 34, 62, 170, 140, 40, '#59656d', false);
      stang(p, r, [[-8, 178, 350], [-8, 30, 350]], 21, '#22292e');
    }
  }
  // The cot: a round tub, the cover over the baby's legs
  const kuip: Pt[] = [[64, 262], [372, 262], ...hoekje([374, 236], [366, 176], [310, 170]), ...hoekje([128, 170], [70, 176], [62, 236])];
  prisma(p, r, kuip, 12, 184, P);
  vel(p, r, [[196, 12, 263], [372, 12, 263], [372, 184, 263], [196, 184, 263]], tint(P, 0.45));
  prisma(p, r, [[206, 262], [214, 284], [240, 290], [350, 280], [370, 262]], 18, 178, tint(P, 0.2));
  p.op(zij(r, 262, 11), () => p.l('M66 10H370', tint(P, 0.55), 6).l('M76 60Q90 84 130 84H310Q350 84 362 58', tint(P, -0.4), 3, { dash: '7 6' }));
  // The inside of the hood, a pillow in the dark, then its ribs
  const kap = (t0: number, t1: number): Pt[] => Array.from({ length: 9 }, (_, i) => {
    const a = t0 + ((t1 - t0) * i) / 8;
    return [196 - Math.cos(a) * 140, 262 + Math.sin(a) * 140];
  });
  const hoek = [0, 0.42, 0.84, 1.26, 1.72];
  vel(p, r, [[196, 184, 262], [196 - Math.cos(1.72) * 140, 184, 262 + Math.sin(1.72) * 140], [196 - Math.cos(1.72) * 140, 12, 262 + Math.sin(1.72) * 140], [196, 12, 262]], p.lin(...r(200, 184, 280), ...r(200, 12, 390), [0, '#4b2c6b'], [1, '#22132f']));
  hoek.slice(1).forEach((b, i) => {
    const boog = kap(hoek[i], b);
    const c = tint(P, [-0.05, 0.12, 0.28, 0.16][i]);
    boog.slice(1).forEach((q, j) => vel(p, r, [[boog[j][0], 12, boog[j][1]], [q[0], 12, q[1]], [q[0], 184, q[1]], [boog[j][0], 184, boog[j][1]]], tint(c, 0.25 - j * 0.02)));
    p.p(`M${at(r(196, 11, 262))}L${boog.map(([x, z]) => at(r(x, 11, z))).join('L')}Z`, c, { stroke: tint(P, -0.35), sw: 2 });
  });
  const [kx, ky] = r(196, 8, 262);
  p.e(kx, ky, 11, 11, '#dfe5e8').e(kx, ky, 5, 5, '#59656d');
  as(4);
});

/* ---- Mowing the lawn ---- */

export function Gazon({ maaier }: { maaier: () => JSX.Element }) {
  return (
    <g>
      {gras()}
      <Move kind="from" dx={-26}>
        {snippers()}
        <g transform="translate(-3 9) scale(.86)">{maaier()}</g>
      </Move>
      {hoogGras()}
    </g>
  );
}
const spriet = (x: number, y: number, h: number, l: number) => `M${x - 6} ${y}Q${x - 2 + l * 0.4} ${y - h * 0.6} ${x + l} ${y - h}Q${x + 5 + l * 0.3} ${y - h * 0.5} ${x + 6} ${y}Z`;
const gras = teken('gazon', (p) => {
  p.p('M16 372L96 300H470L464 440H8Z', p.lin(0, 300, 0, 440, [0, '#8cc45e'], [1, '#4f9a3f']));
  p.p('M16 372L96 300H360L330 440H8Z', '#a6d672', { o: 0.5 });
  for (let i = 0; i < 90; i++) p.p(spriet(30 + ((i * 71) % 420), 330 + ((i * 37) % 104), 12, (i % 5) - 2), i % 2 ? '#3f8a3a' : '#b9e08a', { o: 0.6 });
});
const snippers = teken('snippers', (p) => {
  for (let i = 0; i < 16; i++) p.p(blok(20 + ((i * 47) % 90), 170 + ((i * 61) % 170), 17, 6, 3), i % 2 ? '#5fae4a' : '#8cc45e', { t: `rotate(${(i * 53) % 90} ${28 + ((i * 47) % 90)} ${173 + ((i * 61) % 170)})` });
});
const hoogGras = teken('hooggras', (p) => {
  for (let i = 0; i < 46; i++) {
    const [x, y] = [404 + ((i * 29) % 70), 376 + ((i * 17) % 68)];
    p.p(spriet(x, y, 86 + ((i * 31) % 50), ((i * 7) % 22) - 11), ['#3f8a3a', '#57a848', '#2f7434', '#7cc05a'][i % 4]);
  }
});
