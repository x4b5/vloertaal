import { kijk, zij } from './ruimte';
import { blok, teken, tint } from './teken';
import { GROND, wielen } from './voertuigen';

/** The weaker pictures of the review of 26 December 2026, group 8: small things of the house and the workshop. */

const kans = (i: number) => { const x = Math.sin(i * 77.3 + 2.9) * 31415.9265; return x - Math.floor(x); };

/** A sharpening steel, upright: a thin round rod with fine grooves, the guard and the handle under it. The rod runs from (0, 0) up to (0, -300). */
export const wetstaal = teken('wetstaal', (p) => {
  p.p('M-9 0V-286C-9 -300 9 -300 9 -286V0Z', p.lin(-9, 0, 9, 0, [0, '#6d7a83'], [0.35, '#ffffff'], [0.6, '#b4bfc6'], [1, '#4a555c']));
  for (const x of [-6, -3, 0, 3, 6]) p.l(`M${x} -4V-284`, '#4a555c', 0.9, { o: 0.55 });
  p.p('M-34 -4C-20 -12 20 -12 34 -4C36 4 30 10 0 10S-36 4 -34 -4Z', p.lin(0, -10, 0, 10, [0, '#dfe6ea'], [1, '#59656d']));
  p.p('M-13 8H13C18 40 18 90 12 124C8 132 -8 132 -12 124C-18 90 -18 40 -13 8Z', p.lin(-16, 0, 16, 0, [0, '#4a555c'], [0.35, '#2b343a'], [1, '#0b0e10'])).l('M-7 20C-10 52 -10 90 -7 118', '#8d99a1', 3, { o: 0.6 }).e(0, 140, 9, 9, 'none', { stroke: '#8d99a1', sw: 4 });
});

/** A dinner plate on the table: the rim stands up, the well lies deeper, a thin blue line. */
export const etensbord = teken('etensbord', (p) => {
  p.grond(240, 300, 206, 62, 0.34);
  p.e(240, 262, 128, 34, '#7f8f99').e(240, 252, 204, 84, p.lin(0, 170, 0, 340, [0, '#dfe7eb'], [0.6, '#a9b8c0'], [1, '#76868f'])).e(240, 242, 204, 84, p.lin(60, 170, 420, 320, [0, '#ffffff'], [0.5, '#f1f5f7'], [1, '#d3dde2']));
  p.e(240, 243, 190, 77, 'none', { stroke: '#4f94c8', sw: 3.4 }).e(240, 250, 138, 53, p.lin(0, 196, 0, 304, [0, '#a9b9c1'], [0.5, '#e6edf0'], [1, '#ffffff'])).e(240, 256, 128, 47, p.lin(110, 210, 360, 300, [0, '#f7fafb'], [1, '#dbe4e8']));
  p.l('M62 224C82 194 128 174 184 167', '#ffffff', 8, { o: 0.95 }).l('M150 268C172 286 204 296 240 298', '#ffffff', 5, { o: 0.9 });
});

