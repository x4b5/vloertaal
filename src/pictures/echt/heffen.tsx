import { Move } from '../kit';
import { doos, pallet } from './doos';
import { hoekje, prisma, stang, vel, wiel, type Punt } from './bouw';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { at, blok, teken, tint, type Pt, type Teken } from './teken';

/** What lifts and works in the warehouse, in care and outside, from the front corner. */

const DONKER = '#39434a';
const STAAL = '#8d999f';
const schaduwOnder = (p: Teken, r: Plek, x: number, y: number, w: number, h: number): void => {
  const [mx, my] = r(x, y, 0);
  p.grond(mx, my, w, h, 0.42);
};

/* ---- The forklift: its forks to the right, the wheels on the ground at 416 ---- */

const heftR: Plek = kijk(400, 130, 330, { hoek: 32, neer: 12, ver: 1700 }, [6, 474, 420]);
const GEEL = '#f0b41e';
const truck = teken('heftruck', (p) => {
  const r = heftR;
  schaduwOnder(p, r, 120, 60, 170, 40);
  wiel(p, r, 176, 92, 36, 36, { dik: 30 });
  // The far posts of the guard, then the seat and the wheel
  stang(p, r, [[172, 114, 84], [140, 114, 288]], 9, '#4c575e');
  stang(p, r, [[20, 114, 126], [30, 114, 288]], 9, '#4c575e');
  // The chassis and the heavy counterweight, round at the back
  prisma(p, r, [[60, 28], [60, 84], [208, 84], [214, 70], [214, 34], [140, 28]], 8, 122, '#59656d');
  prisma(p, r, [[58, 40], [58, 130], [120, 130], [130, 90], [212, 90], [212, 54], [150, 40]], 8, 122, GEEL);
  const romp = [...hoekje([-4, 40], [-6, 28], [10, 28]), ...hoekje([-8, 100], [-6, 134], [22, 136])];
  prisma(p, r, [[10, 28], [-4, 40], ...romp.slice(6), [92, 136], [92, 28]], 6, 124, tint(GEEL, -0.06));
  p.op(zij(r, 136, 5), () => {
    p.l('M92 4V104', tint(GEEL, -0.5), 3).p(blok(12, 26, 62, 26, 5), '#2c353a').l('M20 34H66M20 44H66', '#7d8a92', 4);
    p.p('M104 46H202V66H138Z', tint(GEEL, 0.4), { o: 0.5 });
  });
  // The black cushion and its back
  prisma(p, r, [[52, 136], [56, 150], [108, 150], [112, 136]], 34, 96, '#3f4a51');
  prisma(p, r, [[42, 142], [30, 204], [36, 212], [48, 210], [62, 150]], 36, 94, '#3f4a51');
  stang(p, r, [[172, 62, 90], [144, 62, 158]], 9, DONKER);
  const stuur: Pt[] = Array.from({ length: 21 }, (_, i) => [Math.cos((i * Math.PI) / 10) * 26, Math.sin((i * Math.PI) / 10) * 26]);
  stang(p, r, stuur.map(([a, b]) => [142 - a * 0.5, 62 + b, 162 + a * 0.75] as Punt), 7, '#2c353a');
  // The near posts and the roof with its bars, the lamp on it
  stang(p, r, [[20, 16, 126], [30, 16, 288]], 11, '#59656d');
  stang(p, r, [[176, 16, 88], [142, 16, 288]], 11, '#59656d');
  for (let x = 48; x < 140; x += 18) stang(p, r, [[x, 16, 290], [x, 114, 290]], 6, '#59656d');
  stang(p, r, [[28, 114, 290], [144, 114, 290], [144, 16, 290], [28, 16, 290], [28, 114, 290]], 11, '#59656d', 8);
  const [lx, ly] = r(40, 40, 296);
  p.p(`M${lx - 11} ${ly}V${ly - 14}Q${lx} ${ly - 30} ${lx + 11} ${ly - 14}V${ly}Z`, p.lin(lx - 11, 0, lx + 11, 0, [0, '#ffc27a'], [0.5, '#f0791e'], [1, '#9a4008'])).p(blok(lx - 13, ly - 2, 26, 7, 3), '#2c353a');
  wiel(p, r, 34, 0, 30, 30, { dik: 26 });
  // The mast: two steel channels with the chains between them
  for (const y of [88, 28]) {
    doos(p, r, 214, y, 14, 14, 14, 300, y > 50 ? '#7d8a92' : STAAL, false);
    p.op(voor(r, 314, 229), () => p.p(blok(y + 4, 4, 6, 292), '#2c353a'));
  }
  for (const z of [30, 176, 300]) doos(p, r, 216, 42, z, 10, 46, 12, STAAL, false);
  for (const y of [56, 74]) p.l(`M${at(r(228, y, 300))}L${at(r(228, y, 60))}`, '#22292e', 5, { dash: '5 3', cap: 'butt' });
  wiel(p, r, 176, -2, 36, 36, { dik: 30 });
});
const vork = (lading: boolean) =>
  teken(`heftruckvork${lading}`, (p) => {
    const r = heftR;
    for (const y of [92, 28]) {
      doos(p, r, 236, y, 6, 164, 18, 7, DONKER, false);
      doos(p, r, 230, y, 6, 8, 18, 76, DONKER, false);
    }
    for (const z of [30, 74]) doos(p, r, 230, 10, z, 7, 112, 13, '#59656d', false);
    if (!lading) return;
    pallet(p, r, 244, 2, 11, 150, 126);
    doos(p, r, 250, 8, 36, 138, 114, 104);
  });
