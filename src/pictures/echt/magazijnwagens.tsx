import { prisma, stang, vel, wiel, type Punt } from './bouw';
import { bovenop, kijk, voor, zij } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';
import { grond, kist } from './werkplaats';

/**
 * What a person drives or stands on: a reach truck, an order picker, a ride-on mower, a standing lift. Each in
 * layers: what lies behind the person (`…Achter`) and what lies before them (`…Voor`).
 */

const STAAL = '#76828a';
const paneel = (p: Teken, r: ReturnType<typeof kijk>, x: number, l: number, z: number, h: number, y: number, c: string) => {
  const [a, b] = [r(x, y, z + h), r(x + l, y, z)];
  vel(p, r, [[x, y, z], [x + l, y, z], [x + l, y, z + h], [x, y, z + h]], p.lin(a[0], a[1], b[0], b[1], [0, tint(c, 0.25)], [0.5, c], [1, tint(c, -0.3)]));
};
const pallet = (p: Teken, r: ReturnType<typeof kijk>, x: number, y: number, z: number, l: number, b: number) => {
  for (const d of [b - 16, b / 2 - 8, 0]) for (const e of [0, l / 2 - 9, l - 18]) kist(p, r, [x + e, y + d, z], 18, 16, 12, '#a87642');
  kist(p, r, [x, y, z + 12], l, b, 7, '#d2a066');
};

const reach = kijk(420, 120, 430, { hoek: 26, neer: 10, ver: 1900 }, [4, 476, 440]);
export const reachAchter = teken('reachachter', (p) => {
  const r = reach;
  grond(p, r, 400, 120, 226, 34);
  stang(p, r, [[190, 106, 16], [404, 106, 16]], 17, STAAL);
  wiel(p, r, 392, 98, 14, 14, { dik: 14, naaf: '#aab6bd' });
  // The cab: floor, far side, the back with the seat
  kist(p, r, [10, 4, 22], 170, 112, 22, '#22282c');
  paneel(p, r, 10, 170, 44, 90, 116, '#1f5f8f');
  kist(p, r, [10, 4, 44], 34, 112, 130, '#2c7fc0');
  kist(p, r, [46, 26, 44], 56, 66, 44, '#22282c');
  kist(p, r, [44, 26, 88], 16, 66, 74, '#2b343a');
  for (const y of [114]) stang(p, r, [[16, y, 150], [16, y, 330], [176, y, 330], [184, y, 140]], 10, '#39434b', 18);
});
export const reachVoor = teken('reachvoor', (p) => {
  const r = reach;
  paneel(p, r, 44, 140, 22, 84, 4, '#2c7fc0');
  p.op(voor(r, 106, 184), () => p.p('M4 0H116V84H4Z', '#17507f'));
  p.op(zij(r, 106, 3.5), () => p.p('M44 10H184V22H44Z', '#f6c92a').l('M60 40H120M60 50H120M60 60H120', '#17507f', 4));
  paneel(p, r, 10, 36, 22, 152, 4, '#2c7fc0');
  // The guard over the driver: near posts and the roof bars
  stang(p, r, [[16, 6, 170], [16, 6, 330], [176, 6, 330], [184, 6, 106]], 11, '#39434b', 18);
  for (let i = 0; i < 6; i++) stang(p, r, [[28 + i * 28, 6, 331], [28 + i * 28, 114, 331]], 6, '#39434b');
  wiel(p, r, 60, 0, 22, 24, { dik: 24, naaf: '#c9d2d7' });
  // The mast: two uprights with the chain between them
  for (const y of [92, 16]) kist(p, r, [190, y, 8], 20, 14, 422, STAAL);
  stang(p, r, [[200, 56, 14], [200, 56, 420]], 7, '#22282c');
  for (const z of [120, 260, 418]) kist(p, r, [192, 18, z], 14, 84, 10, '#59646c');
  stang(p, r, [[190, 14, 16], [404, 14, 16]], 17, STAAL);
  wiel(p, r, 392, 6, 14, 14, { dik: 14, naaf: '#aab6bd' });
});
export const reachVork = teken('reachvork', (p) => {
  const r = reach;
  for (const y of [84, 26]) { stang(p, r, [[212, y, 312], [246, y, 300]], 8, '#59646c'); kist(p, r, [246, y, 270], 8, 10, 74, '#39434b'); kist(p, r, [246, y, 270], 158, 10, 6, '#39434b'); }
  pallet(p, r, 266, 4, 277, 140, 112);
  kist(p, r, [274, 12, 296], 124, 96, 92, '#d2a066');
  p.op(bovenop(r, 388.5), () => p.p('M326 12H348V108H326Z', '#f3dfb8', { o: 0.85 }));
  p.op(zij(r, 388, 11.5), () => p.p('M326 0H348V26H326Z', '#f3dfb8', { o: 0.85 }).p(blok(284, 52, 34, 26, 2), '#ffffff').l('M289 60H312M289 68H304', STAAL, 3));
});

