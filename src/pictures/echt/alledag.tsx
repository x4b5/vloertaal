import { blok, plane, teken, vak, type Teken } from './teken';
import { kijk, voor, zij, type Plek } from './ruimte';
import { stang, vel, wiel } from './bouw';

/** Things of every day with their real outline: a cut key, a phone that is on, a bike lock, a motor, a till. */

export const sleutel = teken('huissleutel', (p) => {
  p.grond(236, 420, 190, 20, 0.22);
  p.g('rotate(-34 240 240)', () => {
    // The blade: milled groove, teeth of different depth
    const blad = 'M196 212H424L446 226L452 238L438 250L426 262L414 250L402 262L390 256L378 268L364 254L350 266L336 256L322 270L306 256L292 262L280 254H196Z';
    p.p(blad, '#5d666c', { t: 'translate(3 6)' });
    p.v(blad, p.lin(0, 210, 0, 270, [0, '#f6f8f8'], [0.35, '#c5cdd1'], [0.7, '#9ea9af'], [1, '#737f86']), () => {
      p.p('M190 226H430L440 232H190Z', '#6c777e').l('M190 233H440', '#ffffff', 1.8, { o: 0.9 }).p('M190 240H420L412 245H190Z', '#8b969c');
    });
    const kop = 'M96 164C118 148 152 146 172 160C186 170 190 186 200 196C212 204 214 262 200 270C190 280 186 298 170 308C150 320 116 318 96 304C70 286 56 262 56 234C56 206 70 182 96 164Z';
    p.p(kop, '#4e575d', { t: 'translate(4 8)' });
    p.p(`${kop}M100 212A22 22 0 1 0 100 256A22 22 0 1 0 100 212Z`, p.lin(80, 150, 180, 320, [0, '#ffffff'], [0.3, '#d2d9dc'], [0.6, '#a5b0b6'], [0.8, '#c4ccd0'], [1, '#7c878d']));
    p.l('M104 176C122 164 146 162 160 172C174 184 180 198 190 206V262C180 270 174 286 158 296C142 304 118 302 104 292', '#717c83', 3, { o: 0.8 }).l('M106 179C124 167 146 165 158 175C172 187 178 201 187 209', '#ffffff', 2, { o: 0.9 });
    p.text(152, 243, 21, 'VLT', '#6b767d', { t: 'rotate(90 152 236)' });
    p.l('M78 234A22 22 0 0 1 100 212A22 22 0 0 1 122 234', '#4e575d', 4);
  });
  // Ring and a worn leather tag
  p.l('M118 318C84 300 60 326 70 356C80 384 116 388 130 364C138 348 134 328 118 318Z', '#6d777d', 11).l('M118 318C84 300 60 326 70 356C80 384 116 388 130 364C138 348 134 328 118 318Z', '#e3e8ea', 5, { t: 'translate(-1.5 -1.5)' });
  p.v('M92 372C104 362 118 362 128 370L170 414C176 424 168 446 156 456C142 466 122 466 112 458L76 404C74 392 82 380 92 372Z', p.lin(80, 370, 168, 460, [0, '#b8703a'], [0.5, '#8e4d22'], [1, '#5a2c10']), () => p.gloed(110, 396, 30, 16, '#e7aa74', 0.6, 'rotate(45 110 396)'));
  p.l('M96 382C106 374 114 374 121 379L158 418C162 426 156 438 149 444C138 452 126 452 119 447L87 402C86 394 90 387 96 382Z', '#e9c79a', 2.2, { dash: '6 5' }).e(108, 384, 7, 6, '#2c1608');
  p.l('M112 383C100 388 86 382 76 370', '#e3e8ea', 5);
});

