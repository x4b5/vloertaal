import { AMINA, Vat } from '../vak/delen';
import { Film } from '../film';
import { r1 } from '../kit';
import { blok, teken } from './teken';

/** Still more things of the last strict round (25 December 2026), in "Echt licht": a cow shed, a letter box, a paper bin, a toilet brush, a broken bottle, an empty shop shelf, sun cream, a month sheet. */

/** An open cow shed seen from the front: beams, a corrugated roof, feed fence at the back, straw on the floor. The cow stands in front of it. */
export const stalbouw = teken('stalbouw', (p) => {
  p.grond(240, 424, 224, 16); p.p('M64 204H416V416H64Z', p.lin(0, 204, 0, 416, [0, '#1d1712'], [1, '#4a3a2a'])).p('M150 236H330V346H150Z', p.lin(0, 236, 0, 346, [0, '#cfe3ec'], [1, '#9db883'])).p('M64 204L150 236V346L64 416ZM416 204L330 236V346L416 416Z', '#5b452f').l('M64 262L150 272M64 330L150 314M416 262L330 272M416 330L330 314', '#3a2a1b', 4);
  p.l('M150 292H330M150 324H330', '#8b98a1', 6); let s = ''; for (let i = 0; i < 9; i++) s += `M${162 + i * 20} 290L${156 + i * 20} 346`; p.l(s, '#77858f', 4); p.p('M150 346H330L416 418H64Z', p.lin(0, 346, 0, 418, [0, '#b48f4a'], [1, '#e6c677']));
  for (let i = 0; i < 60; i++) { const v = (i * 0.618) % 1; const y = 352 + v * 60; const w = 90 + v * 74; const x = 240 + ((i * 0.7549) % 1 - 0.5) * 2 * w; p.l(`M${x} ${y}l${10 + (i % 4) * 4} ${(i % 5) - 2}`, i % 2 ? '#fbe7a8' : '#94702f', 2.6); }
});
export const staldak = teken('staldak', (p) => {
  const hout = p.lin(0, 0, 0, 480, [0, '#a87546'], [1, '#7a5030']); for (const x of [52, 404]) p.p(blok(x, 196, 24, 224, 2), p.lin(x, 0, x + 24, 0, [0, '#c08a55'], [0.5, '#a06c3e'], [1, '#6a4326'])).p(blok(x - 6, 408, 36, 18, 2), '#8b98a1');
  p.p('M44 206L240 76L436 206Z', hout).v('M44 206L240 76L436 206Z', 'none', () => { let a = ''; for (let i = 0; i < 17; i++) a += `M${52 + i * 24} 70V210`; p.l(a, '#5a3a20', 3).l(a, '#cf9c66', 1.4, { t: 'translate(3 0)' }); }); p.p(blok(44, 200, 392, 20, 2), p.lin(0, 200, 0, 220, [0, '#c08a55'], [1, '#6a4326'])).l('M76 268L118 220M404 268L362 220', '#8a5a34', 13);
  p.p('M240 34L470 190L458 214L240 68L22 214L10 190Z', p.lin(0, 34, 0, 214, [0, '#77858f'], [1, '#39434a'])).p('M240 34L470 190L466 198L240 45L14 198L10 190Z', '#c4ced4').p(blok(214, 24, 52, 18, 4), '#4a555d').l('M218 27H262', '#aab5bc', 3);
});