const pick = kijk(450, 130, 430, { hoek: 24, neer: 10, ver: 1900 }, [4, 476, 442]);
export const pickerAchter = teken('pickerachter', (p) => {
  const r = pick;
  grond(p, r, 450, 130, 236, 34);
  // The rack with its boxes on the right
  for (const y of [122]) for (const x of [300, 440]) kist(p, r, [x, y, 0], 10, 8, 420, '#2c7fc0');
  for (const z of [150, 292]) { kist(p, r, [300, 0, z], 150, 130, 8, '#e07a1f'); }
  for (const [x, z, h] of [[312, 158, 84], [384, 158, 64], [312, 300, 70], [384, 300, 92], [316, 0, 90], [386, 0, 74]] as const) kist(p, r, [x, 16, z], 56, 90, h, z === 158 ? '#c9975f' : '#d2a066');
  for (const x of [300, 440]) kist(p, r, [x, 0, 0], 10, 8, 420, '#3f93d2');
  for (const z of [150, 292]) p.op(zij(r, z + 8, -1), () => p.p('M300 0H450V12H300Z', '#f28a2c'));
  // The truck: its base, battery box and mast
  kist(p, r, [6, 8, 14], 210, 112, 40, '#f0b91f');
  kist(p, r, [6, 8, 54], 40, 112, 60, '#f0b91f');
  p.op(zij(r, 54, 7.5), () => p.p('M20 12H190V20H20Z', '#22282c'));
  for (const x of [40, 186]) wiel(p, r, x, 4, 16, 16, { dik: 18, naaf: '#c9d2d7' });
  for (const y of [88, 28]) kist(p, r, [48, y, 54], 16, 14, 372, STAAL);
  for (const z of [150, 418]) kist(p, r, [50, 30, z], 12, 68, 9, '#59646c');
});
export const pickerKooi = teken('pickerkooi', (p) => {
  const r = pick;
  kist(p, r, [66, 14, 196], 124, 104, 12, '#39434b');
  stang(p, r, [[70, 112, 206], [70, 112, 268], [186, 112, 268], [186, 112, 206]], 9, '#d49c12', 10);
});
export const pickerHek = teken('pickerhek', (p) => {
  const r = pick;
  stang(p, r, [[186, 112, 268], [186, 18, 268]], 10, '#f0b91f');
  stang(p, r, [[70, 18, 206], [70, 18, 268], [186, 18, 268], [186, 18, 206]], 11, '#f0b91f', 10);
  stang(p, r, [[70, 18, 238], [186, 18, 238]], 9, '#f0b91f');
  p.op(zij(r, 208, 13), () => p.p('M66 0H190V14H66Z', '#22282c').p('M66 0H190V4H66Z', '#f6c92a'));
});

