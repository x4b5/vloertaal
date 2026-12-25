import { Move } from '../kit';
import { prisma, stang, vel, type Punt } from './bouw';
import { appel, melk } from './eten';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** Places, built in space: a factory, a city, a kitchen, the canteen's table, stairs; and the tape gun on its box. */

/** A block from (x, y, z), `l` long, `b` deep and `h` high: its near side, its right side, its top. */
function kist(p: Teken, r: Plek, [x, y, z]: Punt, l: number, b: number, h: number, kleur: string, zijde?: string): void {
  const [a, c] = [r(x, y, z + h), r(x, y, z)];
  vel(p, r, [[x, y, z + h], [x + l, y, z + h], [x + l, y + b, z + h], [x, y + b, z + h]], tint(kleur, 0.4));
  vel(p, r, [[x + l, y, z], [x + l, y + b, z], [x + l, y + b, z + h], [x + l, y, z + h]], tint(kleur, -0.42));
  vel(p, r, [[x, y, z], [x + l, y, z], [x + l, y, z + h], [x, y, z + h]], zijde ?? p.lin(a[0], a[1], c[0], c[1], [0, tint(kleur, 0.16)], [0.5, kleur], [1, tint(kleur, -0.2)]));
}
const raam = (p: Teken, x: number, y: number, w: number, h: number, n = 2) => {
  p.p(blok(x - 4, y - 4, w + 8, h + 8, 1), '#f3f5f6').p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#cfe9f6'], [0.5, '#7fb4cf'], [1, '#3e6e88'])).p(`M${x} ${y + h}V${y + h * 0.4}L${x + w * 0.6} ${y}H${x + w * 0.9}L${x} ${y + h}Z`, '#ffffff', { o: 0.3 });
  for (let i = 1; i < n; i++) p.l(`M${x + (w * i) / n} ${y}V${y + h}`, '#f3f5f6', 4);
};

/** The factory: a brick hall under a saw-tooth roof, a roll door, a chimney that smokes. */
export const fabriek = teken('fabriek', (p) => {
  const r = kijk(480, 230, 330, { hoek: 30, neer: 13, ver: 1900 }, [4, 474, 424]);
  const [mx, my] = r(240, 115, 0);
  p.grond(mx, my + 6, 236, 46, 0.42);
  // The chimney behind the hall
  const [cx, cy] = r(400, 190, 150);
  for (const [x, y, s, o] of [[4, -36, 24, 0.75], [30, -66, 32, 0.55], [64, -92, 38, 0.35]] as const) p.gloed(cx + x, cy - 190 + y, s * 1.5, s * 1.2, '#8a969e', o);
  p.p(`M${cx - 20} ${cy}L${cx - 15} ${cy - 194}H${cx + 15}L${cx + 20} ${cy}Z`, p.lin(cx - 20, 0, cx + 20, 0, [0, '#a4553b'], [0.3, '#d98a68'], [1, '#6b2f1e'])).p(`M${cx - 16} ${cy - 170}H${cx + 16}V${cy - 156}H${cx - 16}Z`, '#f3f5f6').e(cx, cy - 194, 15, 5, '#2a1710');
  // The roof: three teeth, glass on their steep side
  for (let i = 0; i < 3; i++) {
    const x = i * 160;
    vel(p, r, [[x, 0, 230], [x + 160, 0, 160], [x + 160, 230, 160], [x, 230, 230]], p.lin(r(x, 0, 230)[0], 0, r(x + 160, 0, 160)[0], 0, [0, '#8a969e'], [1, '#59646c']));
    for (let k = 1; k < 6; k++) { const y = k * 38; const [a, b] = [r(x, y, 230), r(x + 160, y, 160)]; p.l(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, '#3f4a52', 1.4, { o: 0.5 }); }
    vel(p, r, [[x, 0, 160], [x + 160, 0, 160], [x, 0, 230]], '#9c4b33');
  }
  // The walls
  const [a, b] = [r(0, 0, 160), r(0, 0, 0)];
  vel(p, r, [[0, 0, 0], [480, 0, 0], [480, 0, 160], [0, 0, 160]], p.lin(a[0], a[1], b[0], b[1], [0, '#cf7452'], [1, '#a5502f']));
  vel(p, r, [[480, 0, 0], [480, 230, 0], [480, 230, 160], [480, 0, 160]], p.lin(r(480, 0, 0)[0], 0, r(480, 230, 0)[0], 0, [0, '#7d3b26'], [1, '#5c2918']));
  p.op(zij(r, 230, 0), () => {
    for (let y = 80; y < 228; y += 12) p.l(`M0 ${y}H480`, '#7a3520', 1.2, { o: 0.4 });
    p.p('M0 216H480V230H0Z', '#8a969e').l('M0 72H480', '#e9edef', 4);
    for (const x of [22, 96, 170]) raam(p, x, 100, 54, 50, 3);
    p.p(blok(246, 96, 116, 134, 2), '#e9edef').p(blok(254, 104, 100, 126), p.lin(0, 104, 0, 230, [0, '#4b7ea8'], [1, '#2a5678']));
    for (let y = 116; y < 230; y += 12) p.l(`M254 ${y}H354`, '#1c3f5c', 2, { o: 0.7 }).l(`M254 ${y + 3}H354`, '#8fb8d6', 1.2, { o: 0.6 });
    p.p(blok(386, 130, 46, 100, 1), '#e9edef').p(blok(391, 136, 36, 94), '#2f7a4c').p(blok(398, 146, 22, 30), '#b8dcec').e(422, 190, 3, 3, '#f3cf5a');
    p.p(blok(380, 118, 58, 8, 2), '#59646c');
  });
  p.op(voor(r, 230, 480), () => { for (const x of [40, 130]) raam(p, x, 104, 54, 46, 2); p.p('M0 216H230V230H0Z', '#59646c'); });
});

