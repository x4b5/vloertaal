import { Rol } from './bouw';
import { blok, plane, r1, teken, tint, type Plane, type Stop, type Teken } from './teken';

/** Round of 27 December 2026 ("leg de lat nog iets hoger"): places and things that stood straight from the front. */

/** A flat drawing of `w` by `h` on a plane. */
const maat = (m: Plane, w: number, h: number): Plane => (x, y) => m(x / w, y / h);
/** A number 0..max that looks random, the same every time. */
const los = (i: number, max: number) => (((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1 * max;
const STAAL: Stop[] = [[0, '#f4f7f8'], [0.4, '#b4c0c6'], [1, '#6b7981']];

/** The front of a house seen from its left: brick, a door in its deep frame with a step, the gutter; the plate of the number is `nummerbord`. */
export const huisgevel = teken('huisgevel', (p) => {
  p.grond(250, 440, 216, 12, 0.35);
  const m = maat(plane([30, 78], [452, 128], [452, 406], [30, 442]), 480, 400);
  p.op(m, () => {
    p.p(blok(0, 0, 480, 400), '#c9b8a4');
    for (let r = 0; r < 20; r++) for (let i = -1; i < 12; i++) {
      const a = Math.max(0, i * 42 + (r % 2 ? 21 : 0) + 1.5), b = Math.min(480, i * 42 + (r % 2 ? 21 : 0) + 40);
      if (b > a + 2) p.p(blok(r1(a), r * 20 + 1.5, r1(b - a), 17), tint('#b5583c', los(r * 13 + i + 3, 0.34) - 0.2));
    }
    p.p(blok(0, 0, 480, 26), '#2a0f08', { o: 0.4 }).p(blok(0, 372, 480, 28), '#59534c').p(blok(0, 372, 480, 4), '#8f897f');
    // The frame, the reveal in shade, the door
    p.p(blok(46, 72, 156, 328), '#2a0f08', { o: 0.35, t: 'translate(7 5)' }).p(blok(46, 72, 156, 328), '#f4f2ec').p(blok(60, 86, 128, 314), '#1b2f44');
    p.p(blok(72, 94, 116, 306), p.lin(72, 94, 188, 400, [0, '#3f86c4'], [0.5, '#24619c'], [1, '#143c66']));
    p.p(blok(90, 114, 80, 92, 4), '#143c66').p(blok(95, 119, 70, 82, 3), p.lin(95, 119, 165, 201, [0, '#e4f4fb'], [0.5, '#9fcbe2'], [1, '#5f93b0'])).l('M104 190L142 128M122 192L156 136', '#ffffff', 5, { o: 0.45 });
    for (const y of [270, 326]) p.p(blok(90, y, 80, 42, 3), '#143c66', { o: 0.55 }).p(blok(94, y + 4, 74, 36, 3), '#3a7fbe', { o: 0.8 });
    p.p(blok(98, 228, 64, 18, 4), '#7a5a14').p(blok(98, 226, 64, 16, 4), p.lin(98, 226, 98, 242, [0, '#ffe9a8'], [0.5, '#d2a02c'], [1, '#8f6710'])).p(blok(172, 246, 8, 34, 4), '#7a5a14').p(blok(166, 244, 13, 8, 4), '#eec04a');
  });
  p.p('M56 432L212 420L222 432L60 446Z', '#d6d2c8').p('M60 446L222 432V441L60 456Z', '#8f8b82');
  // The edge of the roof with its gutter
  p.p('M12 40L470 104V128L12 74Z', p.lin(0, 40, 0, 128, [0, '#59666e'], [1, '#262f35']));
  for (let i = 0; i < 12; i++) p.l(`M${20 + i * 39} ${42 + i * 5.4}V${72 + i * 4.7}`, '#14191d', 2.4, { o: 0.55 });
  p.p('M8 68L472 120V138L8 90Z', p.lin(0, 66, 0, 138, [0, '#ffffff'], [0.4, '#b4c0c6'], [1, '#59666e'])).l('M10 71L470 123', '#ffffff', 3, { o: 0.9 });
});
const NUMMER = maat(plane([30, 78], [452, 128], [452, 406], [30, 442]), 480, 400);
/** The blue enamel number plate on that wall: a white rim and the digits 1 and 2. */
export const nummerbord = teken('nummerbord', (p) => {
  p.op(NUMMER, () => {
    p.p(blok(268, 116, 164, 126, 14), '#1c0a05', { o: 0.5, t: 'translate(8 8)' }).p(blok(268, 116, 164, 126, 14), '#0c2c50').p(blok(268, 113, 164, 124, 14), p.lin(268, 113, 432, 237, [0, '#4d95d8'], [0.4, '#1f62ae'], [1, '#0f3c74']));
    p.p('M282 121H418C422 121 424 123 424 127V223C424 227 422 229 418 229H282C278 229 276 227 276 223V127C276 123 278 121 282 121ZM284 127C283 127 282 128 282 129V221C282 222 283 223 284 223H416C417 223 418 222 418 221V129C418 128 417 127 416 127Z', '#ffffff');
    p.l('M304 160L322 146V206', '#ffffff', 13).l('M354 162C354 142 392 140 392 162C392 176 368 186 354 206H394', '#ffffff', 13);
    for (const [x, y] of [[289, 134], [411, 134], [289, 216], [411, 216]]) p.e(x, y, 4, 4, '#b4c0c6');
  });
});

/** A tiled wall seen from its left with a crack through it, a chip of a tile out of it. */
export const tegelbarst = teken('tegelbarst', (p) => {
  const m = maat(plane([36, 44], [448, 92], [448, 400], [36, 452]), 400, 400);
  p.p('M36 44L448 92V400L36 452Z', '#4a5359', { t: 'translate(8 6)' });
  p.op(m, () => {
    p.p(blok(0, 0, 400, 400), '#8d979c');
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const [x, y] = [c * 100 + 3, r * 100 + 3];
      p.p(blok(x, y, 94, 94, 5), '#b9c3c8').p(blok(x, y, 92, 91, 5), p.lin(x, y, x + 92, y + 92, [0, '#ffffff'], [0.6, tint('#eef1f1', los(r * 4 + c, 0.06) - 0.03)], [1, '#d3dbde']));
      p.p(`M${x + 8} ${y + 8}H${x + 46}L${x + 8} ${y + 50}Z`, '#ffffff', { o: 0.8 });
    }
    // The crack follows no straight line; its light edge is the broken side of the glaze
    const d = 'M118 0L129 18L122 36L138 57L134 76L156 92L160 118L182 131L180 152L203 170L201 196L226 214L231 236L222 252L243 271L247 300L268 318L266 342L284 360L290 400L279 400L275 366L257 346L258 324L238 306L234 278L212 256L219 237L215 220L190 202L191 176L169 157L170 137L149 124L146 99L122 81L126 62L109 38L115 20L106 0Z';
    p.p(d, '#ffffff', { t: 'translate(4 2)' }).p(d, p.lin(0, 0, 0, 400, [0, '#14191d'], [1, '#39434a']));
    p.l('M182 131L214 122L232 128L258 116', '#39434a', 4).l('M190 202L160 214L148 236L118 244', '#39434a', 3.6).l('M243 271L276 262L300 270', '#39434a', 3.4).l('M258 324L236 346L240 372L226 390', '#39434a', 3);
    p.p('M126 62L156 92L150 70L172 62L160 40L138 57Z', '#a89a88').p('M126 62L156 92L150 70Z', '#6f6456');
  });
});

/** A steel rack with food stock, seen from its corner: sacks of flour, tubs, tins. */
export const voorraadrek = teken('voorraadrek', (p) => {
  p.grond(244, 440, 212, 14, 0.4);
  const [dx, dy] = [58, -26];
  const paal = (x: number, y: number) => p.p(blok(x, y, 15, 392), p.lin(x, 0, x + 15, 0, [0, '#f4f7f8'], [0.5, '#a9b5bb'], [1, '#59666e'])).l(`M${x + 7} ${y + 14}V${y + 380}`, '#39434a', 4, { o: 0.5, dash: '1 13' });
  paal(30 + dx, 44 + dy); paal(388 + dx, 44 + dy);
  const plank = (y: number) => {
    p.p(`M34 ${y}H400L${400 + dx} ${y + dy}H${34 + dx}Z`, p.lin(0, y + dy, 0, y, [0, '#76838b'], [1, '#cfd8dc']));
    for (let i = 1; i < 12; i++) p.l(`M${34 + i * 30.5} ${y}l${dx} ${dy}`, '#59666e', 2, { o: 0.4 });
  };
  const rand = (y: number) => p.p(blok(34, y, 366, 13), p.lin(0, y, 0, y + 13, ...STAAL)).p(`M400 ${y}L${400 + dx} ${y + dy}V${y + dy + 13}L400 ${y + 13}Z`, '#59666e');
  const zak = (x: number, y: number) => {
    const d = `M${x + 4} ${y}C${x - 6} ${y - 24} ${x - 2} ${y - 62} ${x + 8} ${y - 80}L${x + 2} ${y - 98}C${x + 24} ${y - 92} ${x + 46} ${y - 94} ${x + 68} ${y - 100}L${x + 64} ${y - 80}C${x + 76} ${y - 58} ${x + 78} ${y - 22} ${x + 70} ${y}Z`;
    p.e(x + 44, y + 1, 44, 7, '#14191d', { o: 0.3 }).p(d, p.lin(x - 4, 0, x + 76, 0, [0, '#fbe8c6'], [0.45, '#e3c08c'], [1, '#a67c48']));
    p.l(`M${x + 8} ${y - 80}C${x + 26} ${y - 74} ${x + 46} ${y - 76} ${x + 64} ${y - 80}`, '#8a6234', 3, { o: 0.7 }).l(`M${x + 14} ${y - 78}L${x + 11} ${y - 92}M${x + 30} ${y - 76}L${x + 30} ${y - 90}M${x + 48} ${y - 77}L${x + 52} ${y - 93}`, '#8a6234', 2, { o: 0.5 });
    // An ear of wheat on the sack
    p.l(`M${x + 37} ${y - 14}V${y - 50}`, '#8f5f12', 2.6); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) p.e(x + 37 + s * 6, y - 28 - i * 8, 6, 3, '#c98a1e', { t: `rotate(${s * -40} ${x + 37 + s * 6} ${y - 28 - i * 8})` });
    p.l(`M${x + 60} ${y - 60}C${x + 66} ${y - 40} ${x + 62} ${y - 20} ${x + 58} ${y - 8}`, '#8a6234', 2.4, { o: 0.45 });
  };
  const emmer = (x: number, y: number, c: string) => {
    p.e(x + 42, y + 1, 40, 7, '#14191d', { o: 0.3 }).p(`M${x + 2} ${y - 56}H${x + 74}L${x + 68} ${y - 4}C${x + 60} ${y + 5} ${x + 16} ${y + 5} ${x + 8} ${y - 4}Z`, p.lin(x, 0, x + 74, 0, [0, '#ffffff'], [0.5, '#e9eef0'], [1, '#9aa7ae']));
    p.p(`M${x - 2} ${y - 68}V${y - 58}C${x + 14} ${y - 48} ${x + 62} ${y - 48} ${x + 78} ${y - 58}V${y - 68}Z`, p.buis(c, x - 2, 0, x + 78, 0)).e(x + 38, y - 68, 40, 9, tint(c, 0.22)).e(x + 38, y - 68, 32, 6, tint(c, 0.06));
    p.p(`M${x + 14} ${y - 38}C${x + 28} ${y - 34} ${x + 48} ${y - 34} ${x + 60} ${y - 38}L${x + 58} ${y - 16}C${x + 46} ${y - 12} ${x + 30} ${y - 12} ${x + 16} ${y - 16}Z`, c, { o: 0.75 });
  };
  const blik = (x: number, y: number, c: string) => {
    p.e(x + 28, y, 26, 6, '#14191d', { o: 0.3 }).p(`M${x} ${y - 64}V${y - 3}C${x + 8} ${y + 4} ${x + 38} ${y + 4} ${x + 46} ${y - 3}V${y - 64}Z`, p.lin(x, 0, x + 46, 0, ...STAAL));
    p.p(`M${x} ${y - 55}C${x + 10} ${y - 49} ${x + 36} ${y - 49} ${x + 46} ${y - 55}V${y - 13}C${x + 36} ${y - 7} ${x + 10} ${y - 7} ${x} ${y - 13}Z`, p.buis(c, x, 0, x + 46, 0)).e(x + 20, y - 31, 10, 10, '#fff6dc');
    p.e(x + 23, y - 64, 23, 6.6, '#f4f7f8').e(x + 23, y - 64, 17, 4.4, '#8d9ba3').e(x + 23, y - 63, 15, 3.4, '#cfd8dc');
  };
  plank(154); for (const x of [54, 140, 226, 312]) zak(x, 146); rand(154);
  plank(282); (['#2f7fc4', '#3f9a56', '#2f7fc4', '#d2362c'] as const).forEach((c, i) => emmer(54 + i * 88, 274, c)); rand(282);
  plank(410); for (const [x, c] of [[52, '#d2362c'], [106, '#d2362c'], [160, '#d2362c'], [232, '#4f9a3a'], [286, '#4f9a3a'], [340, '#4f9a3a']] as const) blik(x, 402, c); rand(410);
  paal(26, 48); paal(388, 48);
});

/** A street a little from above, running up to the right: a hedge, the raised pavement of slabs, the kerb, the road. Walk at about (230, 330). */
export const stoepSchuin = teken('stoep-schuin', (p) => {
  const heg = 'M14 262C10 232 16 206 40 204C60 190 88 196 104 192C132 180 160 190 180 180C210 170 240 180 262 168C290 158 324 168 346 156C380 146 420 154 440 144C464 142 468 164 466 196V218L14 282Z';
  p.p(heg, p.lin(0, 160, 0, 280, [0, '#7fb45a'], [0.45, '#4c8a3a'], [1, '#244d20']));
  p.v(heg, 'none', () => { for (let i = 0; i < 190; i++) { const x = 14 + los(i, 452), y = 272 - (x - 14) * 0.13 - los(i + 300, 92); p.e(r1(x), r1(y), 8, 4.6, i % 3 ? '#356e2c' : '#96c66c', { o: 0.55, t: `rotate(${Math.round(los(i + 90, 140) - 70)} ${r1(x)} ${r1(y)})` }); } });
  const vlak = maat(plane([64, 262], [516, 198], [466, 300], [14, 374]), 480, 90);
  p.v('M14 270L466 205V300L14 374Z', '#8f8a80', () => p.op(vlak, () => {
    for (let r = 0; r < 3; r++) for (let i = -2; i < 13; i++) {
      const a = i * 42 + (r % 2 ? 21 : 0) + 1.2, b = a + 39.6;
      p.p(blok(r1(a), r * 30 + 1, r1(b - a), 28), tint('#c4bfb4', los(r * 9 + i + 4, 0.2) - 0.1)).l(`M${r1(a + 1)} ${r * 30 + 2.2}H${r1(b - 1)}`, '#efece4', 1.6, { o: 0.7 });
    }
    p.p(blok(-80, 0, 560, 12), '#26391c', { o: 0.35 });
  }));
  // The kerb: its top and its side, a step above the road
  p.p('M14 374L466 300V312L14 388Z', p.lin(0, 300, 0, 388, [0, '#f1eee6'], [1, '#d6d2c8'])).p('M14 388L466 312V334L14 414Z', p.lin(0, 312, 0, 414, [0, '#8f8b82'], [1, '#66635b']));
  for (const t of [0.17, 0.35, 0.53, 0.71, 0.88]) { const x = 14 + 452 * t; p.l(`M${r1(x)} ${r1(374 - 74 * t)}V${r1(414 - 80 * t)}`, '#4d4a43', 2.2, { o: 0.65 }); }
  const weg = 'M14 414L466 334V412L14 470Z';
  p.p(weg, p.lin(0, 340, 0, 470, [0, '#39434a'], [0.4, '#58646b'], [1, '#434d53']));
  p.v(weg, 'none', () => { for (let i = 0; i < 150; i++) p.e(14 + los(i, 452), 334 + los(i + 60, 136), 1.6, 1.1, i % 3 ? '#76838b' : '#232b30', { o: 0.7 }); p.p('M14 414L466 334V343L14 425Z', '#14191d', { o: 0.4 }); });
  for (const a of [0.05, 0.37, 0.69]) { const q = (t: number, d: number) => `${r1(14 + 452 * t)} ${r1(446 - 64 * t + d)}`; p.p(`M${q(a, 0)}L${q(a + 0.2, 0)}L${q(a + 0.19, 8)}L${q(a - 0.01, 9)}Z`, '#f4f2ea', { o: 0.92 }); }
});

/** A red Dutch bike path into the distance between grass, a ditch and trees; the painted bikes and the sign go over it. */
export const fietspadland = teken('fietspadland', (p) => {
  const kader = blok(16, 40, 448, 404, 10);
  p.v(kader, p.lin(0, 40, 0, 150, [0, '#8cc6ee'], [1, '#e6f3f8']), () => {
    for (const [x, y, w] of [[90, 74, 44], [120, 68, 30], [300, 88, 46]]) p.e(x, y, w, 9, '#ffffff', { o: 0.75 });
    p.p('M0 146C80 130 150 138 240 140C330 134 400 128 480 144V460H0Z', '#8db27c').p('M0 158H480V460H0Z', p.lin(0, 158, 0, 444, [0, '#a3c96e'], [0.4, '#74a648'], [1, '#4c7f2e']));
    p.p('M0 262L176 158H188L0 330Z', p.lin(0, 180, 0, 320, [0, '#b7dcee'], [1, '#5f9fc4']), { o: 0.9 }).l('M0 332L189 158', '#3f6b26', 4, { o: 0.6 });
    p.p('M216 158H264L452 460H28Z', '#cfc9ba').p('M221 158H259L436 460H44Z', p.lin(0, 158, 0, 444, [0, '#b9584a'], [0.45, '#a83a2c'], [1, '#8a2619']));
    for (let i = 0; i < 130; i++) { const y = 170 + los(i, 270), h = (y - 158) * 0.6 + 14; p.e(r1(240 - h + los(i + 40, 2 * h)), r1(y), 1.8, 1.1, i % 2 ? '#d88a7c' : '#5e150c', { o: 0.5 }); }
    for (let i = 0; i < 60; i++) { const x = los(i, 480), y = 200 + los(i + 11, 240); if (Math.abs(x - 240) > (y - 158) * 0.72 + 30) p.l(`M${r1(x)} ${r1(y)}l-3 -9M${r1(x + 3)} ${r1(y)}l1 -11M${r1(x + 6)} ${r1(y)}l4 -8`, '#3f7326', 2, { o: 0.6 }); }
    for (const [x, y, s] of [[44, 176, 1], [116, 164, 0.6], [160, 159, 0.4], [318, 160, 0.46], [366, 168, 0.72]]) p.g(`translate(${x} ${y}) scale(${s})`, () => {
      p.e(8, 2, 42, 6, '#264a17', { o: 0.4 }).p('M-6 2L-4 -46H5L8 2Z', '#6b4a2c');
      p.p('M-44 -52C-54 -74 -36 -88 -30 -92C-26 -116 8 -122 20 -106C42 -106 52 -84 44 -70C48 -46 22 -36 4 -42C-14 -34 -40 -38 -44 -52Z', p.rad(-14, -96, 76, 74, [0, '#a5d070'], [0.5, '#5c9a3e'], [1, '#2c5a24']));
    });
  });
});

/** A thick closed book lying on a table, its middle at (0, 0): the cover, the round back, the block of pages. */
export const liggendBoek = teken('liggend-boek', (p) => {
  p.p('M-132 26L-96 -40H146L166 40L-120 62Z', '#4d2f16', { o: 0.35 });
  p.p('M-134 28C-146 26 -146 -2 -134 -4L130 -4V34H-134Z', '#4a2468');
  p.p('M-124 2H122V28H-124Z', p.lin(0, 2, 0, 28, [0, '#fffdf6'], [1, '#cfc6b4'])).l('M-122 8H121M-123 14H121M-123 20H121', '#9a8f7c', 1.6, { o: 0.6 });
  p.p('M122 2L146 -44V-22L130 34H122Z', p.lin(122, 0, 146, 0, [0, '#e6dfd0'], [1, '#a89c86']));
  p.p('M-136 -4L-104 -56H150L130 -4Z', p.lin(-120, -56, 120, 0, [0, '#b98ade'], [0.45, '#8450ae'], [1, '#5b2f82'])).l('M-132 -5H129L148 -54', '#dcc3f4', 2.4, { o: 0.75 });
  p.p('M-104 -56H-92L-122 -4H-136Z', '#3f1f5c', { o: 0.5 }).p('M-42 -44H74L62 -18H-54Z', '#ffe9a8').l('M-26 -35H56M-22 -27H40', '#7a5a14', 4);
  p.p('M-136 28H132V36H-134C-140 36 -140 28 -136 28Z', '#5b2f82');
});

/** A flat keyboard on a table seen by who sits across: its keys in five rows, a cable that runs away. */
export const toetsenvlak = teken('toetsenvlak', (p) => {
  p.p('M136 376H344L364 444H116Z', '#4d2f16', { o: 0.35, t: 'translate(3 5)' }).p('M116 436H364V445C364 448 362 450 359 450H121C118 450 116 448 116 445Z', '#14191d');
  p.p('M136 374H344L364 438H116Z', p.lin(0, 374, 0, 438, [0, '#4a565e'], [1, '#262f35']));
  p.op(plane([136, 374], [344, 374], [364, 438], [116, 438]), () => {
    const toets = (x: number, y: number, w: number) => p.p(blok(x, y + 0.02, w, 0.15, 0.008), '#8d979c').p(blok(x, y, w, 0.14, 0.008), '#f4f6f6');
    for (let c = 0; c < 5; c++) toets([0.03, 0.17, 0.25, 0.71, 0.85][c], 0.06, [0.12, 0.06, 0.44, 0.12, 0.12][c]);
    for (let r = 1; r < 5; r++) for (let c = 0; c < 13; c++) toets(r1((0.03 + c * 0.0725) * 1000) / 1000, 0.06 + r * 0.185, 0.062);
  });
});

/** A trailer with a lit arrow for road works, seen from behind and a little from the right: the arrow of lamps points down to the left. */
export const pijlkar = teken('pijlkar', (p) => {
  p.grond(238, 424, 200, 14, 0.45);
  // The drawbar runs away to the left
  p.l('M120 366L30 384', '#262f35', 16).l('M120 362L32 380', '#76838b', 5).p(blok(18, 370, 30, 18, 8), '#14191d').l('M52 382V420', '#59666e', 9).e(52, 421, 14, 5, '#262f35');
  const wiel = (x: number, y: number) => {
    p.e(x + 12, y, 30, 40, '#0d1114').e(x, y, 30, 40, p.rad(x - 6, y - 10, 34, 46, [0, '#4a565e'], [0.7, '#20292e'], [1, '#0d1114'])).e(x, y, 17, 24, '#8d9ba3').e(x, y, 14, 20, p.rad(x - 4, y - 6, 18, 24, [0, '#ffffff'], [0.6, '#b4c0c6'], [1, '#59666e']));
    p.e(x, y, 5, 7, '#39434a').los(<g transform={`translate(${x} ${y}) scale(.7 1)`}><Rol>{[0, 90, 180, 270].map((h) => <circle key={h} cy="-12" r="2.7" transform={`rotate(${h})`} fill="#39434a" />)}</Rol></g>);
  };
  wiel(366, 380);
  // The post and its brace
  p.p('M226 262H250V336H226Z', p.lin(226, 0, 250, 0, [0, '#cfd8dc'], [0.5, '#8d9ba3'], [1, '#39434a'])).l('M150 336L226 274M330 332L250 274', '#59666e', 7);
  // The deck: its top, the back with the stripes and the lamps, the side
  p.p('M92 334L132 316H404L372 334Z', p.lin(0, 316, 0, 334, [0, '#c98f12'], [1, '#ffd665']));
  const rug = blok(92, 334, 280, 42, 4);
  p.v(rug, '#ffffff', () => { for (let i = 0; i < 9; i++) p.p(`M${88 + i * 36} 378L${106 + i * 36} 332H${124 + i * 36}L${106 + i * 36} 378Z`, '#cf2f22'); p.p(rug, p.lin(92, 334, 372, 376, [0, '#ffffff', 0.28], [0.6, '#ffffff', 0], [1, '#1b1a2a', 0.28])); });
  p.p('M372 334L404 316V356L372 376Z', p.lin(372, 0, 404, 0, [0, '#c98f12'], [1, '#8a5f08']));
  for (const x of [104, 332]) p.p(blok(x, 343, 28, 24, 5), '#5c0e08').p(blok(x + 2, 345, 24, 20, 4), p.rad(x + 10, 350, 20, 18, [0, '#ffb3a8'], [0.5, '#e2392c'], [1, '#8f1a11']));
  p.p('M74 340C76 322 120 322 132 344V352H74Z', '#262f35'); wiel(104, 384);
  // The board
  const m = maat(plane([74, 38], [398, 58], [398, 266], [74, 272]), 324, 230);
  p.p('M398 58L414 52V258L398 266Z', '#0d1114').p('M74 38L92 33L414 52L398 58Z', '#59666e');
  p.op(m, () => {
    p.p(blok(0, 0, 324, 230, 8), '#e6ebee');
    for (let i = 0; i < 18; i++) p.p(blok(i * 18, 0, 9, 9), '#cf2f22').p(blok(i * 18 + 9, 221, 9, 9), '#cf2f22');
    p.p(blok(9, 9, 306, 212, 5), p.lin(9, 9, 315, 221, [0, '#39434a'], [0.5, '#1b2226'], [1, '#0d1114']));
    // The arrow in lamps: every lamp a lens with its glow
    const lamp = (x: number, y: number) => p.gloed(x, y, 22, 22, '#ffb400', 0.5).e(x, y, 11, 11, '#5c3a00').e(x, y, 9.6, 9.6, p.rad(x - 2, y - 3, 11, 11, [0, '#fffbe0'], [0.5, '#ffd23a'], [1, '#f09a00']));
    for (let i = 0; i < 8; i++) lamp(82 + i * 22.4, 180 - i * 18);
    for (const i of [1, 2, 3]) { lamp(82 + i * 25, 180 + i * 1.5); lamp(82 + i * 1.5, 180 - i * 25); }
    for (const [x, y] of [[32, 32], [292, 32], [32, 198], [292, 198]]) p.e(x, y, 15, 15, '#5c2a00').e(x, y, 13, 13, p.rad(x - 4, y - 5, 16, 16, [0, '#ffe3b8'], [0.45, '#ff9a2e'], [1, '#b85a00']));
    p.p('M9 9H150L40 221H9Z', '#ffffff', { o: 0.05 });
  });
});

/** Dug soil: the heap behind the spade, and its front over the blade. */
const KLUIT = 'M-12 4C-16 -4 -8 -12 0 -11C9 -13 15 -4 11 4C6 9 -6 9 -12 4Z';
const kluiten = (p: Teken, id: number, n: number, y0: number, h: number) => {
  for (let i = 0; i < n; i++) {
    const x = 50 + los(i + id, 380), top = y0 + Math.abs(x - 240) * 0.36, y = top + 8 + los(i + id + 50, Math.max(4, h - Math.abs(x - 240) * 0.2)), s = 0.5 + los(i + id + 90, 0.8);
    p.p(KLUIT, i % 3 ? '#6b4220' : '#8f5f34', { t: `translate(${r1(x)} ${r1(y)}) scale(${r1(s)})` }).l('M-8 -3C-5 -8 3 -9 7 -5', '#c08a56', 2.2, { t: `translate(${r1(x)} ${r1(y)}) scale(${r1(s)})`, o: 0.7 });
  }
};
export const aardeAchter = teken('aarde-achter', (p) => {
  p.grond(240, 424, 220, 15, 0.45);
  const d = 'M26 420C54 392 92 386 116 356C142 326 178 318 206 304C240 292 272 302 296 312C326 326 348 350 376 372C408 388 438 398 456 420Z';
  p.v(d, p.lin(120, 300, 330, 424, [0, '#a8733f'], [0.5, '#74481f'], [1, '#42260e']), () => kluiten(p, 7, 40, 300, 100));
});
export const aardeVoor = teken('aarde-voor', (p) => {
  const d = 'M26 420C60 398 96 392 128 376C152 360 182 366 206 358C232 350 260 364 284 360C312 356 336 374 366 382C402 392 436 400 456 420C380 434 100 434 26 420Z';
  p.v(d, p.lin(140, 350, 320, 430, [0, '#9a6636'], [0.5, '#6b411c'], [1, '#3a200c']), () => kluiten(p, 200, 46, 352, 60));
  for (const [x, y, s] of [[64, 424, 1], [104, 430, 0.7], [404, 428, 0.9], [440, 424, 0.6]]) p.p(KLUIT, '#74481f', { t: `translate(${x} ${y}) scale(${s})` });
});
/** A garden spade, upright: a D-grip, an ash shaft, the socket with its rivets, a pressed steel blade with treads. */
export const spa = teken('spa', (p) => {
  p.p('M198 40C198 32 204 28 212 28H270C278 28 284 32 284 40C284 72 262 84 252 104H230C220 84 198 72 198 40ZM216 48C220 66 234 72 241 86C248 72 262 66 266 48Z', p.lin(198, 28, 284, 104, [0, '#59666e'], [0.4, '#262f35'], [1, '#0d1114'])).l('M206 40C208 34 214 34 220 34H262', '#aab5bb', 4, { o: 0.8 });
  p.p('M230 98H252L254 262H228Z', p.lin(228, 0, 254, 0, [0, '#8a5a2c'], [0.3, '#ecc48c'], [0.65, '#c08a50'], [1, '#6b4220'])).l('M238 110C236 160 240 200 237 254M246 120C247 170 244 210 247 250', '#7a4e24', 1.6, { o: 0.5 });
  p.p('M224 232H258L264 306H218Z', p.lin(218, 0, 264, 0, [0, '#59666e'], [0.35, '#eef2f4'], [0.7, '#8d9ba3'], [1, '#39434a'])); for (const y of [246, 268]) p.e(241, y, 4.4, 4.4, '#39434a').e(240, y - 1, 2.4, 2.4, '#eef2f4');
  const blad = 'M170 292C190 290 206 296 218 292L241 284L264 292C276 296 292 290 312 292L308 396C306 422 268 436 241 440C214 436 176 422 174 396Z';
  p.p(blad, '#262f35', { t: 'translate(4 3)' }).p(blad, p.lin(170, 0, 312, 0, [0, '#76838b'], [0.24, '#f1f5f6'], [0.5, '#b4c0c6'], [0.78, '#8d9ba3'], [1, '#4a565e']));
  p.p('M218 292L241 284L264 292C256 330 248 356 241 372C234 356 226 330 218 292Z', p.lin(218, 0, 264, 0, [0, '#ffffff'], [0.6, '#a9b5bb'], [1, '#59666e']), { o: 0.9 }).p('M166 284H216V295H166ZM266 284H316V295H266Z', p.lin(0, 284, 0, 295, [0, '#ffffff'], [1, '#59666e']));
});

/** The side of the community house that runs away to the left, with its flat roof: the front is `buurtpand`, set askew. */
export const buurthuisZij = teken('buurthuis-zij', (p) => {
  p.p('M20 176L92 200H100V424H92L20 392Z', '#7f3a27');
  p.v('M20 176L92 200V424L20 392Z', 'none', () => p.op(maat(plane([20, 176], [92, 200], [92, 424], [20, 392]), 100, 240), () => { for (let r = 0; r < 24; r++) { p.l(`M0 ${r * 10}H100`, '#c9b8a4', 1.2, { o: 0.5 }); for (let i = 0; i < 5; i++) p.l(`M${i * 24 + (r % 2 ? 12 : 0)} ${r * 10}V${r * 10 + 10}`, '#c9b8a4', 1.2, { o: 0.5 }); } p.p(blok(0, 0, 100, 16), '#14060a', { o: 0.4 }); p.p(blok(28, 60, 46, 74), '#f4f2ec').p(blok(33, 66, 36, 62), p.lin(33, 66, 69, 128, [0, '#cfe6f1'], [1, '#5f8ba3'])); }));
  p.p('M12 148L80 172V200L12 174Z', p.lin(0, 148, 0, 200, [0, '#c4ced4'], [1, '#76838b']));
});

/** A joiner's workbench with a thick top, a vice, a shelf below; on it a plank with a nail that stands at (288, 246). */
export const timmerbank = teken('timmerbank', (p) => {
  p.grond(292, 438, 136, 12, 0.4);
  const poot = (x: number, y: number, o: number) => p.p(`M${x} 290H${x + 22}V${y}H${x}Z`, p.lin(x, 0, x + 22, 0, [0, '#d9ab74'], [0.5, '#b98550'], [1, '#7a4f28']), { o });
  p.p('M214 290H232V424H214ZM372 290H390V424H372Z', '#6b4422');
  p.p('M196 384L216 374H402L390 384Z', '#d9ab74').p('M196 384H390V396H196Z', p.lin(0, 384, 0, 396, [0, '#b98550'], [1, '#7a4f28']));
  // A toolbox on the shelf
  p.p(blok(236, 346, 84, 36, 4), p.lin(236, 346, 320, 382, [0, '#f0675a'], [0.5, '#c62f24'], [1, '#7a140d'])).p('M236 346L246 338H328L320 346Z', '#ff9a8c').l('M264 338V328H296V338', '#262f35', 5).p(blok(270, 352, 14, 10, 2), '#dfe5e8');
  poot(188, 436, 1); poot(386, 436, 1);
  // The top
  p.p('M172 274L200 256H424L412 274Z', p.lin(0, 256, 0, 274, [0, '#c99a62'], [1, '#f0cf9c'])).l('M196 266H410M260 259H404', '#a8743c', 1.6, { o: 0.5 });
  p.p('M172 274H412V298H172Z', p.lin(0, 274, 0, 298, [0, '#d9ab74'], [1, '#8a5a2c'])).p('M412 274L424 256V280L412 298Z', '#7a4f28').l('M173 275H411', '#fff0d6', 2.4, { o: 0.8 }).p('M172 298H412V304H172Z', '#2b1608', { o: 0.3 });
  // The plank with the nail
  p.p('M228 264L240 251H376L370 264Z', p.lin(0, 251, 0, 264, [0, '#e8cfa0'], [1, '#fbeac4'])).p('M228 264H370V274H228Z', p.lin(0, 264, 0, 274, [0, '#dcb87e'], [1, '#b0874c'])).p('M370 264L376 251V261L370 274Z', '#94703c').l('M250 258H330M280 254H362', '#c09a5c', 1.4, { o: 0.7 });
  p.p('M286 236L287 257H290L291 236Z', p.lin(286, 0, 291, 0, [0, '#f4f7f8'], [1, '#59666e'])).e(288.5, 236, 7, 2.8, '#59666e').e(288.5, 234.6, 7, 2.6, '#dfe5e8');
});

/** A claw hammer lying level, the grip at (0, 0): the head 74 to its right, its face down. */
export const vuisthamer = teken('vuisthamer', (p) => {
  p.p('M-26 -6C-28 -2 -28 3 -26 7L18 6L70 4V-4L18 -6Z', p.lin(0, -7, 0, 7, [0, '#ffc28a'], [0.4, '#ee7a22'], [1, '#8f3f06'])).p('M20 -4.600L72 -3.400V3.400L20 4.600Z', p.lin(0, -5, 0, 5, [0, '#f0cf9c'], [0.5, '#c99a62'], [1, '#7a4f28']));
  p.p('M64 -10C64 -24 58 -34 44 -40C60 -42 76 -36 82 -22L84 -8L86 12H64Z', p.lin(62, 0, 88, 0, [0, '#eef2f4'], [0.4, '#93a0a8'], [1, '#39434a']));
  p.p('M66 10H84V18H66Z', '#59666e').p('M62 17H88V29C84 32 66 32 62 29Z', p.lin(62, 0, 88, 0, [0, '#ffffff'], [0.45, '#a9b5bb'], [1, '#4a565e'])).l('M68 -10V8', '#ffffff', 2.4, { o: 0.7 });
});

/** A long shovel lying level: the D-grip at (0, 0), the shaft to the right, the blade from 200 to 300; `last` lies on it. */
const langeSchep = (id: string, last?: (p: Teken) => void) => teken(id, (p) => {
  p.l('M-8 -15V15M-6 -15L16 -4M-6 15L16 4', '#262f35', 9).l('M-9 -13V8', '#76838b', 2.6);
  p.p('M12 -6.500H214V6.500H12Z', p.lin(0, -7, 0, 7, [0, '#f0cf9c'], [0.45, '#c99a62'], [1, '#7a4f28'])).l('M24 -2H190', '#8a5a2c', 1.2, { o: 0.5 });
  p.p('M182 -8L226 -9V10L182 8Z', p.lin(0, -9, 0, 10, [0, '#eef2f4'], [0.5, '#8d9ba3'], [1, '#39434a']));
  last?.(p);
  p.p('M218 -12C236 -16 246 -6 256 0C274 8 292 6 304 2L300 14C284 24 250 26 230 18C222 14 216 4 218 -12Z', p.lin(218, -14, 262, 24, [0, '#dfe5e8'], [0.4, '#93a0a8'], [1, '#3b454c'])).l('M222 -10C238 -12 246 -2 258 3C274 10 290 8 301 4', '#ffffff', 2.6, { o: 0.8 });
});
export const schepMetZand = langeSchep('schep-zand', (p) => {
  const d = 'M222 0C228 -22 246 -36 262 -34C280 -30 292 -14 300 6L256 12Z';
  p.p(d, p.lin(230, -34, 290, 12, [0, '#f8e2ae'], [0.5, '#d9ab5f'], [1, '#a5763a']));
  for (let i = 0; i < 22; i++) p.e(r1(234 + los(i, 56)), r1(-14 + los(i + 30, 18)), 1.7, 1.3, i % 2 ? '#8a5a24' : '#fff0c9');
});
export const schepMetPuin = langeSchep('schep-puin', (p) => {
  for (const [x, y, a, s, c] of [[236, -6, -14, 1, '#b5583c'], [272, -4, 20, 1.1, '#8f9ba2'], [254, -22, 8, 1.05, '#c96f50'], [288, -2, -30, 0.7, '#b5583c']] as const) {
    const t = `translate(${x} ${y}) rotate(${a}) scale(${s})`;
    p.p('M-15 -8L-10 -13H17V5L12 10H-15Z', tint(c, -0.4), { t }).p('M-15 -8H12V10H-15Z', c, { t }).p('M-15 -8L-10 -13H17L12 -8Z', tint(c, 0.35), { t });
  }
});

/** A coil of electric wire, tied together at two places; the end sticks out, stripped to the copper. */
export const draadbos = teken('draadbos', (p) => {
  p.grond(236, 404, 182, 20, 0.38);
  const lus = (i: number, voor: boolean) => {
    // Each turn lies a little differently: a bit wider, lower or askew
    const [a, b] = [Math.sin(i * 2.3), Math.cos(i * 1.7)];
    const [cx, cy, rx, ry] = [228 + a * 9, 236 + i * 5.500, 158 + b * 9, 116 + a * 7];
    const d = voor ? `M${r1(cx - rx)} ${r1(cy)}C${r1(cx - rx)} ${r1(cy + ry * 1.32)} ${r1(cx + rx)} ${r1(cy + ry * 1.32)} ${r1(cx + rx)} ${r1(cy)}` : `M${r1(cx - rx)} ${r1(cy)}C${r1(cx - rx)} ${r1(cy - ry * 1.32)} ${r1(cx + rx)} ${r1(cy - ry * 1.32)} ${r1(cx + rx)} ${r1(cy)}`;
    p.l(d, '#0f3a66', 11).l(d, voor ? '#2f86cc' : '#1f6aa6', 8).l(d, '#9fd3f5', 2, { t: 'translate(-1 -2)', o: voor ? 0.85 : 0.5 });
  };
  for (let i = 0; i < 9; i++) lus(i, false);
  for (let i = 0; i < 9; i++) lus(i, true);
  // The ties
  for (const [x, y, t] of [[66, 262, -84], [390, 262, 84]] as const) p.g(`translate(${x} ${y}) rotate(${t})`, () => p.p(blok(-38, -9, 78, 17, 7), p.lin(0, -9, 0, 8, [0, '#59666e'], [0.4, '#262f35'], [1, '#0d1114'])));
  // The loose end
  const eind = 'M330 366C372 396 398 372 424 380';
  p.l(eind, '#0f3a66', 13).l(eind, '#2f86cc', 10).l(eind, '#9fd3f5', 2.4, { t: 'translate(-1 -2)' });
  p.l('M426 380L464 388', '#7a3d14', 8, { cap: 'butt' }).l('M426 379L464 387', '#e08a4a', 5.500, { cap: 'butt' }).l('M428 377L462 384', '#ffd9b0', 1.4).e(426, 380, 3, 6, '#0f3a66');
});

/** The end of the station that runs away to the left: its wall and the slope of its roof (the front is `stationshal`, set askew). */
export const stationZij = teken('station-zij', (p) => {
  p.p('M24 230L80 248V428L24 402Z', '#7f3a27');
  p.v('M24 230L80 248V428L24 402Z', 'none', () => p.op(maat(plane([24, 230], [80, 248], [80, 428], [24, 402]), 80, 182), () => { for (let r = 0; r < 15; r++) { p.l(`M0 ${r * 13}H80`, '#c9a792', 1.2, { o: 0.5 }); for (let i = 0; i < 4; i++) p.l(`M${i * 26 + (r % 2) * 13} ${r * 13}V${r * 13 + 13}`, '#c9a792', 1.2, { o: 0.4 }); } }));
  p.p('M24 384L80 408V428L24 402Z', '#59666e').p('M14 226L74 250L98 204L56 190Z', p.lin(14, 190, 98, 250, [0, '#4a565e'], [1, '#262f35'])).l('M14 228L74 252', '#c9bda6', 5);
});

/** One leaf on a twig, from its stalk at (x, y), `l` long, pointing `a` radians: a pointed oval that bends a little. */
const blaadje = (x: number, y: number, l: number, a: number) => {
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const q = (u: number, v: number) => `${r1(x + (u * c - v * s) * l)} ${r1(y + (u * s + v * c) * l)}`;
  return `M${q(0, 0)}C${q(0.2, -0.36)} ${q(0.7, -0.3)} ${q(1, 0.06)}C${q(0.7, 0.26)} ${q(0.25, 0.3)} ${q(0, 0)}Z`;
};

/** A shrub in the garden: stems from one foot, leaves that lie over each other from dark (inside) to light (where the sun falls); `scheut`: one long shoot at the top right, cut at (193, 204). */
const bladstruik = (id: string, scheut: boolean) => teken(id, (p) => {
  let zaad = 7;
  const w = () => { zaad = (zaad * 16807) % 2147483647; return zaad / 2147483647; };
  p.grond(122, 424, 104, 13, 0.4);
  const tak = (d: string, b: number) => p.l(d, '#4a2f18', b + 2).l(d, '#8a5f38', b).l(d, '#c49a68', b * 0.3, { t: `translate(${-b * 0.2} 0)` });
  for (const [d, b] of [['M116 424C108 370 76 320 58 256', 9], ['M120 424C118 360 108 290 104 206', 10], ['M126 424C134 366 160 330 182 288', 9], ['M112 424C92 396 62 372 42 338', 7], ['M130 424C146 400 160 384 172 350', 6]] as const) tak(d, b);
  const laag = (n: number, k: string, r0: number, rr: number, l: number, dx: number, dy: number) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = w() * Math.PI * 2, r = r0 + rr * Math.sqrt(w());
      // Wider at the top than at the foot, with an uneven edge
      const y = 278 + dy + Math.sin(a) * r * 104, x = 118 + dx + Math.cos(a) * r * (92 - Math.max(0, y - 300) * 0.26) + Math.sin(y * 0.09) * 8;
      d += blaadje(x, y, l * (0.8 + w() * 0.5), Math.atan2(y - 330, x - 118) + (w() - 0.5) * 1.7);
    }
    p.p(d, k);
  };
  laag(120, '#1d4a22', 0, 0.9, 30, 0, 6); laag(110, '#2f6b2e', 0, 0.98, 27, 0, 2);
  laag(95, '#4a8a38', 0, 0.98, 25, -6, -8); laag(60, '#74b04c', 0, 0.86, 23, -20, -28); laag(26, '#a5d072', 0, 0.7, 19, -32, -46);
  if (!scheut) return;
  // The long shoot that is being cut, clear of the leaves
  tak('M160 296C176 280 190 250 193 206', 8); p.e(193, 205, 5.500, 2.500, '#f0d9ae');
  p.p(blaadje(186, 262, 28, 0.2) + blaadje(180, 274, 26, -2.6), '#2f6b2e').p(blaadje(191, 238, 27, -0.5) + blaadje(172, 284, 28, 0.7), '#5a9a3c').p(blaadje(178, 292, 32, -2.9) + blaadje(150, 312, 30, -0.9) + blaadje(148, 286, 28, 0.5), '#4a8a38').p(blaadje(152, 306, 26, -0.3), '#74b04c');
});
export const snoeistruik = bladstruik('snoeistruik', true);
export const struik = bladstruik('struik', false);

