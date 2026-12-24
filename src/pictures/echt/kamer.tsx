import { Move } from '../kit';
import { doos } from './achterkant';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { at, blok, teken, tint, type Plane, type Teken } from './teken';

/** Furniture and carts from their front corner. */

const HOUT = '#c98d4e';
const vlak = (p: Teken, r: Plek, x: number, y: number, z: number, l: number, b: number, h: number, c: string) => doos(p, r, x, y, z, l, b, h, c, false);
/** A small wheel under a cart or a bed. */
function wieltje(p: Teken, r: Plek, x: number, y: number, s: number): void {
  p.op(zij(r, 2 * s, y + s * 0.7), () => p.e(x, s, s, s, '#14181b'));
  p.op(zij(r, 2 * s, y), () => {
    p.p(blok(x - s * 0.3, -s * 1.2, s * 0.6, s * 2, 2), '#7d8a92');
    p.e(x, s, s, s, p.rad(x - s * 0.3, s * 0.7, s * 1.4, s * 1.4, [0, '#59646b'], [1, '#14181b'])).e(x, s, s * 0.45, s * 0.45, '#dfe5e8').e(x, s, s * 0.16, s * 0.16, '#59646b');
  });
}

/** The bed in care: on wheels, the head end up, the blanket turned down. */
export const bed = teken('bed', (p) => {
  const [L, B] = [470, 210];
  const r = kijk(L, B, 250, { hoek: 26, neer: 18, ver: 1900 }, [10, 470, 426]);
  const [mx, my] = r(L / 2, B / 2, 0);
  p.grond(mx, my, 230, 46, 0.42);
  for (const x of [40, 420]) wieltje(p, r, x, B - 20, 20);
  // The head end stands behind, the frame
  vlak(p, r, 0, 0, 40, 16, B, 210, HOUT);
  vlak(p, r, 16, 6, 70, 440, B - 12, 22, '#7d8a92');
  vlak(p, r, 170, 4, 92, 290, B - 8, 40, '#eef2f4');
  // The raised part of the mattress, with the pillow on it
  const op = (y: number): Plane => (u, v) => r(30 + u * 0.86, y, 92 + (150 - u) * 0.62 + (40 - v));
  p.op(op(4), () => p.p('M0 0H168V40H0Z', p.lin(0, 0, 0, 40, [0, '#ffffff'], [1, '#c3ccd2'])));
  const lig: Plane = (u, v) => r(30 + u * 0.86, 4 + v * 2.02, 132 + (150 - u) * 0.62);
  p.op(lig, () => {
    p.p('M0 0H168V100H0Z', p.lin(0, 0, 168, 100, [0, '#f4f7f8'], [1, '#ffffff']));
    p.p('M14 14Q50 6 88 14Q96 50 88 86Q50 94 14 86Q6 50 14 14Z', p.rad(46, 40, 60, 60, [0, '#ffffff'], [0.7, '#d9eaf4'], [1, '#a9c4d4']), { stroke: '#a9c4d4', sw: 1.5 });
    p.l('M22 22Q34 50 24 78M78 22Q68 50 78 80', '#a9c4d4', 2.4, { o: 0.7 });
  });
  // The blanket hangs over the side, its sheet turned back
  const G = '#3f9a5c';
  p.op(bovenop(r, 137), () => {
    p.p(blok(200, -2, 262, B + 4, 6), p.lin(200, 0, 462, B, [0, tint(G, 0.15)], [1, tint(G, 0.45)]));
    p.l('M262 20Q300 60 290 120Q284 160 330 200M360 14Q386 80 372 130Q366 170 410 206', tint(G, -0.35), 4, { o: 0.4 });
    p.p(blok(178, -2, 44, B + 4, 6), p.lin(178, 0, 222, 0, [0, '#ffffff'], [1, '#d3dce1']));
  });
  p.op(zij(r, 137, -3), () => {
    p.p('M200 0H462V74Q440 82 418 75Q396 82 374 75Q352 82 330 75Q308 82 286 75Q264 82 242 75Q220 82 200 74Z', p.lin(0, 0, 0, 78, [0, tint(G, 0.2)], [0.5, G], [1, tint(G, -0.35)]));
    p.l('M250 8V72M306 8V72M362 8V72M418 8V72', tint(G, -0.45), 5, { o: 0.4 });
    p.p('M178 0H222V74Q200 80 178 74Z', p.lin(178, 0, 222, 0, [0, '#ffffff'], [1, '#c3ccd2']));
  });
  p.op(voor(r, 137, 463), () => p.p(blok(0, 0, B, 60, 3), p.lin(0, 0, B, 60, [0, tint(G, -0.1)], [1, tint(G, -0.45)])));
  vlak(p, r, 456, 0, 40, 16, B, 130, HOUT);
  // The rail on our side
  p.op(zij(r, 200, -8), () => p.l('M232 84V36H330V84M232 60H330M264 36V84M298 36V84', '#5f6b73', 9).l('M232 82V34H330V82M232 58H330', '#dfe6ea', 4));
  for (const x of [40, 420]) wieltje(p, r, x, 4, 20);
});

