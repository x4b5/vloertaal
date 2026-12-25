import { bovenop, kijk, voor, zij } from './ruimte';
import { teken, tint, type Teken } from './teken';
import { grond, kist } from './werkplaats';

/** Machines and places in "Echt licht": the tray sealer, the tile cutter, the guard round a gear, a tiled roof with solar panels, a mopped floor. */

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;

/* The tray sealer: a steel table with a food tray in its mould, the hot head on two rods above it. */
const sealR = kijk(210, 150, 190, { hoek: 32, neer: 20 }, [30, 452, 426]);
const vak = (p: Teken, z: number, m: number, f: string, o = 1) => p.op(bovenop(sealR, z), () => p.p(`M${46 + m} ${34 + m}H${164 - m}Q${168 - m} ${34 + m} ${168 - m} ${38 + m}V${112 - m}Q${168 - m} ${116 - m} ${164 - m} ${116 - m}H${46 + m}Q${42 + m} ${116 - m} ${42 + m} ${112 - m}V${38 + m}Q${42 + m} ${34 + m} ${46 + m} ${34 + m}Z`, f, { o }));
export const sealOnder = teken('seal-onder', (p) => {
  const r = sealR;
  grond(p, r, 210, 150, 230, 46);
  for (const [x, y] of [[8, 6], [188, 6], [188, 130]] as const) kist(p, r, [x, y, 0], 14, 14, 10, '#39434a');
  kist(p, r, [0, 0, 8], 210, 150, 56, '#b7c2c9');
  p.op(zij(r, 64), () => {
    p.p('M0 0H210V3H0Z', '#ffffff', { o: 0.7 }).p('M118 14H198V48H118Z', '#5f6b73').p('M120 16H196V46H120Z', '#e9eef0');
    p.p('M126 21H156V34H126Z', '#0f2b1c').p('M130 25H146V30H130Z', '#59d98a');
    p.e(176, 26, 7, 7, '#1d7a36').e(175, 25, 5, 5, '#4fc46f').e(176, 40, 4, 4, '#a3231a').p('M126 38H156V42H126Z', '#aab5bb');
    for (let i = 0; i < 5; i++) p.p(`M14 ${18 + i * 6}H70V${21 + i * 6}H14Z`, '#59656d');
  });
  for (const y of [122]) for (const x of [14, 184]) {
    const [a, b] = [r(x, y, 64), r(x, y, 184)];
    p.l(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, '#4b565e', 17).l(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, '#aab6bd', 13).l(`M${a[0] - 3} ${a[1]}L${b[0] - 3} ${b[1]}`, '#ffffff', 4, { o: 0.8 });
  }
  vak(p, 64, -7, '#39434a'); vak(p, 66, 0, '#12181b'); vak(p, 67, 5, '#2b353b');
  // The meal in the tray
  const op = (x: number, y: number) => r(x, y, 67);
  for (let i = 0; i < 26; i++) { const [x, y] = op(56 + los(i, 44), 48 + los(i + 40, 52)); p.e(x, y, 10, 5.4, ['#3f8a35', '#6db04a', '#2f6e2a'][i % 3], { t: `rotate(${los(i, 60) - 30} ${x} ${y})` }).e(x - 2, y - 1.6, 4, 1.6, '#b9e08a', { o: 0.6 }); }
  for (let i = 0; i < 34; i++) { const [x, y] = op(106 + los(i, 48), 48 + los(i + 20, 52)); p.e(x, y, 8, 5, i % 3 ? '#f2e4bd' : '#fff6da', { t: `rotate(${los(i, 90) - 45} ${x} ${y})` }); }
  for (const [x, y] of [[98, 60], [104, 76], [94, 90]]) { const [a, b] = op(x, y); p.e(a, b, 17, 9, '#8a3a14').e(a - 2, b - 2, 15, 7.4, '#d9702f').e(a - 5, b - 4, 6, 2.4, '#ffc58a', { o: 0.8 }); }
  vak(p, 68, 5, '#dff2fa', 0.26);
  p.op(bovenop(r, 68), () => p.p('M58 112L92 38H104L72 112Z', '#ffffff', { o: 0.5 }));
});
export const sealRand = teken('seal-rand', (p) => p.op(bovenop(sealR, 68), () => p.p('M46 34H164Q168 34 168 38V112Q168 116 164 116H46Q42 116 42 112V38Q42 34 46 34ZM49 41V109H161V41Z', '#e0402f')));
export const sealKop = teken('seal-kop', (p) => {
  const r = sealR;
  const [gx, gy] = r(105, 75, 116);
  p.gloed(gx, gy, 130, 44, '#ff7a3a', 0.5);
  kist(p, r, [40, 32, 120], 130, 86, 9, '#e8532f');
  p.op(zij(r, 122, 32), () => p.p('M40 0H170V2.4H40Z', '#ffd28a'));
  kist(p, r, [6, 14, 129], 200, 122, 34, '#3f86c4');
  p.op(zij(r, 163, 14), () => p.p('M6 0H206V2.6H6Z', '#cfe8fb', { o: 0.9 }).p('M20 12H60V24H20Z', '#1d4f7d').p('M22 14H58V16H22Z', '#6fb0e4'));
  p.op(zij(r, 163, 14), () => p.p('M150 10L160 27H140Z', '#f2c230').p('M149 15H151V22H149ZM149 23H151V25H149Z', '#1a1a1a'));
  // The handle bar
  const [a, b] = [r(40, 4, 146), r(172, 4, 146)];
  for (const q of [40, 172]) { const [c, d] = [r(q, 14, 146), r(q, 4, 146)]; p.l(`M${c[0]} ${c[1]}L${d[0]} ${d[1]}`, '#59656d', 9); }
  p.l(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, '#12181b', 15).l(`M${a[0]} ${a[1] - 2}L${b[0]} ${b[1] - 2}`, '#59656d', 5);
});