/** A green steel letter box on its post, seen a little from the right; the slot runs from x 130 to 300 at y 240. The lip goes over the letter. */
export const brievenkast = teken('brievenkast', (p) => {
  p.grond(236, 424, 96, 14); p.p(blok(196, 330, 40, 92, 2), p.lin(196, 0, 236, 0, [0, '#77858f'], [0.35, '#b5c0c6'], [1, '#39434a'])).p('M176 414H262L274 426H168Z', '#59646c');
  p.p('M340 172L388 142V330L340 362Z', p.lin(340, 0, 388, 0, [0, '#1d6a3c'], [1, '#0f3d22'])).p('M84 172C86 120 128 88 212 88H262C346 88 386 112 388 142L340 172C338 142 296 124 212 124C128 124 86 142 84 172Z', p.lin(84, 90, 388, 170, [0, '#7fd09a'], [0.5, '#3fa566'], [1, '#1d6a3c']));
  p.p('M84 172C86 142 128 124 212 124C296 124 338 142 340 172V356Q340 362 334 362H90Q84 362 84 356Z', p.lin(84, 124, 340, 362, [0, '#4fb878'], [0.45, '#2f8f55'], [1, '#1f6e3e'])).l('M90 174C94 148 134 131 212 131C290 131 330 148 334 174', '#a5e6bd', 3.4, { o: 0.8 }).l('M88 180V354', '#8fdcab', 2.6, { o: 0.7 });
  p.p(blok(118, 208, 190, 44, 6), '#174f2d').p(blok(126, 226, 174, 20, 3), '#0a120d').p(blok(146, 282, 100, 34, 3), p.lin(0, 282, 0, 316, [0, '#ffffff'], [1, '#c4ced4'])).l('M160 299H232', '#59646c', 4.4).e(298, 300, 11, 11, '#dfe5e8').p(blok(295, 294, 6, 13, 3), '#20282e');
});
export const brievenlip = teken('brievenlip', (p) => p.p(blok(120, 238, 186, 18, 4), p.lin(0, 238, 0, 256, [0, '#5cc486'], [1, '#1d6a3c'])).l('M124 240H302', '#b9efcc', 2.4));

/** A waste paper bin: a blue tub with rolled rim, newspapers, a card tube and crumpled paper in it. */
export const papierton = teken('papierton', (p) => {
  p.grond(240, 424, 124, 15); p.p('M90 168C90 138 390 138 390 168C390 198 90 198 90 168Z', '#0f2f4c');
  p.p('M132 178L112 66L214 44L236 184Z', p.lin(112, 44, 236, 184, [0, '#ffffff'], [1, '#d3d9dc'])).l('M130 84L196 70M134 102L200 88M138 120L204 106M142 138L176 131', '#8b98a1', 4).p('M214 44L226 50L250 184H236Z', '#aab5bc').p('M236 184L268 30L312 40L290 188Z', p.lin(250, 0, 312, 0, [0, '#d9b185'], [0.4, '#c08a55'], [1, '#7a5030'])).e(290, 35, 23, 9, '#4d2f18', { t: 'rotate(13 290 35)' }).p('M288 188L304 82L388 104L364 184Z', p.lin(300, 80, 388, 188, [0, '#fff9ea'], [1, '#d8cdb0'])).p('M322 102L366 113L359 146L315 135Z', '#6fa3c4');
  p.p('M222 180C206 164 210 134 232 126C244 112 270 114 280 128C300 132 306 156 294 170C284 188 240 194 222 180Z', p.lin(210, 114, 300, 190, [0, '#ffffff'], [1, '#b5c0c6'])).l('M232 128L250 150L280 130M250 150L240 178M250 150L294 164M262 118L266 138', '#8b98a1', 3);
  p.p('M90 168C100 200 380 200 390 168L364 408C360 428 120 428 116 408Z', p.lin(90, 0, 390, 0, [0, '#2f7ec0'], [0.24, '#5aa9e0'], [0.55, '#2a72ae'], [1, '#133a5c'])).l('M90 168C100 200 380 200 390 168', '#8cc4ea', 9).l('M91 174C104 206 376 206 389 174', '#174a74', 4).l('M112 372C150 392 330 392 368 372', '#174a74', 4, { o: 0.6 });
  p.l('M218 296L240 258L262 296M284 292L296 326L262 340M222 342L184 338L198 304', '#ffffff', 11, { o: 0.95 }).p('M262 306L244 298L268 284ZM254 340L272 326V354ZM202 292L212 312L188 312Z', '#ffffff', { o: 0.95 });
});

