import { Strijkt } from '../film';
import { Move } from '../kit';
import { stang, vel, wiel } from './bouw';
import { kijk, voor, zij } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** More things of every day with the outline of the real thing: jugs, keys, a hacksaw, a chair, a speaker, a barrier, a bird. */

const staal = (p: Teken, x1: number, y1: number, x2: number, y2: number): string => p.lin(x1, y1, x2, y2, [0, '#8a969e'], [0.1, '#dfe5e8'], [0.24, '#ffffff'], [0.42, '#c0cacf'], [0.68, '#8a969e'], [0.86, '#59646c'], [1, '#9aa6ad']);
const damp = (p: Teken, x: number, y: number) => p.l(`M${x} ${y}C${x - 16} ${y - 18} ${x + 16} ${y - 34} ${x} ${y - 56}M${x + 34} ${y - 6}C${x + 22} ${y - 20} ${x + 46} ${y - 32} ${x + 34} ${y - 48}`, '#c3cdd3', 10, { o: 0.8 });

/** The pump flask: a steel body, the black head with its spout, the pump button and the handle. */
const flesPomp = teken('thermoskan', (p) => {
  p.grond(252, 446, 150, 20);
  p.l('M318 146C372 140 398 166 398 214V318C398 352 372 366 330 364', '#0f1417', 34).l('M318 146C370 140 394 166 394 214V318C394 350 370 362 330 360', '#39434b', 22).l('M336 142C370 144 388 168 388 212V300', '#7d8a92', 5, { o: 0.8 });
  const romp = 'M168 150H332C338 190 342 210 342 236V420C342 438 300 450 250 450S158 438 158 420V236C158 210 162 190 168 150Z';
  p.v(romp, staal(p, 158, 0, 342, 0), () => {
    p.l('M158 210C200 222 300 222 342 210', '#59646c', 3, { o: 0.6 }).l('M158 214C200 226 300 226 342 214', '#ffffff', 3, { o: 0.7 });
    p.p('M158 412C200 428 300 428 342 412V452H158Z', p.lin(158, 0, 342, 0, [0, '#2b343a'], [0.25, '#76828a'], [0.6, '#262f35'], [1, '#0f1417']));
    p.gloed(250, 156, 100, 26, '#22292e', 0.5);
  });
  // The head with the spout
  p.p('M176 118C134 112 112 122 88 146L74 168L92 180L108 160C124 150 146 152 176 156Z', p.lin(80, 110, 120, 180, [0, '#6b767e'], [0.5, '#2b343a'], [1, '#0f1417'])).p('M74 168L92 180L88 188L70 176Z', '#0b0f12');
  p.p('M160 104C162 88 338 88 340 104L346 150C346 164 154 164 154 150Z', p.lin(154, 0, 346, 0, [0, '#1b2226'], [0.24, '#7d8a92'], [0.42, '#39434b'], [1, '#0f1417']));
  p.l('M158 140C200 152 300 152 342 140', '#0b0f12', 3, { o: 0.7 });
  p.e(250, 100, 86, 15, '#46515a').p('M206 96C206 66 212 52 222 46H278C288 52 294 66 294 96C294 106 206 106 206 96Z', p.lin(206, 0, 294, 0, [0, '#7c1b14'], [0.26, '#f0796a'], [0.5, '#cf3e32'], [1, '#6b150f'])).e(250, 47, 29, 8, '#f39a8c');
});
const flesDamp = teken('thermoskandamp', (p) => damp(p, 66, 142));
/** The steam comes up from the spout on the intro card. */
export const thermoskan = () => <g><Move kind="rise" dy={14}>{flesDamp()}</Move>{flesPomp()}</g>;