/** The city: high blocks close together with a lower house between them, a street before it. */
export const stad = teken('stad', (p) => {
  const r = kijk(520, 230, 520, { hoek: 24, neer: 12, ver: 2300 }, [6, 474, 452]);
  const blokken: [number, number, number, number, number, string][] = [
    [20, 130, 86, 90, 330, '#6f8ba4'], [130, 140, 100, 90, 470, '#4b6f96'], [250, 130, 96, 90, 380, '#93a0a9'], [370, 130, 110, 90, 430, '#3d5876'],
    [0, 20, 90, 90, 190, '#c97a55'], [104, 20, 104, 90, 290, '#dfe3e2'], [226, 20, 90, 90, 220, '#b25d41'], [334, 20, 140, 90, 260, '#5d8fb5'],
  ];
  vel(p, r, [[-20, -70, 0], [520, -70, 0], [520, 230, 0], [-20, 230, 0]], '#c3cdd3');
  vel(p, r, [[-20, -70, 0], [520, -70, 0], [520, 0, 0], [-20, 0, 0]], p.lin(0, 380, 0, 460, [0, '#5d6972'], [1, '#39434b']));
  p.op(bovenop(r, 0), () => p.l('M0 -36H510', '#ffffff', 5, { dash: '26 22', cap: 'butt' }));
  blokken.forEach(([x, y, l, b, h, c], i) => {
    kist(p, r, [x, y, 0], l, b, h, c);
    const licht = (k: number) => ((k * 7 + i * 5) % 5 === 0 ? '#ffe08a' : (k + i) % 3 ? '#bfe0ef' : '#6f9db4');
    const kolom = Math.floor((l - 12) / 24);
    p.op(zij(r, h, y), () => {
      for (let v = 18; v < h - 34; v += 27) for (let u = 0; u < kolom; u++) p.p(blok(x + 11 + (u * (l - 14)) / kolom, v, 14, 16), licht(u + v), { o: 0.95 });
      if (y < 100) p.p(blok(x + l / 2 - 13, h - 30, 26, 30), '#22303c').p(blok(x + 8, h - 34, l - 16, 5), tint(c, -0.4));
    });
    p.op(voor(r, h, x + l), () => { for (let v = 18; v < h - 24; v += 27) for (let u = 0; u < 3; u++) p.p(blok(y + 12 + u * 26, v, 14, 16), tint(c, -0.68), { o: 0.8 }); });
    if (h > 400) { const [a, d] = r(x + l / 2, y + 45, h); p.l(`M${a} ${d}V${d - 40}`, '#59646c', 4).e(a, d - 40, 3.4, 3.4, '#e0463a'); }
  });
  // Two trees and a car give the size
  for (const x of [50, 300, 500]) { const [a, b] = r(x, 4, 0); p.l(`M${a} ${b}V${b - 22}`, '#5c3a1c', 5).e(a, b - 32, 15, 17, p.rad(a - 5, b - 38, 18, 20, [0, '#9ccc6a'], [0.6, '#4f8a35'], [1, '#2b5520'])); }
  const [ax, ay] = r(180, -42, 0);
  p.g(`translate(${ax} ${ay}) rotate(4)`, () => p.p('M-34 0V-12Q-33 -17 -26 -18L-16 -30H12L24 -18Q34 -16 34 -10V0Z', p.lin(0, -30, 0, 0, [0, '#f0796a'], [0.5, '#c2382c'], [1, '#7c1b14'])).p('M-13 -27H-1V-18H-20ZM3 -27H10L17 -18H3Z', '#cfe9f6').e(-20, 0, 7, 7, '#14191c').e(20, 0, 7, 7, '#14191c').e(-20, 0, 3, 3, '#c3cdd3').e(20, 0, 3, 3, '#c3cdd3'));
});