const [vorkLeeg, vorkVol] = [vork(false), vork(true)];
/**
 * A forklift with its forks to the left, in the 120 box (place it with a transform); `rechts` puts the
 * forks to the right. `load` puts a box on a pallet on the forks; `lift` lets the forks come down the mast
 * on the intro card (once).
 */
export function Forklift({ load = true, lift = false, rechts = false }: { load?: boolean; lift?: boolean; rechts?: boolean }) {
  const last = load ? vorkVol() : vorkLeeg();
  return (
    <g transform={rechts ? undefined : 'matrix(-1 0 0 1 120 0)'}>
      {truck()}
      {lift ? (
        <Move kind="from" dy={-36} once>
          {last}
        </Move>
      ) : (
        last
      )}
    </g>
  );
}

/* ---- The pallet truck ---- */

export const pompR = kijk(470, 150, 330, { hoek: 34, neer: 14, ver: 1700 }, [8, 472, 422]);
export const pomp = teken('pompwagen', (p) => {
  const r = pompR;
  schaduwOnder(p, r, 250, 75, 200, 42);
  for (const y of [98, 28]) wiel(p, r, 60, y, 22, 22, { dik: 20 });
});
/** The front rollers stay on the floor; the forks go up over them. */
export const pompRollen = teken('pomprollen', (p) => { for (const y of [109, 19]) wiel(p, pompR, 400, y, 12, 12, { dik: 22 }); });
export const pompVork = teken('pompvork', (p) => {
  const r = pompR;
  const O = '#ee7a1f';
  for (const y of [104, 14]) {
    doos(p, r, 88, y, 24, 372, 32, 12, O, false);
  }
  doos(p, r, 74, 14, 22, 26, 122, 78, O, false);
  pallet(p, r, 128, 0, 38, 300, 150);
  doos(p, r, 160, 12, 63, 220, 126, 140);
});
const pompHendel = teken('pomphendel', (p) => {
  const r = pompR;
  stang(p, r, [[60, 75, 40], [60, 75, 108]], 34, '#59656d');
  stang(p, r, [[60, 75, 104], [66, 75, 128]], 18, '#dfe5e8');
  stang(p, r, [[56, 75, 96], [4, 75, 270]], 13, '#4c575e');
  stang(p, r, [[4, 75, 270], [-2, 112, 294], [-14, 106, 330], [-14, 44, 330], [-2, 38, 294], [4, 75, 270]], 14, '#2c353a', 18);
  stang(p, r, [[-4, 72, 300], [-10, 72, 316]], 9, '#d5382c');
});
/** Standing still. */
export const pompwagenStil = () => (
  <g>
    {pomp()}
    {pompRollen()}
    {pompVork()}
    {pompHendel()}
  </g>
);