/** A towel over a rail: soft folds, terry loops, a woven band and a hem with short threads. */
export const badhanddoek = teken('badhanddoek', (p) => {
  for (const x of [44, 408]) p.p(blok(x, 62, 28, 62, 9), p.lin(x, 0, x + 28, 0, [0, '#ffffff'], [0.5, '#aab6bd'], [1, '#59656d']));
  p.p(blok(52, 82, 376, 22, 11), p.lin(0, 82, 0, 104, [0, '#ffffff'], [0.4, '#c5ced4'], [1, '#59656d']));
  p.p('M150 88H372C378 180 372 290 378 372C340 380 200 380 156 372Z', p.lin(150, 0, 378, 0, [0, '#7fa9c4'], [1, '#4f7d9b']));
  const voor = 'M118 96C118 74 130 70 146 70H334C350 70 358 76 358 98C352 190 362 300 356 402C330 410 300 400 274 406C240 414 214 402 186 408C160 412 138 404 114 408C120 300 112 200 118 96Z';
  p.v(voor, p.lin(114, 0, 360, 0, [0, '#cfe6f3'], [0.3, '#f4fbff'], [0.7, '#c3dfee'], [1, '#8ab4cc']), () => {
    p.l('M168 100C160 200 176 300 164 408M232 96C240 200 222 300 238 408M300 98C292 200 308 300 296 406', '#6f9db8', 13, { o: 0.32 }).l('M180 100C172 200 188 300 176 408M246 96C254 200 236 300 252 408M312 98C304 200 320 300 308 406', '#ffffff', 9, { o: 0.65 });
    let s = ''; for (let y = 108; y < 330; y += 8) for (let x = 122; x < 354; x += 9) s += `M${(x + kans(x * y) * 5).toFixed(0)} ${y + (x % 2) * 4}l2 3`; p.l(s, '#6f9db8', 1.5, { o: 0.4 });
    p.p('M108 336C180 346 290 328 364 338V372C290 362 180 380 108 370Z', '#2f78b7').l('M108 345C180 355 290 337 364 347M108 361C180 371 290 353 364 363', '#dff0fa', 2.4);
    p.p('M112 70H362V100C300 112 180 112 112 100Z', p.lin(0, 70, 0, 110, [0, '#ffffff'], [1, '#a9cbe0', 0])).l('M112 396C180 402 290 390 362 396', '#6f9db8', 2.4, { o: 0.8 });
  });
  let f = ''; for (let i = 0; i < 48; i++) f += `M${118 + i * 5} ${403 + (i % 5)}l${(kans(i) * 3 - 1.5).toFixed(1)} 12`; p.l(f, '#cfe6f3', 1.9).l(f, '#6f9db8', 0.7, { t: 'translate(1.4 0)' });
});

/** Dust and crumbs on the floor, for the hand brush. */
export const veegsel = teken('veegsel', (p) => {
  p.p('M330 414C344 402 362 404 376 396C396 390 416 398 430 404C444 406 452 412 446 418C414 424 356 424 330 414Z', '#8a8073', { o: 0.55 });
  for (let i = 0; i < 70; i++) { const x = 326 + kans(i) * 126; const y = 398 + kans(i + 80) * 22; p.p(`M${x} ${y}l${3 + kans(i + 5) * 6} -${2 + kans(i + 9) * 4}l${2 + kans(i) * 4} ${3 + kans(i + 3) * 4}Z`, ['#6b5b46', '#a08c6c', '#c9b48e', '#4a4238'][i % 4]); }
  p.l('M352 404C366 390 384 412 398 396M410 414C420 402 432 408 440 398', '#6d747a', 2);
});

/** A chain round the bars of a gate, with a padlock on it. */
export const hangslot = teken('hangslotketting', (p) => {
  for (let i = 0; i < 7; i++) { const x = 186 + i * 18; const y = 236 + Math.sin((i / 6) * Math.PI) * 14; p.g(`translate(${x} ${y}) rotate(${i % 2 ? 8 : -8})`, () => (i % 2 ? p.p(blok(-12, -3.5, 24, 7, 3.5), '#59656d').l('M-10 -1.500H10', '#dfe6ea', 1.6) : p.p(blok(-12, -8, 24, 16, 8), 'none', { stroke: '#39434a', sw: 6.5 }).p(blok(-12, -8, 24, 16, 8), 'none', { stroke: '#c5ced4', sw: 3.4 }))); }
  p.l('M222 290V268C222 244 258 244 258 268V290', '#4a555c', 13).l('M220 290V268C220 246 256 244 256 266V290', '#dfe6ea', 5);
  p.p(blok(206, 284, 68, 56, 8), '#7d5a08', { t: 'translate(3 5)' }).p(blok(206, 284, 68, 56, 8), p.lin(206, 284, 274, 340, [0, '#ffe07a'], [0.45, '#d9a51f'], [1, '#8f6210'])).l('M212 292H268', '#fff5cf', 3).e(240, 308, 7, 7, '#14181b').p('M237 310H243L245 326H235Z', '#14181b');
});

