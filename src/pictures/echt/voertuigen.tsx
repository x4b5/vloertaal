import type { JSX } from 'react';
import { Move } from '../kit';
import { at, blok, plane, rond, teken, tint, vak, type Teken } from './teken';

/**
 * Vehicles in "Echt licht". `Auto` and `Bus` are blocks for other pictures too (a car on the lift, a van
 * being loaded): they face right, in the 120 box, with the wheels on y 104 and the middle at x 60.
 */

const GLAS = '#54798c';

/** It comes driving in on the intro card (docs/tekenstijl.md, "Beweging"). */
const rijdt = (art: () => JSX.Element, kind: 'from' | 'slow', dx: number, dy = 0) => () => (
  <Move kind={kind} dx={dx} dy={dy} once>
    {art()}
  </Move>
);

/** A wheel seen from the side: tyre, rim with spokes, hub. */
function wiel(p: Teken, x: number, y: number, r: number, spaken = 5): void {
  p.e(x, y, r, r, p.rad(x - r * 0.2, y - r * 0.3, r * 1.3, r * 1.3, [0, '#4a5259'], [0.7, '#23292e'], [1, '#101316']));
  p.e(x, y, r * 0.66, r * 0.66, '#0f1214');
  p.e(x, y, r * 0.62, r * 0.62, p.lin(x - r * 0.4, y - r * 0.5, x + r * 0.4, y + r * 0.5, [0, '#f1f4f5'], [0.5, '#b4bec4'], [1, '#76828a']));
  for (let i = 0; i < spaken; i++)
    p.p(`M${x - r * 0.13} ${y - r * 0.2}L${x - r * 0.2} ${y - r * 0.54}Q${x} ${y - r * 0.62} ${x + r * 0.2} ${y - r * 0.54}L${x + r * 0.13} ${y - r * 0.2}Z`, '#2a3137', {
      t: `rotate(${(360 / spaken) * (i + 0.5)} ${x} ${y})`,
      o: 0.85,
    });
  p.e(x, y, r * 0.15, r * 0.15, '#dfe5e8').e(x, y, r * 0.08, r * 0.08, '#6a757c');
}
const glas = (p: Teken, d: string, y0: number, y1: number): void => {
  p.p(d, p.lin(0, y0, 0, y1, [0, '#d3e8f1'], [0.5, '#86adbf'], [0.52, '#6c97ab'], [1, GLAS]));
};
const kast = (p: Teken, kleur: string, y0: number, y1: number): string => p.lin(0, y0, 0, y1, [0, tint(kleur, 0.35)], [0.3, kleur], [0.62, tint(kleur, -0.08)], [1, tint(kleur, -0.45)]);

/** A hatchback from the side. */
function auto(p: Teken, kleur: string): void {
  p.p('M40 372H444V392H40Z', '#14181b');
  const d = 'M30 382C22 372 20 346 22 326C22 306 26 286 40 276C64 268 92 236 116 220C134 210 172 206 206 206C244 206 262 212 282 228L326 262C366 264 408 272 434 286C450 296 456 318 456 344C456 366 454 380 446 382Z';
  p.v(d, kast(p, kleur, 206, 386), () => {
    p.p('M20 292C120 276 340 274 460 300V312C340 288 120 290 20 306Z', tint(kleur, 0.45), { o: 0.55 });
    p.p('M20 352H460V390H20Z', tint(kleur, -0.55), { o: 0.5 });
    p.l('M196 212V366M196 366H318C330 350 330 300 316 264M98 262C92 300 96 330 124 338', tint(kleur, -0.55), 2.4);
    p.l('M196 352H318', tint(kleur, -0.55), 2, { o: 0.6 });
  });
  p.p('M78 268C98 244 118 226 134 220C152 214 180 213 206 213C238 213 256 218 272 232L312 266Z', '#1b2227');
  glas(p, 'M90 262C106 244 120 232 134 227C150 221 174 220 190 220V262Z', 220, 264);
  glas(p, 'M204 220C232 219 250 223 264 234L298 262H204Z', 220, 264);
  p.p('M290 250Q306 244 312 256L313 268H292Z', tint(kleur, -0.18)).p('M291 264H313V269H291Z', '#14181b');
  p.p(blok(206, 288, 26, 7, 3), tint(kleur, -0.35)).p(blok(104, 288, 22, 7, 3), tint(kleur, -0.35));
  p.p('M404 292C424 292 440 298 446 310L418 314C408 310 404 302 404 292Z', p.lin(404, 290, 446, 314, [0, '#ffffff'], [1, '#b9cad3']), { stroke: '#4a555c', sw: 2 });
  p.p('M24 300C36 296 44 300 46 308L44 328L22 330Z', p.lin(22, 0, 46, 0, [0, '#d5312a'], [1, '#8e1712']));
  for (const x of [118, 364]) {
    p.p(`M${x - 48} 386C${x - 50} 318 ${x + 50} 318 ${x + 48} 386Z`, '#101316');
    wiel(p, x, 378, 38);
  }
}