/** The top that was cut off the shoot, lying on the ground: twigs with their leaves. */
export const snoeitak = teken('snoeitak', (p) => {
  p.grond(268, 428, 56, 7, 0.32);
  for (const [d, b] of [['M222 424C250 416 280 414 312 398', 7], ['M262 417C274 404 284 396 290 382', 4]] as const) p.l(d, '#4a2f18', b + 2).l(d, '#8a5f38', b).l(d, '#c49a68', b * 0.3);
  p.e(221, 424, 3, 5, '#f0d9ae');
  p.p([[250, 417, 1.1], [276, 412, 0.9], [300, 404, 0.8], [290, 384, 0.1], [278, 398, 2.9]].map(([x, y, a]) => blaadje(x!, y!, 27, a!)).join(''), '#2f6b2e');
  p.p([[246, 418, -1.9], [268, 413, -2.2], [311, 398, 0.1], [310, 398, -0.8], [290, 383, -1.4], [290, 384, -2.3], [296, 406, -1]].map(([x, y, a]) => blaadje(x!, y!, 28, a!)).join(''), '#5a9a3c');
});

/** Long loppers, their bolt at (0, 0): the hook and the lower handle (to (112, 14)), and the upper handle (to (100, -26)). */
const greep = (p: Teken, x: number, y: number) => {
  const [mx, my] = [x * 0.52, y * 0.3];
  p.l(`M4 ${y > 0 ? 3 : -3}Q${mx} ${my} ${r1(x * 0.62)} ${r1(y * 0.62)}`, '#39434a', 9).l(`M4 ${y > 0 ? 3 : -3}Q${mx} ${my} ${r1(x * 0.62)} ${r1(y * 0.62)}`, '#c3ced5', 5);
  p.l(`M${r1(x * 0.58)} ${r1(y * 0.56)}L${x} ${y}`, '#7a1710', 13).l(`M${r1(x * 0.58)} ${r1(y * 0.56)}L${x} ${y}`, '#d8402f', 10).l(`M${r1(x * 0.62)} ${r1(y * 0.6 - 2.5)}L${x - 4} ${r1(y - 2.5)}`, '#ffb0a0', 2, { o: 0.8 });
};
export const takkenschaar = teken('takkenschaar', (p) => {
  greep(p, 126, -26); greep(p, 128, 14);
  p.p('M8 7C-14 13 -44 13 -62 1C-66 -3 -60 -6 -56 -4C-40 4 -20 3 -4 -7Z', p.lin(0, -6, 0, 18, [0, '#c3ced5'], [1, '#4b565e']));
});
export const takkenmes = teken('takkenmes', (p) => {
  p.p('M8 -7C-14 -17 -44 -16 -64 -4C-46 0 -22 5 -2 7Z', p.lin(0, -20, 0, 8, [0, '#8d9aa3'], [0.55, '#dfe5e8'], [1, '#ffffff'])).l('M-62 -4C-46 0 -22 5 -4 6', '#ffffff', 1.6);
  p.e(1, 1, 9, 9, '#39434a').e(0, 0, 7.500, 7.500, p.lin(-6, -6, 6, 6, [0, '#ffffff'], [1, '#7f8c95'])).p('M-4 -1H4V1H-4Z', '#39434a');
});
