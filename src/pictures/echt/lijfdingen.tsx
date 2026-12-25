import { teken, tint } from './teken';

/** Small things round a person (25 December 2026) in "Echt licht": a patch of grass, a street broom with litter, an arm sling, an unknown person. */

const rand = (i: number) => (Math.sin(i * 12.9898) * 43758.5453) % 1;
/** A strip of a playing field: grass blades along the top, mown bands and a chalk line. */
export const veld = teken('veld', (p) => {
  p.p('M14 404C120 396 360 396 466 404L472 432C340 444 140 444 8 432Z', p.lin(0, 396, 0, 442, [0, '#6fae45'], [1, '#2f6a28']));
  p.p('M120 399C160 397 190 397 214 397L204 440C170 440 130 439 98 438ZM320 397L364 399L384 438L330 440Z', '#8cc45c', { o: 0.4 }).p('M250 397L262 397L268 440L252 440Z', '#ffffff', { o: 0.85 });
  let d = ''; for (let i = 0; i < 150; i++) { const x = 16 + i * 3; const h = 7 + Math.abs(rand(i)) * 9; const y = 402 - Math.sin((x / 480) * Math.PI) * 5; d += `M${x} ${y + 4}L${(x + rand(i + 9) * 5).toFixed(1)} ${(y - h).toFixed(1)}L${x + 3} ${y + 4}Z`; }
  p.p(d, '#5a9a3a'); let e = ''; for (let i = 0; i < 70; i++) { const x = 20 + ((i * 67) % 440); const y = 412 + ((i * 29) % 24); e += `M${x} ${y}L${(x + rand(i) * 5).toFixed(1)} ${y - 8}`; } p.l(e, '#a3d174', 2, { o: 0.6 });
});

/** The push broom on its head: a wooden stick, a wooden block, dense dark bristles; a cup, a paper ball and dry leaves in front of it. */
export const veegbezem = teken('veegbezem', (p) => {
  p.p('M202 160L216 159L242 386H222Z', p.lin(204, 0, 240, 0, [0, '#e4bd86'], [0.4, '#c08a50'], [1, '#7d4e24']));
  p.p('M216 372H248V392H214Z', p.lin(214, 0, 248, 0, [0, '#dfe5e8'], [1, '#59646c']));
  p.p('M156 386C156 382 160 380 164 380H300C304 380 308 382 308 386L310 402H154Z', p.lin(0, 380, 0, 402, [0, '#d9a566'], [1, '#8a5a30']));
  p.p('M156 402H308L318 428H148Z', p.lin(0, 402, 0, 428, [0, '#7a140d'], [0.4, '#b52d22'], [1, '#5c0e08'])); let d = ''; for (let i = 0; i < 38; i++) { const x = 158 + i * 4; const u = (x - 232) * 1.1 + 232; d += `M${x} 402L${u.toFixed(1)} ${427 + (i % 3) * 1.4}`; } p.l(d, '#e8685c', 1.6, { o: 0.6 });
});
export const zwerfvuil = teken('zwerfvuil', (p) => {
  p.p('M330 392L372 378L380 402L338 418Z', p.lin(330, 380, 380, 416, [0, '#ffffff'], [1, '#b5c0c6'])).e(376, 390, 6, 12.6, '#e9edef', { t: 'rotate(-18 376 390)' }).e(376, 390, 4, 9.6, '#6b4726', { t: 'rotate(-18 376 390)' }).p('M340 389L352 385L360 410L348 414Z', '#d5392d');
  p.p('M410 396C408 384 420 376 432 380C444 376 454 388 448 398C454 408 442 418 432 414C420 420 406 410 410 396Z', p.rad(424, 388, 30, 28, [0, '#ffffff'], [1, '#b5c0c6'])).l('M416 392L430 400L426 384M430 400L444 394M430 400L428 412', '#8b98a1', 2);
  for (const [x, y, r, k] of [[388, 420, 20, '#c98a2f'], [330, 428, -30, '#a5602a'], [462, 420, 70, '#c98a2f'], [404, 428, -70, '#8a5a30']] as [number, number, number, string][]) p.g(`translate(${x} ${y}) rotate(${r})`, () => p.p('M-15 0C-8 -10 6 -10 15 0C6 9 -8 9 -15 0Z', p.lin(-15, 0, 15, 0, [0, tint(k, 0.3)], [1, tint(k, -0.2)])).l('M-20 1L13 0', tint(k, -0.5), 1.6));
  for (let i = 0; i < 16; i++) p.e(322 + ((i * 41) % 146), 414 + ((i * 13) % 18), 3 + (i % 3), 2, i % 2 ? '#8b98a1' : '#59646c');
});

