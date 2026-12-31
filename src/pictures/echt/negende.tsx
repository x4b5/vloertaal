import { blok, teken } from './teken';

/** The weaker pictures of the review of 26 December 2026, group 6: things with their real shape. */

/** Always the same pseudo-random number between 0 and 1 for `i`. */
const kans = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

/** An electric kettle in a box of 46 x 52 (its foot in the middle of the bottom edge): a white jug, spout, grip, water window, base. */
const ketel = (aan: boolean) => teken(aan ? 'ketelaan' : 'keteluit', (p) => {
  p.p('M12 196C12 186 22 182 40 180H128C146 182 156 186 156 196C156 206 128 210 84 210S12 206 12 196Z', p.lin(12, 0, 156, 0, [0, '#59656d'], [0.35, '#2b343a'], [1, '#0f1316'])).l('M22 192C46 186 122 186 146 192', '#97a3ab', 2.4, { o: 0.7 });
  // The grip
  p.l('M128 40C164 34 180 50 178 84C176 124 164 150 134 154', '#14181b', 21).l('M130 37C160 32 172 48 171 80C169 118 158 140 134 146', '#6b777f', 5, { o: 0.7 });
  const lijf = 'M44 34C70 26 104 26 130 34C134 80 140 132 146 178C146 188 118 192 86 192S26 188 26 178C32 132 40 80 44 34Z';
  p.p('M50 38C36 36 22 30 6 26C10 42 18 58 42 74Z', p.lin(6, 26, 46, 74, [0, '#ffffff'], [1, '#aeb9bf'])).p('M6 26L16 24C28 30 40 34 50 34L46 40C34 38 20 34 6 26Z', '#8d99a1');
  p.v(lijf, p.lin(26, 0, 146, 0, [0, '#e6ebee'], [0.28, '#ffffff'], [0.66, '#dbe2e6'], [1, '#97a4ac']), () => {
    p.p('M26 160H146V200H26Z', p.lin(0, 160, 0, 200, [0, '#8d99a1', 0], [1, '#6d7a83', 0.55]));
    p.l('M52 44C48 90 42 130 38 172', '#ffffff', 8, { o: 0.9 });
  });
  p.p(blok(101, 70, 17, 88, 8), '#5d6a73').p(blok(103, 72, 13, 84, 6), '#dff3fb').p(blok(103, 100, 13, 56, 6), p.lin(103, 0, 116, 0, [0, '#8fd0ee'], [1, '#4aa3cf'])).l('M103 88H109M103 104H109M103 120H109M103 136H109', '#2b343a', 1.8);
  p.p('M42 34C42 22 62 14 87 14S132 22 132 34C118 42 56 42 42 34Z', p.lin(42, 14, 132, 40, [0, '#6b777f'], [0.5, '#2b343a'], [1, '#14181b'])).p('M74 15C74 7 100 7 100 15Z', '#14181b').l('M54 26C70 20 98 19 114 23', '#aab5bb', 3, { o: 0.6 });
  p.e(66, 172, 8, 8, '#4a555d').e(66, 171, 5.4, 5.4, aan ? p.rad(64, 169, 8, 8, [0, '#dff4ff'], [1, '#2f9ae0']) : '#8d99a1');
});
const [ketelAan, ketelUit] = [ketel(true), ketel(false)];
export const Ketel = ({ aan }: { aan: boolean }) => (aan ? ketelAan() : ketelUit());