/** A lifebuoy: a round ring with four white bands, the grab rope runs round it and is tied at each band. */
export const reddingsboei = teken('reddingsboei', (p) => {
  p.grond(246, 452, 130, 12, 0.35);
  const c = 240; const cy = 234; const pt = (r: number, a: number) => [c + Math.cos((a * Math.PI) / 180) * r, cy + Math.sin((a * Math.PI) / 180) * r];
  const ring = (r: number, w: number, dx: number, dy: number, k: string) => p.e(c + dx, cy + dy, r, r, 'none', { stroke: k, sw: w });
  let touw = '';
  for (const a of [45, 135, 225, 315]) { const [x0, y0] = pt(196, a + 8); const [x1, y1] = pt(196, a + 82); const [mx, my] = pt(238, a + 45); touw += `M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}`; }
  p.l(touw, '#7d5a30', 11).l(touw, '#ecd3a0', 7).l(touw, '#a8834c', 7, { dash: '2 7' });
  ring(142, 104, 8, 8, '#6b120c'); ring(142, 104, 0, 0, '#d8392b'); ring(158, 46, -3, -4, '#ee5a48'); ring(168, 14, -4, -6, '#ff9a88'); ring(104, 20, 0, 1, '#9c2016');
  for (const a of [45, 135, 225, 315]) {
    const seg = (r0: number, r1: number, d: number) => { const [a0, b0] = pt(r1, a - d); const [a1, b1] = pt(r1, a + d); const [a2, b2] = pt(r0, a + d); const [a3, b3] = pt(r0, a - d); return `M${a0} ${b0}A${r1} ${r1} 0 0 1 ${a1} ${b1}L${a2} ${b2}A${r0} ${r0} 0 0 0 ${a3} ${b3}Z`; };
    p.p(seg(89, 196, 11), a < 100 ? '#c3ced4' : '#eef2f4').p(seg(130, 184, 11), a < 100 ? '#e3eaed' : '#ffffff').p(seg(89, 104, 11), '#93a3ac');
    p.l((() => { const [x0, y0] = pt(90, a); const [x1, y1] = pt(199, a); return `M${x0} ${y0}L${x1} ${y1}`; })(), '#7d5a30', 9).l((() => { const [x0, y0] = pt(90, a); const [x1, y1] = pt(199, a); return `M${x0} ${y0}L${x1} ${y1}`; })(), '#ecd3a0', 6);
  }
});

/** Pieces of fruit in a child's bowl with a small spoon. */
export const fruitkom = teken('fruitkom', (p) => {
  p.grond(230, 412, 176, 17, 0.36);
  p.e(230, 256, 180, 58, '#ffffff').e(230, 262, 168, 50, '#2b6f9e');
  p.v('M62 262C62 200 398 200 398 262C398 330 62 330 62 262Z', '#2b6f9e', () => {
    const banaan = (x: number, y: number) => p.e(x, y + 9, 36, 25, '#d9b04a').e(x, y, 36, 25, p.rad(x - 8, y - 8, 40, 30, [0, '#fffbe0'], [0.7, '#f7e6a0'], [1, '#dfbd58'])).l(`M${x - 8} ${y}l-7 -3M${x + 8} ${y - 1}l7 -3M${x} ${y + 5}v6`, '#a8823a', 2.6);
    const appel = (x: number, y: number, h: number) => p.g(`translate(${x} ${y}) rotate(${h})`, () => p.p('M-40 -8C-24 -30 24 -30 40 -8L30 16C10 26 -14 26 -32 16Z', p.lin(0, -24, 0, 22, [0, '#fffbe6'], [1, '#ecd9a0'])).p('M-40 -8C-24 -30 24 -30 40 -8L36 -2C22 -20 -22 -20 -37 -2Z', '#c92a1f'));
    const aardbei = (x: number, y: number, h: number) => p.g(`translate(${x} ${y}) rotate(${h})`, () => p.p('M-26 -20C-10 -30 14 -30 28 -18C32 4 14 30 0 36C-16 28 -32 2 -26 -20Z', p.rad(-6, -10, 34, 44, [0, '#ff7a68'], [0.6, '#dd2f25'], [1, '#8c1711'])).p('M-14 -12C-4 -18 10 -18 16 -10C16 4 8 16 0 20C-8 14 -16 2 -14 -12Z', '#ffd3c8', { o: 0.85 }));
    banaan(110, 246); appel(190, 232, -14); aardbei(262, 236, 16); banaan(334, 240); aardbei(150, 276, -22); banaan(222, 284); appel(306, 282, 12); banaan(372, 272); aardbei(92, 284, 30);
    for (const [x, y] of [[238, 250], [286, 256], [180, 262], [262, 296], [128, 262]]) p.e(x, y, 13, 12, p.rad(x - 4, y - 5, 16, 15, [0, '#8fa6e0'], [1, '#26346e'])).e(x - 4, y - 5, 3, 2, '#ffffff', { o: 0.8 });
  });
  p.v('M50 256C58 306 144 316 230 316S402 306 410 256C406 350 340 408 230 408S54 350 50 256Z', p.lin(50, 0, 410, 0, [0, '#8fd0f2'], [0.35, '#3f9bd0'], [1, '#1d5c86']), () => p.l('M70 312C84 360 126 386 168 396', '#ffffff', 9, { o: 0.55 })).l('M50 257C58 307 144 317 230 317S402 307 410 257', '#dff2fb', 7);
  p.g('translate(296 252) rotate(38)', () => p.p('M-5 -20C-6 -60 -10 -130 -8 -168C-6 -178 10 -178 12 -168C12 -130 7 -60 5 -20Z', p.lin(-10, 0, 12, 0, [0, '#ffb27a'], [0.5, '#f07a2c'], [1, '#a84a10'])).p('M-20 6C-20 -18 -8 -26 0 -26S20 -18 20 6C20 26 10 34 0 34S-20 26 -20 6Z', p.lin(-20, 0, 20, 0, [0, '#ffc79c'], [0.5, '#f58a40'], [1, '#b85414'])).e(0, 6, 13, 19, '#c9601a', { o: 0.55 }));
});