/** The arm sling: a white cloth in a triangle, its two ends up to the neck, folds from the knot points; drawn over the forearm. */
export const mitellaBand = teken('mitella-band', (p) => {
  p.p('M198 344L216 370L118 470L78 452Z', p.lin(90, 350, 200, 460, [0, '#ffffff'], [1, '#c9d3d8'])).l('M202 358L104 456', '#98a5ad', 2.4, { o: 0.7 });
  p.p('M278 370L294 344L356 420L322 440Z', p.lin(290, 350, 350, 440, [0, '#ffffff'], [1, '#c9d3d8'])).l('M290 358L338 426', '#98a5ad', 2.4, { o: 0.7 });
});
export const mitella = teken('mitella', (p) => {
  const d = 'M78 446C96 432 120 438 142 446C200 462 280 448 352 412C358 434 356 462 344 480C300 516 200 540 96 530C62 524 58 474 78 446Z';
  p.p(d, p.lin(80, 430, 340, 520, [0, '#ffffff'], [0.55, '#f1f4f5'], [1, '#b9c5cb']), { stroke: '#a9b6bd', sw: 2 });
  p.v(d, 'none', () => { p.p('M352 412C340 456 280 500 180 524H350Z', '#8b98a1', { o: 0.22 }).l('M86 448C120 470 160 484 220 486M100 440C150 466 220 470 290 448M344 420C320 456 280 480 230 494M340 440C320 474 280 498 236 510', '#98a5ad', 3, { o: 0.6 }).l('M80 456C130 480 200 486 300 452', '#ffffff', 5, { o: 0.9 }); });
  p.p('M184 474C190 462 206 466 212 460C224 454 236 464 232 474C242 482 230 496 218 492C208 502 192 498 192 488C180 488 178 478 184 474Z', p.rad(206, 478, 30, 24, [0, '#a8201a'], [0.7, '#cf3a2f'], [1, '#e8877c'])).l('M76 462C68 480 70 504 84 518', '#98a5ad', 3, { o: 0.6 });
});

/** Somebody we do not know: the shape of a person's head, neck and shoulders, in grey. */
export const onbekende = teken('onbekende', (p) => {
  const d = 'M240 44C292 42 322 80 320 130C328 132 330 144 326 160C323 174 317 180 312 180C304 212 292 234 280 248V282C296 304 346 314 384 330C420 346 434 384 440 440H40C46 384 60 346 96 330C134 314 184 304 200 282V248C188 234 176 212 168 180C163 180 157 174 154 160C150 144 152 132 160 130C158 80 188 46 240 44Z';
  p.p(d, p.lin(120, 40, 380, 440, [0, '#a9b6bd'], [0.5, '#77858f'], [1, '#414d55']));
  p.v(d, 'none', () => p.p('M200 250C220 274 262 276 280 248V288C262 306 220 306 200 288Z', '#2d373e', { o: 0.35 }).p('M96 330C70 350 56 390 52 440H100C96 400 100 360 112 324Z', '#ffffff', { o: 0.14 }).l('M170 110C176 80 198 62 226 58', '#ffffff', 9, { o: 0.4 }).l('M176 306C200 330 220 344 240 372C260 344 280 330 304 306', '#2d373e', 5, { o: 0.35 }));
});