/* ---- The hoist of the care home ---- */

const tilR = kijk(400, 250, 400, { hoek: 34, neer: 14, ver: 1700 }, [20, 460, 426]);
const BLAUW = '#2f86cf';
const tilVoet = teken('tilvoet', (p) => {
  const r = tilR;
  schaduwOnder(p, r, 200, 125, 190, 46);
  for (const y of [222, 28]) {
    for (const x of [50, 376]) wiel(p, r, x, y - 8, 20, 20, { dik: 16 });
    stang(p, r, [[40, y, 44], [386, y, 40]], 19, STAAL);
    if (y > 100) stang(p, r, [[60, 28, 46], [60, 222, 46]], 20, STAAL);
  }
  stang(p, r, [[72, 110, 120], [164, 110, 292]], 15, '#c3ccd2');
  stang(p, r, [[72, 110, 120], [110, 110, 191]], 21, '#59656d');
  stang(p, r, [[60, 125, 48], [60, 125, 330]], 28, BLAUW);
  stang(p, r, [[58, 116, 220], [6, 178, 226], [6, 64, 226], [58, 116, 220]], 11, '#59656d', 16);
  p.op(voor(r, 210, 74), () => p.p(blok(104, 0, 42, 62, 6), '#eef2f4').p(blok(110, 8, 30, 16, 3), '#2f9152'));
});
const tilArm = teken('tilarm', (p) => {
  const r = tilR;
  stang(p, r, [[60, 125, 326], [300, 125, 376]], 25, BLAUW);
  const [x, y] = r(60, 125, 328);
  p.e(x, y, 12, 12, '#dfe5e8').e(x, y, 5, 5, '#59656d');
});
const tilZak = teken('tilzak', (p) => {
  const r = tilR;
  const P = '#7b4fa8';
  stang(p, r, [[298, 125, 372], [298, 125, 328]], 9, '#59656d');
  // The sling: a cloth seat, its back higher than its front, on four straps
  const [ver, dicht] = [212, 38];
  const lijn = [...hoekje([246, 262], [234, 96], [318, 96], 9), ...hoekje([318, 96], [372, 96], [384, 158], 7).slice(1)];
  const boven = (y: number): Punt => [298, y, 322];
  for (const [x, z] of [lijn[0], lijn[lijn.length - 1]]) stang(p, r, [boven(ver + 10), [x, ver, z]], 7, tint(P, -0.2));
  lijn.slice(1).forEach((b, i) => {
    const a = lijn[i];
    const t = i / (lijn.length - 2);
    const c = tint(P, t < 0.45 ? 0.34 - t * 1.1 : t < 0.62 ? -0.32 : 0.05 - (1 - t) * 0.7);
    vel(p, r, [[a[0], dicht, a[1]], [b[0], dicht, b[1]], [b[0], ver, b[1]], [a[0], ver, a[1]]], c).l(`M${at(r(b[0], dicht, b[1]))}L${at(r(b[0], ver, b[1]))}`, c, 2);
  });
  for (const y of [ver, dicht]) p.l(`M${lijn.map(([x, z]) => at(r(x, y, z))).join('L')}`, tint(P, y > 100 ? -0.35 : 0.3), 7);
  for (const [x, z] of [lijn[0], lijn[lijn.length - 1]]) stang(p, r, [boven(dicht - 12), [x, dicht, z]], 9, tint(P, 0.1));
  stang(p, r, [[298, 226, 318], [298, 125, 332], [298, 24, 318]], 17, '#39434a', 20);
});
/** The boom turns up round the top of the mast; the sling turns back as much, so it hangs straight. */
export const tillift = () => {
  const [a, b] = [tilR(60, 125, 328), tilR(298, 125, 372)].map(([x, y]) => [x / 4, y / 4] as Pt);
  return (
    <g>
      {tilVoet()}
      <Move kind="turn" turn={12} at={a} once>
        {tilArm()}
        <Move kind="turn" turn={-12} at={b}>
          {tilZak()}
        </Move>
      </Move>
    </g>
  );
};

