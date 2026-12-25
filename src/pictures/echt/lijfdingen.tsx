import { metselwerk } from './steen';
import { blok, teken, tint } from './teken';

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
const doek = (id: string, bloed: boolean) => teken(id, (p) => {
  const d = 'M78 446C96 432 120 438 142 446C200 462 280 448 352 412C358 434 356 462 344 480C300 516 200 540 96 530C62 524 58 474 78 446Z';
  p.p(d, p.lin(80, 430, 340, 520, [0, '#ffffff'], [0.55, '#f1f4f5'], [1, '#b9c5cb']), { stroke: '#a9b6bd', sw: 2 });
  p.v(d, 'none', () => { p.p('M352 412C340 456 280 500 180 524H350Z', '#8b98a1', { o: 0.22 }).l('M86 448C120 470 160 484 220 486M100 440C150 466 220 470 290 448M344 420C320 456 280 480 230 494M340 440C320 474 280 498 236 510', '#98a5ad', 3, { o: 0.6 }).l('M80 456C130 480 200 486 300 452', '#ffffff', 5, { o: 0.9 }); });
  if (bloed) p.p('M184 474C190 462 206 466 212 460C224 454 236 464 232 474C242 482 230 496 218 492C208 502 192 498 192 488C180 488 178 478 184 474Z', p.rad(206, 478, 30, 24, [0, '#a8201a'], [0.7, '#cf3a2f'], [1, '#e8877c'])).l('M76 462C68 480 70 504 84 518', '#98a5ad', 3, { o: 0.6 });
});
export const mitella = doek('mitella', true);
export const mitellaSchoon = doek('mitella-schoon', false);

/** Somebody we do not know: the shape of a person's head, neck and shoulders, in grey. */
export const onbekende = teken('onbekende', (p) => {
  const d = 'M240 44C292 42 322 80 320 130C328 132 330 144 326 160C323 174 317 180 312 180C304 212 292 234 280 248V282C296 304 346 314 384 330C420 346 434 384 440 440H40C46 384 60 346 96 330C134 314 184 304 200 282V248C188 234 176 212 168 180C163 180 157 174 154 160C150 144 152 132 160 130C158 80 188 46 240 44Z';
  p.p(d, p.lin(120, 40, 380, 440, [0, '#a9b6bd'], [0.5, '#77858f'], [1, '#414d55']));
  p.v(d, 'none', () => p.p('M200 250C220 274 262 276 280 248V288C262 306 220 306 200 288Z', '#2d373e', { o: 0.35 }).p('M96 330C70 350 56 390 52 440H100C96 400 100 360 112 324Z', '#ffffff', { o: 0.14 }).l('M170 110C176 80 198 62 226 58', '#ffffff', 9, { o: 0.4 }).l('M176 306C200 330 220 344 240 372C260 344 280 330 304 306', '#2d373e', 5, { o: 0.35 }));
});

/** A hair net: a thin see-through cap with an elastic edge; the head's top centre at (240, 90), the edge at y 216. */
export const haarnet = teken('haarnet', (p) => {
  const d = 'M104 216C92 130 146 56 240 54C334 56 388 130 376 216C340 196 140 196 104 216Z';
  p.p(d, p.rad(210, 110, 190, 150, [0, '#ffffff'], [0.7, '#d5ebf5'], [1, '#9cc4d8']), { o: 0.62 });
  p.v(d, 'none', () => { let a = ''; for (let i = -8; i < 26; i++) { const x = i * 20; a += `M${x} 230Q${x + 110} 130 ${x + 130} 40M${480 - x} 230Q${370 - x} 130 ${350 - x} 40`; } p.l(a, '#ffffff', 2.4, { o: 0.8 }).l(a, '#5f8ea6', 1, { o: 0.7 }); p.p('M140 150C156 104 190 76 226 70C190 96 168 130 160 172Z', '#ffffff', { o: 0.5 }); });
  let e = 'M96 214'; for (let i = 0; i < 24; i++) { const x = 96 + i * 12; const y = 214 - Math.sin(((i + 1) / 24) * Math.PI) * 17; e += `Q${x + 6} ${(y + (i % 2 ? 5 : -5)).toFixed(1)} ${x + 12} ${y.toFixed(1)}`; }
  p.l(e, '#4f88a5', 15).l(e, '#a9d6ea', 10).l(e, '#ffffff', 3, { o: 0.7 });
});