const staal = (p: Teken, x1: number, y1: number, x2: number, y2: number): string => p.lin(x1, y1, x2, y2, [0, '#8a969e'], [0.2, '#f3f6f7'], [0.45, '#b9c3c9'], [0.8, '#6b767e'], [1, '#aab6bd']);
/** A pan from the side: its body between (x - w, y) and (x + w, y), `h` high, on its lid a knob. */
const pan = (p: Teken, x: number, y: number, w: number, h: number, kleur?: string) => {
  const vul = kleur ? p.lin(x - w, 0, x + w, 0, [0, tint(kleur, -0.2)], [0.25, tint(kleur, 0.5)], [0.55, kleur], [1, tint(kleur, -0.5)]) : staal(p, x - w, 0, x + w, 0);
  p.l(`M${x - w} ${y - h + 14}H${x - w - 15}M${x + w} ${y - h + 14}H${x + w + 15}`, '#2b343a', 9);
  p.p(`M${x - w} ${y - h}V${y - 8}Q${x - w} ${y + 6} ${x} ${y + 7}Q${x + w} ${y + 6} ${x + w} ${y - 8}V${y - h}Z`, vul);
  p.p(`M${x - w - 3} ${y - h}Q${x - w} ${y - h - 17} ${x} ${y - h - 19}Q${x + w} ${y - h - 17} ${x + w + 3} ${y - h}Q${x} ${y - h + 11} ${x - w - 3} ${y - h}Z`, kleur ? tint(kleur, 0.2) : '#dfe5e8', { stroke: '#59646c', sw: 1.4 });
  p.p(blok(x - 8, y - h - 30, 16, 13, 5), '#22292e');
};