/** The coffee pot of a hotel table: a round steel pot with a long spout, a lid with a knob; a cup of coffee before it. */
export const koffiekan = teken('koffiekan', (p) => {
  p.grond(262, 436, 176, 22);
  p.l('M346 176C408 146 440 186 430 246C422 296 392 326 356 336', '#0f1417', 30).l('M344 172C404 144 434 186 425 244C417 292 388 320 354 330', '#39434b', 19).l('M356 160C396 150 418 180 416 224', '#8a969e', 5, { o: 0.8 });
  // The spout grows out of the belly
  p.p('M206 300C168 288 164 246 158 208C152 180 138 164 116 154L128 136C164 146 188 168 198 200C206 226 216 236 234 238Z', p.lin(130, 220, 200, 200, [0, '#ffffff'], [0.4, '#b9c3c9'], [1, '#59646c'])).p('M116 154L128 136L136 142L122 160Z', '#39434b');
  const buik = 'M222 156H338C344 200 376 244 376 316C376 370 356 414 336 430C320 442 240 442 224 430C204 414 184 370 184 316C184 244 216 200 222 156Z';
  p.v(buik, staal(p, 184, 0, 376, 0), () => {
    p.gloed(226, 300, 16, 90, '#ffffff', 0.8).gloed(350, 340, 26, 90, '#28323a', 0.45);
    p.p('M184 404C230 424 330 424 376 404V446H184Z', '#4a555d', { o: 0.75 }).l('M186 402C232 422 328 422 374 402', '#f3f6f7', 3);
    p.gloed(280, 160, 60, 16, '#22292e', 0.55);
  });
  p.p('M212 148C212 138 348 138 348 148L346 164C346 174 214 174 214 164Z', staal(p, 212, 0, 348, 0));
  p.p('M222 142C226 108 252 94 280 94S334 108 338 142C334 150 226 150 222 142Z', staal(p, 222, 0, 338, 0)).e(280, 84, 17, 15, p.rad(274, 78, 20, 18, [0, '#8a969e'], [0.5, '#2b343a'], [1, '#0b0f12']));
  damp(p, 112, 124);
  // The cup on its saucer
  p.e(96, 428, 90, 18, '#8a969e').e(96, 423, 90, 18, p.lin(6, 0, 186, 0, [0, '#ffffff'], [0.6, '#e6ebee'], [1, '#aab6be'])).e(96, 420, 46, 8, '#c3cdd3');
  p.l('M144 362C176 352 184 388 142 394', '#aab6be', 12).l('M144 360C172 352 178 384 142 390', '#f6f8f9', 7);
  p.p('M40 346H152C152 384 136 418 116 422H76C56 418 40 384 40 346Z', p.lin(40, 0, 152, 0, [0, '#ffffff'], [0.5, '#f3f6f7'], [1, '#a5b2ba']));
  p.e(96, 346, 56, 13, '#ffffff').e(96, 347, 50, 10, p.lin(46, 0, 146, 0, [0, '#8a5228'], [0.4, '#5b3114'], [1, '#331a08'])).l('M60 344C74 340 92 339 104 340', '#c98f55', 2.6, { o: 0.7 });
});