/** A public address horn on its bracket, seen a little from the side; its mouth is at the right. */
export const hoornspeaker = teken('hoornspeaker', (p) => {
  p.p(blok(336, 128, 12, 66, 2), p.lin(336, 0, 348, 0, [0, '#dfe5e8'], [1, '#59646c'])).p('M312 186H372V200H312Z', p.lin(0, 186, 0, 200, [0, '#aab5bc'], [1, '#59646c']));
  p.p('M276 92H304C310 92 312 96 312 102V136C312 142 310 146 304 146H276C270 146 266 142 266 136V102C266 96 270 92 276 92Z', p.lin(0, 92, 0, 146, [0, '#8b98a1'], [0.5, '#4b565e'], [1, '#20282e']));
  p.p('M310 104C340 102 370 86 392 58L398 182C372 154 342 136 310 134Z', p.lin(0, 58, 0, 182, [0, '#ffffff'], [0.5, '#c9d3d8'], [1, '#77858f']));
  p.e(395, 120, 20, 63, '#8b98a1').e(395, 120, 17, 58, p.lin(378, 62, 412, 178, [0, '#59646c'], [1, '#aab5bc'])).e(391, 120, 7, 22, '#20282e').e(389, 120, 4, 12, '#59646c').l('M383 72C378 90 376 104 376 120', '#ffffff', 3, { o: 0.7 });
});

/** A sharp piece of window glass with a green edge. */
export const glasscherf = teken('glasscherf', (p) => {
  p.p('M44 366L92 196L118 262L146 228L130 380Z', '#1f6b5a', { t: 'translate(5 5)' }).p('M44 366L92 196L118 262L146 228L130 380Z', p.lin(50, 200, 140, 380, [0, '#eefaf8'], [0.5, '#b8dfe0'], [1, '#7fb9bf'])).l('M44 366L92 196L118 262L146 228', '#ffffff', 3).p('M66 344L96 232L104 252L82 350Z', '#ffffff', { o: 0.6 }).p('M112 356L128 268L136 262L122 358Z', '#ffffff', { o: 0.4 });
});

/** A red leather handbag with a brass clasp, its top open: back, then front, with the wallet between them. */
export const tasAchter = teken('tas-achter', (p) => {
  p.l('M88 208C86 142 100 118 132 118C166 118 180 142 178 208', '#5c0e08', 13).l('M88 208C86 142 100 118 132 118C166 118 180 142 178 208', '#b52d22', 7).p('M66 212C90 200 180 200 204 212L200 236H70Z', '#3a0a06');
});
export const tasVoor = teken('tas-voor', (p) => {
  const d = 'M68 214C110 224 160 224 202 214C212 240 222 274 224 294C200 302 70 302 46 294C48 274 58 240 68 214Z';
  p.p(d, p.lin(46, 210, 224, 300, [0, '#ef7a6c'], [0.4, '#c9352a'], [1, '#7a140d'])).l('M70 222C110 232 160 232 200 222', '#5c0e08', 2.4).l('M56 286C90 292 180 292 214 286', '#ffd3ca', 2, { o: 0.6, dash: '5 4' }).l('M62 238C58 256 54 272 54 284', '#ffffff', 5, { o: 0.4 });
  for (const x of [88, 180]) p.p(blok(x - 7, 204, 14, 22, 3), p.lin(x - 7, 0, x + 7, 0, [0, '#ffe9a8'], [1, '#a87a18'])); p.p(blok(124, 218, 22, 18, 4), p.lin(124, 218, 146, 236, [0, '#ffe9a8'], [1, '#a87a18']));
});