/** A toilet brush lifted half out of its white pot; bristles are single hairs, the handle is steel. */
const wcbeker = teken('wcborstel', (p) => {
  p.grond(226, 426, 92, 14); p.p('M140 262C140 240 308 240 308 262C308 286 140 286 140 262Z', '#39434a');
});
const wcsteel = teken('wcsteel', (p) => {
  p.p('M232 200L300 34C306 22 328 30 324 44L256 210Z', p.lin(270, 100, 296, 112, [0, '#77858f'], [0.35, '#ffffff'], [0.7, '#b5c0c6'], [1, '#59646c'])).p('M292 54L302 30C308 16 332 26 328 40L318 64Z', p.lin(292, 40, 326, 54, [0, '#39434a'], [0.4, '#77858f'], [1, '#12181c']));
  p.p('M176 214C190 178 250 184 268 208C284 232 270 274 224 282C182 280 164 244 176 214Z', '#c9d3d8'); for (let i = 0; i < 110; i++) { const a = i * 2.39996; const q = Math.sqrt((i + 1) / 110); const x = 224 + Math.cos(a) * q * 46; const y = 232 + Math.sin(a) * q * 42; const l = 11 + (i % 5) * 3; p.l(`M${x} ${y}L${x + Math.cos(a) * l} ${y + Math.sin(a) * l}`, i % 3 === 0 ? '#ffffff' : i % 3 === 1 ? '#98a5ad' : '#e4eaed', 2.6); }
});
const wcvoor = teken('wcvoor', (p) => {
  p.p('M140 262C146 288 302 288 308 262L290 408C286 428 162 428 158 408Z', p.lin(140, 0, 308, 0, [0, '#dfe5e8'], [0.25, '#ffffff'], [0.6, '#eef1f3'], [1, '#98a5ad'])).l('M140 262C146 288 302 288 308 262', '#ffffff', 7).l('M141 268C152 294 296 294 307 268', '#aab5bc', 2.6).l('M166 306L174 392', '#ffffff', 8).l('M158 404C170 420 278 420 290 404', '#aab5bc', 3);
});
/** The brush goes up and down in its holder. */
export const wcborstel = () => <>{wcbeker()}<Film ms={3400} draw={(t) => { const op = 4 - 4 * Math.cos(t * Math.PI * 6); return <g transform={`translate(${r1(op * 0.38)} ${r1(-op * 0.92)}) rotate(${r1(3 * Math.sin(t * Math.PI * 6))} 56 58)`}>{wcsteel()}<Vat op={[71, 20]} as={-66} s={1.05} arm={[40, 10]} wie={AMINA} /></g>; }} />{wcvoor()}</>;

/** A green bottle broken on the floor: the neck with its sharp edge, curved shards, splinters. */
export const flesscherven = teken('flesscherven', (p) => {
  p.gloed(230, 352, 222, 66, '#1c2a33', 0.45); const g = (a: number, b: number) => p.lin(0, a, 0, b, [0, '#9fe0b0', 0.95], [0.3, '#3f9a5c', 0.94], [0.75, '#1f6a3a', 0.96], [1, '#5fbf7e', 0.95]);
  p.p('M34 262L112 254C150 250 154 216 196 206L236 200L224 226L262 238L236 262L276 290L242 302L258 338L204 336C160 332 150 304 114 300L36 304Z', g(200, 338)).p('M236 200L250 208L238 228L276 240L250 262L290 292L256 304L270 340L258 338L242 302L276 290L236 262L262 238L224 226Z', '#c9f4d6').l('M50 270L114 264C158 258 162 230 206 220', '#ffffff', 6, { o: 0.75 }).p('M26 258Q24 252 32 252H48V312H32Q24 312 24 304Z', p.lin(0, 252, 0, 312, [0, '#7fd09a'], [0.5, '#2a7d47'], [1, '#164a28'])).l('M56 256V306', '#164a28', 3).p('M150 262C176 246 206 250 212 262V296C190 304 164 300 150 290Z', '#f3ead2').l('M164 272L200 264M166 284L196 278', '#a3835a', 4);
  const sch = (d: string, r: string, y: number) => p.p(d, '#123a20', { t: 'translate(3 9)', o: 0.4 }).p(d, g(y, y + 80)).l(r, '#e4fbec', 4.4);
  sch('M298 330C312 286 350 262 398 258C390 292 402 312 424 332C384 346 338 348 298 330Z', 'M298 330C338 348 384 346 424 332', 262); sch('M96 372L154 350L190 374L166 404L116 400Z', 'M96 372L116 400L166 404', 346); sch('M330 378L388 366L374 406L346 410Z', 'M330 378L346 410L374 406', 366); sch('M240 372L282 366L268 398Z', 'M240 372L268 398', 364); sch('M420 372L450 356L446 390Z', 'M420 372L446 390', 354);
  for (const [x, y, a] of [[66, 392, 20], [214, 404, 70], [304, 402, 10], [210, 356, 40], [404, 408, 55], [300, 360, 85]] as const) p.p('M-9 5L2 -9L9 6Z', '#7fd09a', { t: `translate(${x} ${y}) rotate(${a})` }).l('M-9 5L9 6', '#ffffff', 2, { t: `translate(${x} ${y}) rotate(${a})` });
  p.l('M330 298C344 284 360 276 376 272M118 372L152 360', '#ffffff', 5, { o: 0.7 });
});