export interface BusKleuren {
  /** Windows along the side (a minibus) instead of a closed cargo box. */
  ramen?: boolean;
  /** What is painted on the side. */
  op?: (p: Teken) => void;
  /** What stands on the roof. */
  dak?: (p: Teken) => void;
}
/** A van from the side. */
function busje(p: Teken, kleur: string, { ramen, op, dak }: BusKleuren = {}): void {
  dak?.(p);
  p.p('M40 372H444V394H40Z', '#14181b');
  const d = 'M22 386V172C22 152 32 142 52 142H280C302 142 314 148 326 166L364 240C396 246 424 258 440 276C452 290 456 314 456 342C456 370 452 386 442 386Z';
  p.v(d, kast(p, kleur, 142, 390), () => {
    p.p('M20 142H330V150H20Z', '#ffffff', { o: 0.35 });
    op?.(p);
    p.p('M20 354H460V390H20Z', '#1c2328', { o: 0.75 });
    p.l('M246 150V354M136 150V354M246 354H350C360 330 356 280 344 244', tint(kleur, -0.5), 2.2, { o: 0.8 });
    p.l('M30 262H244', tint(kleur, -0.4), 2, { o: 0.5 });
  });
  if (ramen)
    for (const [x, w] of [
      [36, 90],
      [146, 90],
    ]) {
      p.p(blok(x, 164, w, 74, 8), '#1b2227');
      glas(p, blok(x + 5, 169, w - 10, 64, 6), 168, 234);
    }
  p.p('M256 164H304C312 166 316 170 320 178L352 244H256Z', '#1b2227');
  glas(p, 'M262 170H292V238H262Z', 168, 240);
  glas(p, 'M300 170C308 172 311 176 314 182L342 238H300Z', 168, 240);
  p.p(blok(292, 208, 18, 36, 6), '#20272c');
  p.p(blok(258, 262, 26, 7, 3), '#2a3137').p(blok(216, 262, 24, 7, 3), '#2a3137');
  p.p('M410 278C428 280 442 288 448 302L420 310C412 302 410 290 410 278Z', p.lin(410, 278, 448, 310, [0, '#ffffff'], [1, '#b9cad3']), { stroke: '#4a555c', sw: 2 });
  p.p(blok(20, 262, 11, 58, 4), p.lin(20, 0, 31, 0, [0, '#e0453c'], [1, '#96201a']));
  for (const x of [108, 372]) {
    p.p(`M${x - 48} 388C${x - 50} 318 ${x + 50} 318 ${x + 48} 388Z`, '#101316');
    wiel(p, x, 378, 38);
  }
}