/** A brick arch over a passage; the curve itself is marked. */
export const stenenboog = teken('stenenboog', (p) => {
  p.grond(240, 440, 210, 13, 0.36);
  p.p('M56 60H424V436H336V250A96 96 0 0 0 144 250V436H56Z', p.lin(56, 0, 424, 0, [0, '#c4694c'], [0.5, '#b4573c'], [1, '#8a3d28']));
  p.v('M56 60H424V436H336V250A96 96 0 0 0 144 250V436H56Z', 'none', () => { let v = ''; for (let r = 0; r < 20; r++) { v += `M56 ${60 + r * 20}H424`; for (let k = 0; k < 11; k++) v += `M${56 + k * 40 + (r % 2) * 20} ${60 + r * 20}v20`; } p.l(v, '#e2b8a4', 2.6); });
  for (let i = 0; i < 17; i++) { const a = Math.PI + (i * Math.PI) / 17 + 0.012; const b = a + Math.PI / 17 - 0.024; const q = (r: number, h: number) => `${(240 + Math.cos(h) * r).toFixed(1)} ${(250 + Math.sin(h) * r).toFixed(1)}`; p.p(`M${q(97, a)}L${q(146, a)}L${q(146, b)}L${q(97, b)}Z`, tint(i % 3 ? '#d98a5c' : '#c97548', kans(i) * 0.12), { stroke: '#f0d5c4', sw: 2 }); }
  p.p('M144 250A96 96 0 0 1 240 154V170A80 80 0 0 0 160 250V436H144Z', '#5e2817').p(blok(48, 44, 384, 20, 3), p.lin(0, 44, 0, 64, [0, '#eef2f4'], [1, '#9aa8b0']));
  p.l('M122 250A118 118 0 0 1 358 250', '#5b2a86', 17).l('M122 248A118 118 0 0 1 358 248', '#9a5fd0', 11);
});

/** A dent in the door of a car: the paint folds in, the light bends round the edge. Drawn in its own box, set on a door of `Auto`. */
export const deukplek = teken('deukplek', (p) => {
  const d = 'M196 318C190 300 214 290 238 294C262 284 306 290 318 312C332 330 316 352 292 356C264 368 222 362 208 346C196 340 192 330 196 318Z';
  p.gloed(256, 326, 92, 54, '#0a2038', 0.5).p(d, p.rad(250, 312, 78, 48, [0, '#0f3357'], [0.5, '#1a5488'], [1, '#2f7ab8']));
  p.p('M202 322C222 300 282 298 312 316C286 312 238 314 202 322Z', '#081a2e', { o: 0.55 }).l('M206 344C226 362 268 366 294 354C312 348 322 334 318 318', '#d5ecfb', 5, { o: 0.95 }).l('M222 338C246 350 280 348 300 334', '#6db1e6', 6, { o: 0.55 });
});