/** The kitchen: a worktop with a hob and pans, the oven under it, the sink, cupboards and the hood on the wall. */
export const keuken = teken('keuken', (p) => {
  const r = kijk(480, 150, 200, { hoek: 22, neer: 15, ver: 1900 }, [6, 474, 440]);
  const muur = (x: number, z: number) => r(x, 150, z);
  // The tiled wall
  vel(p, r, [[0, 150, 0], [480, 150, 0], [480, 150, 470], [0, 150, 470]], p.lin(0, 0, 0, 300, [0, '#f1f4f3'], [1, '#d6dedd']));
  p.op(zij(r, 470, 150), () => { for (let y = 170; y < 280; y += 22) p.l(`M0 ${y}H480`, '#aab8b8', 1.6, { o: 0.7 }); for (let x = 30; x < 480; x += 30) p.l(`M${x} 170V280`, '#aab8b8', 1.6, { o: 0.7 }); });
  const [mx, my] = r(240, 40, 0);
  p.grond(mx, my + 14, 230, 24, 0.4);
  // The wall cupboards and the hood
  for (const x of [0, 340]) {
    kist(p, r, [x, 90, 330], 140, 60, 140, '#4b7f8c');
    p.op(zij(r, 470, 90), () => p.p(blok(x + 8, 9, 59, 122, 2), 'none', { stroke: '#2c525c', sw: 2.6 }).p(blok(x + 73, 9, 59, 122, 2), 'none', { stroke: '#2c525c', sw: 2.6 }).l(`M${x + 58} 96V122M${x + 82} 96V122`, '#eef2f4', 5));
  }
  const [ha, hb, hc, hd] = [r(160, 60, 300), r(320, 60, 300), muur(280, 380), muur(200, 380)];
  const [ka, kb] = [muur(210, 470), muur(270, 470)];
  p.p(`M${ka[0]} ${ka[1]}H${kb[0]}L${kb[0]} ${hc[1]}H${ka[0]}Z`, staal(p, ka[0], 0, kb[0], 0));
  p.p(`M${ha[0]} ${ha[1]}L${hd[0]} ${hd[1]}L${hc[0]} ${hc[1]}L${hb[0]} ${hb[1]}Z`, staal(p, ha[0], 0, hb[0], 0));
  kist(p, r, [160, 60, 286], 160, 90, 14, '#aab6bd');
  // The cupboards under the worktop, the oven, the plinth
  vel(p, r, [[0, 14, 0], [480, 14, 0], [480, 14, 20], [0, 14, 20]], '#1f3a42');
  kist(p, r, [0, 0, 18], 480, 146, 160, '#4b7f8c');
  p.op(zij(r, 178, 0), () => {
    for (const x of [6, 82, 330, 406]) p.p(blok(x, 10, 70, 142, 2), 'none', { stroke: '#2c525c', sw: 2.6 });
    p.l('M66 26V54M92 26V54M390 26V54M416 26V54', '#eef2f4', 5);
    p.p(blok(160, 4, 164, 152, 3), staal(p, 160, 0, 324, 0)).p(blok(172, 44, 140, 98, 4), p.lin(172, 44, 312, 142, [0, '#4a555d'], [0.4, '#1a2126'], [1, '#0a0e11'])).p('M190 132L236 54H262L216 132Z', '#ffffff', { o: 0.12 });
    p.l('M180 37H304', '#59646c', 9).l('M180 35H304', '#ffffff', 3);
    for (const x of [180, 202, 282, 304]) p.e(x, 18, 7, 7, '#2b343a').l(`M${x} 13V17`, '#ffffff', 2);
    p.p(blok(224, 11, 36, 14, 2), '#0a0e11').text(242, 23, 12, '12:30', '#7fe3a0');
  });
  kist(p, r, [-6, -8, 178], 492, 158, 14, '#b98a5a');
  // On top: the hob, the pans, the sink with its tap, a board
  p.op(bovenop(r, 192.5), () => {
    p.p(blok(160, 18, 164, 108, 6), '#14191c');
    for (const [x, y] of [[204, 50], [282, 50], [204, 98], [282, 98]] as const) p.e(x, y, 27, 20, 'none', { stroke: '#8a969e', sw: 2.4, o: 0.8 });
    p.p(blok(20, 26, 116, 92, 12), '#8a969e').p(blok(27, 33, 102, 78, 9), p.lin(27, 33, 129, 111, [0, '#59646c'], [1, '#c3cdd3']));
    p.p(blok(354, 34, 100, 74, 8), '#e8c592');
  });
  const [tx, ty] = r(78, 124, 192);
  p.l(`M${tx} ${ty}V${ty - 50}C${tx} ${ty - 76} ${tx + 30} ${ty - 76} ${tx + 30} ${ty - 48}`, '#59646c', 11).l(`M${tx - 1} ${ty}V${ty - 50}C${tx} ${ty - 72} ${tx + 28} ${ty - 72} ${tx + 29} ${ty - 50}`, '#eef2f4', 5);
  const [x1, y1] = r(204, 74, 194);
  const [x2, y2] = r(284, 60, 194);
  pan(p, x1, y1, 31, 44);
  pan(p, x2, y2, 28, 30, '#c2382c');
  for (const [x, y] of [[x1, y1 - 84], [x2, y2 - 68]] as const) p.l(`M${x - 7} ${y}C${x - 17} ${y - 10} ${x + 3} ${y - 18} ${x - 7} ${y - 30}M${x + 9} ${y}C${x} ${y - 10} ${x + 18} ${y - 16} ${x + 9} ${y - 26}`, '#aebac0', 5, { o: 0.8 });
  const [gx, gy] = r(404, 66, 194);
  p.g(`translate(${gx} ${gy})`, () => p.p('M-30 6C-34 -14 -22 -28 -8 -26C2 -38 22 -28 24 -12C28 -2 22 8 12 9Z', p.lin(-30, -30, 24, 10, [0, '#a5d36c'], [0.6, '#4f8a35'], [1, '#2b5520'])).l('M-6 6C-6 -8 -4 -16 0 -24M-6 4C-14 -4 -18 -10 -20 -18M-4 2C6 -4 12 -8 18 -10', '#d7efae', 2.2));
});

