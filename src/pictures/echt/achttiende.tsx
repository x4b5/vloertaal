import { kijk, voor, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Stop, type Teken } from './teken';

/** Things of the fourteenth group of the weaker pictures (26 December 2026). */

const STAAL: Stop[] = [[0, '#7b8a93'], [0.3, '#f6f8f9'], [0.65, '#aab6bc'], [1, '#59656c']];
const vier = (...q: [number, number][]) => `M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
/** A closed box standing in the room at (x, y, z): the near side, the front (right) and the top. */
function kist(p: Teken, r: Plek, [x, y, z]: number[], [l, b, h]: number[], hex: string): void {
  p.p(vier(r(x, y, z), r(x + l, y, z), r(x + l, y, z + h), r(x, y, z + h)), tint(hex, 0.06));
  p.p(vier(r(x + l, y, z), r(x + l, y + b, z), r(x + l, y + b, z + h), r(x + l, y, z + h)), tint(hex, -0.3));
  p.p(vier(r(x, y, z + h), r(x + l, y, z + h), r(x + l, y + b, z + h), r(x, y + b, z + h)), tint(hex, 0.36));
}

/** What changes from season to season round the one tree. */
interface Jaargetij { lucht: [string, string, string]; bos: string; verte: string; veld: [string, string]; voor: [string, string]; dak: [string, string]; blad?: string[] }
const JAAR: Record<'lente' | 'zomer' | 'herfst' | 'winter', Jaargetij> = {
  lente: { lucht: ['#8ec5ea', '#c9e4f4', '#eef7fb'], bos: '#9cc08a', verte: '#a9cf86', veld: ['#a6d073', '#7fb84f'], voor: ['#8cc45a', '#5f9a38'], dak: ['#b8644c', '#8f4634'], blad: ['#c77f98', '#e6a2b7', '#f3c3d1', '#ffe9ef'] },
  zomer: { lucht: ['#4f9fd8', '#9fd0ee', '#e2f2fa'], bos: '#5f9560', verte: '#d9c878', veld: ['#ecd27c', '#c9a845'], voor: ['#6fae48', '#437f2b'], dak: ['#b8543c', '#8c3a28'], blad: ['#1f5a2a', '#34803a', '#56a04a', '#8cc562'] },
  herfst: { lucht: ['#8da3b0', '#c5cfd2', '#eadfca'], bos: '#a8794a', verte: '#b39a6a', veld: ['#c2a56c', '#94774a'], voor: ['#9c8a4e', '#6f5c30'], dak: ['#a5523c', '#7c3a2a'], blad: ['#8f3d12', '#c95d14', '#ea8a24', '#f6bc3c'] },
  winter: { lucht: ['#8fa9bd', '#c3d2dc', '#e8eef1'], bos: '#9fb2bf', verte: '#c4d1d9', veld: ['#ffffff', '#c3d3de'], voor: ['#ffffff', '#d3e0e8'], dak: ['#ffffff', '#d5e0e7'] },
};
/** One tree on one field, in the four seasons: in blossom, in full leaf, losing its leaves, bare in the snow. */
const jaargetij = (soort: keyof typeof JAAR) => teken(soort, (p) => {
  const H = '#5f4636';
  const { lucht, bos, verte, veld, voor: gras, dak, blad } = JAAR[soort];
  const sneeuw = soort === 'winter';
  let zaad = 5;
  const kans = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
  const n = (v: number) => v.toFixed(1);
  p.v('M28 16H452Q466 16 466 30V446Q466 460 452 460H28Q14 460 14 446V30Q14 16 28 16Z', p.lin(0, 16, 0, 360, [0, lucht[0]], [0.6, lucht[1]], [1, lucht[2]]), () => {
    if (soort === 'zomer') p.gloed(404, 74, 74, 74, '#fff3b0', 0.9).e(404, 74, 30, 30, p.rad(396, 66, 38, 38, [0, '#fffbe0'], [1, '#ffd23e']));
    if (soort === 'lente' || soort === 'herfst') for (const [x, y, s] of [[92, 70, 1], [404, 92, 0.8]]) p.gloed(x, y, 58 * s, 17 * s, '#ffffff', 0.95).gloed(x + 20 * s, y - 12 * s, 30 * s, 16 * s, '#ffffff', 0.95);
    // Far away: the edge of the wood, a farm
    let rand = 'M10 340'; for (let x = 10; x <= 470; x += 12) rand += `L${x} ${n(292 + kans() * 22 + Math.sin(x / 50) * 8)}`; p.p(`${rand}V350H10Z`, bos).p('M10 326C120 312 300 320 470 308V360H10Z', verte);
    p.p('M352 306H420V336H352Z', '#8a5648').p('M420 306L440 300V330L420 336Z', '#6d4238').p('M344 308L362 276H424L426 308Z', p.lin(0, 276, 0, 308, [0, dak[0]], [1, dak[1]])).p('M424 276L446 300L426 308Z', tint(dak[1], -0.12)).p('M364 316H376V326H364ZM392 316H404V326H392Z', sneeuw ? '#ffd98a' : '#dcecf4');
    p.p('M10 340C120 322 220 336 320 332S430 326 470 334V470H10Z', p.lin(0, 326, 0, 460, [0, sneeuw ? '#f3f7f9' : veld[0]], [0.5, sneeuw ? '#ffffff' : veld[0]], [1, veld[1]]));
    p.p('M10 402C110 380 170 396 250 404S410 420 470 396V470H10Z', p.lin(0, 386, 0, 460, [0, gras[0]], [1, gras[1]])).l('M10 402C110 380 170 396 250 404S410 420 470 396', sneeuw ? '#b2c5d2' : tint(gras[0], 0.35), 2, { o: 0.6 });
    // Fence posts, in winter with a cap of snow
    for (const [x, y, h] of [[52, 372, 44], [112, 364, 38], [384, 366, 38], [444, 374, 44]]) { p.p(blok(x - 5, y - h, 10, h), p.lin(x - 5, 0, x + 5, 0, [0, '#8d6d54'], [1, '#4b372a'])); if (sneeuw) p.p(`M${x - 8} ${y - h + 3}Q${x} ${y - h - 11} ${x + 8} ${y - h + 3}Z`, '#ffffff'); }
    p.l('M52 344Q82 346 112 340M52 358Q82 360 112 352M384 342Q414 348 444 346M384 354Q414 360 444 360', '#59656c', 1.8);
    if (!sneeuw) { let g = ''; for (let i = 0; i < 90; i++) { const [x, y] = [18 + kans() * 446, 408 + kans() * 50]; g += `M${n(x)} ${n(y)}L${n(x + kans() * 6 - 3)} ${n(y - 7 - kans() * 7)}`; } p.l(g, tint(gras[1], -0.15), 1.8, { o: 0.6 }); }
  });
  p.gloed(268, 418, blad ? 130 : 96, 12, sneeuw ? '#6e8aa0' : '#1f2a12', 0.5);
  const toppen: [number, number, number][] = [];
  const tak = (x: number, y: number, a: number, l: number, w: number, diep: number): void => {
    const [bx, by] = [x + Math.cos(a) * l, y + Math.sin(a) * l];
    const [cx, cy] = [(x + bx) / 2 + (kans() - 0.5) * l * 0.25, (y + by) / 2 - l * 0.06];
    const lijn = `M${n(x)} ${n(y)}Q${n(cx)} ${n(cy)} ${n(bx)} ${n(by)}`;
    p.l(lijn, tint(H, -0.4), w).l(lijn, tint(H, 0.2), +n(w * 0.35), { t: `translate(${n(-w * 0.2)} 0)`, o: 0.7 });
    if (sneeuw && diep > 0 && Math.abs(Math.cos(a)) > 0.32) p.l(lijn, '#ffffff', +n(Math.max(3.4, w * 0.5)), { t: `translate(0 ${n(-w * 0.45)})` });
    if (diep > 1) toppen.push([bx, by, diep]);
    if (diep === 4) return;
    const m = diep < 2 ? 3 : 2;
    for (let i = 0; i < m; i++) tak(bx, by, a + (i - (m - 1) / 2) * 0.62 + (kans() - 0.5) * 0.3, l * (0.72 + kans() * 0.12), w * 0.62, diep + 1);
  };
  tak(240, 408, -Math.PI / 2, 108, 34, 0);
  if (blad) {
    // The crown: loose leaves round every twig, dark below and light where the sun is
    const dicht = soort === 'herfst' ? 15 : 26;
    const lagen = blad.map(() => '');
    const los = (x: number, y: number, s: number): string => { const a = kans() * 6.3; const [c, d] = [Math.cos(a) * s, Math.sin(a) * s]; return `M${n(x - c)} ${n(y - d)}Q${n(x - d * 0.8)} ${n(y + c * 0.8)} ${n(x + c)} ${n(y + d)}Q${n(x + d * 0.8)} ${n(y - c * 0.8)} ${n(x - c)} ${n(y - d)}Z`; };
    for (const [x, y] of toppen) for (let i = 0; i < dicht; i++) {
      const [a, r] = [kans() * 6.3, Math.sqrt(kans()) * 33];
      const [u, v] = [Math.max(24, Math.min(456, x + Math.cos(a) * r)), Math.max(28, y + Math.sin(a) * r * 0.86)];
      const hoogte = (300 - v) / 260 + (240 - u) / 900 - Math.sin(a) * 0.25 + kans() * 0.5 - 0.2;
      lagen[Math.max(0, Math.min(3, Math.floor(hoogte * 3.2)))] += los(u, v, 5.5 + kans() * 3.5);
    }
    lagen.forEach((d, i) => p.p(d, blad[i]));
    let grond = ['', '']; const val = soort === 'zomer' ? 0 : soort === 'herfst' ? 80 : 34;
    for (let i = 0; i < val; i++) { const [u, v] = [30 + kans() * 420, i % 9 === 0 ? 300 + kans() * 90 : 408 + kans() * 44]; grond = i % 2 ? [grond[0] + los(u, v, 6), grond[1]] : [grond[0], grond[1] + los(u, v, 6)]; }
    if (val) p.p(grond[0], blad[1]).p(grond[1], blad[3]);
  }
  if (soort === 'lente') for (const [x, y, k, s] of [[64, 442, '#d8352a', 1], [92, 450, '#f2b632', 0.9], [118, 438, '#d8352a', 0.8], [368, 444, '#f2b632', 0.85], [396, 450, '#d8352a', 1], [424, 440, '#f2b632', 0.8]] as const) p.g(`translate(${x} ${y}) scale(${s})`, () => p.l('M0 4V-34', '#3f7a34', 4).p('M0 2C-14 -6 -16 -22 -14 -28C-6 -20 -1 -10 0 2ZM0 2C12 -4 16 -16 15 -24C7 -18 2 -10 0 2Z', '#5b9a42').p('M-11 -54L-5 -48L0 -58L5 -48L11 -54C15 -36 8 -30 0 -30S-15 -36 -11 -54Z', p.lin(-11, 0, 11, 0, [0, tint(k, 0.4)], [0.5, k], [1, tint(k, -0.3)])));
  if (!sneeuw) return;
  p.p('M190 424C206 402 226 396 242 398S276 404 292 424C266 434 216 434 190 424Z', '#ffffff');
  // Snow: near flakes large and soft, far ones small
  for (let i = 0; i < 46; i++) { const [x, y, s] = [26 + (((i * 7) % 46) + kans()) * 9.3, 28 + (i + kans()) * 8.6, i % 7 === 0 ? 8.5 : i % 3 === 0 ? 5 : 3]; if (s > 8) p.gloed(x, y, s * 1.3, s * 1.3, '#ffffff', 1); else p.e(x, y, s, s, '#ffffff', { o: 0.92 }); }
});
export const [lente, zomer, herfst, winter] = [jaargetij('lente'), jaargetij('zomer'), jaargetij('herfst'), jaargetij('winter')];

/** The page of a month: two weeks of work, a week without, two weeks of work again. */
export const maandGat = teken('maand-gat', (p) => {
  const r = kijk(330, 26, 390, { hoek: -17, neer: 4, ver: 1500 }, [30, 420, 446]);
  p.p(vier(r(-4, 0, 0), r(334, 0, 0), r(350, 60, 0), r(20, 60, 0)), '#000000', { o: 0.2 });
  p.p(vier(r(0, 0, 0), r(0, 26, 0), r(0, 26, 390), r(0, 0, 390)), '#8b98a1').p(vier(r(0, 0, 390), r(330, 0, 390), r(330, 26, 390), r(0, 26, 390)), '#c3cdd2');
  p.op(zij(r, 390), () => {
    p.p(blok(0, 0, 330, 390, 5), '#ffffff').p('M0 5Q0 0 5 0H325Q330 0 330 5V72H0Z', '#d1392e').p(blok(0, 58, 330, 14), '#a3261d').p(blok(112, 26, 106, 13, 6), '#ffffff', { o: 0.92 });
    for (let k = 0; k < 7; k++) p.p(blok(24 + k * 42, 86, 24, 7, 3), k > 4 ? '#c9d2d7' : '#8b98a1');
    for (let w = 0; w < 5; w++) for (let k = 0; k < 7; k++) {
      const [x, y] = [17 + k * 42.5, 104 + w * 55]; const werk = k < 5 && w !== 2;
      p.p(blok(x, y, 38, 49, 3), werk ? '#2f7fb5' : w === 2 && k < 5 ? '#fff3df' : '#eef2f4');
      if (werk) p.p(blok(x, y, 38, 9, 3), '#7ab4da').p(blok(x + 9, y + 21, 20, 5, 2), '#ffffff', { o: 0.85 }).p(blok(x + 9, y + 31, 14, 5, 2), '#ffffff', { o: 0.6 });
    }
    p.p(blok(14, 212, 214, 55, 5), 'none', { stroke: '#ee7d22', sw: 4, dash: '11 8' });
  });
  for (let k = 0; k < 8; k++) { const [x, y] = r(26 + k * 40, 0, 384); p.e(x, y + 4, 5, 5, '#5e130d').l(`M${x} ${y + 4}C${x - 11} ${y - 22} ${x + 13} ${y - 26} ${x + 9} ${y - 5}`, '#39434b', 5).l(`M${x - 1} ${y - 4}C${x - 6} ${y - 18} ${x + 4} ${y - 21} ${x + 6} ${y - 15}`, '#c3cdd2', 1.6); }
});
/** The round pause sign, thick as a real button. */
export const pauzeknop = teken('pauzeknop', (p) => {
  p.e(376, 268, 68, 70, '#000000', { o: 0.18 }).e(374, 256, 67, 68, '#a84a0c').e(368, 250, 66, 67, p.lin(320, 190, 414, 312, [0, '#ffb068'], [0.45, '#ee7d22'], [1, '#c45c10'])).e(368, 250, 55, 56, 'none', { stroke: '#ffffff', sw: 4, o: 0.65 });
  for (const x of [343, 375]) p.p(blok(x + 3, 224, 18, 56, 4), '#a84a0c').p(blok(x, 221, 18, 56, 4), '#ffffff');
});

/** A petrol pump and a car battery, the two sources of a hybrid car. */
export const pompEnAccu = teken('pomp-en-accu', (p) => {
  const r = kijk(80, 54, 170, { hoek: 26, neer: 9, ver: 1500 }, [66, 176, 208]);
  p.grond(122, 206, 74, 10, 0.4);
  kist(p, r, [-5, -5, 0], [90, 64, 10], '#77858f'); kist(p, r, [0, 0, 10], [80, 54, 150], '#cf3a2f'); kist(p, r, [-3, -3, 160], [86, 60, 12], '#eef2f4');
  p.op(zij(r, 170), () => {
    p.p(blok(9, 24, 62, 44, 3), '#1c2226').p(blok(14, 29, 52, 15, 1), '#bfe3d0').p(blok(14, 48, 52, 15, 1), '#bfe3d0').l('M36 34H61M42 39H61M36 53H61M46 58H61', '#22513b', 3);
    p.p(blok(9, 78, 62, 6), '#ffffff', { o: 0.85 }).p('M40 96C49 110 55 118 55 127C55 147 25 147 25 127C25 118 31 110 40 96Z', '#ffffff');
  });
  p.l('M174 82C206 88 208 128 200 162C194 188 178 186 176 158', '#14191c', 7).l('M173 81C203 88 205 128 197 162', '#77858f', 1.8, { o: 0.8 }).p('M162 70L190 66L194 78L176 84L180 104L168 108L160 84Z', p.lin(160, 66, 192, 104, [0, '#4d5a63'], [1, '#14191c'])).l('M190 72L206 76', '#c3cdd2', 6);
  // The plus between them
  p.l('M240 110V158M216 134H264', '#59656c', 11).l('M240 109V155M216 132H262', '#aab6bc', 4);
  const a = kijk(150, 76, 96, { hoek: 26, neer: 14, ver: 1500 }, [288, 456, 206]);
  p.grond(372, 206, 88, 10, 0.4);
  kist(p, a, [0, 0, 0], [150, 76, 82], '#3f9a52'); kist(p, a, [-3, -3, 82], [156, 82, 14], '#2b3338');
  for (const [x, k] of [[26, '#d8352a'], [122, '#59656c']] as const) { const [cx, cy] = a(x, 38, 96); p.e(cx, cy, 13, 6, k).p(blok(cx - 8, cy - 16, 16, 16), p.lin(cx - 8, 0, cx + 8, 0, ...STAAL)).e(cx, cy - 16, 8, 3.6, '#f6f8f9'); }
  p.op(zij(a, 96), () => p.p('M84 24L52 62H72L62 90L98 50H77L90 24Z', '#ffd84a').l('M12 40H34M23 29V51M114 40H138', '#ffffff', 6, { cap: 'butt' }));
});

/** The Christmas hamper: a box in Christmas paper, its lid off, full of good things. */
const PAK: [number, number, number] = [300, 180, 150];
const pakket = () => kijk(...PAK, { hoek: 30, neer: 17, ver: 1500 }, [36, 444, 424]);
export const kerstdoosAchter = teken('kerstdoos-achter', (p) => {
  const r = pakket();
  p.grond(244, 420, 214, 18, 0.45);
  p.p(vier(r(0, 180, 40), r(300, 180, 40), r(300, 180, 150), r(0, 180, 150)), '#0d4a30').p(vier(r(0, 0, 40), r(0, 180, 40), r(0, 180, 150), r(0, 0, 150)), '#0a3b26');
  // The wine
  const fles = (x: number, y: number) => p.g(`translate(${x} ${y})`, () => {
    p.p('M-29 190V72C-29 44 -12 40 -12 14V-32H12V14C12 40 29 44 29 72V190Z', p.lin(-29, 0, 29, 0, [0, '#0f3d29'], [0.22, '#5aa77c'], [0.4, '#1c6343'], [1, '#062216'])).p('M-14 -34H14V18H-14Z', p.lin(-14, 0, 14, 0, [0, '#8f1d14'], [0.3, '#ef6b5d'], [1, '#6d120c'])).e(0, -34, 14, 4, '#c23a2e');
    p.p('M-29 78H29V140H-29Z', p.lin(-29, 0, 29, 0, [0, '#d9ceb4'], [0.3, '#fffaf0'], [1, '#b3a68a'])).l('M-16 94H16M-20 104H20', '#8a5a2c', 3).p('M0 112L8 124L0 134L-8 124Z', '#a3261d');
  });
  fles(156, 92);
  // Tin of biscuits, standing round
  p.p('M318 90H424V260H318Z', p.lin(318, 0, 424, 0, [0, '#17466b'], [0.28, '#5b9ac6'], [0.55, '#2f78ae'], [1, '#0f324e'])).e(371, 90, 53, 15, '#123a5c').e(371, 84, 55, 15, p.lin(318, 70, 424, 98, [0, '#ffffff'], [0.5, '#c9a24a'], [1, '#8a6420'])).p('M316 84C316 104 426 104 426 84V96C426 116 316 116 316 96Z', p.lin(316, 0, 426, 0, [0, '#a87e2c'], [0.3, '#fff0c0'], [1, '#7a5516']));
  for (const [x, y] of [[352, 146], [386, 158], [362, 180]]) p.e(x, y, 19, 17, p.rad(x - 5, y - 5, 22, 20, [0, '#f0c98a'], [1, '#a8743c'])).e(x - 5, y - 4, 2.6, 2.4, '#5a3412').e(x + 6, y + 2, 2.6, 2.4, '#5a3412').e(x - 1, y + 7, 2.4, 2.2, '#5a3412');
  // Jar of jam under a cloth cap
  p.p('M206 132H296V260H206Z', p.lin(206, 0, 296, 0, [0, '#6d120c'], [0.25, '#ef7a6b'], [0.5, '#c23a2e'], [1, '#5e0f0a'])).p('M198 134C196 108 214 100 251 100S306 108 304 134C290 142 280 132 268 140C256 146 244 134 232 141C220 146 208 136 198 134Z', p.lin(198, 100, 304, 140, [0, '#ffffff'], [1, '#c8d0d4'])).l('M214 108L220 138M236 102L238 138M262 102L262 140M284 108L282 134M202 122C230 114 274 114 302 122', '#d8352a', 3, { o: 0.75 }).p(blok(222, 158, 58, 40, 4), '#fffaf0').e(251, 178, 11, 10, '#d8352a').p('M246 168L251 162L257 168Z', '#3f9a52');
  // Mandarins and a twig of fir
  for (const [x, y] of [[300, 224], [226, 232]]) p.e(x, y, 27, 25, p.rad(x - 8, y - 9, 34, 32, [0, '#ffc070'], [0.5, '#f08a24'], [1, '#a84a0c'])).p(`M${x - 6} ${y - 22}L${x} ${y - 27}L${x + 6} ${y - 22}L${x} ${y - 18}Z`, '#3f7a34');
  for (const [x, y, a, s] of [[112, 220, -112, 1], [96, 230, -146, 0.8]]) p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => { p.l('M-20 0H116', '#6b4423', 5); for (let i = 0; i < 26; i++) { const u = -8 + i * 4.7; const l = 30 - i * 0.7; p.l(`M${u} 0L${(u + 15).toFixed(1)} ${(-l).toFixed(1)}M${u} 0L${(u + 15).toFixed(1)} ${l.toFixed(1)}`, i % 2 ? '#2f7a44' : '#1c5a30', 3.4); } });
  p.e(112, 170, 14, 14, p.rad(107, 165, 17, 17, [0, '#ff9a8c'], [0.5, '#d8352a'], [1, '#7a150e']));
  // Shredded paper in the box
  for (let i = 0; i < 30; i++) { const x = 74 + ((i * 67) % 340); const y = 236 + ((i * 29) % 34); p.l(`M${x} ${y}C${x + 12} ${y - 18} ${x + 22} ${y + 10} ${x + 34} ${y - 8}`, i % 3 ? '#f1dfb8' : '#d6b97e', 4); }
});
export const kerstdoosVoor = teken('kerstdoos-voor', (p) => {
  const r = pakket();
  kant('#1f7a4a', zij(r, 150), 300); kant('#145434', voor(r, 150, 300), 180);
  function kant(hex: string, vlak: ReturnType<typeof zij>, l: number): void {
    p.op(vlak, () => {
      p.p(blok(0, 0, l, 150), hex);
      for (let i = 0; i < l / 30; i++) for (let j = 0; j < 5; j++) { const [x, y] = [15 + i * 30, 16 + j * 30 + (i % 2) * 14]; if (y < 146) p.p(`M${x} ${y - 6}L${x + 2} ${y - 2}L${x + 6} ${y}L${x + 2} ${y + 2}L${x} ${y + 6}L${x - 2} ${y + 2}L${x - 6} ${y}L${x - 2} ${y - 2}Z`, '#e9d28a', { o: 0.55 }); }
      p.p(blok(l / 2 - 15, 0, 30, 150), '#c92f24').p(blok(l / 2 - 15, 0, 5, 150), '#f08a7c', { o: 0.7 }).p(blok(0, 66, l, 28), '#c92f24').p(blok(0, 66, l, 5), '#f08a7c', { o: 0.7 }).p(blok(0, 0, l, 7), '#ffffff', { o: 0.25 });
    });
  }
  p.p(vier(r(300, 0, 0), r(300, 180, 0), r(300, 180, 150), r(300, 0, 150)), '#04140c', { o: 0.26 });
  // The bow, tied on the near side
  const [x, y] = r(150, 0, 70);
  p.g(`translate(${x.toFixed(1)} ${y.toFixed(1)})`, () => {
    p.p('M-4 4C-18 30 -30 44 -46 62L-28 62L-22 74C-8 50 2 30 8 8Z', p.lin(-40, 0, 6, 60, [0, '#a3261d'], [1, '#d8453a'])).p('M4 4C16 28 30 40 48 54L30 58L26 72C10 50 0 30 -4 8Z', p.lin(0, 0, 46, 60, [0, '#d8453a'], [1, '#8f1d14']));
    p.p('M0 0C-26 -38 -70 -44 -76 -16C-80 14 -36 20 0 6Z', p.lin(-70, -36, 0, 10, [0, '#f58a7c'], [0.5, '#d8352a'], [1, '#8f1d14'])).p('M-8 -2C-30 -20 -58 -26 -62 -12C-62 4 -34 8 -8 4Z', '#7a150e').p('M0 0C26 -38 70 -46 78 -18C82 12 36 20 0 6Z', p.lin(0, -30, 76, 10, [0, '#ef6b5d'], [0.5, '#c92f24'], [1, '#7a150e'])).p('M8 -2C30 -20 58 -28 64 -14C64 4 34 8 8 4Z', '#6d120c');
    p.p('M-13 -12Q0 -18 13 -12Q17 2 12 14Q0 20 -12 14Q-17 2 -13 -12Z', p.lin(-13, -14, 13, 14, [0, '#f58a7c'], [1, '#a3261d']));
  });
});

/** The inverter of the solar panels: a white box with cooling fins, its screen and its cables, on the wall. */
export const omvormerkast = teken('omvormerkast', (p) => {
  const r = kijk(214, 74, 236, { hoek: 24, neer: 6, ver: 1500 }, [108, 372, 340]);
  p.p('M126 118L392 100V350L150 366Z', '#3a1f08', { o: 0.32 });
  // The cables down, in clips
  for (const [i, k] of ['#2b3338', '#2b3338', '#c92f24', '#2f7a44'].entries()) { const [x, y] = r(36 + i * 42, 30, 0); p.l(`M${x} ${y}V${462}`, tint(k, -0.4), 12).l(`M${x - 2} ${y}V${462}`, tint(k, 0.35), 3); p.p(blok(x - 11, y - 4, 22, 20, 3), p.lin(x - 11, 0, x + 11, 0, [0, '#59656c'], [1, '#14191c'])); }
  p.p(vier(r(214, 0, 0), r(214, 74, 0), r(214, 74, 236), r(214, 0, 236)), '#8b98a1'); p.op(voor(r, 236, 214), () => { for (let y = 12; y < 70; y += 11) p.p(blok(y, 10, 5, 216), '#59656c').p(blok(y - 2, 10, 2, 216), '#dfe6e9'); });
  p.p(vier(r(0, 0, 236), r(214, 0, 236), r(214, 74, 236), r(0, 74, 236)), '#ffffff');
  p.op(zij(r, 236), () => {
    p.p(blok(0, 0, 214, 236, 10), '#edf1f3').p(blok(7, 7, 200, 222, 7), 'none', { stroke: '#ffffff', sw: 4 }).p(blok(0, 176, 214, 60, 10), '#d3dbdf').p(blok(0, 176, 214, 4), '#b1bec5');
    for (const [x, y] of [[14, 14], [200, 14], [14, 222], [200, 222]]) p.e(x, y, 4.5, 4.5, '#8b98a1').l(`M${x - 3} ${y - 1.5}L${x + 3} ${y + 1.5}`, '#39434b', 1.6);
    // The sun, the arrow to the socket: direct current becomes the current of the house
    p.e(58, 66, 17, 17, '#f2b632'); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; p.l(`M${(58 + Math.cos(a) * 23).toFixed(1)} ${(66 + Math.sin(a) * 23).toFixed(1)}L${(58 + Math.cos(a) * 31).toFixed(1)} ${(66 + Math.sin(a) * 31).toFixed(1)}`, '#f2b632', 5); }
    p.l('M100 66H118', '#2f78ae', 7).p('M116 53L134 66L116 79Z', '#2f78ae').e(166, 66, 24, 24, '#ffffff', { stroke: '#8b98a1', sw: 4 }).e(157, 66, 3.6, 3.6, '#2b3338').e(175, 66, 3.6, 3.6, '#2b3338').l('M166 45V51M166 81V87', '#8b98a1', 5);
    p.p(blok(36, 114, 142, 48, 5), '#1c2226').p(blok(43, 121, 100, 34, 2), '#a9dcc4'); for (const [i, h] of [8, 14, 21, 27, 23, 15, 9].entries()) p.p(blok(51 + i * 12.5, 152 - h, 8, h), '#1f6a48'); p.e(161, 130, 5, 5, '#6fdc7c').e(161, 147, 5, 5, '#59656c');
  });
});

/** The tube the dipstick comes out of, on the side of the engine. */
export const peilbuis = teken('peilbuis', (p) => p.l('M66 330C58 290 66 262 78 232', '#59656c', 11, { cap: 'butt' }).l('M64 330C56 290 64 262 76 232', '#dfe6e9', 3, { cap: 'butt' }).e(79, 230, 9, 5, '#ffd84a', { stroke: '#a87412', sw: 2 }));