/* The tile cutter: two rails over a rubber bed, the wheel carriage with its long lever. */
const snijR = kijk(300, 130, 70, { hoek: 30, neer: 26 }, [22, 462, 408]);
export const tegelbank = teken('tegelbank', (p) => {
  const r = snijR;
  grond(p, r, 300, 130, 236, 46);
  kist(p, r, [0, 0, 0], 300, 130, 12, '#3a78b4');
  p.op(bovenop(r, 12), () => {
    p.p('M34 8H266V122H34Z', '#1e2529').p('M36 10H264V120H36Z', '#4b565e');
    for (let i = 0; i < 28; i++) p.p(`M${40 + i * 8} 12H${43 + i * 8}V118H${40 + i * 8}Z`, '#39434a');
    p.p('M60 122H242V128H60Z', '#dfe5e8'); for (let i = 0; i < 22; i++) p.p(`M${64 + i * 8} ${i % 5 ? 125 : 123}H${65 + i * 8}V128H${64 + i * 8}Z`, '#39434a');
  });
  // The tile, a bevelled glazed one
  kist(p, r, [58, 14, 12], 190, 100, 9, '#cfd8d6');
  p.op(bovenop(r, 21), () => { p.p('M58 14H248V114H58Z', p.lin(...r(58, 114, 21), ...r(248, 14, 21), [0, '#ffffff'], [0.6, '#eef3f1'], [1, '#c3d0cd'])).p('M80 114L120 14H142L102 114Z', '#ffffff', { o: 0.75 }); });
});
/** The scratch the wheel leaves. */
export const tegelkras = teken('tegelkras', (p) => p.op(bovenop(snijR, 21.2), () => p.p('M62 62.4H222V65H62Z', '#5f6b73').p('M62 65H222V66.4H62Z', '#ffffff')));
export const tegelrails = teken('tegelrails', (p) => {
  const r = snijR;
  for (const x of [6, 276]) { kist(p, r, [x, 36, 12], 20, 58, 14, '#39434a'); kist(p, r, [x + 3, 42, 26], 14, 46, 26, '#c9d2d7'); }
  for (const y of [82, 48]) {
    const [a, b] = [r(8, y, 48), r(294, y, 48)];
    p.l(`M${a.join(' ')}L${b.join(' ')}`, '#3f4a52', 13).l(`M${a.join(' ')}L${b.join(' ')}`, '#b7c2c9', 10).l(`M${a[0]} ${a[1] - 2}L${b[0]} ${b[1] - 2}`, '#ffffff', 3.4);
  }
});
export const tegelslede = teken('tegelslede', (p) => {
  const r = snijR;
  const [wx, wy] = r(214, 64, 26);
  p.e(wx, wy, 11, 13, '#39434a').e(wx, wy, 7, 9, '#dfe5e8').e(wx, wy, 2.4, 3, '#22292e');
  kist(p, r, [186, 40, 40], 56, 52, 20, '#d8402f');
  p.op(zij(r, 60, 40), () => { for (const x of [195, 233]) p.e(x, 10, 5, 5, '#5c120a').e(x, 10, 3.4, 3.4, '#dfe5e8'); });
  const [a, b] = [r(214, 66, 60), r(292, 66, 118)];
  const w = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3;
  p.e(a[0], a[1], 20, 10, '#5c120a');
  p.g(`translate(${a[0]} ${a[1] - 4}) rotate(${w})`, () => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    p.p(`M0 -6H${l}V6H0Z`, p.lin(0, -6, 0, 6, [0, '#ffffff'], [0.5, '#aab6bd'], [1, '#4b565e']));
    p.p(`M${l - 46} -13C${l - 20} -16 ${l + 26} -18 ${l + 40} -12C${l + 52} -6 ${l + 52} 8 ${l + 40} 13C${l + 26} 18 ${l - 20} 15 ${l - 46} 12Z`, p.lin(0, -16, 0, 16, [0, '#ffb068'], [0.45, '#e8702a'], [1, '#7a2f08'])).l(`M${l - 34} -7C${l - 6} -10 ${l + 20} -11 ${l + 34} -7`, '#ffe0c0', 3, { o: 0.8 });
    for (let i = 0; i < 4; i++) p.l(`M${l - 20 + i * 14} -13Q${l - 16 + i * 14} 0 ${l - 20 + i * 14} 13`, '#7a2f08', 2.4, { o: 0.5 });
  });
});