/** A butcher's knife lying along x: the heel of the blade at (0, 0), the tip at (-250, 10), the handle to the right. Its edge is down. */
export const slagersmes = teken('slagersmes', (p) => {
  p.p('M4 -26C-90 -34 -180 -26 -252 14C-200 30 -90 34 4 28Z', p.lin(0, -30, 0, 32, [0, '#8d99a1'], [0.4, '#eef2f4'], [0.7, '#b4bfc6'], [1, '#ffffff']), { stroke: '#59656d', sw: 2 }).l('M-4 22C-90 27 -190 24 -240 14', '#ffffff', 3);
  p.p('M4 -28H22V30H4Z', '#59656d').p('M22 -24C70 -28 120 -24 160 -20C170 -4 168 14 158 26C120 18 70 26 22 26Z', p.lin(0, -26, 0, 26, [0, '#4a555c'], [0.5, '#262e33'], [1, '#0b0e10']));
  for (const x of [48, 92, 136]) p.e(x, 0, 6, 6, '#dfe6ea').e(x, 0, 2.4, 2.4, '#59656d');
});

/** The front of a police uniform over a bust (120 x 134): the yellow band with POLITIE, the zip, a badge, epaulettes. */
export const politieJas = () => (
  <g>
    <path d="M60 97V134" stroke="#10182a" strokeWidth="1.600" />
    <path d="M10 111.500H110V124H10Z" fill="#e6ee3a" />
    <path d="M10 110H110V112.200H10ZM10 123.300H110V125.500H10Z" fill="#dfe6ea" />
    <path d="M46 94L58.500 105L52 109L40.500 97ZM74 94L61.500 105L68 109L79.500 97Z" fill="#33466b" />
    <text x="60" y="121" fontSize="9.500" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif" textAnchor="middle" letterSpacing=".6" fill="#16213a">POLITIE</text>
    <path d="M27 100L38 96.500L39 99L28 102.500ZM93 100L82 96.500L81 99L92 102.500Z" fill="#e8b423" />
  </g>
);

/** The outline of a caravan from the side (x forward, z up; 72 units is a metre): from its nose at the floor over the front window and the roof to the tail. */
const NEUS: [number, number][] = [[352, 32], [364, 46], [371, 66], [372, 84], [366, 98], [348, 136], [336, 160], [324, 174], [306, 183], [282, 188]];
/** The same line as a smooth curve, each corner cut twice. */
const ROND = [0, 1].reduce<[number, number][]>((q) => [q[0], ...q.slice(1).flatMap(([x, z], i): [number, number][] => [[q[i][0] * 0.75 + x * 0.25, q[i][1] * 0.75 + z * 0.25], [q[i][0] * 0.25 + x * 0.75, q[i][1] * 0.25 + z * 0.75]]), q[q.length - 1]], NEUS);
const STAART: [number, number][] = [[48, 188], [30, 184], [20, 174], [14, 156], [10, 40], [14, 32]];