/** The keys on their ring: each a real key, with its bow, its shaft and the cut of the bit. */
export const sleutelbos = teken('sleutelbos', (p) => {
  const messing = ['#fff0bd', '#d9ae42', '#7d5a12'];
  const metaal = ['#ffffff', '#a9b5bc', '#48535b'];
  const sleutel = (hoek: number, [a, b, c]: string[], kap: string | null, len: number) =>
    p.g(`rotate(${hoek} 240 150)`, () => {
      const q = 236 + len;
      const baard = `M229 226L228 ${q}L238 ${q + 14}L248 ${q + 4}V${q - 12}L256 ${q - 19}L249 ${q - 28}V${q - 40}L259 ${q - 48}L250 ${q - 58}V${q - 74}L256 ${q - 82}L250 ${q - 90}V226Z`;
      p.p(baard, c, { t: 'translate(5 3)' }).p(baard, p.lin(226, 0, 260, 0, [0, a], [0.45, b], [1, tint(b, -0.3)])).l(`M236 236V${q - 6}`, c, 4.5, { o: 0.7 }).l(`M240 236V${q - 6}`, a, 1.6, { o: 0.7 });
      const oog = kap
        ? 'M240 146C268 146 282 164 281 188C280 212 266 236 250 240H230C214 236 200 212 199 188C198 164 212 146 240 146ZM240 160A11 11 0 0 0 240 182A11 11 0 0 0 240 160Z'
        : 'M240 146C262 146 280 162 280 188C280 210 266 230 254 234V242H226V234C214 230 200 210 200 188C200 162 218 146 240 146ZM240 158A13 13 0 0 0 240 184A13 13 0 0 0 240 158Z';
      const k = kap ?? b;
      p.p(oog, tint(k, -0.5), { t: 'translate(5 4)' }).p(oog, p.lin(202, 150, 278, 236, [0, tint(k, 0.5)], [0.4, k], [1, tint(k, -0.35)]));
      if (!kap) p.p('M216 198H264L258 222H222Z', 'none', { stroke: c, sw: 2.4, o: 0.6 });
      else p.l('M212 186C212 172 218 162 228 157', '#ffffff', 5, { o: 0.6 });
    });
  // The ring lies behind the bows and comes back over them
  const ring = (d: string) => p.l(d, '#3f4a52', 17).l(d, '#a9b5bc', 11).l(d, '#ffffff', 3.4, { t: 'translate(-2.4 -2.4)', o: 0.9 });
  ring('M240 172A66 66 0 0 1 240 40A66 66 0 0 1 240 172');
  sleutel(52, metaal, null, 150);
  sleutel(-46, metaal, '#2f78b4', 148);
  sleutel(20, messing, null, 172);
  sleutel(-14, metaal, '#c2382c', 164);
  ring('M174 106A66 66 0 0 1 240 40');
  ring('M196 156A66 66 0 0 0 250 171.3');
});

/** The hacksaw: the bow of flat steel, the pistol grip, the thin blade between two pins and its wing nut. */
export const ijzerzaagArt = teken('ijzerzaag', (p) => {
  const beugel = 'M118 250L126 134C128 112 140 102 160 102H410C430 102 440 112 441 132L446 282H420L416 140C416 130 412 126 402 126H168C158 126 153 130 152 140L146 250Z';
  p.p(beugel, '#5f150f', { t: 'translate(7 6)' }).p(beugel, p.lin(0, 100, 0, 284, [0, '#f58d7d'], [0.14, '#d5463a'], [0.6, '#b5302a'], [1, '#7c1b14'])).l('M136 240L142 136C144 122 152 114 166 114H404C420 114 428 122 429 136L433 268', '#ffc1b6', 3, { o: 0.7 });
  // The blade: thin, with its fine teeth down
  let tand = 'M140 268H432V287';
  for (let x = 432; x > 142; x -= 5) tand += `L${x - 2.5} 294L${x - 5} 287`;
  p.p(`${tand}Z`, p.lin(0, 268, 0, 294, [0, '#dfe5e8'], [0.4, '#8a969e'], [1, '#39434b'])).l('M146 272H428', '#ffffff', 2, { o: 0.8 });
  for (const x of [150, 424]) p.e(x, 279, 5, 5, '#22292e').e(x - 1, 278, 2.4, 2.4, '#dfe5e8');
  // The tension screw with its wings
  p.p('M434 268H456V292H434Z', staal(p, 0, 268, 0, 292)).p('M456 262C470 246 482 250 478 264L468 280L478 296C482 310 470 314 456 298Z', p.lin(456, 250, 480, 310, [0, '#ffffff'], [0.5, '#a9b5bc'], [1, '#48535b']));
  // The grip
  const greep = 'M96 246C112 240 140 240 158 246C168 252 168 270 160 286C150 306 148 326 146 350C144 380 134 404 112 410C92 414 70 408 62 394C58 384 66 372 72 356C82 330 86 306 86 280C86 264 86 252 96 246Z';
  p.p(greep, '#080b0d', { t: 'translate(6 6)' });
  p.v(greep, p.lin(66, 250, 160, 400, [0, '#6b767e'], [0.35, '#39434b'], [1, '#10161a']), () => {
    for (let i = 0; i < 6; i++) p.l(`M${88 - i * 3} ${300 + i * 15}L${148 - i * 2} ${306 + i * 15}`, '#0a0e11', 5, { o: 0.65 }).l(`M${88 - i * 3} ${304 + i * 15}L${148 - i * 2} ${310 + i * 15}`, '#8a969e', 1.6, { o: 0.5 });
    p.gloed(104, 264, 20, 14, '#c3cdd3', 0.6);
  });
});