/* ---- The skip with rubble ---- */

export const container = teken('container', (p) => {
  const r = kijk(470, 210, 220, { hoek: 30, neer: 17, ver: 1700 }, [6, 474, 416]);
  const G = '#3f9a5c';
  schaduwOnder(p, r, 235, 105, 220, 44);
  const [rand, bodem]: [Punt[], Punt[]] = [
    [[0, 0, 200], [470, 0, 200], [470, 210, 200], [0, 210, 200]],
    [[70, 14, 14], [400, 14, 14], [400, 196, 14], [70, 196, 14]],
  ];
  for (const x of [90, 340]) doos(p, r, x, 14, 0, 44, 180, 16, '#2c353a', false);
  vel(p, r, rand, '#17402a');
  // Planks, rubble and bricks stick out of it
  const plank = (a: Punt, b: Punt, w: number, c: string) => stang(p, r, [a, b], w, c);
  plank([90, 130, 180], [150, 150, 330], 26, '#c98d4e');
  plank([330, 150, 180], [404, 170, 310], 22, '#b57a3f');
  plank([60, 70, 190], [250, 160, 262], 18, '#d9a670');
  for (let i = 0; i < 40; i++) {
    const [x, y] = r(34 + ((i * 131) % 400), 190 - Math.floor(i / 8) * 40 + ((i * 17) % 22), 200 + ((i * 29) % 26) - Math.abs(((i * 131) % 400) - 200) * 0.05);
    const [w, h, c] = [24 + ((i * 7) % 18), 17 + ((i * 5) % 12), i % 5 === 2 ? '#b4553a' : i % 3 ? '#aab1b5' : '#8b9398'];
    p.p(`M${x - w} ${y + 6}L${x - w * 0.6} ${y - h}L${x + w * 0.3} ${y - h * 1.15}L${x + w} ${y - h * 0.2}L${x + w * 0.7} ${y + h * 0.8}L${x - w * 0.5} ${y + h}Z`, tint(c, -0.35)).p(`M${x - w} ${y + 6}L${x - w * 0.6} ${y - h}L${x + w * 0.3} ${y - h * 1.15}L${x + w * 0.2} ${y - 2}Z`, tint(c, 0.25));
  }
  const kant = (a: Punt, b: Punt, c: Punt, d: Punt, k: number) => vel(p, r, [a, b, c, d], p.lin(...r(...a), ...r(...d), [0, tint(G, k + 0.18)], [0.5, tint(G, k)], [1, tint(G, k - 0.25)]));
  kant(rand[1], rand[2], bodem[2], bodem[1], -0.32);
  kant(rand[0], rand[1], bodem[1], bodem[0], 0);
  for (const t of [0.18, 0.38, 0.6, 0.82]) stang(p, r, [[470 * t, 1, 190], [70 + 330 * t, 13, 20]], 13, tint(G, -0.06));
  for (const t of [0.33, 0.67]) stang(p, r, [[468, 210 * t, 190], [401, 14 + 182 * t, 20]], 12, tint(G, -0.35));
  for (const y of [0, 210]) stang(p, r, [[430, y, 150], [470, y, 128]], 18, '#2c353a');
  stang(p, r, [rand[2], rand[3], rand[0]], 13, G);
  stang(p, r, [rand[0], rand[1], rand[2]], 19, tint(G, 0.05), 6);
});

/* ---- The lawnmower and the vacuum cleaner ---- */