/** A caravan from its front corner: the round nose with its big window, the roof, the side with the door, the drawbar to the towing car. */
export const caravan3d = teken('caravan3d', (p) => {
  const B = 160;
  const r = kijk(452, B, 190, { hoek: 36, neer: 9, ver: 1900 }, [10, 470, 428]);
  const naar = ([x, y]: readonly [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const vlak = (pts: [number, number, number][]) => `M${pts.map((q) => naar(r(...q))).join('L')}Z`;
  const [mx, my] = r(187, B / 2, 0);
  p.grond(mx, my + 6, 192, 46, 0.5);
  p.p(vlak([[18, 10, 0], [356, 10, 0], [356, B, 0], [18, B, 0]]), '#0c0f11', { o: 0.4 });
  // Under the floor: dark, the far wheel, the steadies
  p.p(vlak([[20, 12, 14], [350, 12, 14], [350, B - 12, 14], [350, B - 12, 36], [20, B - 12, 36], [20, 12, 36]]), '#14181b');
  p.op(zij(r, GROND, B - 26), () => p.e(176, GROND - 23, 23, 23, '#0d1012'));
  // The drawbar: two beams that meet at the coupling, the jockey wheel, the gas box is under the nose
  const balk = (a: [number, number, number], b: [number, number, number], w: number) => { const [p0, p1] = [r(...a), r(...b)]; p.l(`M${naar(p0)}L${naar(p1)}`, '#14181b', w + 3).l(`M${naar(p0)}L${naar(p1)}`, '#7f8b93', w).l(`M${naar(p0)}L${naar(p1)}`, '#dfe6ea', 2, { t: 'translate(0 -2.500)' }); };
  balk([340, B - 34, 34], [430, B / 2 + 4, 34], 8); balk([340, 34, 34], [430, B / 2 - 4, 34], 9);
  const [sx, sy] = r(408, B / 2 - 10, 34); const [gx, gy] = r(408, B / 2 - 10, 0);
  p.l(`M${sx} ${sy - 34}L${gx} ${gy - 14}`, '#39434a', 11).l(`M${sx - 1.5} ${sy - 32}L${gx - 1.5} ${gy - 14}`, '#dfe6ea', 5).l(`M${sx - 12} ${sy - 34}H${sx + 12}`, '#39434a', 5).e(gx, gy - 10, 12, 12, '#14181b').e(gx, gy - 10, 5, 5, '#aab6bd');
  const [kx, ky] = r(444, B / 2, 38); const [k0, k1] = r(424, B / 2, 36);
  p.l(`M${k0} ${k1}L${kx} ${ky}`, '#14181b', 17).l(`M${k0} ${k1 - 2}L${kx} ${ky - 2}`, '#8d99a1', 9).l(`M${k0} ${k1 - 4}L${kx - 4} ${ky - 14}`, '#c8342b', 5);
  // The nose and the roof, strip by strip: the light falls from above
  for (let i = 0; i < ROND.length - 1; i++) {
    const [a, b] = [ROND[i], ROND[i + 1]];
    const steil = (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]);
    const kleur = tint('#c3ced4', b[0] > a[0] ? -0.32 + 0.3 * (1 - steil) : 0.75 * (1 - steil) - 0.06);
    p.p(vlak([[a[0], 0, a[1]], [a[0], B, a[1]], [b[0], B, b[1]], [b[0], 0, b[1]]]), kleur, { stroke: kleur, sw: 1.4 });
  }
  p.p(vlak([[282, 0, 188], [282, B, 188], [48, B, 188], [48, 0, 188]]), '#f6f9fa').p(vlak([[48, 0, 188], [48, B, 188], [30, B, 184], [30, 0, 184]]), '#e3eaed');
  p.p(vlak([[190, 50, 189], [240, 50, 189], [240, 110, 189], [190, 110, 189]]), '#aebbc3').p(vlak([[194, 54, 193], [236, 54, 193], [236, 106, 193], [194, 106, 193]]), '#dfe8ec').p(vlak([[60, 60, 189], [96, 60, 189], [96, 100, 189], [60, 100, 189]]), '#c5d0d6');
  // The front window, the stripe round the nose, the lid of the gas box, the reflectors
  const op = (t: number, k: number): [number, number] => { const [a, b] = [NEUS[k], NEUS[k + 1]]; return [a[0] + (b[0] - a[0]) * t + 0.6, a[1] + (b[1] - a[1]) * t]; };
  const w0 = op(0.16, 4); const w1 = op(0.86, 5);
  const ruit = (a: [number, number], b: [number, number], y0: number, y1: number) => vlak([[a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1 - 4, b[1]], [b[0], y0 + 4, b[1]]]);
  const [ra, rb] = [r(w1[0], 10, w1[1]), r(w0[0], B - 10, w0[1])];
  p.p(ruit(w0, w1, 10, B - 10), '#20272c', { stroke: '#20272c', sw: 5 }).p(ruit(op(0.26, 4), op(0.72, 5), 15, B - 15), p.lin(ra[0], ra[1], rb[0], rb[1], [0, '#cfe6f1'], [0.35, '#6e93a6'], [1, '#22343f']));
  p.p(vlak([[w0[0], 34, w0[1] + 2], [w0[0], 54, w0[1] + 2], [w1[0], 82, w1[1] - 4], [w1[0], 62, w1[1] - 4]]), '#ffffff', { o: 0.35 });
  p.p(vlak([[372, 0, 84], [372, B, 84], [371.500, B, 73], [371.500, 0, 73]]), '#2a72ad').p(vlak([[371.300, 0, 70], [371.300, B, 70], [371, B, 66], [371, 0, 66]]), '#7fb8e2');
  p.l(`M${naar(r(371, 26, 66))}L${naar(r(364, 26, 47))}L${naar(r(364, B - 26, 47))}L${naar(r(371, B - 26, 66))}`, '#6d7a83', 2.4);
  for (const y of [14, B - 14]) { const [x, z] = r(367, y, 54); p.e(x, z, 5, 6, '#f2a63a', { stroke: '#a86a10', sw: 1.4 }); }
  // The near side
  p.op(zij(r, GROND), () => {
    const d = `M${[...ROND, ...STAART].map(([x, z]) => `${x} ${GROND - z}`).join('L')}Z`;
    const y = (z: number) => GROND - z;
    p.v(d, p.lin(0, y(188), 0, y(32), [0, '#ffffff'], [0.55, '#f1f5f7'], [1, '#c3ced5']), () => {
      p.p(`M8 ${y(190)}H374V${y(170)}H8Z`, '#e9eff2').p(`M8 ${y(58)}H374V${y(30)}H8Z`, '#d3dde2').p(`M8 ${y(42)}H374V${y(30)}H8Z`, '#a9b8c0');
      p.p(`M8 ${y(84)}H374V${y(73)}H8Z`, '#3f8fd0').p(`M8 ${y(70)}H374V${y(66)}H8Z`, '#8cc4ee');
      p.l(`M8 ${y(168)}H374`, '#b4c1c8', 2).l(`M8 ${y(58)}H374`, '#8fa0a9', 2);
      // The arch
      p.p(`M144 ${y(28)}C144 ${y(70)} 208 ${y(70)} 208 ${y(28)}Z`, '#14181b').l(`M142 ${y(30)}C142 ${y(74)} 210 ${y(74)} 210 ${y(30)}`, '#8d99a1', 4);
    });
    const raam = (x: number, b: number, z0: number, z1: number) => { p.p(blok(x, y(z1), b, z1 - z0, 6), '#20272c').p(blok(x + 4, y(z1) + 4, b - 8, z1 - z0 - 8, 4), p.lin(x, y(z1), x + b, y(z0), [0, '#c4dfec'], [0.4, '#5f8497'], [1, '#22343f'])).p(`M${x + b * 0.3} ${y(z0) - 4}L${x + b * 0.5} ${y(z1) + 4}H${x + b * 0.66}L${x + b * 0.46} ${y(z0) - 4}Z`, '#ffffff', { o: 0.3 }).p(blok(x + 5, y(z1) + 4, 9, z1 - z0 - 8, 2), '#f3e6cc', { o: 0.85 }).p(blok(x + b - 14, y(z1) + 4, 9, z1 - z0 - 8, 2), '#f3e6cc', { o: 0.6 }); };
    raam(274, 58, 100, 146); raam(36, 76, 100, 150);
    // The door with its step
    p.p(blok(222, y(166), 44, 128, 7), '#8d99a1').p(blok(224, y(164), 40, 124, 6), p.lin(224, 0, 264, 0, [0, '#ffffff'], [1, '#e3eaed'])).p(`M224 ${y(84)}H264V${y(73)}H224Z`, '#3f8fd0'); raam(231, 26, 112, 150);
    p.p(blok(228, y(98), 10, 6, 2), '#39434a').p(blok(224, y(28), 40, 5, 2), '#59656d').p(blok(126, y(152), 40, 24, 3), '#c5d0d6').l(`M130 ${y(146)}H162M130 ${y(140)}H162M130 ${y(134)}H162`, '#8d99a1', 2);
    p.p(blok(18, y(62), 9, 18, 2), '#c8342b').p(blok(350, y(54), 8, 5, 1), '#f2a63a');
    p.l(`M30 ${y(32)}L24 ${y(2)}M18 ${y(1)}H32M334 ${y(32)}L340 ${y(2)}M334 ${y(1)}H347`, '#4a555c', 5);
  });
  wielen(p, r, [176], GROND - 23, 23, 6);
  // The awning rail and the light on the edge of the roof
  const rand = [...ROND.filter(([, z]) => z > 98), ...STAART.slice(0, 4)]; p.l(`M${rand.map(([x, z]) => naar(r(x, 0, z))).join('L')}`, '#9aa8b0', 3.4).l(`M${rand.map(([x, z]) => naar(r(x, 0, z + 1.5))).join('L')}`, '#ffffff', 1.8);
});