const zaagSchaduw = teken('ijzerzaag-grond', (p) => { p.grond(250, 436, 206, 14, 0.24); });
/** One stroke: back and forward again. */
export const ijzerzaag = () => <g>{zaagSchaduw()}<Strijkt dx={-20} n={4} ms={3000} zaag>{ijzerzaagArt()}</Strijkt></g>;

/** The desk chair, three quarters from the front: a curved back, the seat, arm rests, a gas lift on five castors. */
export const bureaustoel = teken('bureaustoel', (p) => {
  const B = '#2f5f9a';
  p.grond(244, 440, 160, 26, 0.42);
  for (const [x, y] of [[116, 408], [374, 402], [176, 436], [318, 438], [262, 390]] as const) {
    p.l(`M244 372L${x} ${y - 14}`, '#12181c', 20).l(`M242 368L${x - 2} ${y - 18}`, '#5b6770', 7, { o: 0.9 });
    p.e(x, y, 15, 15, p.rad(x - 4, y - 5, 18, 18, [0, '#59646c'], [0.6, '#20282d'], [1, '#080b0d'])).e(x + 4, y, 6, 6, '#0a0e11');
  }
  p.p('M230 296H258V376H230Z', staal(p, 230, 0, 258, 0)).p('M222 292H266L262 326H226Z', p.lin(222, 0, 266, 0, [0, '#59646c'], [0.4, '#2b343a'], [1, '#0f1417']));
  // The far arm rest, the back on its bar
  p.l('M356 250C380 246 384 214 370 196', '#12181c', 15).p('M322 176C340 168 384 176 392 188C396 198 384 202 368 200L324 192Z', '#1c2429');
  p.l('M282 268C296 250 300 226 298 196', '#12181c', 20);
  const rug = 'M172 58C202 44 292 46 326 60C342 68 348 92 346 124C344 160 336 192 322 208C296 222 206 220 180 206C164 190 156 160 154 124C152 92 156 66 172 58Z';
  p.p(rug, tint(B, -0.6), { t: 'translate(10 5)' });
  p.v(rug, p.lin(154, 60, 346, 210, [0, tint(B, 0.36)], [0.45, B], [1, tint(B, -0.5)]), () => {
    p.gloed(210, 100, 50, 40, '#bcd4f0', 0.5).gloed(290, 180, 60, 40, '#0b1b33', 0.5);
    p.l('M166 166C210 182 290 182 336 166', tint(B, -0.5), 3, { o: 0.7 }).l('M166 170C210 186 290 186 336 170', tint(B, 0.4), 2, { o: 0.5 });
  });
  // The seat: its front edge rolls down
  const zit = 'M120 248C150 226 330 224 362 244C378 256 382 276 370 288C340 312 142 314 112 292C100 280 104 260 120 248Z';
  p.p(zit, '#10161a', { t: 'translate(4 12)' });
  p.v(zit, p.lin(0, 230, 0, 308, [0, tint(B, 0.42)], [0.5, B], [1, tint(B, -0.55)]), () => p.l('M112 272C160 292 320 290 372 268', tint(B, -0.55), 3, { o: 0.65 }).gloed(200, 250, 70, 14, '#cfe0f5', 0.55));
  // The near arm rest
  p.l('M126 268C98 262 92 226 104 204', '#12181c', 17).l('M122 264C98 258 94 226 104 206', '#5b6770', 5, { o: 0.8 });
  p.p('M78 196C84 182 146 178 160 186C168 194 162 202 148 206C124 212 90 212 80 206C76 202 76 200 78 196Z', p.lin(0, 180, 0, 212, [0, '#6b767e'], [0.4, '#2b343a'], [1, '#0b0f12']));
});

