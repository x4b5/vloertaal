import { prisma, stang, vel, type Punt } from './bouw';
import { bovenop, kijk, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** The tray of the canteen, with an apple and a carton of milk: in one of the first topics, so in a file of its own. */

/** A block from (x, y, z), `l` long, `b` deep and `h` high: its near side, its right side, its top. */
export function kist(p: Teken, r: Plek, [x, y, z]: Punt, l: number, b: number, h: number, kleur: string, zijde?: string): void {
  const [a, c] = [r(x, y, z + h), r(x, y, z)];
  vel(p, r, [[x, y, z + h], [x + l, y, z + h], [x + l, y + b, z + h], [x, y + b, z + h]], tint(kleur, 0.4));
  vel(p, r, [[x + l, y, z], [x + l, y + b, z], [x + l, y + b, z + h], [x + l, y, z + h]], tint(kleur, -0.42));
  vel(p, r, [[x, y, z], [x + l, y, z], [x + l, y, z + h], [x, y, z + h]], zijde ?? p.lin(a[0], a[1], c[0], c[1], [0, tint(kleur, 0.16)], [0.5, kleur], [1, tint(kleur, -0.2)]));
}

export const appel = teken('appel', (p) => {
  p.grond(246, 418, 134, 22);
  const d = 'M240 144C206 116 140 118 108 168C72 226 92 322 146 382C176 414 210 416 240 402C270 416 304 414 334 382C388 322 408 226 372 168C340 118 274 116 240 144Z';
  p.v(d, p.rad(196, 210, 230, 250, [0, '#f0604a'], [0.35, '#d52f2a'], [0.75, '#ab1a1f'], [1, '#6f0d16']), () => {
    // The skin: fine streaks from the hollow down, a yellow blush, small dots
    for (const [x, k] of [
      [120, -46],
      [150, -38],
      [178, -24],
      [206, -10],
      [262, 8],
      [290, 22],
      [318, 36],
      [346, 46],
    ])
      p.l(`M${240 + (x - 240) * 0.25} 150C${x} 180 ${x + k} 250 ${x + k * 0.6} 350`, '#ffb27a', 3, { o: 0.22 });
    p.gloed(196, 190, 84, 60, '#ffb765', 0.45);
    p.gloed(240, 146, 78, 32, '#5a7a1c', 0.55);
    p.gloed(300, 396, 130, 60, '#2f0410', 0.5);
    for (const [x, y] of [
      [150, 250],
      [186, 290],
      [220, 240],
      [270, 270],
      [310, 220],
      [330, 290],
      [170, 340],
      [250, 340],
      [296, 350],
      [128, 220],
      [282, 200],
    ])
      p.e(x, y, 2.4, 2.4, '#f8c9a0', { o: 0.5 });
  });
  p.p('M206 142C222 158 258 158 274 142C262 150 218 150 206 142Z', '#3c0c10', { o: 0.55 });
  p.p('M234 150C234 118 238 94 252 70L268 76C254 100 250 122 248 150C246 156 236 156 234 150Z', p.lin(234, 0, 266, 0, [0, '#8a6238'], [1, '#4a2f18']));
  p.v('M256 112C280 74 326 60 374 70C356 112 308 132 256 112Z', p.lin(270, 70, 340, 130, [0, '#9ccb52'], [0.5, '#5f9a30'], [1, '#33661c']), () => {
    p.l('M256 112C296 104 334 92 374 70M290 104L300 84M314 97L328 76M296 103L314 114M322 94L342 98', '#2c5817', 3, { o: 0.6 });
  });
  p.gloed(150, 214, 20, 44, '#ffffff', 0.75, 'rotate(18 150 214)');
});

export const melk = teken('melk', (p) => {
  p.grond(238, 420, 180, 22);
  // The carton: the front, the side and the gable top
  p.p('M76 158L118 84H236L216 158Z', p.lin(0, 84, 0, 158, [0, '#ffffff'], [1, '#dde5e9'])).p('M216 158L236 84L272 148Z', '#b7c4cb');
  p.p(blok(112, 62, 128, 26, 3), p.lin(0, 62, 0, 88, [0, '#ffffff'], [1, '#c9d4da'])).l('M114 82H238', '#a9b7bf', 2);
  p.v('M76 158H216V414H76Z', p.lin(76, 0, 216, 0, [0, '#ffffff'], [1, '#e9eff2']), () => {
    p.p('M76 250C110 228 150 272 216 244V414H76Z', p.lin(0, 240, 0, 414, [0, '#3f97d8'], [1, '#1b5f9d']));
    p.p('M76 250C110 228 150 272 216 244V256C150 284 110 240 76 262Z', '#ffffff', { o: 0.7 });
  });
  p.p('M216 158L272 148V398L216 414Z', p.lin(216, 0, 272, 0, [0, '#c5d0d6'], [1, '#97a5ad'])).p('M216 250L272 236V398L216 414Z', p.lin(216, 0, 272, 0, [0, '#1f64a4'], [1, '#12406c']));
  p.text(146, 214, 40, 'melk', '#1b5f9d');
  p.e(164, 118, 17, 9, '#1b5f9d').e(164, 114, 17, 9, '#3f97d8');
  // The glass
  p.p('M298 220H424L408 402Q407 412 397 412H325Q315 412 314 402Z', '#cfe3ec', { o: 0.55 });
  p.p('M303 262H419L407 398Q406 405 398 405H324Q316 405 315 398Z', p.lin(303, 0, 419, 0, [0, '#ffffff'], [0.6, '#f6f7f6'], [1, '#d3dadd']));
  p.e(361, 262, 58, 9, '#ffffff', { stroke: '#d9e0e3', sw: 2 });
  p.e(361, 220, 63, 10, 'none', { stroke: '#8fb1c0', sw: 3 }).l('M298 220L314 402Q315 412 325 412H397Q407 412 408 402L424 220', '#8fb1c0', 3).l('M314 236L324 380', '#ffffff', 6, { o: 0.9 });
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