const autos: Record<string, () => JSX.Element> = {};
/** A car in this colour; (x, y) is the ground under its middle, `s` its scale (1 = 109 wide). */
export function Auto({ kleur = '#2f78b4', x = 60, y = 104, s = 1 }: { kleur?: string; x?: number; y?: number; s?: number }) {
  autos[kleur] ??= teken(`auto${kleur.slice(1)}`, (p) => auto(p, kleur));
  return <g transform={`translate(${x - 60 * s} ${y - 104 * s}) scale(${s})`}>{autos[kleur]()}</g>;
}
const bussen: Record<string, () => JSX.Element> = {};
/** A van in this colour, placed as `Auto`. */
export function Bus({ kleur = '#eef2f4', ramen = false, x = 60, y = 104, s = 1 }: { kleur?: string; ramen?: boolean; x?: number; y?: number; s?: number }) {
  const key = `${kleur}${ramen}`;
  bussen[key] ??= teken(`bus${kleur.slice(1)}${ramen ? 'r' : ''}`, (p) => busje(p, kleur, { ramen }));
  return <g transform={`translate(${x - 60 * s} ${y - 104 * s}) scale(${s})`}>{bussen[key]()}</g>;
}

const zwaailicht = (p: Teken, x: number, y: number, w: number): void => {
  p.gloed(x + w / 2, y + 4, w * 0.9, 34, '#49a8ff', 0.5);
  p.p(blok(x, y, w, 16, 6), p.lin(0, y, 0, y + 16, [0, '#a6d8ff'], [0.4, '#2d86ea'], [1, '#0f4596']));
  p.p(blok(x - 4, y + 14, w + 8, 7, 2), '#22292e');
};

/** The police car: white with the blue and red slanted stripes. */
const politieauto = teken('politie', (p) => {
  p.grond(240, 414, 222, 15);
  zwaailicht(p, 166, 186, 74);
  auto(p, '#eef1f3');
  p.in('M22 316C160 306 330 306 456 322V350H22Z', () => {
    for (let x = -20; x < 480; x += 44) {
      p.p(`M${x} 352L${x + 30} 300H${x + 48}L${x + 18} 352Z`, '#1f56a8').p(`M${x + 20} 352L${x + 50} 300H${x + 60}L${x + 30} 352Z`, '#d8352b');
    }
    for (const x of [118, 364]) p.e(x, 378, 50, 50, '#101316');
  });
  p.text(298, 299, 20, 'POLITIE', '#1f56a8');
  for (const x of [118, 364]) wiel(p, x, 378, 38);
});
export const politie = rijdt(politieauto, 'from', -40);

/** The Dutch ambulance: yellow, with the blue and red stripes and the star. */
const ziekenauto = teken('ambulance', (p) => {
  p.grond(240, 414, 222, 15);
  busje(p, '#f5c518', {
    dak: (q) => {
      zwaailicht(q, 244, 124, 60);
      zwaailicht(q, 40, 124, 44);
    },
    op: (q) => {
      for (let x = -30; x < 480; x += 52) q.p(`M${x} 352L${x + 34} 290H${x + 56}L${x + 22} 352Z`, '#1f56a8').p(`M${x + 24} 352L${x + 58} 290H${x + 70}L${x + 36} 352Z`, '#d8352b');
    },
  });
  // The star of life
  for (const a of [0, 60, 120]) p.p(blok(82, 172, 20, 76, 2), '#1f56a8', { t: `rotate(${a} 92 210)` });
  p.l('M92 186V234M92 194C82 198 102 206 92 210C82 214 102 222 92 226', '#ffffff', 4);
  p.text(190, 254, 19, 'AMBULANCE', '#1f56a8', {}, 'middle', 100);
});
export const ambulance = rijdt(ziekenauto, 'from', -40);
const minibus = teken('minibus', (p) => {
  p.grond(240, 414, 222, 15);
  busje(p, '#2a8fd0', { ramen: true });
});
export const personenbusje = rijdt(minibus, 'from', -40);
const bestel = teken('bestelbus', (p) => {
  p.grond(240, 414, 222, 15);
  busje(p, '#eef2f4', { op: (q) => q.p('M20 210H470V226H20Z', '#f2781c') });
});
export const bestelbus = rijdt(bestel, 'from', -40);