/** A sod of grass: thin bent blades, a few seed heads, roots and crumbs in the soil. */
export const graszode = teken('graszode', (p) => {
  p.grond(240, 424, 200, 15, 0.4);
  const rand = 'M46 338C110 322 370 322 434 338C440 366 436 392 424 408C390 420 330 412 290 420C240 426 180 414 140 420C100 424 66 416 54 404C46 386 42 362 46 338Z';
  p.v(rand, p.lin(0, 330, 0, 422, [0, '#6b4526'], [1, '#2f1b0d']), () => {
    for (let i = 0; i < 70; i++) p.e(50 + kans(i) * 380, 346 + kans(i + 90) * 70, 2 + kans(i + 40) * 5, 1.6 + kans(i + 70) * 3.4, ['#8a5f38', '#24140a', '#a57a4c', '#54361d'][i % 4], { o: 0.8 });
    for (let i = 0; i < 18; i++) { const x = 60 + i * 21; p.l(`M${x} 340q${(kans(i) * 16 - 8).toFixed(1)} 22 ${(kans(i + 5) * 24 - 12).toFixed(1)} ${(34 + kans(i + 9) * 24).toFixed(1)}`, '#c9a878', 1.4, { o: 0.65 }); }
  });
  p.p('M40 342C70 316 410 316 440 342C410 356 70 356 40 342Z', '#2f6a2c');
  const rij = (n: number, y: number, h: number, k: string[], z: number) => {
    for (let i = 0; i < n; i++) {
      const x = 46 + ((i + kans(i + z) * 0.8) / n) * 390;
      const H = h * (0.62 + kans(i + z + 200) * 0.5), b = (kans(i + z + 400) - 0.5) * 96, w = 3 + kans(i + z + 60) * 2.4;
      const f = (v: number) => v.toFixed(1);
      p.p(`M${f(x - w)} ${y}C${f(x - w)} ${f(y - H * 0.5)} ${f(x + b * 0.3)} ${f(y - H * 0.86)} ${f(x + b)} ${f(y - H)}C${f(x + b * 0.3 + w)} ${f(y - H * 0.78)} ${f(x + w)} ${f(y - H * 0.45)} ${f(x + w)} ${y}Z`, k[i % k.length]);
    }
  };
  rij(46, 338, 250, ['#2c6e30', '#377d36', '#245c2a'], 0);
  rij(42, 344, 210, ['#4b9a3f', '#3f8a3a', '#5dab49'], 500);
  rij(38, 352, 150, ['#74bd52', '#5fae48', '#8ccb62'], 900);
});

/** An open paper sack of cement: folded edge, dust on it, fine grey powder that runs out at its foot, a trowel in it. */
export const cementzak = teken('cementzak', (p) => {
  p.grond(236, 424, 200, 16, 0.4);
  p.p('M120 124C160 96 300 92 344 118L336 168H128Z', '#8a7a62');
  p.p('M126 152C150 110 196 98 232 104C274 96 322 116 338 150C300 172 170 172 126 152Z', p.lin(126, 100, 338, 170, [0, '#c3c8ca'], [0.5, '#a2a8ab'], [1, '#777e82']));
  for (let i = 0; i < 60; i++) p.e(142 + kans(i) * 184, 118 + kans(i + 30) * 40, 1.8, 1.2, i % 2 ? '#dfe2e3' : '#6b7276', { o: 0.7 });
  const zak = 'M112 140C150 168 316 168 352 134C360 200 374 300 364 398C356 420 330 418 300 420C240 424 170 422 128 416C104 412 102 396 102 380C100 300 104 210 112 140Z';
  p.v(zak, p.lin(102, 0, 368, 0, [0, '#cdb48c'], [0.3, '#ead6b2'], [0.7, '#d2b88f'], [1, '#97794e']), () => {
    p.p('M102 236C190 250 280 250 368 230V332C280 350 190 350 102 338Z', p.lin(0, 236, 0, 340, [0, '#3f7fae'], [1, '#2b5f8a']));
    // The sign on it: a brick wall in mortar
    for (const [x, y, w] of [[182, 264, 42], [230, 264, 42], [160, 286, 40], [206, 286, 44], [256, 286, 42], [182, 308, 42], [230, 308, 42]]) p.p(blok(x, y, w, 17, 1), '#f3e7d2');
    p.l('M130 170C126 260 134 340 122 410M340 170C330 230 346 320 338 412M210 166C216 190 206 214 212 234M286 350C280 376 292 392 284 416', '#8a6c42', 4, { o: 0.35 });
  });
  p.l('M112 142C150 170 316 170 352 136', '#f6e8cc', 8).l('M113 150C152 177 316 177 351 144', '#8a6c42', 2.4, { o: 0.6 });
  // The powder at its foot
  p.p('M286 424C304 404 330 392 352 376C364 368 378 372 388 382C408 398 436 410 452 424C400 432 330 432 286 424Z', p.lin(300, 372, 420, 430, [0, '#cfd3d5'], [0.5, '#a5abae'], [1, '#7a8185']));
  for (let i = 0; i < 44; i++) p.e(306 + kans(i + 7) * 130, 398 + kans(i + 77) * 26, 1.7, 1.2, i % 2 ? '#e8eaeb' : '#666d71', { o: 0.75 });
});