/** A loudspeaker in its box: the big cone, the small one above it. */
export const luidspreker = teken('luidspreker', (p) => {
  const r = kijk(150, 150, 330, { hoek: 30, neer: 11, ver: 1500 }, [10, 250, 420]);
  const [mx, my] = r(75, 75, 0);
  p.grond(mx, my, 130, 24, 0.42);
  vel(p, r, [[0, 0, 0], [150, 0, 0], [150, 0, 330], [0, 0, 330]], p.lin(20, 0, 160, 0, [0, '#7a5231'], [1, '#4a2f1a']));
  vel(p, r, [[0, 0, 330], [150, 0, 330], [150, 150, 330], [0, 150, 330]], '#a87a50');
  vel(p, r, [[150, 0, 0], [150, 150, 0], [150, 150, 330], [150, 0, 330]], p.lin(150, 80, 250, 420, [0, '#3c464e'], [1, '#12181c']));
  p.op(voor(r, 330, 150), () => {
    for (const [y, s] of [[70, 30], [206, 62]] as const) {
      p.e(75, y, s + 7, s + 7, '#0a0e11').e(75, y, s + 4, s + 4, 'none', { stroke: '#8a969e', sw: 3 });
      p.e(75, y, s, s, p.rad(66, y - 8, s * 1.2, s * 1.2, [0, '#1a2126'], [0.6, '#4a555d'], [1, '#161c20'])).e(75, y, s * 0.8, s * 0.8, 'none', { stroke: '#0a0e11', sw: 2, o: 0.7 }).e(75, y, s * 0.36, s * 0.36, p.rad(68, y - 8, s * 0.4, s * 0.4, [0, '#b6c0c6'], [0.5, '#59646c'], [1, '#1b2226']));
    }
    for (const [x, y] of [[12, 12], [138, 12], [12, 318], [138, 318]] as const) p.e(x, y, 4, 4, '#8a969e');
    p.e(75, 300, 14, 9, '#05070a');
  });
});

/** The pull-along cart: a blue tray on four wheels, its bar and handle to the left. */
export const bolderkar = teken('bolderkar', (p) => {
  const r = kijk(300, 170, 190, { hoek: 26, neer: 15, ver: 1500 }, [240, 474, 404]);
  const [mx, my] = r(150, 85, 0);
  p.grond(mx, my + 4, 124, 28, 0.42);
  const B = '#2f78b4';
  for (const x of [56, 246]) wiel(p, r, x, 178, 34, 34, { naaf: '#c3cdd3' });
  vel(p, r, [[0, 0, 60], [300, 0, 60], [300, 170, 60], [0, 170, 60]], '#1c2a38');
  vel(p, r, [[8, 162, 66], [292, 162, 66], [292, 162, 190], [8, 162, 190]], tint(B, -0.4));
  vel(p, r, [[8, 8, 66], [8, 162, 66], [8, 162, 190], [8, 8, 190]], tint(B, -0.25));
  // The bar runs on to the hand
  const [ax, ay] = r(0, 85, 74);
  p.l(`M${ax} ${ay}L64 158`, '#39434b', 15).l(`M${ax - 2} ${ay - 3}L62 156`, '#b9c3c9', 7);
  vel(p, r, [[0, 0, 60], [300, 0, 60], [300, 0, 180], [0, 0, 180]], p.lin(196, 250, 420, 400, [0, tint(B, 0.35)], [0.5, B], [1, tint(B, -0.25)]));
  vel(p, r, [[300, 0, 60], [300, 170, 60], [300, 170, 180], [300, 0, 180]], p.lin(420, 250, 474, 400, [0, tint(B, -0.25)], [1, tint(B, -0.55)]));
  for (const z of [88, 118, 148]) stang(p, r, [[10, 0, z], [290, 0, z]], 3, tint(B, -0.2));
  stang(p, r, [[0, 170, 182], [0, 0, 182], [300, 0, 182], [300, 170, 182]], 9, tint(B, 0.3));
  for (const x of [56, 246]) wiel(p, r, x, -6, 34, 36, { naaf: '#dfe5e8' });
  p.l('M42 172L84 142', '#22292e', 20).l('M42 168L82 139', '#6b767e', 6);
});