const app = (p: Teken, x: number, y: number, c: string, d: string) => p.p(blok(x, y, 38, 38, 10), p.vol(c, x, y, x + 38, y + 38, 0.6)).p(d, '#ffffff', { t: `translate(${x + 19} ${y + 19})` });
export const telefoon = teken('smartphone', (p) => {
  p.grond(256, 440, 150, 20);
  const [w, h] = [216, 420];
  const v = plane([112, 38], [316, 20], [346, 420], [136, 452]);
  const a = (d: number): ((u: number, q: number) => [number, number]) => (u, q) => {
    const [x, y] = v(u / w, q / h);
    return [x + d, y - d * 0.12];
  };
  const om = vak((x, y) => [x, y], 0, 0, w, h, 34);
  for (let i = 6; i > 0; i--) p.op(a(i * 3.2), () => p.p(om, i === 6 ? '#39424a' : i % 2 ? '#7d8890' : '#a4afb6'));
  p.op(a(0), () => {
    p.p(om, p.lin(0, 0, w, h, [0, '#dfe5e8'], [0.5, '#8f9ba2'], [1, '#56626a']));
    p.p(vak((x, y) => [x, y], 3, 3, w - 3, h - 3, 31), '#0c1014');
    const scherm = vak((x, y) => [x, y], 10, 10, w - 10, h - 10, 25);
    p.v(scherm, p.lin(0, 10, 0, h, [0, '#17395e'], [0.45, '#3f7fae'], [0.72, '#e9a878'], [1, '#c9604f']), () => {
      // Hills at sunset as the background
      p.p('M0 300C40 268 80 270 116 292C150 268 186 262 216 280V420H0Z', '#7c3f55', { o: 0.75 }).p('M0 340C50 310 100 326 140 340C170 326 200 326 216 332V420H0Z', '#35263f', { o: 0.85 });
      p.text(108, 92, 52, '09:41', '#ffffff');
      p.p(blok(22, 136, 172, 52, 14), '#ffffff', { o: 0.88 }).p(blok(32, 146, 32, 32, 9), '#2f9e57').p('M40 156H56V167H48L42 172V167H40Z', '#ffffff');
      p.l('M76 155H124', '#1c242a', 6).l('M76 171H176', '#9aa6ad', 5);
      app(p, 22, 352, '#2f9e57', 'M-9 -9C-6 -13 -3 -8 -4 -5C-2 0 1 3 5 4C8 3 13 6 9 9C4 14 -13 0 -9 -9Z');
      app(p, 67, 352, '#2f78c0', 'M-11 -8H11V8H-11ZM-9 -6L0 2L9 -6Z');
      app(p, 112, 352, '#d9852a', 'M-11 -6H-5L-3 -10H3L5 -6H11V8H-11Z');
      app(p, 157, 352, '#7a4fa3', 'M-4 -10L9 -12V5A4 4 0 1 1 6 1V-6L-1 -5V8A4 4 0 1 1 -4 4Z');
      p.p('M0 0H120L20 420H0Z', '#ffffff', { o: 0.09 }).p('M150 0H190L90 420H50Z', '#ffffff', { o: 0.06 });
    });
    p.p(blok(80, 18, 56, 15, 7), '#05070a').e(124, 25.5, 4, 4, '#1c3350');
    p.p(blok(74, 402, 68, 4, 2), '#ffffff', { o: 0.9 });
  });
  p.l('M339 116L343 154M345 176L351 236', '#cfd6da', 5);
});