/** The front of a wooden counter with panels, across the whole card (24 to 456), its top edge at y 296; ends below at y 424. */
export const balievoor = teken('balievoor', (p) => {
  p.e(240, 424, 214, 14, '#20282e', { o: 0.3 });
  p.p('M36 304H444V420H36Z', p.lin(0, 304, 0, 420, [0, '#a9763f'], [0.2, '#c08a50'], [1, '#9a6936']));
  for (let i = 0; i < 4; i++) { const x = 46 + i * 98; p.p(blok(x, 324, 90, 78, 2), '#6f4720').p(blok(x + 3, 328, 87, 74, 1), '#e4bd86', { o: 0.6 }).p(blok(x + 3, 328, 83, 70, 1), p.lin(x, 328, x + 86, 398, [0, '#cb9558'], [1, '#b17f45'])).l(`M${x + 20} 334C${x + 16} 356 ${x + 26} 376 ${x + 20} 394M${x + 44} 334C${x + 50} 354 ${x + 38} 378 ${x + 46} 394M${x + 66} 334C${x + 62} 360 ${x + 72} 376 ${x + 66} 394`, '#7d4e24', 1.6, { o: 0.4 }); }
  p.p('M36 408H444V422H36Z', '#39434a').p('M36 304H444V316H36Z', '#3a200e', { o: 0.35 });
  p.p('M40 276H440L456 296H24Z', p.lin(0, 276, 0, 296, [0, '#c9d3d8'], [1, '#f6f8f9'])).p('M24 296H456V308H24Z', p.lin(0, 296, 0, 308, [0, '#ffffff'], [1, '#aab5bc']));
});
/** The brass desk bell; its foot at (368, 288). */
export const baliebel = teken('baliebel', (p) => {
  p.e(368, 288, 50, 9, '#20282e').e(368, 284, 48, 9, p.lin(320, 0, 416, 0, [0, '#77858f'], [1, '#20282e'])).p('M324 280C324 222 412 222 412 280C392 289 344 289 324 280Z', p.rad(352, 250, 58, 48, [0, '#fff6d2'], [0.35, '#f0c24a'], [1, '#8a5f08'])).p('M363 238H373V224H363Z', '#59646c').e(368, 223, 12, 5, '#39434a');
});

/** A laid table with a red checked cloth that hangs in folds, across the card; its top edge at y 336. */
export const tafelkleed = teken('tafelkleed', (p) => {
  const d = 'M32 344H448L456 436C446 444 434 430 420 438C404 446 392 430 376 438C360 446 346 430 330 438C314 446 300 430 284 438C268 446 254 430 238 438C222 446 208 430 192 438C176 446 162 430 146 438C130 446 116 430 100 438C84 446 70 430 54 438C42 444 30 438 24 436Z';
  p.grond(240, 462, 200, 10); for (const x of [58, 404]) p.p(blok(x, 420, 18, 44, 2), p.lin(x, 0, x + 18, 0, [0, '#c08a50'], [1, '#6b4018']));
  p.p('M60 314H420L448 346H32Z', '#f3f5f6'); p.v('M60 314H420L448 346H32Z', 'none', () => { for (let i = 0; i < 9; i++) p.p(`M${66 + i * 40} 314H${86 + i * 40}L${66 + i * 46.2 - 28} 346H${44 + i * 46.2 - 28}Z`, '#d5392d', { o: 0.5 }); p.p('M54 322H426L434 332H46Z', '#d5392d', { o: 0.5 }); });
  p.p(d, '#f3f5f6'); p.v(d, 'none', () => { for (let i = 0; i < 9; i++) p.p(`M${38 + i * 46.2} 344H${61 + i * 46.2}V446H${38 + i * 46.2}Z`, '#d5392d', { o: 0.55 }); for (const y of [362, 402]) p.p(`M20 ${y}H460V${y + 20}H20Z`, '#d5392d', { o: 0.55 }); for (let i = 0; i < 10; i++) p.p(`M${46 + i * 46} 344L${54 + i * 46} 444H${66 + i * 46}L${56 + i * 46} 344Z`, '#5c0e08', { o: 0.2 }).p(`M${30 + i * 46} 344L${32 + i * 46} 444H${42 + i * 46}L${36 + i * 46} 344Z`, '#ffffff', { o: 0.25 }); p.p('M20 344H460V354H20Z', '#5c0e08', { o: 0.18 }); });
});