/** The office: a desk with a screen on it, and the chair. */
export const kantoor = teken('kantoor', (p) => {
  const r = kijk(470, 260, 330, { hoek: 28, neer: 16, ver: 1800 }, [8, 472, 430]);
  const [mx, my] = r(250, 130, 0);
  p.grond(mx, my + 8, 220, 50, 0.4);
  // Desk: the far legs, the drawers, the top
  vlak(p, r, 30, 210, 0, 18, 30, 172, tint(HOUT, -0.2));
  vlak(p, r, 330, 100, 0, 128, 150, 172, HOUT);
  p.op(voor(r, 172, 459), () => {
    for (const y of [10, 62, 114]) p.p(blok(110, y, 130, 46, 3), 'none', { stroke: tint(HOUT, -0.55), sw: 2.5 }).p(blok(158, y + 18, 34, 8, 3), '#cfd8dc');
  });
  vlak(p, r, 14, 90, 172, 452, 166, 16, tint(HOUT, 0.1));
  // The screen, the keyboard, a mug and paper
  p.op(bovenop(r, 189), () => {
    p.e(250, 196, 48, 22, '#39434a').p(blok(168, 108, 150, 40, 5), '#2c353a').p(blok(336, 116, 24, 28, 9), '#2c353a');
    for (let y = 114; y < 144; y += 10) p.l(`M176 ${y}H310`, '#7d8a92', 5, { dash: '7 4', cap: 'butt' });
    p.p(blok(54, 110, 70, 90, 2), '#ffffff', { t: 'rotate(8 90 150)' }).l('M66 132H112M66 146H112M66 160H98', '#8d989f', 4, { t: 'rotate(8 90 150)' });
  });
  p.op(zij(r, 340, 196), () => {
    p.p(blok(238, 110, 24, 44, 2), '#4c575e');
    p.p(blok(130, 0, 240, 130, 9), p.lin(130, 0, 370, 130, [0, '#4c575e'], [1, '#161b1e']));
    p.p(blok(139, 9, 222, 106, 3), p.lin(139, 0, 361, 115, [0, '#7cc4ee'], [1, '#1f6ea8'])).p('M139 9H250L190 115H139Z', '#ffffff', { o: 0.16 });
    p.p(blok(154, 22, 84, 80, 3), '#ffffff', { o: 0.92 }).l('M164 36H226M164 50H226M164 64H210M164 78H222', '#8fa3b0', 5).p(blok(252, 22, 94, 36, 3), '#ffffff', { o: 0.85 });
    for (const [x, h] of [
      [262, 14],
      [284, 24],
      [306, 18],
      [328, 32],
    ])
      p.p(blok(x - 5, 102 - h, 14, h), '#ffffff', { o: 0.9 });
  });
  p.op(voor(r, 340, 366), () => p.p(blok(196, 0, 14, 130, 3), '#12171a'));
  const [cx, cy] = r(410, 130, 188);
  p.p(blok(cx - 15, cy - 34, 30, 36, 5), p.buis('#d5382c', cx - 15, 0, cx + 15, 0)).e(cx, cy - 34, 15, 5, '#5e2f12').l(`M${cx + 15} ${cy - 26}q14 2 11 14q-3 8 -11 6`, '#b3261f', 5);
  // The chair in front of it
  const [sx, sy] = r(150, 6, 0);
  const B = '#2f5f9a';
  for (const [dx, dy] of [
    [-52, 6],
    [52, 0],
    [-26, -14],
    [30, -16],
    [4, 16],
  ])
    p.l(`M${sx} ${sy - 26}L${sx + dx} ${sy + dy - 12}`, '#2c353a', 10).e(sx + dx, sy + dy - 4, 9, 9, '#14181b');
  p.l(`M${sx} ${sy - 30}V${sy - 92}`, '#8d989f', 13);
  p.p(`M${sx - 62} ${sy - 118}Q${sx} ${sy - 138} ${sx + 58} ${sy - 122}Q${sx + 72} ${sy - 98} ${sx + 54} ${sy - 86}Q${sx} ${sy - 70} ${sx - 58} ${sy - 84}Q${sx - 74} ${sy - 98} ${sx - 62} ${sy - 118}Z`, p.lin(0, sy - 130, 0, sy - 76, [0, tint(B, 0.3)], [0.5, B], [1, tint(B, -0.45)]));
  p.l(`M${sx - 40} ${sy - 110}L${sx - 52} ${sy - 150}`, '#2c353a', 11);
  p.p(`M${sx - 84} ${sy - 236}Q${sx - 46} ${sy - 252} ${sx - 14} ${sy - 238}Q${sx - 4} ${sy - 196} ${sx - 14} ${sy - 148}Q${sx - 48} ${sy - 134} ${sx - 78} ${sy - 146}Q${sx - 94} ${sy - 192} ${sx - 84} ${sy - 236}Z`, p.lin(sx - 88, 0, sx - 6, 0, [0, tint(B, -0.1)], [0.3, tint(B, 0.35)], [1, tint(B, -0.45)]));
});