/** Washing on a line: a towel folded over it and a T-shirt, with folds, held by pegs. */
export const waslijn = teken('waslijn', (p) => {
  p.l('M10 168C140 204 330 206 470 168', '#59656d', 6).l('M10 166C140 202 330 204 470 166', '#c5ced4', 2);
  const handdoek = 'M52 180C96 190 144 196 190 199C194 252 188 310 194 372C150 382 98 374 54 380C48 312 58 246 52 180Z';
  p.v(handdoek, p.lin(52, 0, 194, 0, [0, '#e8742a'], [0.3, '#ff9a4d'], [0.55, '#e8742a'], [0.8, '#f78a3a'], [1, '#b9541a']), () => {
    p.p('M46 322C100 330 150 326 200 320V346C150 352 100 356 46 348Z', '#ffd9b0', { o: 0.95 });
    p.l('M86 190C80 250 92 310 84 378M126 196C132 250 120 320 128 376M164 200C158 270 170 320 162 374', '#9a4212', 6, { o: 0.32 });
    p.l('M54 206C98 216 144 222 192 224', '#ffc491', 3, { o: 0.7 });
  });
  let f = ''; for (let i = 0; i < 24; i++) f += `M${56 + i * 5.9} ${(379 - Math.sin(i / 4) * 3).toFixed(1)}v9`; p.l(f, '#ffb070', 2.6);
  const shirt = 'M262 204C282 224 318 224 338 202C366 206 392 216 410 230L436 292L392 310L376 282C372 330 384 380 378 424C330 434 270 432 230 424C226 380 238 330 232 284L218 312L176 296L198 232C214 216 238 208 262 204Z';
  p.v(shirt, p.lin(200, 0, 420, 0, [0, '#3f83bd'], [0.35, '#6db1e2'], [0.7, '#4b90ca'], [1, '#245a8c']), () => {
    p.l('M232 284C240 262 236 244 230 232M376 282C370 262 374 246 380 234M270 420C282 370 266 330 276 280M330 424C322 380 340 340 328 290', '#1f4f7c', 5, { o: 0.35 });
    p.l('M178 288C192 296 206 302 220 304M434 284C420 292 406 298 390 302', '#1f4f7c', 2.4, { o: 0.6 }).l('M230 414C280 422 330 422 378 414', '#1f4f7c', 2.4, { o: 0.6 });
  });
  p.l('M262 204C282 226 318 226 338 202', '#24598a', 9).l('M262 203C282 224 318 224 338 201', '#8cc6ee', 3);
  for (const [x, y] of [[74, 184], [172, 197], [222, 206], [386, 188]]) p.p(blok(x - 7, y - 24, 14, 48, 4), p.lin(x - 7, 0, x + 7, 0, [0, '#e6c18c'], [1, '#a4753d'])).l(`M${x} ${y - 20}V${y + 20}`, '#7a5226', 1.8).p(blok(x - 8, y - 8, 16, 5), '#8d99a1');
});