export const maaier = teken('grasmaaier', (p) => {
  const r = kijk(440, 190, 330, { hoek: 32, neer: 16, ver: 1600 }, [10, 470, 420]);
  const R = '#cf3b2f';
  schaduwOnder(p, r, 230, 95, 210, 44);
  wiel(p, r, 196, 170, 40, 40, { dik: 24 });
  wiel(p, r, 390, 170, 32, 32, { dik: 22 });
  // The grass box behind it, of dark cloth on a frame
  prisma(p, r, [[34, 40], [22, 128], [34, 146], [160, 146], [164, 40]], 26, 164, '#46525a');
  p.op(zij(r, 146, 25), () => p.l('M36 26H158M36 46H160M36 66H160M36 86H160', '#8d999f', 3, { dash: '3 4', o: 0.8 }));
  stang(p, r, [[80, 60, 148], [110, 60, 164], [110, 130, 164], [80, 130, 148]], 8, '#22292e', 10);
  // The deck, the motor on it with its cap, the pull cord
  prisma(p, r, [[160, 26], [160, 66], ...hoekje([176, 88], [170, 88], [196, 90], 3), ...hoekje([380, 84], [424, 80], [434, 50]), [434, 24]], 14, 176, R);
  p.op(zij(r, 88, 13), () => p.p('M186 12H372Q400 14 412 28H186Z', '#ffffff', { o: 0.28 }));
  prisma(p, r, [[222, 88], [222, 138], ...hoekje([224, 142], [226, 154], [244, 154], 3), ...hoekje([328, 154], [346, 152], [348, 134], 3), [348, 86]], 48, 142, '#39434a');
  p.op(zij(r, 154, 47), () => {
    for (let y = 14; y < 56; y += 9) p.l(`M238 ${y}H332`, '#7d8a92', 4);
  });
  p.op(bovenop(r, 155), () => p.e(286, 95, 40, 32, '#59656d').e(286, 95, 30, 23, '#2c353a').e(286, 95, 12, 9, '#cf3b2f'));
  for (const y of [170, 20]) {
    stang(p, r, [[176, y, 78], [6, y, 300], [-8, y, 326]], 11, '#59656d', 20);
    if (y > 100) stang(p, r, [[-8, 170, 326], [-8, 20, 326]], 20, '#22292e');
  }
  stang(p, r, [[2, 150, 306], [2, 40, 306]], 7, R);
  wiel(p, r, 196, -8, 40, 40, { dik: 24 });
  wiel(p, r, 390, -6, 32, 32, { dik: 22 });
});
export const grasmaaier = () => (
  <Move kind="from" dx={-24}>
    {maaier()}
  </Move>
);

export const stofzuiger = teken('stofzuiger', (p) => {
  const r = kijk(470, 200, 360, { hoek: 28, neer: 15, ver: 1700 }, [6, 474, 420]);
  const R = '#cf3b2f';
  schaduwOnder(p, r, 130, 90, 170, 40);
  const [nx, ny] = r(404, 100, 0);
  p.grond(nx, ny, 76, 20, 0.36);
  // The body: a round hood on a dark base
  wiel(p, r, 60, 138, 42, 42, { dik: 22 });
  prisma(p, r, [[4, 22], [0, 56], [250, 56], [252, 24], [240, 16], [20, 16]], 22, 150, '#39434a');
  prisma(p, r, [[4, 54], ...hoekje([4, 90], [6, 150], [70, 154], 8), ...hoekje([110, 156], [216, 150], [250, 54], 12)], 26, 146, R);
  p.op(zij(r, 154, 25), () => p.p('M22 60Q32 16 76 14Q128 12 164 30Q104 24 72 34Q44 42 36 70Z', '#ffffff', { o: 0.38 }).p('M150 100V72Q170 74 188 100Z', '#2c353a', { o: 0.85 }));
  const [kx, ky] = r(92, 80, 158);
  p.p(blok(kx - 34, ky - 14, 68, 17, 8), p.lin(0, ky - 14, 0, ky + 3, [0, '#7d8a92'], [1, '#1b2125']));
  wiel(p, r, 60, 10, 42, 42, { dik: 22, band: 12, naaf: '#8d999f' });
  wiel(p, r, 226, 30, 17, 17, { dik: 14 });
  // The hose with its ribs, up to the handle
  const [ax, ay] = r(214, 84, 108);
  const [bx, by] = r(330, 90, 330);
  p.e(ax, ay, 24, 25, '#22292e').e(ax, ay, 16, 17, '#59656d');
  const slang = `M${ax} ${ay}C${ax + 86} ${ay - 34} ${ax - 14} ${by - 8} ${bx} ${by}`;
  p.l(slang, '#1b2125', 27).l(slang, '#59656d', 19, { t: 'translate(-2 -2)' }).l(slang, '#1b2125', 27, { dash: '3 7', cap: 'butt', o: 0.75 }).l(slang, '#aab5bc', 4, { t: 'translate(-6 -6)', o: 0.5 });
  stang(p, r, [[330, 90, 330], [404, 96, 40]], 17, '#cfd8dc');
  stang(p, r, [[322, 90, 342], [342, 92, 284]], 27, DONKER);
  stang(p, r, [[326, 92, 306], [296, 90, 268]], 12, DONKER);
  prisma(p, r, [[374, 6], [372, 16], [392, 40], [418, 40], [446, 18], [448, 6]], 28, 172, '#39434a');
  p.op(voor(r, 14, 449), () => p.p(blok(28, 4, 144, 8), '#cf3b2f'));
});

