import { Move } from '../kit';
import { doos } from './doos';
import { stang, vel, wiel, type Punt } from './bouw';
import { kijk, voor, zij, type Plek } from './ruimte';
import { rijdt } from './voertuigen';
import { blok, teken, tint, type Teken } from './teken';

/** What you push or ride: bikes, a wheelchair, carts, from their front corner. */

const onder = (p: Teken, r: Plek, x: number, y: number, w: number, h = 34): void => {
  const [mx, my] = r(x, y, 0);
  p.grond(mx, my, w, h, 0.4);
};
const DONKER = '#39434a';

/** The bike: the middle at depth 60, the front wheel to the right. */
function fietsArt(p: Teken, kleur: string, accu: boolean, lek = false): void {
  const r = kijk(470, 120, 300, { hoek: 30, neer: 11, ver: 1700 }, [0, 480, 418]);
  onder(p, r, 235, 60, 216, 30);
  const y = 60;
  const lijn = (pt: [number, number][], w: number, c: string, h = 0) => stang(p, r, pt.map(([x, z]) => [x, y, z] as Punt), w, c, h);
  const spat = (x: number, van: number, tot: number) => {
    const boog = (d: number, s: number, omgekeerd = false) => {
      const n = 16;
      const q = Array.from({ length: n + 1 }, (_, i) => {
        const a = ((van + ((tot - van) * i) / n) * Math.PI) / 180;
        return [x + Math.cos(a) * s, y + d, 90 + Math.sin(a) * s] as Punt;
      });
      return omgekeerd ? q.reverse() : q;
    };
    vel(p, r, [...boog(-13, 97), ...boog(13, 97, true)], tint(kleur, 0.25));
    vel(p, r, [...boog(-13, 97), ...boog(-13, 88, true)], tint(kleur, -0.25));
  };
  // The far crank and pedal, the wheels in their mudguards
  stang(p, r, [[214, 72, 84], [240, 76, 122]], 9, '#aab5bc');
  stang(p, r, [[230, 78, 124], [250, 78, 124]], 13, DONKER);
  wiel(p, r, 88, y - 9, 88, 88, { dik: 18, band: 15, spaken: 18, draait: accu || lek ? undefined : -200 });
  wiel(p, r, 384, y - 9, 88, 88, { dik: 18, band: 15, spaken: 18, draait: accu || lek ? undefined : -200 });
  if (lek) {
    // The front tyre is flat: it lies spread out on the ground under the rim
    const [u, v] = r(384, y - 9, 0);
    p.p(`M${u - 56} ${v - 44}C${u - 62} ${v - 22} ${u - 74} ${v - 6} ${u - 60} ${v + 4}C${u - 30} ${v + 10} ${u + 26} ${v + 14} ${u + 58} ${v + 12}C${u + 72} ${v + 4} ${u + 58} ${v - 18} ${u + 52} ${v - 34}C${u + 30} ${v - 2} ${u - 34} ${v - 10} ${u - 56} ${v - 44}Z`, p.lin(0, v - 40, 0, v + 12, [0, '#39434a'], [0.6, '#1f262b'], [1, '#0a0d0f'])).l(`M${u - 48} ${v - 6}C${u - 20} ${v + 2} ${u + 16} ${v - 2} ${u + 46} ${v + 3}`, '#77858f', 2.4);
  }
  // The rack with its stays
  stang(p, r, [[30, 78, 196], [150, 78, 200]], 7, DONKER);
  stang(p, r, [[88, 74, 90], [70, 78, 196]], 7, DONKER);
  spat(88, 14, 196);
  // Frame: stays, seat tube, the two low tubes of a bike you step through
  lijn([[88, 88], [214, 84]], 13, kleur);
  lijn([[88, 88], [178, 214]], 12, kleur);
  lijn([[214, 84], [172, 232]], 19, kleur);
  lijn([[196, 146], [262, 142], [334, 214]], 17, kleur, 46);
  lijn([[214, 84], [276, 96], [340, 190]], 20, kleur, 46);
  if (accu) {
    const g: Punt[] = [[232, y - 24, 122], [262, y - 24, 98], [336, y - 24, 188], [306, y - 24, 212]];
    vel(p, r, [[336, y - 24, 188], [306, y - 24, 212], [306, y + 24, 212], [336, y + 24, 188]], '#12171a');
    vel(p, r, [[232, y - 24, 122], [306, y - 24, 212], [306, y + 24, 212], [232, y + 24, 122]], '#6b767d');
    const [a, b] = [r(...g[0]), r(...g[2])];
    vel(p, r, g, p.lin(a[0], a[1], b[0], b[1], [0, '#4c575e'], [1, '#1b2125']));
    p.op(zij(r, 212, y - 25), () => p.p('M284 28L258 62H274L266 92L296 54H279L288 30Z', '#f6c92a', { stroke: '#8a5c08', sw: 1.5 }));
  }
  // The fork in front of its wheel, the far leg and the near one
  spat(384, 20, 172);
  lijn([[326, 252], [348, 176]], 21, tint(kleur, -0.1));
  stang(p, r, [[347, y, 180], [354, y - 16, 160], [384, y - 16, 88]], 11, tint(kleur, -0.05), 12);
  // The chain in its guard, or the motor, with the near crank
  p.op(zij(r, 88, y - 14), () => {
    p.p('M80 -16H214Q244 -14 244 6Q242 30 214 30H80Q62 24 62 6Q62 -12 80 -16Z', p.lin(0, -16, 0, 30, [0, '#59656d'], [0.4, DONKER], [1, '#171c1f']));
    if (accu) p.e(214, 6, 34, 34, p.lin(190, -24, 240, 36, [0, '#dfe5e8'], [1, '#6d7981'])).e(214, 6, 22, 22, '#4c575e');
    else p.e(214, 6, 19, 19, p.lin(200, -12, 228, 20, [0, '#cfd8dc'], [1, '#6d7981']));
  });
  stang(p, r, [[214, 40, 84], [190, 36, 44]], 10, '#c3ccd2');
  stang(p, r, [[178, 24, 42], [204, 24, 42]], 15, DONKER);
  p.op(zij(r, 88, y - 10), () => p.e(88, 0, 11, 11, '#cfd8dc').e(88, 0, 4, 4, '#4c575e').e(384, 0, 9, 9, '#cfd8dc').e(384, 0, 4, 4, '#4c575e'));
  // Rack on top
  stang(p, r, [[88, 46, 90], [70, 42, 196]], 7, DONKER);
  for (const x of [36, 70, 104, 138]) stang(p, r, [[x, 42, 198], [x, 78, 198]], 5, DONKER);
  stang(p, r, [[30, 42, 198], [150, 42, 202], [176, 56, 206]], 8, DONKER);
  // Saddle on its post
  lijn([[172, 232], [165, 258]], 11, '#cfd8dc');
  const [zx, zy] = r(158, y, 262);
  const L = '#7a4526';
  p.p(`M${zx - 54} ${zy - 12}C${zx - 52} ${zy - 34} ${zx - 16} ${zy - 32} ${zx + 8} ${zy - 24}C${zx + 34} ${zy - 20} ${zx + 58} ${zy - 14} ${zx + 58} ${zy - 5}C${zx + 48} ${zy + 4} ${zx + 14} ${zy + 1} ${zx - 6} ${zy + 10}C${zx - 26} ${zy + 18} ${zx - 54} ${zy + 10} ${zx - 54} ${zy - 12}Z`, p.lin(zx - 20, zy - 34, zx, zy + 16, [0, tint(L, 0.45)], [0.4, L], [1, tint(L, -0.5)]));
  // The stem and the handlebar, wide across, its grips to the rider; the lamp
  stang(p, r, [[300, 112, 292], [262, 122, 288]], 17, '#22292e');
  lijn([[328, 246], [318, 296]], 13, '#cfd8dc');
  stang(p, r, [[262, 122, 288], [306, 112, 294], [326, 84, 298], [326, 36, 298], [306, 8, 294], [262, -2, 288]], 10, '#cfd8dc', 22);
  stang(p, r, [[300, 6, 293], [256, -3, 287]], 19, '#22292e');
  stang(p, r, [[326, 76, 304], [326, 60, 304]], 16, '#dfe5e8');
  const [lx, ly] = r(348, y - 4, 246);
  p.p(blok(lx - 16, ly - 15, 27, 30, 9), p.lin(0, ly - 15, 0, ly + 15, [0, '#7d8a92'], [1, '#1b2125'])).e(lx + 11, ly, 12, 16, '#eef2f4').e(lx + 12, ly, 9, 13, p.rad(lx + 11, ly - 2, 10, 14, [0, '#fffce0'], [0.6, '#ffe27a'], [1, '#e0a21c']));
}
export const fiets = rijdt(teken('fiets', (p) => fietsArt(p, '#2f78c0', false)), 'slow', -40, 0);
export const fietsLek = teken('fiets-lek', (p) => fietsArt(p, '#2f78c0', false, true));
export const ebike = teken('ebike', (p) => fietsArt(p, '#2f9152', true));