/** A truck with a closed box, from the side; `op` is what is on the box. */
function vrachtauto(p: Teken, cabine: string, op?: (p: Teken) => void): void {
  p.p('M22 340H440V368H22Z', p.lin(0, 340, 0, 368, [0, '#3f484f'], [1, '#15191c']));
  p.v(blok(14, 92, 300, 250, 6), p.lin(0, 92, 0, 342, [0, '#ffffff'], [0.2, '#edf1f3'], [0.75, '#d5dce0'], [1, '#aab4ba']), () => {
    for (let x = 60; x < 310; x += 50) p.l(`M${x} 100V336`, '#b4bec4', 2, { o: 0.7 });
    p.p('M280 92H316V342H280Z', p.lin(280, 0, 316, 0, [0, '#5b666e', 0], [1, '#5b666e', 0.35]));
    op?.(p);
  });
  p.p(blok(14, 92, 300, 9, 4), '#8d989f').p(blok(14, 334, 300, 9, 2), '#8d989f');
  // The cab
  const d = 'M326 372V136C326 124 332 118 344 116C376 112 408 116 424 128C434 138 438 160 442 206L452 262C456 300 456 340 452 372Z';
  p.v(d, kast(p, cabine, 112, 376), () => {
    p.l('M334 150V336M334 336H396C410 330 412 280 408 222', tint(cabine, -0.5), 2.4);
    p.p('M326 316H460V380H326Z', '#1c2328', { o: 0.75 });
  });
  p.p('M342 158H414L428 236H342Z', '#1b2227');
  glas(p, 'M348 164H388V230H348Z', 160, 232);
  glas(p, 'M396 164H410L421 230H396Z', 160, 232);
  p.p('M424 154L434 158L446 236L436 238Z', '#9fc4d4');
  p.l('M414 150C428 146 438 150 440 160', '#1b2227', 5).p(blok(432, 160, 15, 44, 6), '#20272c');
  p.p(blok(350, 254, 28, 8, 3), '#22292e');
  p.p('M434 306H454V328H430Z', p.lin(430, 306, 454, 328, [0, '#ffffff'], [1, '#c5d4db']), { stroke: '#4a555c', sw: 2 });
  p.p(blok(18, 344, 22, 14, 3), '#c8342b');
  for (const x of [78, 160, 386]) {
    p.p(`M${x - 44} 372C${x - 46} 318 ${x + 46} 318 ${x + 44} 372Z`, '#101316');
    wiel(p, x, 376, 40, 8);
  }
  p.p(blok(214, 346, 96, 40, 4), p.lin(0, 346, 0, 386, [0, '#aab4bb'], [1, '#5b666e']));
}
const vracht = teken('vrachtwagen', (p) => {
  p.grond(238, 414, 226, 16);
  vrachtauto(p, '#d0352b', (q) => {
    q.p('M14 214H314V232H14Z', '#2f78b4').p('M14 236H314V242H14Z', '#d0352b');
  });
});
export const vrachtwagen = rijdt(vracht, 'slow', -44);
const vlok = (p: Teken, x: number, y: number, r: number): void => {
  for (let a = 0; a < 180; a += 60)
    p.l(`M${x} ${y - r}V${y + r}M${x - r * 0.3} ${y - r * 0.85}L${x} ${y - r * 0.55}L${x + r * 0.3} ${y - r * 0.85}M${x - r * 0.3} ${y + r * 0.85}L${x} ${y + r * 0.55}L${x + r * 0.3} ${y + r * 0.85}`, '#2a8fd0', 8, {
      t: `rotate(${a} ${x} ${y})`,
    });
};
export const koelwagen = teken('koelwagen', (p) => {
  p.grond(238, 414, 226, 16);
  p.p(blok(262, 62, 74, 44, 8), p.lin(0, 62, 0, 106, [0, '#f5f7f8'], [1, '#9aa5ac'])).l('M274 78H324M274 88H324', '#66727a', 4);
  vrachtauto(p, '#2f78b4', (q) => vlok(q, 162, 214, 62));
});