/** An empty shop shelf: perforated back wall, bare boards with their price strips, one knocked-over tag; nothing on it. */
export const leegschap = teken('leegschap', (p) => {
  p.grond(240, 426, 208, 14); p.p(blok(50, 48, 380, 370), p.lin(50, 48, 430, 418, [0, '#f1f4f5'], [1, '#aab5bc'])); let g = ''; for (let r = 0; r < 14; r++) if (r % 4 !== 3) for (let i = 0; i < 17; i++) g += `M${74 + i * 21} ${66 + r * 24}v6`; p.l(g, '#98a5ad', 3.6);
  for (const y of [120, 226, 332]) { p.p(`M58 ${y}H422V${y + 34}H58Z`, p.lin(0, y, 0, y + 34, [0, '#6a7880', 0.6], [1, '#6a7880', 0])); }
  for (const y of [118, 224, 330]) { p.p(`M66 ${y - 22}H414L438 ${y}H42Z`, p.lin(66, 0, 414, 0, [0, '#ffffff'], [0.5, '#e4e9eb'], [1, '#c4ced4'])).p(blok(42, y, 396, 24, 2), p.lin(0, y, 0, y + 24, [0, '#dfe5e8'], [0.2, '#98a5ad'], [1, '#59646c'])); for (const x of [66, 172, 278, 372]) p.p(blok(x, y + 4, 46, 15, 1.5), '#ffffff').l(`M${x + 6} ${y + 10}h20M${x + 6} ${y + 14.5}h13`, '#8b98a1', 2.2).p(blok(x + 31, y + 6, 11, 11, 1), '#d2402f'); }
  p.p('M42 384H438V414H42Z', p.lin(0, 384, 0, 414, [0, '#77858f'], [1, '#39434a'])); for (const x of [36, 428]) p.p(blok(x, 40, 16, 384, 2), p.lin(x, 0, x + 16, 0, [0, '#aab5bc'], [0.4, '#59646c'], [1, '#20282e']));
});