/** Real measures: a metre is 240, so the driver (1.80 m) sits tall on a low, short machine. */
export const maai = kijk(420, 170, 380, { hoek: 28, neer: 12, ver: 1800 }, [36, 444, 446]);
const GROEN = '#2f8a4a';
export const maaierAchter = teken('zitmaaierachter', (p) => {
  const r = maai;
  grond(p, r, 420, 170, 232, 40);
  wiel(p, r, 84, 128, 62, 62, { dik: 40, naaf: '#f0b91f' });
  wiel(p, r, 366, 128, 40, 40, { dik: 28, naaf: '#f0b91f' });
  // The cutting deck, the footboard, the box under the seat
  prisma(p, r, [[150, 18], [150, 46], [176, 58], [300, 58], [326, 46], [326, 18]], 0, 170, '#59646c');
  kist(p, r, [130, 20, 58], 120, 130, 10, '#22282c');
  prisma(p, r, [[20, 58], [20, 104], [30, 122], [138, 122], [146, 104], [146, 58]], 34, 136, GROEN);
  // The seat
  kist(p, r, [40, 50, 122], 78, 70, 16, '#22282c');
  prisma(p, r, [[34, 136], [22, 200], [30, 212], [44, 210], [58, 138]], 50, 120, '#2b343a');
});
/** The bonnet, the steering column and the wheel: over the driver's feet and far hand, under the near hand. */
export const maaierStuur = teken('zitmaaierstuur', (p) => {
  const r = maai;
  prisma(p, r, [[240, 52], [236, 150], [254, 164], [386, 152], [408, 134], [414, 60]], 32, 138, GROEN);
  p.op(voor(r, 164, (_, z) => 414 - (z - 60) * 0.08), () => { p.p(blok(46, 36, 78, 56, 8), '#14191c'); for (let i = 0; i < 6; i++) p.l(`M50 ${44 + i * 8}H120`, '#59646c', 3); });
  p.op(zij(r, 164, 31), () => { p.p('M250 30L392 40V50L250 42Z', '#f6c92a'); for (let i = 0; i < 5; i++) p.l(`M${290 + i * 14} 62V88`, '#1d4620', 5); });
  stang(p, r, [[258, 86, 154], [206, 86, 214]], 12, '#39434b');
  const rand = Array.from({ length: 25 }, (_, i) => { const a = (i * Math.PI) / 12; return [200 + Math.cos(a) * 26, 86 + Math.sin(a) * 42, 222 + Math.cos(a) * 24] as Punt; });
  stang(p, r, [[200, 48, 222], [204, 86, 216], [200, 124, 222]], 7, '#39434b');
  stang(p, r, rand, 9, '#1c2226');
});
export const maaierVoor = teken('zitmaaiervoor', (p) => {
  const r = maai;
  wiel(p, r, 84, 0, 62, 62, { dik: 40, naaf: '#f0b91f' });
  wiel(p, r, 366, 4, 40, 40, { dik: 28, naaf: '#f0b91f' });
  prisma(p, r, [[26, 118], [40, 136], [120, 136], [146, 112], [138, 110], [116, 126], [46, 126], [34, 114]], 0, 34, GROEN);
});