/* The guard round a gear: a yellow mesh cage bolted on the machine. */
const kapR = kijk(220, 120, 210, { hoek: 28, neer: 15 }, [34, 448, 424]);
export const kooiAchter = teken('kooi-achter', (p) => {
  const r = kapR;
  grond(p, r, 220, 120, 224, 40);
  kist(p, r, [-14, -12, 0], 248, 144, 26, '#3f6f96');
  p.op(zij(r, 26, -12), () => p.p('M-14 0H234V2.4H-14Z', '#bcdcf4', { o: 0.8 }));
  p.op(zij(r, 200, 118), () => p.p('M0 0H220V174H0Z', '#2b353b').p('M14 14H206V174H14Z', '#465159'));
  p.op(voor(r, 200, 1), () => p.p('M0 0H120V174H0Z', '#39444b'));
  p.op(voor(r, 200, 219), () => p.p('M0 0H120V174H0Z', '#333e45'));
  p.op(bovenop(r, 26), () => p.p('M0 0H220V120H0Z', '#1e2a33'));
  const [x, y] = r(110, 60, 98); p.gloed(x + 10, y + 10, 100, 110, '#000000', 0.5);
});
const rad = (p: Teken, cx: number, cy: number, rr: number, n: number, d: number) => {
  const pad = (k: number) => { let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832; for (const [f, q] of [[-0.34, rr * 0.82], [-0.2, rr], [0.2, rr], [0.34, rr * 0.82]] as const) { const h = a + (f * 6.2832) / n; s += `${s ? 'L' : 'M'}${(cx + Math.cos(h) * q * 0.94 + k).toFixed(1)} ${(cy + Math.sin(h) * q - k * 0.3).toFixed(1)}`; } } return `${s}Z`; };
  for (let k = d; k > 0; k -= 2) p.p(pad(k), k % 4 ? '#4b565e' : '#59656d');
  p.p(pad(0), p.lin(cx - rr, cy - rr, cx + rr, cy + rr, [0, '#ffffff'], [0.4, '#b7c2c9'], [1, '#6b7780']));
  p.e(cx, cy, rr * 0.56, rr * 0.6, p.lin(cx - 30, cy - 30, cx + 30, cy + 30, [0, '#7f8c95'], [1, '#c9d2d7']));
  p.e(cx, cy, rr * 0.3, rr * 0.32, '#59656d').e(cx - 1, cy - 1, rr * 0.24, rr * 0.26, '#dfe5e8').e(cx, cy, rr * 0.12, rr * 0.13, '#22292e');
  for (let i = 0; i < 5; i++) { const a = i * 1.2566; p.e(cx + Math.cos(a) * rr * 0.43, cy + Math.sin(a) * rr * 0.45, 5, 5.4, '#39434a'); }
};
export const kooiRad = teken('kooi-rad', (p) => rad(p, 208, 226, 92, 16, 18));
/** Where the gear turns, in the box of 120. */
export const RADAS: [number, number] = [52, 56.5];
export const kooiVoor = teken('kooi-voor', (p) => {
  const r = kapR;
  const g = '#f2b81c';
  // The mesh on the near side and the front
  p.op(zij(r, 200), () => { for (let i = 1; i < 11; i++) p.p(`M${i * 20 - 1.6} 10H${i * 20 + 1.6}V170H${i * 20 - 1.6}Z`, '#c98f0c'); for (let i = 1; i < 9; i++) p.p(`M8 ${i * 20 - 1.6}H212V${i * 20 + 1.6}H8Z`, '#ffd451'); });
  p.op(voor(r, 200, 220), () => { for (let i = 1; i < 6; i++) p.p(`M${i * 20 - 1.6} 10H${i * 20 + 1.6}V170H${i * 20 - 1.6}Z`, '#8a5f04'); for (let i = 1; i < 9; i++) p.p(`M6 ${i * 20 - 1.4}H114V${i * 20 + 1.4}H6Z`, '#b57f08'); });
  // The frame
  p.op(zij(r, 200), () => p.p('M0 0H220V174H0ZM13 13V161H207V13Z', p.lin(...r(0, 0, 200), ...r(220, 0, 26), [0, '#ffd451'], [0.5, g], [1, '#c98f0c'])).p('M0 0H220V2.6H0Z', '#fff0b0'));
  p.op(voor(r, 200, 220), () => p.p('M0 0H120V174H0ZM11 13V161H109V13Z', '#a8740a'));
  p.op(bovenop(r, 200), () => p.p('M0 0H220V120H0Z', tint(g, 0.35)).p('M10 10H210V110H10Z', tint(g, 0.2)));
  // The bolts at the foot and the warning sign
  p.op(zij(r, 200), () => {
    for (const x of [6.5, 213.5]) for (const y of [150, 40]) p.e(x, y, 4.6, 4.6, '#7a5204').e(x - 0.6, y - 0.6, 3.4, 3.4, '#dfe5e8');
    p.p('M178 112L200 152H156Z', '#1a1a1a').p('M178 118L195 149H161Z', '#ffd21f').p('M176.4 127H179.6L179 139H177ZM176.4 141.4H179.6V145H176.4Z', '#1a1a1a');
  });
});