/** The canteen: a tray on the table with a sandwich, an apple and a carton of milk. */
const kantineBlad = teken('kantine', (p) => {
  const r = kijk(440, 230, 200, { hoek: 26, neer: 20, ver: 1700 }, [4, 476, 452]);
  const [mx, my] = r(220, 115, 0);
  p.grond(mx, my + 6, 220, 40, 0.34);
  for (const [x, y] of [[40, 200], [400, 200], [40, 30], [400, 30]] as const) stang(p, r, [[x, y, 0], [x, y, 170]], 15, '#6b767e');
  kist(p, r, [0, 0, 170], 440, 230, 16, '#c4935f');
  p.op(bovenop(r, 186.5), () => { for (let i = 0; i < 9; i++) p.l(`M6 ${18 + i * 25}C120 ${10 + i * 25} 280 ${28 + i * 25} 434 ${16 + i * 25}`, '#8a5a2c', 1.8, { o: 0.4 }); p.p(blok(46, 32, 346, 172, 24), '#2a1606', { o: 0.28 }); });
  // The tray with its rim
  p.op(bovenop(r, 194), () => p.p(blok(40, 24, 346, 172, 26), '#1f5f8f'));
  p.op(bovenop(r, 200), () => p.p(blok(40, 24, 346, 172, 26), '#6db4e4').p(blok(52, 34, 322, 152, 18), p.lin(52, 34, 374, 186, [0, '#3f8fc7'], [1, '#2a6fa3'])));
  // The plate with half a sandwich standing on its long side
  p.op(bovenop(r, 201), () => p.e(140, 104, 84, 62, '#1b4c70', { o: 0.45 }));
  p.op(bovenop(r, 206), () => p.e(138, 100, 84, 62, p.lin(60, 40, 220, 160, [0, '#ffffff'], [1, '#d3dce1'])).e(138, 100, 58, 42, 'none', { stroke: '#c3cdd3', sw: 2.4 }));
  const driehoek = (y0: number, y1: number, k: string, z = 0) => prisma(p, r, [[78 - z, 208], [138, 312 + z], [200 + z, 208]], y0, y1, k);
  driehoek(128, 146, '#c98f4e');
  driehoek(116, 128, '#6fb23c', 5);
  driehoek(108, 116, '#d5463a', 1);
  driehoek(98, 108, '#f2c33a', 4);
  driehoek(74, 98, '#c98f4e');
  p.op(zij(r, 312, 74), () => p.p('M89 98L138 14L189 98Z', '#f7e3bd').l('M112 84L118 78M136 60L142 66M150 86L158 82M132 90L138 86M140 38L144 44', '#d9b67c', 4));
  const [x, y] = r(270, 60, 202);
  p.g(`translate(${x} ${y})`, () => p.e(4, 0, 40, 9, '#0c2f49', { o: 0.4 }));
  const [a, b] = r(330, 124, 202);
  p.g(`translate(${a} ${b})`, () => p.e(6, 2, 44, 10, '#0c2f49', { o: 0.4 }));
});
export const kantine = () => (
  <>
    {kantineBlad()}
    <g transform="translate(76.400 25.600) scale(.31)">{melk()}</g>
    <g transform="translate(55 33) scale(.24)">{appel()}</g>
  </>
);