/** A neighbourhood house from the front: brick, a broad window (72 to 296, 232 to 368), a glass door, a flat roof with a deep edge. */
export const buurtpand = teken('buurtpand', (p) => {
  p.grond(240, 424, 216, 18);
  p.op((x: number, y: number) => [x, y], () => metselwerk(p, 40, 184, 400, 236, { sl: 26, sh: 10, voeg: 2, kleur: '#b8684e' }));
  p.p('M40 404H440V422H40Z', '#77858f').p('M24 160H456V186H24Z', p.lin(0, 160, 0, 186, [0, '#ffffff'], [0.6, '#d5dde1'], [1, '#98a5ad'])).p('M24 152H456V162H24Z', '#39434a').p('M40 186H440V198H40Z', '#24120a', { o: 0.35 });
  p.p(blok(62, 222, 244, 156, 2), '#ffffff').p(blok(72, 232, 224, 136), p.lin(72, 232, 296, 368, [0, '#fff3d6'], [1, '#f0d9a8'])).p(blok(54, 376, 260, 10, 1), '#c4ced4');
  p.p(blok(330, 226, 84, 196, 2), '#1c4e30').p(blok(338, 234, 68, 184), p.lin(338, 234, 406, 418, [0, '#3f8a5c'], [1, '#1f5c3a'])).p(blok(348, 244, 48, 116), p.lin(348, 244, 396, 360, [0, '#cfe9f6'], [1, '#6f9fb8'])).p('M348 340L392 244H396V270L354 360H348Z', '#ffffff', { o: 0.35 }).p(blok(342, 330, 5, 40, 2), '#dfe5e8').p('M322 418H422V428H322Z', '#c4ced4');
});
export const buurtglas = teken('buurtglas', (p) => { p.l('M184 232V368', '#ffffff', 7).p('M72 300L130 232H168L72 344Z', '#ffffff', { o: 0.22 }).p('M220 368L296 262V300L250 368Z', '#ffffff', { o: 0.16 }); });

/** An open steel toolbox from the front: the back with its tray and tools, then the front with clasps. */
export const kistAchter = teken('kist-achter', (p) => {
  p.grond(240, 424, 190, 18);
  p.p('M60 240L96 214H384L420 240V270H60Z', p.lin(0, 214, 0, 262, [0, '#1c4a70'], [1, '#0c2438'])).l('M96 214H384', '#8fc0e4', 5);
  p.p('M120 250V176C120 166 150 166 150 176V250Z', p.lin(120, 0, 150, 0, [0, '#ffe08a'], [0.5, '#f2b632'], [1, '#9a6c0c'])).l('M129 176V244M141 176V244', '#7a4f08', 2, { o: 0.5 }).p('M176 250V166C176 154 212 154 212 166V250Z', p.lin(176, 0, 212, 0, [0, '#f58a7c'], [0.5, '#cf3228'], [1, '#7a140d'])).l('M186 166V244M194 164V244M202 166V244', '#5c0e08', 2, { o: 0.5 });
});
export const kistVoor = teken('kist-voor', (p) => {
  p.p('M52 238H428L420 408C420 416 416 420 408 420H72C64 420 60 416 60 408Z', p.lin(0, 238, 0, 420, [0, '#4f97d0'], [0.3, '#2c6fa8'], [1, '#143c5e'])).p('M44 232C44 228 48 226 52 226H428C432 226 436 228 436 232V250C436 254 432 256 428 256H52C48 256 44 254 44 250Z', p.lin(0, 226, 0, 256, [0, '#8fc0e4'], [0.4, '#3a82bd'], [1, '#173f60']));
  p.p(blok(84, 286, 312, 100, 6), '#0f2c44', { o: 0.35 }).p(blok(88, 290, 308, 96, 5), p.lin(0, 290, 0, 386, [0, '#2a679b'], [1, '#1f5580']));
  p.p('M180 320H300C306 320 308 324 308 330V348C308 354 304 356 300 356H290V336H190V356H180C176 356 172 354 172 348V330C172 324 174 320 180 320Z', p.lin(0, 320, 0, 356, [0, '#4b565e'], [1, '#0f1417']));
  for (const x of [108, 372]) p.p(blok(x - 17, 238, 34, 48, 4), p.lin(x - 17, 0, x + 17, 0, [0, '#ffffff'], [0.5, '#aab5bc'], [1, '#59646c'])).p(blok(x - 9, 260, 18, 16, 2), '#59646c'); p.l('M70 262L76 404', '#ffffff', 4, { o: 0.3 });
});