const spoor = teken('spoor', (p) => {
  // Sleepers and rails
  for (let i = 0; i < 7; i++) {
    const k = i / 7;
    p.p(`M${10 + k * 250} ${346 + k * 44}L${90 + k * 330} ${336 + k * 40}L${98 + k * 336} ${343 + k * 42}L${14 + k * 256} ${354 + k * 46}Z`, '#6d5a49');
  }
  p.l('M6 348L330 412M96 336L464 390', '#4c565d', 9).l('M6 345L330 409M96 333L464 387', '#c4cdd2', 3);
});
/** The yellow and blue train, coming at us along the platform side. */
const treinstel = teken('trein', (p) => {
  const kant = plane([20, 178], [292, 92], [292, 384], [20, 338]);
  const kop = plane([292, 92], [440, 112], [440, 376], [292, 384]);
  p.p(vak(kant, 0, 0.9, 1, 1.02), '#15191c').p(vak(kop, 0.04, 0.94, 0.96, 1.05), '#15191c');
  p.p(vak(kant, 0, 0, 1, 0.92), p.lin(0, 100, 0, 380, [0, '#ffe07a'], [0.25, '#f8c51c'], [1, '#c48c08']));
  p.p(vak(kant, 0, 0, 1, 0.05), '#8d979d');
  p.p(vak(kant, 0, 0.2, 1, 0.52), '#16202b');
  p.p(vak(kant, 0, 0.6, 1, 0.88), p.lin(0, 260, 0, 380, [0, '#2459a6'], [1, '#12305f']));
  for (const [a, b] of [
    [0.02, 0.17],
    [0.19, 0.31],
    [0.44, 0.58],
    [0.6, 0.74],
    [0.88, 0.97],
  ])
    glas(p, vak(kant, a, 0.24, b, 0.48, 0.008, 0.02), 130, 260);
  for (const [a, b] of [
    [0.325, 0.425],
    [0.755, 0.865],
  ]) {
    p.p(vak(kant, a, 0.12, b, 0.9, 0.004, 0.01), '#f8f3e4');
    const m = (a + b) / 2;
    for (const [c, d] of [
      [a + 0.008, m - 0.004],
      [m + 0.004, b - 0.008],
    ])
      glas(p, vak(kant, c, 0.2, d, 0.58, 0.004, 0.01), 130, 280);
    p.p(vak(kant, m - 0.002, 0.12, m + 0.002, 0.9), '#59656d');
  }
  // The front
  const front = vak(kop, 0, 0, 1, 0.97, 0.12, 0.09);
  p.p(front, p.lin(292, 0, 440, 0, [0, '#ffd53e'], [0.6, '#f6bd12'], [1, '#c98f07']));
  p.p(vak(kop, 0.08, 0.16, 0.92, 0.55, 0.08, 0.05), '#11171b');
  glas(p, vak(kop, 0.11, 0.18, 0.89, 0.53, 0.07, 0.04), 140, 240);
  p.p(vak(kop, 0.12, 0.19, 0.34, 0.52, 0.04, 0.03), '#ffffff', { o: 0.22 });
  p.p(rond(kop, 0.66, 0.36, 0.07, 0.04), '#22313b', { o: 0.7 }).p(vak(kop, 0.54, 0.41, 0.8, 0.53, 0.06, 0.04), '#22313b', { o: 0.7 });
  p.p(vak(kop, 0.2, 0.065, 0.8, 0.13, 0.02, 0.01), '#12171b');
  const [x0, y0] = kop(0.24, 0.115);
  const [x1, y1] = kop(0.76, 0.115);
  p.text(0, 0, 14, 'Utrecht', '#ffb52e', { t: `translate(${x0} ${y0}) rotate(${(Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI})` }, 'start', x1 - x0);
  for (const u of [0.17, 0.83]) {
    p.p(vak(kop, u - 0.1, 0.64, u + 0.1, 0.72, 0.04, 0.02), '#1b2227');
    p.p(rond(kop, u - 0.035, 0.68, 0.042, 0.028), '#fff8d8').p(rond(kop, u + 0.05, 0.68, 0.028, 0.019), '#d8352b');
  }
  p.p(vak(kop, 0.02, 0.8, 0.98, 0.95, 0.05, 0.03), '#2a3238').p(vak(kop, 0.38, 0.82, 0.62, 0.93, 0.03, 0.02), '#0e1113');
});
export const trein = () => (
  <g>
    {spoor()}
    <Move kind="slow" dx={-44} dy={-9} once>
      {treinstel()}
    </Move>
  </g>
);