/** Stairs of three steps, the middle one yellow. */
export const treden = teken('treden', (p) => {
  const r = kijk(360, 200, 300, { hoek: 28, neer: 17, ver: 1700 }, [8, 440, 440]);
  const [mx, my] = r(180, 100, 0);
  p.grond(mx, my + 6, 220, 40, 0.42);
  for (const [x, h, c] of [[240, 270, '#9aa6ad'], [120, 180, '#eab92c'], [0, 90, '#9aa6ad']] as const) {
    kist(p, r, [x, 0, 0], 120, 200, h, c);
    p.op(bovenop(r, h + 0.5), () => p.p(blok(x + 4, 6, 18, 188, 3), '#2b343a', { o: 0.8 }).l(`M${x + 10} 10V190M${x + 16} 10V190`, '#8a969e', 1.8));
  }
});

/** The door that fell into the house, over the house of ./huis.tsx (its own units): the dark doorway, the door on the ground. */
export const deurInHuis = (
  <g strokeLinejoin="round">
    <path d="M-22.600 -4L-11 -3V-26L-22.600 -25.600Z" fill="#1c2429" />
    <path d="M-22.600 -4L-11 -3L-13 -7.400L-21 -8Z" fill="#6b4a2c" />
    <path d="M-20.400 -4.600L-9.400 -3.800L-1.600 7.600L-15.400 8.400Z" fill="#1d4a30" />
    <path d="M-20.400 -6L-9.400 -5.200L-1.600 6.200L-15.400 7Z" fill="#35885a" />
    <path d="M-17.400 -4.600L-11.800 -4.200L-9.600 -1L-15.800 -1.200ZM-15.200 .4L-8.600 .6L-5.400 5L-12.800 5.400Z" fill="none" stroke="#1d4a30" strokeWidth=".8" />
    <circle cx="-5" cy="3.400" r="1" fill="#f3cf5a" />
  </g>
);