/** The barrier at a border: the post with its motor box, the striped boom, the rest it lies on. */
export const slagboom = teken('slagboom', (p) => {
  const r = kijk(470, 80, 260, { hoek: 22, neer: 10, ver: 1700 }, [10, 472, 400]);
  for (const x of [46, 430]) { const [a, b] = r(x, 40, 0); p.grond(a, b + 2, x < 100 ? 74 : 40, 13, 0.42); }
  // The rest at the end
  stang(p, r, [[430, 40, 0], [430, 40, 150]], 17, '#8a969e');
  p.op(zij(r, 260, 40), () => p.l('M414 88L430 110L446 88', '#59646c', 9));
  // The boom, seen from the side with its lamps
  const stap = 42;
  for (let i = 0; i < 10; i++) {
    const [x0, x1] = [48 + i * stap, Math.min(48 + (i + 1) * stap, 464)];
    const rood = i % 2 === 0;
    const [u, v] = [r(x0, 26, 196), r(x0, 26, 166)];
    vel(p, r, [[x0, 26, 166], [x1, 26, 166], [x1, 26, 196], [x0, 26, 196]], p.lin(u[0], u[1], v[0], v[1], rood ? [0, '#f0796a'] : [0, '#ffffff'], rood ? [0.5, '#cf3e32'] : [0.5, '#eef2f4'], rood ? [1, '#8f2018'] : [1, '#b3bec5']));
    vel(p, r, [[x0, 26, 196], [x1, 26, 196], [x1, 44, 196], [x0, 44, 196]], rood ? '#f5a093' : '#ffffff');
  }
  for (const x of [150, 276, 402]) { const [a, b] = r(x, 34, 206); p.gloed(a, b, 24, 20, '#ff6a55', 0.6).e(a, b, 9, 8, p.rad(a - 3, b - 3, 10, 9, [0, '#ffd8d0'], [0.5, '#ef4e3c'], [1, '#8f2018'])); }
  // The post: a cabinet with its door, a sign and the lamp on top
  vel(p, r, [[8, 0, 0], [84, 0, 0], [84, 0, 224], [8, 0, 224]], p.lin(20, 0, 110, 0, [0, '#4f7fae'], [0.4, '#2f5f8f'], [1, '#234a72']));
  vel(p, r, [[84, 0, 0], [84, 80, 0], [84, 80, 224], [84, 0, 224]], '#152f4c');
  vel(p, r, [[8, 0, 224], [84, 0, 224], [84, 80, 224], [8, 80, 224]], '#7fa6cc');
  p.op(zij(r, 224, 0), () => {
    p.p(blok(18, 78, 56, 130, 4), 'none', { stroke: '#152f4c', sw: 3 }).p(blok(62, 136, 7, 20, 3), '#dfe5e8');
    p.e(46, 42, 27, 27, '#8a969e').e(45, 41, 25, 25, p.rad(38, 34, 30, 30, [0, '#ffffff'], [0.5, '#b9c3c9'], [1, '#59646c'])).e(46, 42, 9, 9, '#39434b');
  });
  const [lx, ly] = r(46, 40, 224);
  p.p(`M${lx - 15} ${ly}V${ly - 22}C${lx - 15} ${ly - 44} ${lx + 15} ${ly - 44} ${lx + 15} ${ly - 22}V${ly}Z`, p.lin(lx - 15, 0, lx + 15, 0, [0, '#ffd9a0'], [0.4, '#f59a23'], [1, '#a4570a']));
});