export const slot = teken('fietsslot', (p) => {
  p.grond(238, 432, 214, 24);
  const r: Plek = (x, y, z) => [x + y * 0.34, 440 - z - y * 0.12];
  // Rear wheel with a bit of the frame, a chain lock through both
  p.l('M190 236L330 60M190 236L452 250', '#173f63', 24).l('M190 236L330 60M190 236L452 250', '#2f78c0', 16, { t: 'translate(-2 -2)' }).l('M190 236L330 60M190 236L452 250', '#9cc7ea', 4, { t: 'translate(-5 -5)', o: 0.8 });
  wiel(p, r, 184, 0, 206, 176, { spaken: 24, dik: 34, band: 24 });
  p.l('M212 236L340 66', '#173f63', 15).l('M212 236L340 66', '#3b86cf', 9, { t: 'translate(-1.5 -1.5)' });
  // The chain in its sleeve
  const lus = 'M286 356C250 330 222 292 240 262C262 230 318 238 352 268C392 304 398 340 364 360';
  p.l(lus, '#0a0d10', 38, { o: 0.35, t: 'translate(6 9)' }).l(lus, '#14181c', 34).l(lus, '#30383f', 24, { t: 'translate(-2 -3)' }).l(lus, '#6a757d', 6, { t: 'translate(-6 -8)', o: 0.7 });
  p.l(lus, '#0c0f12', 34, { dash: '2.5 9', cap: 'butt', o: 0.55 });
  const kast = 'M268 346C272 336 282 332 294 334L374 344C388 346 394 356 392 368L384 418C382 430 372 436 360 434L280 424C266 422 260 412 262 400Z';
  p.p(kast, '#7a5206', { t: 'translate(8 6)' }).v(kast, p.lin(270, 336, 380, 434, [0, '#ffe08a'], [0.3, '#f2bb2c'], [0.7, '#d3920f'], [1, '#935f05']), () => {
    p.p('M262 344L396 360V372L260 356Z', '#fff3c4', { o: 0.7 }).gloed(380, 420, 50, 50, '#5a3a02', 0.5);
  });
  p.e(328, 390, 17, 18, '#5c646a').e(327, 389, 14, 15, p.lin(314, 374, 340, 404, [0, '#f4f6f7'], [1, '#8f9ba2'])).p('M324 380H330V399H324Z', '#15191c');
  // Its key
  p.p('M325 388H331V424H325Z', '#aeb8bd').p('M312 424C312 414 344 414 345 426C347 444 340 456 328 456C316 456 311 442 312 424ZM328 438A6 6 0 1 0 328 450A6 6 0 1 0 328 438Z', p.lin(312, 416, 344, 456, [0, '#4a545c'], [1, '#14191d']));
});

export const motor = teken('motorblok', (p) => {
  p.grond(240, 424, 206, 28);
  const r = kijk(300, 150, 250, { hoek: 32, neer: 14 }, [44, 440, 412]);
  // Sump, block and head of a four cylinder
  const kist = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: string) => {
    vel(p, r, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], p.vol(c, ...r(x0, y1, z1), ...r(x1, y0, z1), 0.5));
    vel(p, r, [[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], p.vol(c, ...r(x0, y0, z1), ...r(x0, y0, z0), 0.8));
    vel(p, r, [[x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]], p.vol(c, ...r(x1, y0, z1), ...r(x1, y1, z0), 1.3));
  };
  kist(24, 270, 20, 130, 0, 42, '#454f57');
  for (let i = 0; i < 9; i++) stang(p, r, [[40 + i * 26, 19, 34], [40 + i * 26, 19, 6]], 3, '#6a757d');
  kist(0, 290, 0, 150, 42, 150, '#a9b3b8');
  const kant = zij(r, 150);
  p.op(kant, () => {
    // Cast ribs, plugs and the oil filter
    for (const x of [14, 82, 150, 218, 278]) p.p(blok(x - 5, 6, 10, 98, 4), '#d6dcdf').p(blok(x + 4, 6, 4, 98, 2), '#646f76', { o: 0.6 });
    for (const x of [48, 116, 184]) p.e(x, 38, 17, 17, '#6d787f').e(x - 1.5, 36.5, 14, 14, '#c2cacd').e(x, 38, 7, 7, '#7e898f');
    p.l('M0 104H290', '#59646b', 3);
  });
  stang(p, r, [[236, -4, 88], [236, -44, 82]], 54, '#c9661a');
  p.e(...r(236, -46, 82), 25, 27, '#e58a3a').e(...r(236, -46, 82), 13, 14, '#a34e10');
  kist(-4, 294, -4, 154, 150, 156, '#5b666d');
  kist(0, 290, 4, 146, 156, 196, '#bcc5c9');
  // Exhaust: four bent pipes into one
  for (const x of [40, 104, 168]) stang(p, r, [[x, 0, 178], [x, -34, 172], [x + 14, -40, 118], [150, -38, 70]], 21, '#9a7f6a', 22);
  stang(p, r, [[232, 0, 178], [232, -34, 172], [206, -40, 126], [150, -38, 70]], 21, '#a98a72', 22);
  stang(p, r, [[150, -38, 78], [130, -38, 18]], 28, '#8c7664', 10);
  // Rocker cover with cooling fins, oil cap and leads
  kist(14, 276, 26, 124, 196, 232, '#b3282d');
  const dek = zij(r, 232, 26);
  p.op(dek, () => {
    for (let i = 0; i < 4; i++) p.l(`M22 ${8 + i * 7}H270`, '#ff9a8a', 1.8, { o: 0.45 });
  });
  for (const x of [48, 108, 168, 228]) {
    p.e(...r(x, 76, 233), 15, 8, '#3a0f12');
    stang(p, r, [[x, 76, 232], [x, 76, 252], [x + 6, 112, 262], [x + 24, 150, 240]], 9, '#23292e', 14);
  }
  // Belt over three pulleys on the front
  const front = voor(r, 200, 294);
  const wieltjes: [number, number, number][] = [[74, 172, 34], [32, 78, 23], [112, 66, 26]];
  p.op(front, () => {
    p.l('M43 184L10 84C6 58 26 50 40 54L114 38C136 38 142 58 138 76L108 176C98 212 52 214 43 184Z', '#0e1215', 12);
    p.l('M43 184L10 84C6 58 26 50 40 54L114 38C136 38 142 58 138 76L108 176C98 212 52 214 43 184Z', '#4a545b', 3, { t: 'translate(-2 -2)' });
    for (const [x, y, s] of wieltjes) {
      p.e(x + 3, y + 4, s, s, '#2a3136').e(x, y, s, s, p.lin(x - s, y - s, x + s, y + s, [0, '#f2f5f6'], [0.5, '#9ba6ac'], [1, '#545f66'])).e(x, y, s * 0.68, s * 0.68, '#69747b').e(x - 1, y - 1, s * 0.58, s * 0.58, '#b2bcc1').e(x, y, s * 0.2, s * 0.2, '#343c42');
      for (let i = 0; i < 5; i++) p.e(x + Math.cos(i * 1.257) * s * 0.4, y + Math.sin(i * 1.257) * s * 0.4, s * 0.1, s * 0.1, '#3c454b');
    }
  });
  p.e(...r(246, 60, 234), 20, 11, '#14181b').e(r(246, 60, 234)[0], r(246, 60, 234)[1] - 6, 20, 11, '#39424a');
});