/** The closed box the tape gun runs over. */
const doosR = kijk(400, 230, 150, { hoek: 26, neer: 17, ver: 1700 }, [6, 474, 444]);
const tapeDoos = teken('tapedoos', (p) => {
  const [mx, my] = doosR(200, 115, 0);
  p.grond(mx, my + 6, 226, 42, 0.42);
  kist(p, doosR, [0, 0, 0], 400, 230, 150, '#c99560');
  p.op(bovenop(doosR, 150.5), () => p.l('M0 115H400', '#6d431c', 4).l('M0 118H400', '#f0cf9f', 2));
  p.op(voor(doosR, 150, 400), () => p.p('M104 0H126V40H104Z', '#8a5a2c', { o: 0.8 }));
});
const tapeStrook = teken('tapestrook', (p) => {
  p.op(bovenop(doosR, 151), () => p.p('M0 94H232V138H0Z', p.lin(0, 94, 0, 138, [0, '#b3793a'], [0.4, '#dba568'], [1, '#94602a'])));
});
/** The gun: the roll on its hub, the frame of bent steel, the grip, the rubber roller and the toothed knife. */
const pistool = teken('tapepistool', (p) => {
  const [x, y] = doosR(232, 115, 150);
  p.g(`translate(${x} ${y})`, () => {
    p.e(6, 2, 70, 13, '#3b2203', { o: 0.35 });
    // The grip behind
    p.p('M96 -148C112 -160 134 -156 142 -142L196 -36C202 -22 192 -8 176 -8C164 -8 156 -14 150 -26L92 -130C88 -138 90 -144 96 -148Z', '#5f150f', { t: 'translate(6 3)' });
    p.p('M96 -148C112 -160 134 -156 142 -142L196 -36C202 -22 192 -8 176 -8C164 -8 156 -14 150 -26L92 -130C88 -138 90 -144 96 -148Z', p.lin(100, -100, 180, -130, [0, '#8f2018'], [0.4, '#d5463a'], [0.7, '#f0796a'], [1, '#b5302a']));
    for (let i = 0; i < 5; i++) p.l(`M${124 + i * 11} ${-84 + i * 17}L${146 + i * 11} ${-98 + i * 17}`, '#6b150f', 4.4, { o: 0.6 });
    // The frame
    p.p('M-26 -26L10 -40L22 -96L92 -156L124 -152L128 -124L64 -84L40 -18L-14 -4Z', '#1c2429', { t: 'translate(6 -3)' });
    p.p('M-26 -26L10 -40L22 -96L92 -156L124 -152L128 -124L64 -84L40 -18L-14 -4Z', p.lin(-20, -150, 110, -10, [0, '#9aa6ad'], [0.4, '#59646c'], [1, '#2b343a']));
    // The roll of tape: its face with the cardboard core
    p.e(18, -122, 86, 86, '#7a4c1e').e(6, -120, 86, 86, p.lin(-70, -190, 80, -40, [0, '#dba568'], [0.5, '#b3793a'], [1, '#7a4c1e']));
    for (let s = 80; s > 46; s -= 5) p.e(6, -120, s, s, 'none', { stroke: s % 2 ? '#e9c48f' : '#6d431c', sw: 1.2, o: 0.45 });
    p.e(6, -120, 44, 44, '#efd6ab').e(6, -120, 36, 36, p.lin(-30, -156, 42, -84, [0, '#59646c'], [0.5, '#2b343a'], [1, '#12181c'])).e(6, -120, 13, 13, p.rad(2, -124, 16, 16, [0, '#ffffff'], [0.5, '#9aa6ad'], [1, '#39434b']));
    // The tape goes round the roller to the box, the knife before it
    p.p('M-78 -104C-82 -70 -60 -34 -38 -16L-20 -6L-14 -20C-34 -36 -58 -70 -62 -104Z', p.lin(-80, 0, -20, 0, [0, '#e9c48f'], [1, '#a56c30']));
    p.e(-14, -14, 17, 17, '#0a0e11').e(-16, -16, 15, 15, p.rad(-21, -21, 18, 18, [0, '#8a969e'], [0.6, '#39434b'], [1, '#0f1417'])).e(-16, -16, 5, 5, '#dfe5e8');
    let d = 'M10 -30L46 -22L50 -6';
    for (let i = 0; i < 8; i++) d += `L${48 - i * 5} ${2 - i * 0.6}L${45.5 - i * 5} ${-6 - i * 0.6}`;
    p.p(`${d}Z`, p.lin(10, -30, 50, 0, [0, '#ffffff'], [0.5, '#aab6bd'], [1, '#59646c']));
  });
});
export const tapepistool = () => (
  <>
    {tapeDoos()}
    <Move kind="grow" grow={0.15}>{tapeStrook()}</Move>
    <Move kind="from" dx={-30}>{pistool()}</Move>
  </>
);