/** The wheelchair: it faces right, to us. */
export const rolstoel = teken('rolstoel', (p) => {
  const r = kijk(300, 200, 330, { hoek: 40, neer: 13, ver: 1500 }, [34, 446, 424]);
  const [S, B] = ['#aab5bc', '#2f6fb5'];
  onder(p, r, 140, 100, 180, 40);
  const grootWiel = (y: number) => wiel(p, r, 86, y, 92, 92, { dik: 16, band: 13, spaken: 20 });
  grootWiel(184);
  wiel(p, r, 240, 176, 26, 26, { dik: 16 });
  // The far side of the frame, the cross under the seat, the back
  stang(p, r, [[52, 168, 60], [52, 168, 300], [18, 168, 318]], 11, S, 18);
  stang(p, r, [[60, 40, 60], [150, 164, 150]], 9, S);
  stang(p, r, [[60, 164, 60], [150, 40, 150]], 9, S);
  stang(p, r, [[52, 168, 222], [200, 168, 222], [204, 168, 150]], 10, S, 20);
  vel(p, r, [[54, 164, 306], [54, 34, 306], [58, 34, 170], [58, 164, 170]], p.lin(0, 60, 0, 240, [0, tint(B, 0.25)], [1, tint(B, -0.3)]));
  stang(p, r, [[56, 100, 298], [59, 100, 176]], 4, tint(B, -0.2));
  // The seat
  doos(p, r, 52, 32, 142, 160, 136, 24, B, false);
  // Legs down to the footrests
  for (const y of [166, 34]) {
    stang(p, r, [[212, y, 152], [236, y, 130], [268, y, 34]], 11, S, 20);
    const v = y > 100 ? [106, 162] : [38, 94];
    vel(p, r, [[262, v[0], 34], [262, v[1], 34], [312, v[1], 26], [312, v[0], 26]], '#59656d');
    vel(p, r, [[312, v[1], 26], [312, v[0], 26], [312, v[0], 18], [312, v[1], 18]], '#1b2125');
  }
  wiel(p, r, 240, 14, 26, 26, { dik: 16 });
  stang(p, r, [[240, 22, 40], [236, 26, 72]], 11, S);
  stang(p, r, [[60, 30, 70], [232, 30, 72]], 11, S);
  stang(p, r, [[52, 30, 60], [52, 30, 300], [14, 30, 318]], 12, S, 18);
  stang(p, r, [[34, 168, 310], [6, 168, 320]], 18, '#22292e');
  stang(p, r, [[38, 30, 308], [4, 30, 322]], 20, '#22292e');
  // The near side: the skirt, the armrest, the big wheel with the ring you push
  vel(p, r, [[62, 28, 214], [196, 28, 214], [196, 28, 150], [62, 28, 150]], p.lin(0, 200, 0, 290, [0, '#dfe5e8'], [1, '#8d999f']));
  stang(p, r, [[52, 28, 222], [200, 28, 222], [206, 28, 72]], 11, S, 20);
  stang(p, r, [[64, 28, 230], [190, 28, 230]], 22, '#2c353a');
  grootWiel(4);
  p.op(zij(r, 92, -8), () => p.e(86, 0, 78, 78, 'none', { stroke: '#7d8a92', sw: 6 }).e(86, 0, 78, 78, 'none', { stroke: '#eef2f4', sw: 2.4 }));
});