/* The roof: rows of pantiles from the ridge to the gutter, and six panels on it. */
const dak = (u: number, v: number): [number, number] => { const l = 96 - 64 * v; return [l + (480 - 2 * l) * u, 200 + 216 * v]; };
export const pannendak = teken('pannendak', (p) => {
  const [a, b, c, d] = [dak(0, 0), dak(1, 0), dak(1, 1), dak(0, 1)];
  p.p(`M${a}L${b}L${c}L${d}Z`, '#8a3f28');
  const rij = 11; const n = 24;
  for (let i = 0; i < rij; i++) {
    const [v0, v1] = [i / rij, (i + 1) / rij];
    for (let j = 0; j < n; j++) {
      const [x0, y0] = dak(j / n, v0); const [x1] = dak((j + 1) / n, v0); const [x2, y2] = dak((j + 1) / n, v1); const [x3] = dak(j / n, v1);
      const m = (x2 - x3) / 2; const k = ['#c8633f', '#b9553a', '#d2714a', '#bf5c3c'][Math.floor(los(i * n + j, 4))];
      p.p(`M${x0} ${y0}H${x1}L${x2} ${y2}Q${x3 + m} ${y2 + 7} ${x3} ${y2}Z`, k).p(`M${x0 + (x1 - x0) * 0.72} ${y0}H${x1}L${x2} ${y2}H${x3 + m * 1.5}Z`, '#6b2a18', { o: 0.45 }).l(`M${x0 + (x1 - x0) * 0.3} ${y0 + 3}L${x3 + m * 0.6} ${y2}`, '#f0a27c', 1.8, { o: 0.6 }).l(`M${x3} ${y2}Q${x3 + m} ${y2 + 7} ${x2} ${y2}`, '#5c2212', 1.8, { o: 0.7 });
    }
  }
  p.p(`M${a}L${b}L${c}L${d}Z`, p.lin(0, 200, 0, 416, [0, '#ffd8b8', 0.12], [0.5, '#000000', 0], [1, '#2b0c04', 0.25]));
  for (let j = 0; j < 14; j++) { const x = 84 + j * 22.6; p.p(`M${x} 206C${x - 2} 184 ${x + 26} 184 ${x + 25} 206Z`, p.lin(0, 186, 0, 208, [0, '#e08a62'], [0.6, '#b9553a'], [1, '#74301c'])).l(`M${x + 1} 204Q${x + 1} 190 ${x + 10} 189`, '#5c2212', 1.6, { o: 0.6 }); }
  p.p('M12 414H468V424C468 440 12 440 12 424Z', p.lin(0, 414, 0, 438, [0, '#59656d'], [0.25, '#e9eef0'], [0.6, '#a5b1b8'], [1, '#4b565e'])).p('M12 412H468V417H12Z', '#f7fafb');
  p.p('M448 430H464V470H448Z', p.lin(448, 0, 464, 0, [0, '#7f8c95'], [0.4, '#f1f5f6'], [1, '#59656d']));
});
export const zonnedak = teken('zonnedak', (p) => {
  for (const [v0, v1] of [[0.1, 0.44], [0.47, 0.83]]) for (const [u0, u1] of [[0.08, 0.355], [0.363, 0.637], [0.645, 0.92]]) {
    const q = (u: number, v: number) => dak(u0 + (u1 - u0) * u, v0 + (v1 - v0) * v).map((k) => k.toFixed(1)).join(' ');
    const vlak = `M${q(0, 0)}L${q(1, 0)}L${q(1, 1)}L${q(0, 1)}Z`;
    p.p(vlak, '#1a0a05', { o: 0.5, t: 'translate(5 9)' }).p(vlak, '#59656d', { t: 'translate(0 4)' }).p(vlak, '#e3e9ec');
    const [x0, y0] = dak(u0, v0); const [x1, y1] = dak(u1, v1);
    p.p(`M${q(0.025, 0.035)}L${q(0.975, 0.035)}L${q(0.975, 0.965)}L${q(0.025, 0.965)}Z`, p.lin(x0, y0, x1, y1, [0, '#35608f'], [0.4, '#16304f'], [1, '#0a1626']));
    for (let i = 1; i < 6; i++) p.l(`M${q(0.025 + i * 0.158, 0.035)}L${q(0.025 + i * 0.158, 0.965)}`, '#8fb0cf', 1.2, { o: 0.75 });
    for (let i = 1; i < 5; i++) p.l(`M${q(0.025, 0.035 + i * 0.186)}L${q(0.975, 0.035 + i * 0.186)}`, '#8fb0cf', 1.2, { o: 0.75 });
    p.p(`M${q(0.1, 0.035)}L${q(0.42, 0.035)}L${q(0.2, 0.965)}L${q(0.025, 0.965)}L${q(0.025, 0.4)}Z`, '#ffffff', { o: 0.16 });
  }
});