/** An acoustic guitar, upright: spruce top with its grain, rosette, bridge, neck with frets, head with pegs. In a box of 200 x 420. */
export const gitaar = teken('gitaar', (p) => {
  const lijf = 'M100 206C128 200 150 214 152 238C154 258 146 268 150 284C156 304 176 316 176 350C176 392 142 412 100 412S24 392 24 350C24 316 44 304 50 284C54 268 46 258 48 238C50 214 72 200 100 206Z';
  p.p(lijf, '#5a2f12', { t: 'translate(9 6)' }).p(lijf, p.lin(24, 210, 176, 410, [0, '#f0bd72'], [0.5, '#dc9a48'], [1, '#a9641f']), { stroke: '#4a260e', sw: 3.4 });
  p.v(lijf, 'none', () => { for (let i = 0; i < 24; i++) p.l(`M${28 + i * 6.4} 200V414`, '#8a4f18', 1, { o: 0.28 }); p.l('M42 246C40 230 52 216 72 214M34 352C34 332 44 320 56 308', '#ffe6b8', 5, { o: 0.6 }); });
  p.e(100, 272, 27, 27, '#4a260e').e(100, 272, 23, 23, '#e6b56c').e(100, 272, 19.500, 19.500, '#1c0e06');
  p.p('M90 58H110L113 256H87Z', p.lin(87, 0, 113, 0, [0, '#5a3a22'], [0.5, '#3a2212'], [1, '#1f1008']));
  for (let i = 0; i < 13; i++) { const y = 72 + 178 * (1 - Math.pow(0.9, i)); p.l(`M${(89.8 - i * 0.18).toFixed(1)} ${y.toFixed(1)}H${(110.2 + i * 0.18).toFixed(1)}`, '#d5dde1', 1.8); }
  p.p('M84 10C92 4 108 4 116 10L112 60H88Z', p.lin(84, 0, 116, 0, [0, '#8a5527'], [1, '#4a260e'])).p('M89 58H111V63H89Z', '#f4efe2');
  for (const y of [18, 32, 46]) p.p(blok(72, y - 4, 13, 8, 4), '#dfe6e9').p(blok(115, y - 4, 13, 8, 4), '#c3ccd1').e(93, y, 2.4, 2.4, '#eef2f4').e(107, y, 2.4, 2.4, '#eef2f4');
  p.p(blok(66, 342, 68, 13, 3), '#2f1a0c');
  for (let i = 0; i < 6; i++) p.l(`M${91.500 + i * 3.4} 60L${88 + i * 4.8} 347`, i < 3 ? '#f1e2bd' : '#eef2f4', i < 3 ? 1.5 : 1.1);
});

/** A thunderstorm: heavy clouds, the lit sky, a thin forked flash that strikes behind the trees. */
export const onweer = (flits = true) => teken(`onweer${flits}`, (p) => {
  p.v(blok(36, 36, 408, 408, 12), p.lin(0, 36, 0, 444, [0, '#141c33'], [0.55, '#33446e'], [1, '#6c7fa6']), () => {
    if (flits) p.gloed(262, 200, 170, 210, '#cfdcff', 0.6);
    for (const [x, y, rx, ry, c] of [[80, 70, 110, 50, '#1c2436'], [220, 62, 130, 56, '#222b40'], [370, 74, 120, 54, '#1a2234'], [140, 104, 80, 30, '#2b3550'], [300, 110, 96, 30, '#313c5a'], [420, 118, 70, 26, '#28324c']] as const) p.p(`M${x - rx} ${y}C${x - rx} ${y - ry} ${x - rx * 0.4} ${y - ry} ${x} ${y - ry * 0.8}C${x + rx * 0.5} ${y - ry * 1.1} ${x + rx} ${y - ry * 0.7} ${x + rx} ${y}C${x + rx * 0.8} ${y + ry * 0.7} ${x + rx * 0.3} ${y + ry * 0.4} ${x} ${y + ry * 0.62}C${x - rx * 0.4} ${y + ry * 0.4} ${x - rx * 0.9} ${y + ry * 0.8} ${x - rx} ${y}Z`, c);
    const stam = 'M236 118L250 152L240 168L262 204L252 222L276 262L266 280L284 316L278 334L290 372';
    const tak = 'M262 204L296 226L292 244L318 268L316 286L332 304M252 222L222 246L224 262L198 288L200 306L186 322M276 262L304 284L302 300M240 168L214 184L210 200L188 212M296 226L324 230L336 246';
    if (flits) p.l(stam, '#b9ccff', 22, { o: 0.25 }).l(tak, '#b9ccff', 10, { o: 0.25 }).l(tak, '#e4ecff', 3.2).l(stam, '#c9d8ff', 8).l(stam, '#ffffff', 4.4);
    if (flits) p.gloed(290, 372, 70, 34, '#ffffff', 0.85);
    let b = 'M36 444V392'; for (let i = 0; i <= 34; i++) b += `L${36 + i * 12} ${(388 - kans(i) * 22 - (i > 24 ? 16 : 0)).toFixed(1)}`; p.p(`${b}V444Z`, '#0f1826').p('M36 410C160 394 320 398 444 412V444H36Z', '#0a111b');
  });
  p.p(blok(36, 36, 408, 408, 12), 'none', { stroke: '#8fa3bd', sw: 5 });
})();