/** The rollator: the seat between the handles, two brakes. */
const rollatorArt = teken('rollator', (p) => {
  const r = kijk(250, 220, 340, { hoek: 38, neer: 12, ver: 1500 }, [40, 440, 424]);
  const R = '#cf3b2f';
  onder(p, r, 125, 110, 170, 38);
  const kant = (y: number) => {
    wiel(p, r, 216, y - 9, 34, 34, { dik: 20 });
    wiel(p, r, 34, y - 9, 34, 34, { dik: 20 });
    stang(p, r, [[216, y, 60], [216, y, 100], [70, y, 322]], 15, R, 26);
    stang(p, r, [[34, y, 60], [128, y, 226]], 14, R);
    stang(p, r, [[70, y, 318], [56, y, 336], [6, y, 336]], 13, '#8d999f', 14);
    stang(p, r, [[52, y, 336], [0, y, 336]], 22, '#22292e');
    stang(p, r, [[58, y, 316], [40, y, 306], [10, y, 310]], 7, '#4c575e', 12);
  };
  kant(200);
  // The basket in front, the seat, the band behind your back
  p.op(voor(r, 210, 206), () => {
    p.p(blok(40, 0, 140, 88, 6), '#dfe5e8', { o: 0.55, stroke: '#6d7981', sw: 6 });
    for (let x = 60; x < 176; x += 20) p.l(`M${x} 0V88`, '#7d8a92', 3.4);
    for (const y of [22, 44, 66]) p.l(`M40 ${y}H180`, '#7d8a92', 3.4);
  });
  p.op(zij(r, 210, 40), () => p.p('M150 0H206V88H166Z', '#c3ccd2', { o: 0.8, stroke: '#6d7981', sw: 4 }).l('M153 22H206M157 44H206M161 66H206M178 0V88', '#7d8a92', 3.4));
  doos(p, r, 74, 28, 206, 116, 164, 20, '#3f4a51', false);
  stang(p, r, [[98, 200, 286], [150, 150, 276], [150, 70, 276], [98, 20, 286]], 20, '#3f4a51', 40);
  kant(20);
});
export const rollator = rijdt(rollatorArt, 'from', -32, 0);