/** A blue tit on a twig: the blue cap, the white cheek with the dark line through the eye, the yellow breast. */
export const vogel = teken('pimpelmees', (p) => {
  // The twig with its leaves
  p.l('M-6 396C90 372 190 386 280 372C356 360 420 372 486 350', '#4a2d14', 19).l('M-6 392C90 368 190 382 280 368C356 356 420 368 486 346', '#94683e', 8, { o: 0.9 }).l('M330 366C356 340 380 330 398 306', '#5c3a1c', 9);
  for (const [t, c] of [['translate(398 306) rotate(-30)', '#5fa03a'], ['translate(372 332) rotate(34)', '#4a8a2e'], ['translate(60 380) rotate(-150)', '#6dae45']] as const) p.g(t, () => p.p('M0 0C10 -26 44 -30 66 -8C46 12 16 14 0 0Z', p.lin(0, -20, 40, 12, [0, tint(c, 0.4)], [1, tint(c, -0.25)])).l('M2 -1C22 -8 42 -10 62 -8', tint(c, -0.45), 2, { o: 0.7 }));
  // The tail, long and blue, the far wing tip
  p.p('M126 268C84 300 42 336 14 372L30 380L44 372L52 382C92 356 134 326 168 300Z', p.lin(20, 300, 130, 360, [0, '#5fa6d8'], [0.5, '#2f6ea6'], [1, '#1a3f66'])).l('M132 288C98 314 62 344 36 374M144 298C112 324 80 350 50 378', '#16365a', 2.6, { o: 0.7 });
  const lijf = 'M300 92C346 88 384 116 388 158C392 186 382 206 378 232C374 292 330 346 262 352C196 356 144 322 124 272C158 252 190 214 208 172C222 128 254 96 300 92Z';
  p.v(lijf, p.lin(250, 110, 340, 350, [0, '#e9d873'], [0.45, '#f2cf38'], [0.8, '#d6a21c'], [1, '#a37410']), () => {
    // The head: white, the blue cap, the dark line, the bib
    p.p('M210 70H400V214C370 226 300 224 250 204C230 190 214 170 210 150Z', '#fbfaf4');
    p.p('M216 176C230 118 262 86 306 86C346 86 378 106 386 140C360 118 330 116 296 124C262 132 240 152 216 176Z', p.lin(260, 86, 320, 130, [0, '#8ecbf0'], [0.5, '#3d8ec8'], [1, '#235f93']));
    p.p('M392 158C364 150 340 148 312 156C284 164 256 178 226 196L236 210C264 198 296 178 322 170C344 164 368 164 392 168Z', '#1d2c48').p('M392 176C378 184 368 196 364 214C330 236 272 232 236 206L228 220C270 250 336 252 372 230L396 200Z', '#1d2c48');
    // The back, green, and small feathers on the breast
    p.p('M206 150C190 214 156 256 110 276L120 296C180 284 226 246 244 200Z', p.lin(150, 180, 210, 280, [0, '#9fb85a'], [1, '#5c7c30']));
    for (let i = 0; i < 46; i++) p.l(`M${222 + ((i * 47) % 150)} ${238 + ((i * 29) % 104)}q-3 7 -9 10`, i % 3 ? '#fff0a4' : '#a97c12', 2.2, { o: 0.5 });
    p.gloed(240, 340, 90, 26, '#6b4a08', 0.5).l('M306 262C304 292 292 322 276 344', '#4d4a2e', 7, { o: 0.35 });
  });
  // The wing: coverts with a white bar, the long quills
  const vleugel = 'M236 204C262 214 272 236 262 262C246 298 190 322 108 326C130 292 164 224 236 204Z';
  p.p(vleugel, '#16365a', { t: 'translate(2 6)', o: 0.5 });
  p.v(vleugel, p.lin(170, 210, 220, 320, [0, '#83bfe6'], [0.45, '#3f86bd'], [1, '#1f4f7f']), () => {
    p.l('M268 250C230 280 178 302 112 316M262 262C226 290 176 310 118 322M266 234C226 268 180 290 130 302', '#16365a', 3, { o: 0.75 });
    p.l('M186 236C204 256 230 266 262 262', '#ffffff', 9, { o: 0.95 }).l('M206 218C222 232 244 238 264 234', '#235f93', 2.6, { o: 0.7 });
  });
  // The eye, the short beak, the feet round the twig
  p.e(338, 160, 11, 11, '#0a0d10').e(334, 156, 3.6, 3.6, '#ffffff').e(338, 160, 12, 12, 'none', { stroke: '#5a6d86', sw: 1.6, o: 0.7 });
  p.p('M384 160C402 160 418 168 428 178C414 184 398 186 384 184Z', p.lin(0, 158, 0, 186, [0, '#8a969e'], [0.5, '#39434b'], [1, '#10161a'])).l('M386 173C400 175 414 177 426 178', '#0a0d10', 1.8);
  for (const x of [252, 296]) p.l(`M${x} 344L${x + 6} 364`, '#4d5f77', 8).l(`M${x + 6} 362C${x - 6} 360 ${x - 14} 368 ${x - 16} 380M${x + 6} 362C${x + 4} 366 ${x + 2} 374 ${x + 2} 384M${x + 6} 362C${x + 18} 360 ${x + 24} 368 ${x + 22} 380`, '#5f7690', 6);
});