/** The city bus, line 12 to the station; its doors are on the right, as here. */
const stadsbus = teken('stadsbus', (p) => {
  p.grond(256, 398, 222, 26, 0.45);

  p.g('translate(480 0) scale(-1 1)', () => {
    const S = plane([176, 96], [446, 150], [446, 340], [176, 394]);
    const F = plane([42, 124], [176, 96], [176, 394], [42, 364]);
    // underside
    p.p(`M${at(S(0, 0.93))}L${at(S(1, 0.93))}L${at(S(1, 1.02))}L${at(S(0, 1.0))}Z`, '#15191d');
    // side
    p.p(vak(S, 0, 0, 1, 0.95, 0.012, 0.03), p.lin(0, 96, 0, 390, [0, '#e2584a'], [0.12, '#cd3e31'], [0.6, '#b93226'], [1, '#8c2219']));
    p.p(vak(S, 0, 0, 1, 0.05), p.lin(176, 0, 446, 0, [0, '#f08a7c'], [1, '#d25a4c']));
    // window band
    p.p(vak(S, 0.015, 0.13, 0.985, 0.52, 0.01, 0.02), '#1b2329');
    const gl = (d: string) => p.p(d, p.lin(180, 110, 300, 330, [0, '#a9cddd'], [0.45, '#5f8ba2'], [0.46, '#4b768d'], [1, '#2f5468']));
    for (const [a, b] of [
      [0.155, 0.31],
      [0.325, 0.48],
      [0.655, 0.81],
      [0.825, 0.965],
    ]) {
      gl(vak(S, a, 0.165, b, 0.5, 0.008, 0.02));
      p.p(vak(S, a, 0.165, b, 0.24), '#d4ecf5', { o: 0.25 });
    }
    // heads inside
    for (const u of [0.2, 0.265, 0.4, 0.7, 0.76, 0.88]) {
      p.p(rond(S, u, 0.4, 0.02, 0.05), '#22313b', { o: 0.75 }).p(vak(S, u - 0.03, 0.45, u + 0.03, 0.5, 0.01, 0.02), '#22313b', { o: 0.75 });
    }
    // doors
    for (const [a, b] of [
      [0.03, 0.145],
      [0.495, 0.64],
    ]) {
      p.p(vak(S, a, 0.13, b, 0.93, 0.005, 0.01), '#20282e');
      const m = (a + b) / 2;
      for (const [c, d] of [
        [a + 0.008, m - 0.004],
        [m + 0.004, b - 0.008],
      ]) {
        gl(vak(S, c, 0.17, d, 0.86, 0.005, 0.012));
        p.l(`M${at(S(d - 0.008, 0.5))}L${at(S(d - 0.008, 0.66))}`, '#e8b72c', 2.4);
      }
    }
    // stripe
    for (const [a, b] of [
      [0.147, 0.493],
      [0.642, 0.99],
    ])
      p.p(vak(S, a, 0.57, b, 0.6), '#f3ece2');
    p.l(`M${at(S(0.16, 0.72))}L${at(S(0.49, 0.72))}M${at(S(0.66, 0.72))}L${at(S(0.98, 0.72))}`, '#7f1d15', 1.6);
    // wheels
    for (const u of [0.25, 0.8]) {
      const ru = 0.066,
        rv = 0.135,
        cv = 0.9;
      p.p(rond(S, u, cv, ru * 1.22, rv * 1.2, 30, Math.PI, 2 * Math.PI), '#14181b');
      p.p(rond(S, u, cv, ru, rv), p.lin(0, 320, 0, 410, [0, '#3a4147'], [1, '#14171a']));
      p.p(rond(S, u, cv, ru * 0.62, rv * 0.62), '#8d979e').p(rond(S, u, cv, ru * 0.52, rv * 0.52), p.lin(0, 340, 0, 390, [0, '#dfe5e8'], [1, '#8c969d']));
      p.p(rond(S, u, cv, ru * 0.2, rv * 0.2), '#4d565d');
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        p.p(rond(S, u + ru * 0.36 * Math.cos(a), cv + rv * 0.36 * Math.sin(a), ru * 0.055, rv * 0.055, 8), '#4d565d');
      }
    }
    // front
    p.p(vak(F, 0, 0, 1, 0.96, 0.07, 0.035), p.lin(42, 0, 176, 0, [0, '#a82c22'], [0.25, '#d64a3c'], [1, '#d94d3f']));
    p.p(vak(F, 0.05, 0.135, 0.95, 0.6, 0.06, 0.03), '#182026');
    p.p(vak(F, 0.08, 0.15, 0.92, 0.585, 0.05, 0.025), p.lin(50, 130, 170, 290, [0, '#cfe6ef'], [0.42, '#8db4c6'], [0.43, '#6d99ae'], [1, '#38596a']));
    // driver & wheel behind glass
    p.in(vak(F, 0.08, 0.15, 0.92, 0.585, 0.05, 0.025), () => {
      p.p(rond(F, 0.33, 0.345, 0.075, 0.042), '#2b3a44', { o: 0.8 }).p(vak(F, 0.16, 0.395, 0.48, 0.6, 0.08, 0.04), '#2b3a44', { o: 0.8 });
      p.p(`M${at(F(0.1, 0.15))}L${at(F(0.36, 0.15))}L${at(F(0.14, 0.58))}L${at(F(0.08, 0.58))}Z`, '#fff', { o: 0.28 });
    });
    p.l(`M${at(F(0.2, 0.58))}L${at(F(0.46, 0.33))}M${at(F(0.55, 0.585))}L${at(F(0.82, 0.36))}`, '#10151a', 2.6);
    // destination sign
    p.p(vak(F, 0.1, 0.035, 0.9, 0.12, 0.03, 0.015), '#12171b');
    const a = '#ffb52e';
    const [bx, by] = F(0.9, 0.08);
    const [cx, cy] = F(0.1, 0.08);
    p.g(`matrix(${(cx - bx) / 100} ${(cy - by) / 100} 0 1 ${bx} ${by})`, () => p.text(4, 7, 19, '12', a, {}, 'start').text(34, 6, 16, 'Station', a, {}, 'start', 62));
    // lower front
    p.p(vak(F, 0, 0.84, 1, 0.965, 0.05, 0.03), '#2a3137');
    p.p(vak(F, 0.3, 0.66, 0.7, 0.69, 0.02, 0.01), '#f3ece2', { o: 0.0 });
    for (const [u, v] of [
      [0.05, 0.3],
      [0.7, 0.95],
    ]) {
      p.p(vak(F, u, 0.7, v, 0.8, 0.05, 0.03), '#20272c')
        .p(rond(F, (u + v) / 2 - 0.045, 0.75, 0.06, 0.034), '#fdf6d8')
        .p(rond(F, (u + v) / 2 + 0.07, 0.75, 0.036, 0.024), '#f0a33a');
    }
    p.p(vak(F, 0.36, 0.865, 0.64, 0.925, 0.02, 0.01), '#f2c62f');
    // mirrors
    p.l(`M${at(F(1, 0.1))}C190 104 200 112 200 124`, '#1a2025', 5).p('M192 122Q206 118 208 128V160Q207 168 198 168Q190 168 190 160Z', '#1f262b');
    p.l(`M${at(F(0.02, 0.1))}C34 130 28 136 28 146`, '#1a2025', 4.4).p('M20 144Q32 140 35 148V178Q34 184 27 184Q19 184 19 178Z', '#1f262b');
    // roof unit
    p.p(`M${at(S(0.3, 0))}L${at(S(0.34, -0.05))}L${at(S(0.78, -0.05))}L${at(S(0.82, 0))}Z`, '#d9dee1').p(`M${at(S(0.3, 0))}L${at(S(0.315, -0.02))}L${at(S(0.808, -0.02))}L${at(S(0.82, 0))}Z`, '#a9b1b7');
  });
});
export const bus = rijdt(stadsbus, 'from', -40, -8);