/** The high chair: beech wood, a white tray. */
export const kinderstoel = teken('kinderstoel', (p) => {
  const r = kijk(270, 250, 440, { hoek: 42, neer: 13, ver: 1700 }, [66, 416, 426]);
  const H = '#d39a5c';
  schaduwOnder(p, r, 135, 125, 170, 40);
  stang(p, r, [[10, 236, 0], [66, 194, 236]], 19, tint(H, -0.15));
  stang(p, r, [[262, 236, 0], [200, 194, 236]], 19, tint(H, -0.1));
  stang(p, r, [[10, 14, 0], [66, 56, 236]], 21, H);
  // The back, round at the top, and the seat
  p.op(voor(r, 420, 62), () => {
    p.p('M58 190V40Q60 4 125 4Q190 4 192 40V190Z', p.lin(0, 4, 0, 190, [0, tint(H, 0.35)], [1, tint(H, -0.1)]), { stroke: tint(H, -0.4), sw: 3 });
    p.p('M80 176V58Q84 30 125 30Q166 30 170 58V176Z', p.lin(0, 30, 0, 176, [0, '#cfe6f5'], [1, '#7fb0d0'])).l('M125 34V172', '#6b9dbd', 3, { o: 0.6 });
  });
  prisma(p, r, [[50, 226], [50, 244], [206, 244], [206, 226]], 48, 202, H);
  p.op(bovenop(r, 245), () => p.p(blok(66, 62, 130, 126, 16), '#a9cfe6'));
  for (const y of [196, 54]) stang(p, r, [[60, y, 316], [150, y, 316], [150, y, 246]], 15, H, 14);
  // The step for its feet
  prisma(p, r, [[196, 98], [196, 110], [268, 110], [268, 98]], 34, 216, H);
  stang(p, r, [[262, 14, 0], [200, 56, 236]], 22, H);
  // The tray
  prisma(p, r, [[132, 316], [128, 332], [272, 332], [268, 316]], 26, 224, '#e8edf0');
  p.op(bovenop(r, 333), () => p.p(blok(140, 38, 122, 174, 20), p.lin(140, 38, 262, 212, [0, '#ffffff'], [1, '#d3dce1']), { stroke: '#b9c5cc', sw: 3 }).e(206, 84, 32, 30, '#e8a51f').e(206, 84, 25, 23, '#fff3d0'));
  const [cx, cy] = r(216, 164, 334);
  p.p(`M${cx - 19} ${cy - 44}H${cx + 19}L${cx + 15} ${cy}Q${cx} ${cy + 8} ${cx - 15} ${cy}Z`, p.buis('#3f9a5c', cx - 19, 0, cx + 19, 0)).e(cx, cy - 44, 19, 7, '#8fd0a4');
});