/** A blue window envelope (the tax office) with its flap, on a coir mat. */
export const blauweEnvelop = teken('blauweenvelop', (p) => {
  p.p('M96 128H384L460 398H20Z', '#4a2c14', { t: 'translate(0 14)' });
  p.v('M96 128H384L460 398H20Z', p.lin(0, 128, 0, 398, [0, '#96683a'], [1, '#b98549']), () => {
    for (let i = 0; i < 420; i++) { const y = 130 + kans(i) * 266; p.l(`M${(24 + kans(i + 500) * 432).toFixed(0)} ${y.toFixed(0)}l${(kans(i + 60) * 8 - 4).toFixed(1)} ${(5 + kans(i + 30) * 7).toFixed(1)}`, ['#6d4720', '#dcae74', '#845a2c'][i % 3], 2.2, { o: 0.75 }); }
    p.p('M108 140H372L442 386H38Z', 'none', { stroke: '#3f2611', sw: 7, o: 0.75 });
  });
  p.g('translate(240 268) rotate(-8)', () => {
    p.p('M-160 -84H160V92H-160Z', '#1a0e05', { o: 0.4, t: 'translate(7 9)' });
    p.p('M-160 -88H160V88H-160Z', p.lin(-160, -88, 160, 88, [0, '#8cc3ea'], [0.6, '#66a8d8'], [1, '#4a8cc0']));
    // The flap's glued edge shows through at the top
    p.l('M-160 -88L-22 -22C-8 -15 8 -15 22 -22L160 -88', '#2f6f9f', 2.6, { o: 0.55 }).l('M-160 88L-60 6M160 88L60 6', '#2f6f9f', 2, { o: 0.35 });
    p.l('M-158 -86H158', '#d3ebfa', 3, { o: 0.8 });
    p.p(blok(-132, -8, 150, 66, 8), '#2f6f9f', { o: 0.5 }).p(blok(-130, -6, 146, 62, 7), p.lin(0, -6, 0, 56, [0, '#ffffff'], [1, '#e2e9ed']));
    for (const [y, w] of [[8, 88], [22, 108], [36, 70]]) p.l(`M-116 ${y}h${w}`, '#4a555d', 4.4);
    p.p('M-116 50L-60 -4H-40L-96 50Z', '#ffffff', { o: 0.5 });
    // The postage mark
    p.p(blok(98, -72, 46, 36, 2), '#eaf4fb').l('M104 -62H138M104 -54H138M104 -46H124', '#2f6f9f', 3);
  });
});

/** A charging post: a slim column with a screen, a light and a socket; the cable hangs from it to the car (its plug at `naar`). */
export const laadpaal = teken('laadpaal', (p) => {
  p.p(blok(388, 408, 62, 10, 3), '#39434a');
  p.p('M394 214C394 200 402 194 420 194S446 200 446 214V410H394Z', p.lin(394, 0, 446, 0, [0, '#f4f7f8'], [0.45, '#d5dde1'], [1, '#7f8c95'])).p('M394 214C394 200 402 194 420 194S446 200 446 214V222H394Z', '#2f9a5c');
  p.p(blok(402, 234, 36, 30, 4), '#14181b').p(blok(405, 237, 30, 24, 2), '#16384a').p('M422 240L413 250H419L416 259L427 248H420Z', '#7fe39a');
  p.e(420, 288, 14, 14, '#2b343a').e(420, 288, 9, 9, '#59656d');
});
export const laadkabel = teken('laadkabel', (p) => {
  p.l('M420 290C420 420 352 440 344 380', '#14181b', 9).l('M418 290C418 416 352 434 346 380', '#6b777f', 2.4, { o: 0.8 });
  p.e(420, 288, 9, 11, '#14181b').p('M334 344C334 336 354 336 354 344L352 384H336Z', p.lin(334, 0, 354, 0, [0, '#59656d'], [1, '#14181b']));
});