const karR = kijk(440, 230, 330, { hoek: 32, neer: 16, ver: 1800 }, [8, 472, 426]);
const karArt = teken('kar', (p) => {
  const r = karR;
  const [mx, my] = r(210, 115, 0);
  p.grond(mx, my + 4, 200, 46, 0.42);
  for (const x of [50, 370]) wieltje(p, r, x, 200, 26);
  vlak(p, r, 4, 0, 60, 410, 230, 18, '#2f78b4');
  p.op(bovenop(r, 79), () => p.p(blok(14, 10, 390, 210, 6), '#3f4a51'));
  // The handle at the end of the platform, behind the boxes
  doos(p, r, 30, 40, 80, 170, 150, 150);
  doos(p, r, 60, 60, 230, 120, 110, 84, '#c99258');
  doos(p, r, 222, 50, 80, 120, 130, 100, '#dcae78');
  for (const y of [28, 202]) p.l(`M${at(r(398, y, 78))}L${at(r(402, y, 270))}`, '#4c575e', 14).l(`M${at(r(397, y, 78))}L${at(r(401, y, 270))}`, '#aab5bc', 5);
  p.l(`M${at(r(402, 28, 270))}L${at(r(424, 28, 300))}L${at(r(424, 202, 300))}L${at(r(402, 202, 270))}`, '#4c575e', 14).l(`M${at(r(424, 44, 300))}L${at(r(424, 186, 300))}`, '#f0791e', 19).l(`M${at(r(424, 50, 304))}L${at(r(424, 180, 304))}`, '#ffc48a', 5, { o: 0.8 });
  for (const x of [50, 370]) wieltje(p, r, x, 14, 26);
});
export const kar = () => (
  <Move kind="from" dx={36} dy={5} once>
    {karArt()}
  </Move>
);