export const kassa = teken('kassapunt', (p) => {
  // A till as in a shop now: drawer, touch screen, receipt, card reader
  p.grond(240, 440, 218, 26);
  const r = kijk(300, 230, 80, { hoek: -30, neer: 24 }, [24, 456, 446]);
  const top = (z: number, c: string) => vel(p, r, [[0, 0, z], [300, 0, z], [300, 230, z], [0, 230, z]], c);
  const links = r(0, 0, 0)[0] > r(0, 230, 0)[0];
  const x = links ? 0 : 300;
  vel(p, r, [[x, 0, 80], [x, 230, 80], [x, 230, 0], [x, 0, 0]], p.vol('#2c343a', ...r(x, 0, 80), ...r(x, 230, 0)));
  vel(p, r, [[0, 0, 80], [300, 0, 80], [300, 0, 0], [0, 0, 0]], p.lin(...r(0, 0, 80), ...r(0, 0, 0), [0, '#59656d'], [0.3, '#414c54'], [1, '#252d33']));
  top(80, p.lin(...r(0, 230, 80), ...r(300, 0, 80), [0, '#7d8a92'], [1, '#4d5962']));
  p.op(zij(r, 80), () => {
    p.l('M8 14H292V70H8Z', '#151a1e', 3).e(150, 46, 11, 11, '#d5dcdf').e(150, 46, 8, 8, '#8f9aa0').p(blok(148, 41, 4, 10), '#1c2226').l('M10 17H290', '#8b979f', 1.6);
  });
  // Foot and screen
  stang(p, r, [[80, 150, 80], [80, 160, 132]], 34, '#59656d');
  const s = plane([34, 64], [290, 36], [302, 236], [62, 272]);
  const k = (d: number) => (u: number, q: number): [number, number] => [s(u / 260, q / 200)[0] - d, s(u / 260, q / 200)[1] + d * 0.35];
  const om = blok(0, 0, 260, 200, 12);
  for (const d of [16, 11, 6]) p.op(k(d), () => p.p(om, d === 16 ? '#1b2126' : '#333d44'));
  p.op(k(0), () => {
    p.p(om, p.lin(0, 0, 260, 200, [0, '#515d65'], [0.3, '#20272c'], [1, '#12171a']));
    p.p(blok(10, 10, 240, 180, 4), '#eef3f5').p(blok(10, 10, 240, 24, 4), '#2b6a9e');
    const kleur = ['#e59a3c', '#d65a4a', '#5aa35a', '#4a8fc4', '#b07cc0', '#d8b43a', '#6fb7a8', '#c98a5a', '#8a9aa4'];
    kleur.forEach((c, i) => p.p(blok(18 + (i % 3) * 44, 42 + Math.floor(i / 3) * 48, 38, 42, 5), p.vol(c, 0, 42 + Math.floor(i / 3) * 48, 0, 84 + Math.floor(i / 3) * 48, 0.4)));
    ['Brood', 'Melk', 'Kaas'].forEach((t, i) => p.text(158, 54 + i * 18, 11, t, '#3a464d', {}, 'start').text(242, 54 + i * 18, 11, ['2,40', '1,35', '5,20'][i], '#3a464d', {}, 'end'));
    p.l('M156 100H243', '#9aa8af', 1.5).text(158, 122, 14, 'Totaal', '#1c242a', {}, 'start').text(242, 122, 16, '8,95', '#1c242a', {}, 'end');
    p.p(blok(156, 144, 88, 38, 6), p.vol('#2f9152', 0, 144, 0, 182, 0.6)).text(200, 169, 17, 'Betaal', '#ffffff');
    p.p('M10 10H120L60 190H10Z', '#ffffff', { o: 0.12 });
  });
  // Printer with the receipt curling out
  const doos = (x0: number, y0: number, w: number, b: number, h: number) => {
    vel(p, r, [[x0, y0, 80], [x0 + w, y0, 80], [x0 + w, y0, 80 + h], [x0, y0, 80 + h]], p.lin(...r(x0, y0, 80 + h), ...r(x0, y0, 80), [0, '#4d5860'], [1, '#262d32']));
    const z = links ? x0 : x0 + w;
    vel(p, r, [[z, y0, 80], [z, y0 + b, 80], [z, y0 + b, 80 + h], [z, y0, 80 + h]], '#1c2226');
    vel(p, r, [[x0, y0, 80 + h], [x0 + w, y0, 80 + h], [x0 + w, y0 + b, 80 + h], [x0, y0 + b, 80 + h]], '#6b7780');
  };
  doos(222, 120, 70, 80, 56);
  const [bx, by] = r(257, 156, 136);
  p.v(`M${bx - 27} ${by}C${bx - 30} ${by - 50} ${bx - 26} ${by - 84} ${bx - 6} ${by - 108}L${bx + 46} ${by - 104}C${bx + 28} ${by - 80} ${bx + 26} ${by - 46} ${bx + 28} ${by + 3}Z`, p.lin(0, by - 108, 0, by, [0, '#cfd8dc'], [0.3, '#ffffff'], [1, '#e3e9eb']), () => {
    for (let i = 0; i < 6; i++) p.l(`M${bx - 18} ${by - 14 - i * 12}L${bx + (i % 2 ? 4 : 0)} ${by - 13 - i * 12}M${bx + 10} ${by - 13 - i * 12}L${bx + 18} ${by - 12 - i * 12}`, '#5b6970', 2.6);
  });
  // Card reader on the near edge
  p.g('translate(300 296) rotate(8)', () => {
    p.p(blok(5, 7, 74, 104, 12), '#0f1417').p(blok(0, 0, 74, 104, 12), p.lin(0, 0, 74, 104, [0, '#5f6c75'], [1, '#232b31'])).p(blok(9, 9, 56, 32, 4), '#bfe0c6').text(37, 30, 13, '8,95', '#1d3a26');
    for (let i = 0; i < 12; i++) p.p(blok(10 + (i % 3) * 19, 48 + Math.floor(i / 3) * 13, 16, 9.5, 3), i === 9 ? '#d0443c' : i === 11 ? '#3c9a55' : '#dfe5e8');
  });
});
