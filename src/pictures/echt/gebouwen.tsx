import type { JSX } from 'react';
import { prisma, vel, type Punt } from './bouw';
import { kijk, voor, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** Buildings that come back in many pictures: the flats, the shop, the clinic, the loading hall, the open house. */

const raam = (p: Teken, x: number, y: number, w: number, h: number, n = 2) => {
  p.p(blok(x - 4, y - 4, w + 8, h + 8, 1), '#f3f5f6').p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#cfe9f6'], [0.5, '#7fb4cf'], [1, '#3e6e88'])).p(`M${x} ${y + h}V${y + h * 0.4}L${x + w * 0.6} ${y}H${x + w * 0.9}L${x} ${y + h}Z`, '#ffffff', { o: 0.3 });
  for (let i = 1; i < n; i++) p.l(`M${x + (w * i) / n} ${y}V${y + h}`, '#f3f5f6', 4);
};
/** The walls and the flat roof of a block. */
function muren(p: Teken, r: Plek, l: number, b: number, h: number, kleur: string, dak = '#8a969e'): void {
  const [a, c] = [r(0, 0, h), r(0, 0, 0)];
  const vlak = (q: Punt[], fill: string) => vel(p, r, q, fill);
  vlak([[0, 0, h], [l, 0, h], [l, b, h], [0, b, h]], dak);
  vlak([[l, 0, 0], [l, b, 0], [l, b, h], [l, 0, h]], p.lin(...r(l, 0, h), ...r(l, b, 0), [0, tint(kleur, -0.3)], [1, tint(kleur, -0.5)]));
  vlak([[0, 0, 0], [l, 0, 0], [l, 0, h], [0, 0, h]], p.lin(a[0], a[1], c[0], c[1], [0, tint(kleur, 0.2)], [0.6, kleur], [1, tint(kleur, -0.16)]));
}
const voet = (p: Teken, r: Plek, l: number, b: number) => { const [x, y] = r(l / 2, b / 2, 0); p.grond(x, y + 6, l * 0.52, b * 0.22, 0.4); };

/** The flats: four floors with balconies, the front door below. */
const flatgebouw = (id: string, thuis: boolean) => teken(id, (p) => {
  const [l, b, h] = [250, 150, 420];
  const r = kijk(l, b, h, { hoek: 30, neer: 10, ver: 1900 }, [80, 400, 440]);
  voet(p, r, l, b);
  muren(p, r, l, b, h, '#d8a878', '#a8b2b9');
  p.op(zij(r, h, 0), () => {
    for (let y = 16; y < h; y += 13) p.l(`M0 ${y}H${l}`, '#a4754a', 1, { o: 0.35 });
    p.p(blok(0, 0, l, 10), '#59646c');
    for (const y of [32, 132, 232]) for (const x of [22, 140]) { raam(p, x, y, 88, 58, 3); if (thuis && x === 22 && y === 132) p.p(blok(x, y, 88, 58), p.lin(x, y, x, y + 58, [0, '#fff6cf'], [1, '#ffc94a'])).l(`M${x + 29} ${y}V${y + 58}M${x + 59} ${y}V${y + 58}`, '#f3f5f6', 4); }
    p.p(blok(88, 332, 74, 88), '#f3f5f6').p(blok(94, 340, 62, 80), '#2b4a60').l('M125 340V420', '#f3f5f6', 4).p(blok(76, 322, 98, 9), '#59646c');
    raam(p, 14, 346, 52, 40, 2); raam(p, 184, 346, 52, 40, 2);
  });
  p.op(voor(r, h, l), () => { p.p(blok(0, 0, b, 10), '#3f4a52'); for (const y of [36, 136, 236, 336]) raam(p, 50, y, 50, 46, 2); });
  // The balconies stand out before the front
  for (const z of [326, 226, 126]) for (const x of [12, 130]) {
    prisma(p, r, [[x, z], [x + 108, z], [x + 108, z - 9], [x, z - 9]], -26, 0, '#c3cdd3');
    vel(p, r, [[x, -26, z], [x + 108, -26, z], [x + 108, -26, z + 34], [x, -26, z + 34]], thuis && x === 12 && z === 226 ? '#d5392d' : '#7fa9bf', thuis && x === 12 && z === 226 ? 0.9 : 0.62);
    vel(p, r, [[x + 108, -26, z], [x + 108, 0, z], [x + 108, 0, z + 34], [x + 108, -26, z + 34]], '#48697b', 0.62);
    const [q, s, t] = [r(x, -26, z + 34), r(x + 108, -26, z + 34), r(x + 108, 0, z + 34)];
    p.l(`M${q[0]} ${q[1]}L${s[0]} ${s[1]}L${t[0]} ${t[1]}`, '#39434b', 4);
  }
});
export const flat = flatgebouw('flat', false);
/** The same flats, one home lit and with a red balcony. */
export const flatThuis = flatgebouw('flat-thuis', true);

/** The shop: a big window with goods, a glass door, a striped awning in front of it. */
export const winkelpand = teken('winkelpand', (p) => {
  const [l, b, h] = [330, 190, 270];
  const r = kijk(l, b, h, { hoek: 28, neer: 11, ver: 1700 }, [24, 462, 440]);
  voet(p, r, l, b);
  muren(p, r, l, b, h, '#eadfca');
  p.op(zij(r, h, 0), () => {
    p.p(blok(0, 0, l, 12), '#59646c').p(blok(16, 22, l - 32, 40, 3), '#2f6f9a').p(blok(24, 28, l - 48, 28, 2), '#3f86b4');
    p.p(blok(16, 116, 196, 124, 2), '#39434b').p(blok(24, 124, 180, 108), p.lin(24, 124, 200, 232, [0, '#f6fbfd'], [1, '#a9d0e2']));
    // On the shelves: bread, bottles, fruit
    for (const y of [176, 226]) p.p(blok(24, y, 180, 6), '#a8743c');
    [[38, '#d9503f'], [62, '#e8b53a'], [86, '#4f9a4a'], [150, '#3f7fb0'], [174, '#d9503f']].forEach(([x, c]) => p.p(`M${x} 176V152L${Number(x) + 5} 144V136H${Number(x) + 13}V144L${Number(x) + 18} 152V176Z`, String(c)));
    p.p('M108 176Q108 156 126 156Q144 156 144 176Z', '#c98a45');
    for (const [x, c] of [[40, '#d9503f'], [58, '#e07a2e'], [76, '#d9503f'], [49, '#e8b53a']] as const) p.e(x, c === '#e8b53a' ? 204 : 218, 10, 10, c);
    p.p(blok(108, 196, 34, 30, 2), '#e9edef').p(blok(148, 190, 24, 36, 2), '#4f9a4a').p(blok(176, 200, 22, 26, 2), '#e8b53a');
    p.p('M24 232V160L96 124H140L24 206Z', '#ffffff', { o: 0.26 });
    p.p(blok(232, 116, 74, 154, 2), '#39434b').p(blok(240, 124, 58, 146), p.lin(240, 124, 298, 270, [0, '#d9eef7'], [1, '#6fa3bd'])).l('M290 186V214', '#f3f5f6', 6).p('M240 270V200L280 124H298L240 236Z', '#ffffff', { o: 0.3 });
  });
  p.op(voor(r, h, l), () => { p.p(blok(0, 0, b, 12), '#3f4a52'); raam(p, 70, 120, 60, 60, 2); });
  // The awning: from the wall down and forward, its stripes and scallops
  const n = 9;
  for (let i = 0; i < n; i++) {
    const [x0, x1] = [4 + (i * 322) / n, 4 + ((i + 1) * 322) / n];
    const c = i % 2 ? '#f7f3ea' : '#c9402f';
    vel(p, r, [[x0, 0, 204], [x1, 0, 204], [x1, -62, 160], [x0, -62, 160]], c);
    const [a, d, e, f] = [r(x0, -62, 160), r(x1, -62, 160), r(x1, -62, 144), r(x0, -62, 144)];
    p.p(`M${a}L${d}L${e}Q${(e[0] + f[0]) / 2} ${e[1] + 14} ${f}Z`.replace(/,/g, ' '), tint(c, -0.16));
  }
  vel(p, r, [[326, 0, 204], [326, -62, 160], [326, 0, 160]], '#7d2318');
});

/** The doctor's practice or the hospital: a white building with a red cross over its glass doors. */
export const kliniek = teken('kliniek', (p) => {
  const [l, b, h] = [320, 180, 330];
  const r = kijk(l, b, h, { hoek: 28, neer: 10, ver: 1800 }, [40, 446, 440]);
  voet(p, r, l, b);
  muren(p, r, l, b, h, '#e6eaec');
  p.op(zij(r, h, 0), () => {
    p.p(blok(0, 0, l, 14), '#2f7fb5');
    for (const x of [22, 238]) { raam(p, x, 40, 60, 46); raam(p, x, 128, 60, 46); raam(p, x, 226, 60, 46); }
    p.p(blok(112, 30, 96, 96, 8), '#ffffff', { stroke: '#c3cdd3', sw: 3 }).p('M148 44H172V66H194V90H172V112H148V90H126V66H148Z', p.lin(130, 44, 190, 112, [0, '#ef6a5c'], [1, '#b52c20']));
    p.p(blok(106, 220, 108, 110), '#59646c').p(blok(113, 228, 94, 102), p.lin(113, 228, 207, 330, [0, '#d9eef7'], [1, '#6fa3bd'])).l('M160 228V330', '#59646c', 6).p('M113 330V280L150 228H176L113 312Z', '#ffffff', { o: 0.3 });
  });
  p.op(voor(r, h, l), () => { p.p(blok(0, 0, b, 14), '#1f5c86'); for (const y of [40, 128, 226]) raam(p, 60, y, 56, 46); });
  prisma(p, r, [[92, 118], [228, 118], [228, 104], [92, 104]], -44, 0, '#b9c3c9');
});

/** The hall of a distribution centre: a row of blue dock doors over their black bumpers. */
export const laadhal = teken('laadhal', (p) => {
  const [l, b, h] = [520, 200, 200];
  const r = kijk(l, b, h, { hoek: 26, neer: 12, ver: 1900 }, [4, 476, 430]);
  voet(p, r, l, b);
  muren(p, r, l, b, h, '#cfd7dc', '#b4bec4');
  p.op(zij(r, h, 0), () => {
    for (let x = 10; x < l; x += 10) p.l(`M${x} 34V200`, '#93a0a9', 1.4, { o: 0.45 });
    p.p(blok(0, 0, l, 12), '#59646c').p(blok(0, 14, l, 16), '#2f7fb5');
    [26, 152, 278, 404].forEach((x) => {
      p.p(blok(x - 8, 58, 106, 92, 2), '#39434b').p(blok(x, 66, 90, 84), p.lin(0, 66, 0, 150, [0, '#4b90bd'], [1, '#27597d']));
      for (let y = 80; y < 150; y += 14) p.l(`M${x} ${y}H${x + 90}`, '#1c3f5c', 2, { o: 0.6 }).l(`M${x} ${y + 3}H${x + 90}`, '#9cc6e0', 1.2, { o: 0.5 });
      p.p(blok(x - 8, 152, 106, 10), '#8a969e').p(blok(x - 6, 154, 16, 34, 2), '#1c2226').p(blok(x + 80, 154, 16, 34, 2), '#1c2226');
      p.p(blok(x + 33, 38, 24, 14, 2), '#f3cf5a');
    });
  });
  p.op(voor(r, h, l), () => { p.p(blok(0, 0, b, 12), '#3f4a52').p(blok(0, 14, b, 16), '#1f5c86'); raam(p, 44, 76, 100, 40, 3); });
});

/**
 * A house without its front: you look into the room. Its floor runs back, its roof has tiles and white boards.
 * The room is x 76-404, down to y 424 (480 box); people stand before it.
 */
const open = (id: string, wand: string, dak: string): (() => JSX.Element) => teken(`open-${id}`, (p) => {
  p.grond(240, 440, 210, 20, 0.36);
  // Behind: the wall with its gable, the side walls, the sloping ceiling, the floor
  p.p('M64 204L240 60L416 204V436H64Z', tint(wand, -0.2));
  p.p('M106 214L240 104L374 214V398H106Z', p.lin(120, 110, 350, 400, [0, tint(wand, 0.35)], [0.6, wand], [1, tint(wand, -0.1)]));
  p.p('M64 204L106 214V398L64 436Z', p.lin(64, 0, 106, 0, [0, tint(wand, -0.08)], [1, tint(wand, -0.24)])).p('M416 204L374 214V398L416 436Z', p.lin(374, 0, 416, 0, [0, tint(wand, -0.2)], [1, tint(wand, -0.34)]));
  p.p('M64 204L240 60V104L106 214Z', tint(wand, -0.3)).p('M416 204L240 60V104L374 214Z', tint(wand, -0.38));
  p.p('M106 398H374L416 436H64Z', p.lin(0, 398, 0, 436, [0, '#a8743c'], [1, '#d3a064']));
  for (const x of [-3, -2, -1, 0, 1, 2, 3]) p.l(`M${240 + x * 38} 398L${240 + x * 50} 436`, '#7a4f24', 1.6, { o: 0.6 });
  // The cut edge of the brick walls
  p.p('M50 196H70V440H50Z', p.lin(50, 0, 70, 0, [0, '#d98a68'], [1, '#a4553b'])).p('M410 196H430V440H410Z', p.lin(410, 0, 430, 0, [0, '#b8654a'], [1, '#7d3b26'])).p('M50 432H430V444H50Z', '#8a969e');
  for (let y = 212; y < 432; y += 14) p.l(`M50 ${y}H70M410 ${y}H430`, '#6b2f1e', 1.4, { o: 0.45 });
  // The roof: the tiles over the edge, the thick boards under them
  p.p('M12 224L240 30L240 62L40 232Z', p.lin(40, 200, 220, 60, [0, tint(dak, 0.1)], [1, tint(dak, 0.3)])).p('M468 224L240 30L240 62L440 232Z', p.lin(250, 50, 460, 220, [0, dak], [1, tint(dak, -0.36)]));
  for (let i = 1; i < 12; i++) { const [x, y] = [12 + i * 19, 224 - i * 16.2]; p.l(`M${x} ${y}L${x + 10} ${y + 20}`, tint(dak, -0.4), 2.4, { o: 0.6 }).l(`M${480 - x} ${y}L${470 - x} ${y + 20}`, tint(dak, -0.6), 2.4, { o: 0.6 }); }
  p.l('M36 234L240 64L444 234', '#f3f5f6', 9).l('M40 240L240 73L440 240', '#8a969e', 3, { o: 0.7 });
  p.e(240, 34, 13, 9, tint(dak, 0.12));
});
export const openHuis = open('huis', '#f1e6cf', '#b4533a');
export const openHuisGroen = open('huis-groen', '#f7e6b8', '#3f7a55');
export const openHuisBlauw = open('huis-blauw', '#d5e6ee', '#59646c');

/** The guard's hut at the gate; its window (x 118-280, y 168-300) is open behind the glass for who sits there. */
export const portiershuis = teken('portiershuis', (p) => {
  const r = kijk(230, 170, 300, { hoek: 24, neer: 8, ver: 2100 }, [30, 336, 436]);
  p.grond(190, 436, 170, 18, 0.36);
  const [a, c] = [r(0, 0, 300), r(0, 0, 0)];
  vel(p, r, [[230, 0, 0], [230, 170, 0], [230, 170, 300], [230, 0, 300]], p.lin(...r(230, 0, 0), ...r(230, 170, 0), [0, '#aeb8be'], [1, '#7e8a93']));
  const wit = p.lin(a[0], a[1], c[0], c[1], [0, '#ffffff'], [1, '#ccd4d8']);
  p.op(zij(r, 300, 0), () => {
    p.p('M0 0H230V44H0ZM0 44H24V166H0ZM206 44H230V166H206ZM0 166H230V300H0Z', wit).p('M24 44H206V50H24ZM24 50H30V166H24ZM200 50H206V166H200Z', '#39434b').p('M30 50H200V166H30Z', '#cfe9f6', { o: 0.16 }).p('M30 150L110 50H140L30 190V150Z', '#ffffff', { o: 0.3 });
    p.p(blok(14, 164, 202, 14, 2), '#9aa6ad').p(blok(0, 206, 230, 18), '#2f7fb5').p(blok(0, 286, 230, 14), '#8a969e');
  });
  p.op(voor(r, 300, 230), () => { p.p(blok(44, 60, 84, 240, 2), '#f3f5f6').p(blok(52, 68, 68, 232), '#4b7ea8').p(blok(62, 80, 48, 80), '#a9d0e2').e(112, 190, 5, 5, '#f3cf5a').p(blok(0, 206, 44, 18), '#1f5c86').p(blok(128, 206, 42, 18), '#1f5c86'); });
  prisma(p, r, [[-22, 324], [252, 324], [252, 298], [-22, 298]], -22, 190, '#59646c');
});