/* A tiled floor, just mopped: the room mirrored in it, and the bucket with the mop. */
const vloer = (u: number, v: number): [number, number] => { const k = v / (0.62 + 0.38 * v); return [240 + (u - 0.5) * (300 + 160 * k), 216 + 214 * k]; };
export const schoneVloer = teken('schone-vloer', (p) => {
  const q = (u: number, v: number) => vloer(u, v).map((k) => k.toFixed(1)).join(' ');
  const rand = `M${q(0, 0)}L${q(1, 0)}L${q(1, 1)}L${q(0, 1)}Z`;
  p.p(rand, '#4f6a78', { t: 'translate(0 10)' }).v(rand, '#8ea7b2', () => {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
      const [u0, u1, v0, v1] = [i / 6 + 0.004, (i + 1) / 6 - 0.004, j / 5 + 0.006, (j + 1) / 5 - 0.006];
      const [x0, y0] = vloer(u0, v0); const [x1, y1] = vloer(u1, v1);
      p.p(`M${q(u0, v0)}L${q(u1, v0)}L${q(u1, v1)}L${q(u0, v1)}Z`, p.lin(x0, y0, x1, y1, (i + j) % 2 ? [0, '#d4e4ea'] : [0, '#e6f0f3'], (i + j) % 2 ? [1, '#b3cbd5'] : [1, '#c6d9e0']));
    }
    // Light of a window, mirrored
    for (const [a, b] of [[0.16, 0.27], [0.29, 0.4]]) p.p(`M${q(a + 0.05, 0.04)}L${q(b + 0.05, 0.04)}L${q(b, 0.66)}L${q(a, 0.66)}Z`, p.lin(0, 216, 0, 390, [0, '#ffffff', 0.9], [1, '#ffffff', 0.35]));
    p.p('M316 326H424L416 424H330Z', '#d9a514', { o: 0.22 });
  });
});
const emmer = (id: string, mop: boolean) => teken(id, (p) => {
  p.gloed(376, 330, 78, 14, '#2f4a58', 0.5);
  if (mop) p.l('M300 40L352 210', '#6b3f1a', 15).l('M299 40L350 208', '#d9a56a', 10).l('M297 42L346 202', '#fbe3bd', 3).l('M296 30L306 62', '#22292e', 17).l('M294 32L303 60', '#7f8c95', 5);
  for (const x of [326, 424]) p.e(x, 326, 13, 13, '#161c20').e(x - 1, 325, 7, 7, '#8d9aa3').e(x - 1, 325, 3, 3, '#22292e');
  const d = 'M302 200H448L434 312C433 322 317 322 316 312Z';
  p.p(d, p.lin(302, 0, 448, 0, [0, '#c98f0c'], [0.18, '#ffe07a'], [0.5, '#f4bd22'], [1, '#a06c04']));
  p.p('M308 246H442L440 254H310Z', '#a06c04', { o: 0.4 }).l('M322 218L330 302', '#fff6cf', 6, { o: 0.7 });
  p.p('M360 268L384 308H336Z', '#1a1a1a').p('M360 275L378 305H342Z', '#fff3b0').p('M358 283H362L361 294H359ZM358 297H362V301H358Z', '#1a1a1a');
  p.e(375, 200, 74, 17, '#a06c04').e(375, 198, 74, 16, '#ffd451').e(375, 200, 65, 12, '#5b8ba3').e(368, 202, 46, 7, '#a9d2e4');
  // The wringer and the mop's cotton strands over it
  p.p('M378 164H446L440 206H384Z', p.lin(378, 0, 446, 0, [0, '#8a5a04'], [0.4, '#f4bd22'], [1, '#8a5a04'])); for (let i = 0; i < 5; i++) p.p(`M${388 + i * 11} 172h5v26h-5z`, '#6b4604');
  if (!mop) return;
  for (let i = 0; i < 20; i++) { const x = 320 + i * 3.4; const k = ['#f4f1e8', '#cfc9ba', '#e6e1d3', '#b7b09f'][i % 4]; p.l(`M${348 + (i - 10) * 0.7} 190C${x - 2} 188 ${x - 6} ${206 + los(i, 8)} ${x - 4 + los(i, 8)} ${222 + los(i + 7, 20)}`, k, 5.4); }
  p.p('M334 184C334 172 366 172 366 184L362 196H338Z', p.lin(334, 0, 366, 0, [0, '#1d5385'], [0.4, '#7dc0ee'], [1, '#1d5385']));
});
export const dweilemmer = emmer('dweilemmer', true);
export const dweilemmerLeeg = emmer('dweilemmer-leeg', false);
/** The cotton strands of a wet mop spread on the floor, under its blue holder at (152, 350). */
export const mopdraden = teken('mopdraden', (p) => {
  for (let i = 0; i < 30; i++) { const t = (i - 14.5) / 14.5; const x = 148 + t * 84 + los(i, 8); const y = 412 - Math.abs(t) * 14 + los(i + 5, 12); p.l(`M${150 + t * 16} 358C${150 + t * 40} 366 ${148 + t * 74} 380 ${x} ${y}`, ['#f4f1e8', '#cfc9ba', '#e6e1d3', '#b7b09f'][i % 4], 7); }
  p.p('M124 348C126 330 180 330 184 348L178 366H128Z', p.lin(124, 0, 184, 0, [0, '#1d5385'], [0.4, '#7dc0ee'], [1, '#1d5385']));
});