/** The standing lift: the base with its foot plate, the mast in the middle, the arm with the sling. */
const lift = kijk(400, 170, 420, { hoek: 26, neer: 12, ver: 1900 }, [10, 410, 446]);
export const staliftAchter = teken('staliftachter', (p) => {
  const r = lift;
  grond(p, r, 400, 170, 214, 40);
  stang(p, r, [[20, 160, 22], [330, 160, 22]], 18, '#c3ccd2');
  wiel(p, r, 24, 152, 12, 12, { dik: 12, naaf: '#aab6bd' });
  stang(p, r, [[330, 160, 24], [330, 10, 24]], 22, '#c3ccd2');
  kist(p, r, [90, 30, 26], 150, 112, 12, '#39434b');
  p.op(bovenop(r, 38.5), () => { for (let i = 0; i < 7; i++) p.l(`M${104 + i * 20} 40V132`, STAAL, 5); });
});
export const staliftVoor = teken('staliftvoor', (p) => {
  const r = lift;
  // The knee pad and the mast before the client's knees
  stang(p, r, [[326, 85, 120], [216, 85, 124]], 12, STAAL);
  kist(p, r, [194, 40, 88], 20, 92, 70, '#22282c');
  // The two grips the client holds
  for (const y of [118, 52]) stang(p, r, [[326, y, 236], [246, y, 246]], 12, STAAL);
  kist(p, r, [318, 68, 24], 32, 36, 356, '#2c7fc0');
  p.op(zij(r, 380, 67), () => p.p(blok(322, 150, 24, 60, 4), '#ffffff').p('M327 156H341V172H327Z', '#3f9a4a').p('M327 180H341V200H327Z', '#c9d2d7'));
  stang(p, r, [[20, 10, 22], [330, 10, 22]], 18, '#c3ccd2');
  for (const x of [24, 330]) wiel(p, r, x, 2, 12, 13, { dik: 13, naaf: '#aab6bd' });
});
export const staliftArm = teken('staliftarm', (p) => {
  const r = lift;
  stang(p, r, [[334, 85, 366], [252, 85, 356], [222, 85, 326]], 22, '#2c7fc0', 40);
  stang(p, r, [[232, 40, 328], [232, 130, 328]], 13, '#39434b');
  stang(p, r, [[334, 85, 200], [272, 85, 344]], 11, '#c3ccd2');
  const [a, b] = [r(232, 40, 324), r(232, 120, 324)];
  // The sling: under the arms round the back, with a strap to each end of the bar
  p.l(`M172 196L${b[0]} ${b[1]}`, '#57308a', 6);
  const d = 'M134 190C150 200 172 204 194 198L198 226C176 238 152 236 131 226C128 214 130 200 134 190Z';
  p.v(d, p.lin(130, 0, 200, 0, [0, '#57308a'], [0.45, '#9a68cf'], [1, '#6d3da3']), () => p.l('M132 196C150 206 174 210 198 204M130 219C152 229 176 231 200 219', '#d6bdf0', 2, { o: 0.8 }));
  p.l(`M190 206L${a[0]} ${a[1]}`, '#8650bd', 8).l(`M189 204L${a[0] - 2} ${a[1]}`, '#b48ae0', 2.4);
});

/** The seat of a roller coaster from the front, for one: the high back, then the padded bar that comes down and the nose. */
export const pretstoel = teken('pretstoel', (p) => {
  p.p('M104 440V120C104 40 376 40 376 120V440Z', p.lin(104, 0, 376, 0, [0, '#c23a2e'], [0.4, '#8f2219'], [1, '#4f0d07'])).p('M138 440V136C138 80 342 80 342 136V440Z', p.lin(138, 0, 342, 0, [0, '#4a555d'], [0.4, '#2b343a'], [1, '#14191c'])).l('M118 128C124 62 356 62 362 128', '#f0796a', 6);
});
export const pretbeugel = teken('pretbeugel', (p) => {
  p.l('M112 440V330C112 306 130 296 152 296H328C350 296 368 306 368 330V440', '#59646c', 26).l('M110 440V328C110 304 128 293 150 293H326C348 293 366 304 366 328', '#eef2f4', 9);
  p.p(blok(158, 272, 164, 46, 22), p.lin(0, 272, 0, 318, [0, '#7b8790'], [0.4, '#39434a'], [1, '#14181b']));
});
export const pretneus = teken('pretneus', (p) => {
  const d = 'M36 392C60 366 140 362 240 362C340 362 420 366 444 392C456 420 452 450 440 470H40C28 450 24 420 36 392Z';
  p.v(d, p.lin(0, 362, 0, 470, [0, '#ff8a78'], [0.3, '#d5402f'], [1, '#8f2219']), () => p.p('M20 424C140 408 340 408 460 424V444C340 428 140 428 20 444Z', '#f6c92a').gloed(170, 380, 120, 10, '#ffffff', 0.7));
  for (const x of [96, 384]) p.e(x, 412, 24, 17, '#4f0d07').e(x, 410, 20, 14, p.rad(x - 6, 404, 26, 20, [0, '#ffffff'], [0.5, '#fff3b0'], [1, '#e3a615']));
});
/** The step at the back of the dust cart with the bar to hold. */
export const opstap = teken('opstap', (p) => {
  const r = kijk(110, 90, 200, { hoek: 28, neer: 12, ver: 1600 }, [14, 124, 392]);
  stang(p, r, [[104, 80, 10], [104, 80, 196]], 9, '#c9d2d7');
  kist(p, r, [0, 0, 0], 110, 90, 12, '#f0b91f');
  p.op(bovenop(r, 12.5), () => { for (let i = 0; i < 6; i++) p.l(`M${12 + i * 17} 10V80`, '#59646c', 5); });
});