const kruiwagenArt = teken('kruiwagen', (p) => {
  const r = kijk(480, 200, 250, { hoek: 34, neer: 17, ver: 1600 }, [6, 474, 418]);
  const G = '#3f9a5c';
  onder(p, r, 230, 100, 210, 44);
  // The far leg and handle, the wheel in its fork
  stang(p, r, [[150, 150, 96], [130, 156, 6], [176, 156, 6], [196, 150, 96]], 11, '#4c575e', 12);
  wiel(p, r, 408, 84, 54, 54, { dik: 32, band: 20, naaf: '#e7a51f' });
  for (const y of [150, 50]) {
    stang(p, r, [[408, y > 100 ? 124 : 76, 54], [330, y, 84], [130, y, 108], [0, y, 142]], 14, '#6d7981', 30);
    stang(p, r, [[42, y, 131], [-6, y, 144]], 24, '#22292e');
    if (y < 100) stang(p, r, [[150, y, 98], [130, y - 6, 4], [176, y - 6, 4], [196, y, 96]], 12, '#4c575e', 12);
  }
  // The tray: the inside with earth, the near side and the front
  const [rand, bodem]: [Punt[], Punt[]] = [
    [[84, 0, 232], [416, 4, 246], [416, 196, 246], [84, 200, 232]],
    [[134, 34, 112], [322, 34, 112], [322, 166, 112], [134, 166, 112]],
  ];
  vel(p, r, rand, '#1c4a2c');
  const [ex, ey] = r(240, 104, 238);
  p.in(`M${rand.map((q) => r(...q).join(' ')).join('L')}V0H0V400Z`, () => {
    const E = '#6b4a2e';
    p.p(`M${ex - 180} ${ey + 60}C${ex - 160} ${ey + 4} ${ex - 90} ${ey - 26} ${ex - 40} ${ey - 40}C${ex} ${ey - 62} ${ex + 70} ${ey - 40} ${ex + 100} ${ey - 16}C${ex + 150} ${ey} ${ex + 170} ${ey + 20} ${ex + 180} ${ey + 60}Z`, p.lin(0, ey - 50, 0, ey + 50, [0, tint(E, 0.3)], [0.5, E], [1, tint(E, -0.5)]));
    for (let i = 0; i < 46; i++) p.e(ex - 92 + ((i * 67) % 190), ey - 26 + ((i * 41) % 60), 5 + (i % 4), 4 + (i % 3), i % 2 ? tint(E, 0.25) : tint(E, -0.4), { o: 0.7 });
  });
  const [a, b] = [r(200, 0, 236), r(200, 34, 112)];
  vel(p, r, [rand[0], rand[1], bodem[1], bodem[0]], p.lin(a[0], a[1], b[0], b[1], [0, tint(G, 0.3)], [0.5, G], [1, tint(G, -0.35)]));
  const [c, d] = [r(416, 0, 246), r(416, 196, 246)];
  vel(p, r, [rand[1], rand[2], bodem[2], bodem[1]], p.lin(c[0], c[1], d[0], d[1], [0, tint(G, -0.25)], [1, tint(G, -0.5)]));
  for (const t of [0.3, 0.55, 0.8]) stang(p, r, [[84 + 332 * t, 3, 228], [134 + 188 * t, 32, 122]], 5, tint(G, -0.1));
  stang(p, r, [rand[0], rand[1], rand[2]], 11, tint(G, 0.1), 16);
  stang(p, r, [rand[2], rand[3], rand[0]], 9, tint(G, 0.1), 16);
});