/** A tube of sun cream standing on its cap, and a dab of cream. */
export const zonnetube = teken('zonnetube', (p) => {
  p.grond(204, 424, 120, 14); p.gloed(350, 420, 70, 12, '#1c2a33', 0.3); const d = 'M98 44H298L282 344C280 356 116 356 114 344Z'; p.p(d, p.lin(98, 0, 298, 0, [0, '#e07a18'], [0.22, '#ffbf5c'], [0.5, '#f7962a'], [1, '#a94a08'])).p('M94 30H302V60H94Z', p.lin(94, 0, 302, 0, [0, '#e08a30'], [0.25, '#ffd89a'], [1, '#a94a08']));
  let k = ''; for (let i = 0; i < 26; i++) k += `M${100 + i * 7.8} 32V58`; p.l(k, '#a94a08', 2, { o: 0.55 }).l('M122 74L134 326', '#ffffff', 11, { o: 0.45 }); p.v(d, 'none', () => { p.p('M90 236C150 208 236 258 306 224V360H90Z', '#2f8fc4').p('M90 262C160 236 230 284 306 252V360H90Z', '#1d6f9e').l('M108 292C160 274 226 308 290 286', '#a5dcf2', 5); });
  p.e(200, 152, 40, 40, p.rad(188, 138, 46, 46, [0, '#fff6c4'], [1, '#ffd23d'])); for (let i = 0; i < 12; i++) p.p('M-7 -50L0 -72L7 -50Z', '#fff0a8', { t: `translate(200 152) rotate(${i * 30})` });
  p.p('M134 350H262L268 416Q268 424 260 424H136Q128 424 128 416Z', p.lin(128, 0, 268, 0, [0, '#dfe5e8'], [0.3, '#ffffff'], [1, '#8b98a1'])); let r = ''; for (let i = 0; i < 15; i++) r += `M${138 + i * 8.8} 364V414`; p.l(r, '#98a5ad', 2.4, { o: 0.7 }).l('M133 354H263', '#77858f', 3);
  p.p('M296 418C286 398 308 382 326 386C322 362 346 346 362 352C366 336 386 330 392 322C402 338 396 352 388 360C408 368 408 386 398 392C420 394 426 412 412 420C388 428 312 428 296 418Z', p.lin(300, 330, 410, 424, [0, '#ffffff'], [0.6, '#fbf8ee'], [1, '#c9c2ae'])).l('M326 388C346 402 380 402 398 392M360 354C368 364 380 366 388 360', '#d3ccb8', 5).l('M314 398C318 394 324 392 330 394M348 366C352 362 358 361 362 363', '#ffffff', 5);
});

/** A month sheet on a ring-bound pad; day boxes by `uren`: per box 0 free, 1 a half day, 2 a full day, seven in a row. */
const maandblad = (naam: string, dagen: number[], keten = false) => teken(naam, (p) => {
  p.gloed(244, 420, 200, 14, '#1c2a33', 0.4); p.p('M60 78H432V416H60Z', '#77858f').p('M54 74H426V408H54Z', p.lin(54, 74, 426, 408, [0, '#ffffff'], [0.7, '#fbfaf5'], [1, '#dcdad0'])).l('M56 412H428M58 415H430', '#ffffff', 1.6).p('M54 74H426V150H54Z', p.lin(54, 74, 426, 150, [0, '#e2574a'], [1, '#a82a20'])).l('M170 116H310', '#ffffff', 10);
  for (let i = 0; i < 15; i++) p.e(74 + i * 23.7, 86, 5, 5, '#4a1510').l(`M${74 + i * 23.7} 86C${68 + i * 23.7} 60 ${84 + i * 23.7} 58 ${80 + i * 23.7} 82`, '#4a555d', 4);
  const bw = 42; const n = dagen.length / 7; const bh = n > 2 ? 40 : 56; const st = n > 2 ? 58 : 100; dagen.forEach((u, i) => { const x = 76 + (i % 7) * 48; const y = 174 + Math.floor(i / 7) * st; if (keten && u && (i % 7) < 6 && dagen[i + 1]) p.p(blok(x + bw - 8, y + bh / 2 - 7, 22, 14), '#a94a08'); p.p(blok(x, y, bw, bh, 4), '#f1f3f3', { stroke: '#aab5bc', sw: 2.4 }); if (u) p.p(u === 1 ? `M${x} ${y + 4}Q${x} ${y} ${x + 4} ${y}H${x + bw}L${x} ${y + bh}Z` : blok(x, y, bw, bh, 4), p.lin(x, y, x + bw, y + bh, [0, '#ffb053'], [1, '#dd6d10'])); });
});
export const halvedagblad = maandblad('halvedagblad', [1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0]);
export const ketenblad = maandblad('ketenblad', [2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0], true);