/** A brake pad: the friction material with its groove on the steel back plate, the wear spring; its pair behind it. */
export const remblok = teken('remblok', (p) => {
  const plaat = 'M60 214C62 196 72 188 90 184C170 150 290 150 370 184C388 188 398 196 400 214L412 236C418 250 410 260 396 260H386C382 296 376 322 366 334C290 306 170 306 94 334C84 322 78 296 74 260H64C50 260 42 250 48 236Z';
  const voering = 'M92 224C94 212 100 206 112 202C186 174 274 174 348 202C360 206 366 212 368 224C368 262 364 290 356 308C284 284 176 284 104 308C96 290 92 262 92 224Z';
  const een = (t: string, voor: boolean) =>
    p.g(t, () => {
      p.p(plaat, '#20282d', { t: 'translate(16 -9)' }).p(plaat, '#39434b', { t: 'translate(8 -4)' }).p(plaat, p.lin(50, 160, 400, 330, [0, '#dfe5e8'], [0.3, '#9aa6ad'], [0.6, '#6b767e'], [1, '#39434b']));
      for (const x of [66, 394]) p.e(x, 236, 8, 8, '#161c20').e(x - 1, 235, 4, 4, '#59646c');
      if (!voor) return;
      p.p(voering, '#17130f', { t: 'translate(-3 14)' }).p(voering, '#1d1814', { t: 'translate(-1 7)' });
      p.v(voering, p.lin(100, 190, 360, 300, [0, '#7d7066'], [0.5, '#574b42'], [1, '#332b25']), () => {
        for (let i = 0; i < 130; i++) p.e(92 + ((i * 83) % 276), 178 + ((i * 47) % 134), 2 + (i % 3), 1.8, i % 4 ? '#2b231d' : '#c9a86a', { o: 0.55 });
        p.l('M230 170V300', '#17120e', 13).l('M237 170V300', '#8f8176', 2.4, { o: 0.8 }).gloed(160, 208, 60, 16, '#cdbfb2', 0.5);
      });
    });
  p.grond(244, 436, 190, 18, 0.4);
  een('translate(34 -96) scale(.92)', false);
  een('translate(8 108)', true);
  // The wear sensor
  p.l('M420 366C446 372 452 346 440 330C430 316 440 300 460 304', '#0f1417', 9).l('M420 364C444 370 449 346 437 330C428 316 438 298 460 302', '#d5463a', 4);
});

const druppel = (p: Teken, x: number, y: number, k: number) => p.g(`translate(${x} ${y}) scale(${k})`, () => p.p('M0 -34C16 -10 26 4 26 18A26 26 0 0 1 -26 18C-26 4 -16 -10 0 -34Z', p.lin(-24, -20, 22, 40, [0, '#fff0a8'], [0.45, '#f0c22c'], [1, '#b98106'])).p('M-14 14C-14 24 -8 32 2 34', 'none', { stroke: '#ffffff', sw: 5, o: 0.8 }));
/** Two drops of pee. */
export const plasje = teken('plasje', (p) => { druppel(p, 252, 96, 1); druppel(p, 226, 178, 0.72); });