export const kruiwagen = rijdt(kruiwagenArt, 'slow', -40, 0);

const winkelwagenArt = teken('winkelwagen', (p) => {
  const r = kijk(400, 230, 400, { hoek: 32, neer: 15, ver: 1600 }, [18, 462, 426]);
  const S = '#a4b0b7';
  onder(p, r, 200, 115, 190, 44);
  const [achter, voorr] = [40, 392];
  /** The basket's side at depth y: it narrows down and to the front. */
  const bak = (x: number, z: number): number => (z - 330) * -0.12 + (x - 40) * 0.05;
  const hoek = (y: number) => (x: number, z: number): Punt => [x, y ? 230 - bak(x, z) : bak(x, z), z];
  const kant = (ver: boolean) => {
    const q = hoek(ver ? 1 : 0);
    if (!ver) vel(p, r, [q(achter, 330), q(voorr, 316), q(352, 178), q(64, 158)], '#dfe7eb', 0.22);
    for (let i = 1; i < 10; i++) stang(p, r, [q(achter + ((voorr - achter) * i) / 10, 330 - 1.4 * i), q(64 + 28.8 * i, 158 + 2 * i)], ver ? 3 : 4.4, S);
    for (const t of [0.25, 0.5, 0.75]) stang(p, r, [q(achter + 24 * t, 330 - 172 * t), q(voorr - 40 * t, 316 - 138 * t)], ver ? 3 : 4.4, S);
    stang(p, r, [q(achter, 330), q(voorr, 316)], ver ? 8 : 11, S);
    stang(p, r, [q(64, 158), q(352, 178), q(voorr, 316)], ver ? 6 : 9, S, 10);
  };
  for (const x of [66, 350]) wiel(p, r, x, 190, 24, 24, { dik: 14 });
  stang(p, r, [[350, 197, 50], [66, 197, 54], [40, 212, 330]], 9, S, 20);
  kant(true);
  for (const t of [0.17, 0.34, 0.5, 0.66, 0.83]) stang(p, r, [[64 + 0, 22 + 186 * t, 158], [352, 26 + 178 * t, 178]], 3, S);
  // Shopping in it: a carton, a loaf in its bag, green leaves
  doos(p, r, 86, 60, 166, 90, 110, 130, '#f1f3f4', false);
  p.op(zij(r, 296, 59), () => p.p(blok(96, 40, 70, 46, 4), '#2f78c0').e(131, 63, 16, 12, '#ffffff'));
  doos(p, r, 212, 40, 172, 96, 120, 106, '#e7a51f', false);
  p.op(zij(r, 278, 39), () => p.p(blok(224, 24, 72, 40, 4), '#cf3b2f').p(blok(234, 38, 52, 8, 3), '#ffffff'));
  const [gx, gy] = r(236, 110, 286);
  for (const [dx, dy, a] of [
    [-22, -18, -30],
    [22, -20, 26],
    [0, -34, -4],
    [-10, -10, -14],
    [14, -8, 12],
  ])
    p.e(gx + dx, gy + dy, 20, 38, p.lin(gx + dx - 16, 0, gx + dx + 16, 0, [0, '#a9d36c'], [1, '#3f8a3a']), { t: `rotate(${a} ${gx + dx} ${gy + dy})` }).l(`M${gx + dx} ${gy + dy + 26}V${gy + dy - 24}`, '#d9edb4', 3, { t: `rotate(${a} ${gx + dx} ${gy + dy})` });
  // The front, then the near side
  for (let i = 1; i < 7; i++) stang(p, r, [[voorr, 14 + (202 * i) / 7, 316], [352, 34 + (162 * i) / 7, 178]], 4, S);
  for (const t of [0.25, 0.5, 0.75]) stang(p, r, [[voorr - 40 * t, 18 + 16 * t, 316 - 138 * t], [voorr - 40 * t, 212 - 16 * t, 316 - 138 * t]], 4, S);
  stang(p, r, [[352, 34, 178], [352, 196, 178]], 8, S);
  stang(p, r, [[voorr, 18, 316], [voorr, 212, 316]], 10, S);
  kant(false);
  stang(p, r, [[350, 33, 50], [66, 33, 54], [40, 2, 330]], 11, S, 20);
  stang(p, r, [[350, 33, 50], [350, 197, 50]], 9, S);
  for (const x of [66, 350]) {
    stang(p, r, [[x, 33, 52], [x, 33, 30]], 12, '#6d7981');
    wiel(p, r, x, 26, 24, 24, { dik: 14 });
  }
  for (const y of [2, 228]) stang(p, r, [[40, y, 326], [14, y, 376]], 11, S);
  stang(p, r, [[14, 228, 378], [14, 2, 378]], 24, '#cf3b2f');
});

export const winkelwagen = rijdt(winkelwagenArt, 'slow', -40, 0);

const steekwagenArt = teken('steekwagen', (p) => {
  const r = kijk(230, 220, 420, { hoek: 40, neer: 12, ver: 1500 }, [50, 430, 424]);
  const R = '#cf3b2f';
  onder(p, r, 110, 110, 170, 38);
  wiel(p, r, 34, 196, 40, 40, { dik: 26 });
  for (const y of [172, 48]) stang(p, r, [[44, y, 14], [24, y, 330], [-14, y, 402]], 14, R, 40);
  for (const z of [110, 220, 320]) stang(p, r, [[40 - z * 0.05, 172, z], [40 - z * 0.05, 48, z]], 10, R);
  stang(p, r, [[-14, 172, 402], [-14, 48, 402]], 15, R);
  for (const y of [166, 48]) stang(p, r, [[-14, y, 402], [-14, y + (y > 100 ? -34 : 34), 402]], 22, '#22292e');
  doos(p, r, 44, 30, 6, 170, 160, 10, '#8d999f', false);
  doos(p, r, 50, 36, 17, 150, 148, 140);
  doos(p, r, 50, 46, 158, 120, 128, 106, '#d9a670');
  p.op(zij(r, 264, 45), () => p.p(blok(92, 40, 52, 38, 3), '#ffffff').l('M100 52H136M100 64H126', '#59656d', 5));
  wiel(p, r, 34, -4, 40, 40, { dik: 26 });
});
/** On the intro card it stands upright first, then tilts back on its wheel with the boxes. */
export const steekwagen = () => (
  <Move kind="turn" turn={8} at={[27, 98]}>
    <g transform="rotate(-8 27 98)">{steekwagenArt()}</g>
  </Move>
);
