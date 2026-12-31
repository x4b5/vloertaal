import { blok, r1, teken, tint, type Plane, type Pt, type Teken } from './teken';

/** Places and things seen from a corner, 28 December 2026: they were drawn flat from the front. */

/** Where a place comes on the card: x to the right, y down, z towards us. */
export type Zicht = (x: number, y: number, z: number) => Pt;
/** A camera: turned by `yaw` (above 0 we see the left sides), looking down by `pitch`, `ver` away, the origin at (cx, cy). */
export function zicht(yaw: number, pitch: number, ver: number, s: number, cx: number, cy: number): Zicht {
  const [a, b] = [(yaw * Math.PI) / 180, (pitch * Math.PI) / 180];
  return (x, y, z) => {
    const X = x * Math.cos(a) + z * Math.sin(a);
    const Z = z * Math.cos(a) - x * Math.sin(a);
    const k = (ver * s) / (ver - Z * Math.cos(b) + y * Math.sin(b));
    return [cx + X * k, cy + (y * Math.cos(b) + Z * Math.sin(b)) * k];
  };
}
/** The three faces of things: seen from the front (at z), from the side (at x) and from above (at y). */
export const voor = (P: Zicht, z: number): Plane => (x, y) => P(x, y, z);
export const zij = (P: Zicht, x: number): Plane => (z, y) => P(x, y, z);
export const boven = (P: Zicht, y: number): Plane => (x, z) => P(x, y, z);
/** A box: its front, the side we see (`links`: the left one) and its top, each a step of the colour. */
function doos(p: Teken, P: Zicht, [x0, x1]: Pt, [y0, y1]: Pt, [z0, z1]: Pt, kleur: string, links = false): void {
  p.op(boven(P, y0), () => p.p(blok(x0, z0, x1 - x0, z1 - z0), p.lin(x0, z0, x1, z1, [0, tint(kleur, 0.42)], [1, tint(kleur, 0.2)])));
  p.op(zij(P, links ? x0 : x1), () => p.p(blok(z0, y0, z1 - z0, y1 - y0), tint(kleur, -0.36)));
  p.op(voor(P, z1), () => p.p(blok(x0, y0, x1 - x0, y1 - y0), p.lin(x0, y0, x1, y1, [0, tint(kleur, 0.14)], [1, tint(kleur, -0.14)])));
}
const STAAL = '#a9b5bc';
const HOUT = '#d9a868';

/** A toilet bowl hanging on a tiled wall, seen from the corner: the seat down, the lid up against the wall, the flush plate over it. */
export const toiletpot = teken('toiletpot', (p) => {
  // The wall with its tiles, a strip of floor
  p.p('M20 404L400 338L468 376V440H20Z', p.lin(0, 340, 0, 440, [0, '#8a979e'], [1, '#b4bfc4']));
  p.op((u, v) => [20 + u * 3.8, 70 - u * 0.62 + v * (3.34 - u * 0.0004)], () => {
    p.p(blok(0, 0, 100, 100), p.lin(0, 0, 100, 100, [0, '#d9e9ee'], [1, '#a3bfc9']));
    for (let i = 1; i < 6; i++) p.l(`M0 ${r1(i * 16.7)}H100M${r1(i * 16.7)} 0V100`, '#f7fbfc', 3);
    p.p(blok(31, 4, 34, 13, 2), p.lin(31, 4, 65, 17, [0, '#ffffff'], [1, '#a4b1b8']), { stroke: '#74828a', sw: 1.6 }).p(`${blok(34, 6, 17, 9, 1.4)}${blok(54, 6, 8, 9, 1.4)}`, '#edf2f4', { stroke: '#8d9ba3', sw: 1.6 });
  });
  p.gloed(250, 400, 150, 34, '#26323a', 0.5).gloed(150, 330, 70, 90, '#3a4f5a', 0.3);
  // The lid, up
  const deksel = 'M124 238C108 200 112 128 148 112C186 98 246 90 270 106C296 124 298 184 282 214Z';
  p.p(deksel, '#8f9da5', { t: 'translate(-7 3)' }).p(deksel, p.lin(120, 110, 290, 230, [0, '#ffffff'], [0.6, '#eef2f4'], [1, '#c2ced4'])).p('M138 226C126 194 130 142 158 130C188 120 234 114 254 124C274 138 276 178 264 206Z', 'none', { stroke: '#ccd6db', sw: 3 });
  // The bowl under the seat: it runs back to the wall
  p.p('M116 238C112 282 116 330 132 358C168 378 232 392 282 388C340 380 384 344 392 292C390 262 340 230 280 216Z', p.lin(126, 250, 380, 380, [0, '#cbd6dc'], [0.34, '#ffffff'], [0.66, '#e8eef1'], [1, '#93a4ad']));
  p.gloed(180, 350, 84, 30, '#54666f', 0.36, 'rotate(12 180 350)').gloed(338, 340, 26, 34, '#ffffff', 0.9, 'rotate(34 338 340)');
  // The seat: its thick edge, its top, the opening
  const bril = 'M122 236C150 216 246 200 284 212C336 226 394 256 396 288C396 326 330 344 268 338C196 330 120 276 122 236Z';
  p.p(bril, '#8d9ca4', { t: 'translate(0 13)' }).p(bril, '#d5dee2', { t: 'translate(0 9)' }).p(bril, p.lin(130, 210, 390, 340, [0, '#ffffff'], [0.7, '#f7fafb'], [1, '#d6e0e4']));
  const gat = 'M178 246C200 230 256 224 284 232C324 246 354 264 354 284C354 306 314 314 272 310C224 302 172 270 178 246Z';
  p.v(gat, p.lin(180, 230, 350, 310, [0, '#8b9ba4'], [0.5, '#c9d4da'], [1, '#f4f7f8']), () => {
    p.p('M186 262C220 250 300 252 340 292C330 314 290 320 262 316C222 306 190 286 186 262Z', '#e6edf0').p('M214 282C232 270 286 272 306 290C312 304 292 312 268 310C242 306 214 296 214 282Z', p.lin(214, 270, 306, 312, [0, '#2f7fa6'], [1, '#8fd0ea'])).l('M232 284C246 278 262 278 274 281', '#e6f8ff', 5, { o: 0.9 });
  });
  p.p(gat, 'none', { stroke: '#b9c6cc', sw: 3 }).l('M136 238C164 224 236 212 278 220', '#ffffff', 5);
  for (const [x, y] of [[146, 226], [256, 208]]) p.p(blok(x, y, 24, 13, 5), p.lin(0, y, 0, y + 13, [0, '#ffffff'], [1, '#75838b']));
});

/** A filling knife lying slanted: a thin springy blade with some filler on its edge, a soft grip with a steel cap. */
export const spackmes = teken('spackmes', (p) => {
  p.gloed(262, 340, 176, 54, '#000000', 0.26, 'rotate(38 262 340)');
  p.g('translate(212 192) scale(.9) rotate(-44)', () => {
    const blad = 'M-152 -122H152L112 0C104 24 60 34 34 40V66H-34V40C-60 34 -104 24 -112 0Z';
    p.p(blad, '#4d5960', { t: 'translate(4 7)' });
    p.v(blad, p.lin(-150, -120, 130, 40, [0, '#f3f6f7'], [0.24, '#b3bec4'], [0.42, '#eef2f4'], [0.62, '#9ca9b0'], [0.8, '#d3dce0'], [1, '#6c7981']), () => {
      for (let i = 0; i < 12; i++) p.l(`M${-140 + i * 25} -122L${-104 + i * 19} 20`, i % 2 ? '#ffffff' : '#6c7981', 1.6, { o: 0.35 });
      p.p('M-160 -122H160V-112H-160Z', '#ffffff', { o: 0.7 }).l('M-150 -110H150', '#7b8890', 1.6, { o: 0.7 }).gloed(0, 60, 60, 40, '#222b30', 0.6);
    });
    // Filler left along the edge
    p.p('M-156 -128C-130 -140 -96 -132 -70 -136C-40 -142 -14 -130 14 -134C34 -134 40 -122 30 -112C16 -100 -8 -106 -24 -96C-46 -86 -66 -100 -86 -92C-112 -84 -144 -96 -156 -128Z', p.lin(-60, -140, -50, -88, [0, '#ffffff'], [0.6, '#efe9dc'], [1, '#b9af9a'])).l('M-140 -124C-104 -122 -80 -126 -52 -124C-28 -122 -8 -126 16 -124', '#ffffff', 5, { o: 0.9 }).l('M-118 -104C-96 -108 -72 -104 -54 -110', '#c9bfa9', 3, { o: 0.8 });
    // The ferrule and the grip
    p.p('M-38 50H38L34 82H-34Z', p.buis('#8d99a1', -38, 0, 38, 0)).l('M-36 60H36M-35 72H35', '#4d5960', 2, { o: 0.6 });
    const greep = 'M-32 78H32C40 110 30 136 34 170C38 206 40 236 32 262C26 276 -26 276 -32 262C-40 236 -38 206 -34 170C-30 136 -40 110 -32 78Z';
    p.v(greep, p.lin(-38, 0, 38, 0, [0, '#c4560c'], [0.24, '#ffb067'], [0.5, '#f1801f'], [1, '#8f3a06']), () => {
      p.p('M-40 78H-18C-26 120 -18 150 -20 190C-22 226 -22 250 -16 280H-40ZM40 78H22C30 120 22 150 24 190C26 226 26 250 20 280H40Z', '#2a3238', { o: 0.92 });
      for (let i = 0; i < 9; i++) p.l(`M-38 ${120 + i * 14}L-24 ${124 + i * 14}M38 ${120 + i * 14}L26 ${124 + i * 14}`, '#5d6a72', 2.4, { o: 0.8 });
      p.l('M-6 92C-12 130 -4 160 -6 206', '#ffe2c2', 6, { o: 0.75 });
    });
    p.e(0, 240, 11, 13, '#5c2503').e(1, 242, 8, 10, '#e9e2d2').p('M-31 260H31C32 276 22 284 0 284S-32 276 -31 260Z', p.buis('#aab5bc', -31, 0, 31, 0));
  });
});

/** The front of a red car from the corner: the windscreen in the rain, the bonnet, the mirror. */
export const autoruit = teken('autoruit', (p) => {
  p.p('M88 58C160 40 320 38 386 52L470 96V350L432 372L36 372Z', p.lin(80, 40, 440, 370, [0, '#e8604f'], [0.4, '#c42c22'], [1, '#6e100c']));
  p.l('M96 60C170 46 312 44 380 56', '#ffd0c6', 4, { o: 0.8 });
  // The side window behind the pillar
  p.p('M406 88L470 118V304L450 320Z', '#14191c').p('M414 104L464 127V296L454 306Z', p.lin(414, 100, 470, 300, [0, '#a9c8d6'], [1, '#33444d']));
  // The glass in its black rim
  p.p('M98 74C170 62 310 60 378 70C390 74 396 82 400 94L446 334C420 348 330 340 244 340S70 350 36 342L78 94C82 82 88 76 98 74Z', '#14191c');
  p.v('M106 88C176 76 306 74 370 84C380 86 384 92 386 100L428 322C340 326 130 330 54 330L92 102C94 94 98 90 106 88Z', p.lin(0, 80, 0, 330, [0, '#93b3c2'], [0.45, '#b4cdd8'], [0.66, '#6f8893'], [1, '#3a4b54']), () => {
    // The wet street: houses, a lamp, the road
    p.p('M40 214V150L78 128L112 150V120H160V214ZM300 214V132H344V156L384 134L430 158V214Z', '#50656f', { o: 0.55 }).p('M40 214H440V330H40Z', '#45535b', { o: 0.75 }).p('M222 214H258L330 330H150Z', '#75838b', { o: 0.75 }).p('M237 222H243L245 240H235ZM233 254H247L250 282H230ZM228 298H252L256 330H224Z', '#ffffff', { o: 0.75 });
    // The seats and the wheel, dark behind the glass
    p.p('M96 330C94 286 104 262 132 262S172 286 172 330ZM300 330C300 286 312 262 338 262S382 286 382 330Z', '#10171b', { o: 0.4 }).p('M214 78H266V96Q266 104 258 104H222Q214 104 214 96Z', '#14191c');
    p.p('M116 76H196L120 330H54Z', '#ffffff', { o: 0.13 });
    // Drops and runs of rain
    for (let i = 0; i < 74; i++) { const [x, y, r] = [60 + ((i * 97) % 360), 92 + ((i * 61) % 232), 2.4 + (i % 4)]; if (Math.hypot(x - 215, y - 344) < 238 && x - 215 < (344 - y) * 1.17 && 215 - x < (344 - y) * 0.6) continue; if (i % 5 === 0) p.p(`M${x - r} ${y}C${x - r * 0.6} ${y - 14} ${x - 1} ${y - 22} ${x} ${y - 30}C${x + 1} ${y - 22} ${x + r * 0.6} ${y - 14} ${x + r} ${y}Z`, '#e9f6fc', { o: 0.5 }); p.e(x, y, r, r * 1.25, '#26414f', { o: 0.55 }).e(x - r * 0.1, y - r * 0.2, r * 0.8, r, '#d3ebf6', { o: 0.95 }).e(x - r * 0.3, y - r * 0.5, r * 0.3, r * 0.3, '#ffffff'); }
  });
  // The grille under the glass, the bonnet
  p.p('M36 340C130 350 340 342 446 332L456 354C340 368 140 374 28 364Z', '#1b2226'); for (let i = 0; i < 26; i++) p.l(`M${50 + i * 15} 350L${46 + i * 15} 360`, '#4a565d', 2.4);
  p.p('M26 362C140 374 340 368 458 352L472 432C330 446 130 446 12 436Z', p.lin(0, 356, 0, 440, [0, '#f07767'], [0.3, '#cf342a'], [1, '#7d140f'])).l('M34 372C150 382 340 376 452 362', '#ffd0c6', 4, { o: 0.8 }).l('M150 378C146 400 140 420 136 440M334 374C342 396 350 418 356 440', '#7d140f', 3, { o: 0.5 });
  p.p('M434 290C434 274 446 268 460 268C472 268 474 276 474 290V312C474 324 468 328 458 326C442 324 434 318 434 306Z', p.lin(434, 0, 474, 0, [0, '#e8604f'], [1, '#8a1a13']));
});
/** The glass the wiper has cleaned. */
export const geveegd = teken('ruit-geveegd', (p) => {
  p.p('M112 136C146 116 184 112 216 113C286 114 344 146 384 196L262 292C240 272 196 268 174 288Z', p.lin(110, 110, 300, 290, [0, '#dff1f9', 0.86], [1, '#a9cbd9', 0.7])).p('M160 116L214 113L206 274L186 282Z', '#ffffff', { o: 0.3 }).l('M112 136C146 116 184 112 216 113C286 114 344 146 384 196', '#ffffff', 5, { o: 0.75 });
});
/** The wiper: the arm with its joint, the rubber blade in its frame. */
export const wisser = teken('wisser', (p) => {
  p.l('M262 298L386 200', '#000000', 10, { o: 0.25 }).l('M256 292L380 194', '#0c1012', 9).l('M252 286L376 188', '#39454c', 6).l('M254 282L372 189', '#9fabb2', 1.8);
  p.p('M206 336L300 238C308 232 318 236 316 246L224 352Z', p.lin(230, 270, 262, 300, [0, '#5b6870'], [0.4, '#262f35'], [1, '#0c1012'])).l('M222 330L302 244', '#aab6bd', 2.6).p('M290 238L312 224L330 240L308 262Z', '#1b2226').e(311, 243, 5, 5, '#8b98a0');
});

/** The corner of a small office kitchen: a counter with a sink, a kettle and a coffee machine, tiles, cupboards over it. */
export const pantry = teken('pantry', (p) => {
  const P = zicht(-27, 13, 900, 1.5, 236, 392);
  // The floor, the wall, its tiles
  p.op(boven(P, 0), () => p.p(blok(-126, 0, 260, 88), p.lin(-126, 0, 134, 88, [0, '#8c9aa3'], [1, '#c3ccd1'])));
  p.op(voor(P, 0), () => {
    p.p(blok(-128, -226, 262, 226), p.lin(-128, -226, 134, 0, [0, '#f7f4ea'], [1, '#ddd6c4'])).p(blok(-120, -142, 240, 54), '#e6f0f3');
    for (let i = 0; i <= 12; i++) p.l(`M${-120 + i * 20} -142V-88`, '#b4c6ce', 1.6); for (let i = 0; i < 4; i++) p.l(`M-120 ${-142 + i * 18}H120`, '#b4c6ce', 1.6);
    p.p(blok(-120, -146, 240, 18), '#3a4a55', { o: 0.2 });
  });
  const deur = (x: number, y: number, w: number, h: number) => p.p(blok(x + 0.8, y + 0.8, w - 1.6, h - 1.6, 1), p.lin(x, y, x + w, y + h, [0, '#f0cf9e'], [0.5, HOUT], [1, '#bd8445'])).p(blok(x + 6, y + 6, w - 12, h - 12, 0.6), 'none', { stroke: '#9c6832', sw: 1.4, o: 0.6 });
  const greep = (d: string) => p.l(d, '#59646c', 7).l(d, '#eef2f4', 3);
  // The cupboards on the wall
  doos(p, P, [-120, 120], [-212, -146], [0, 34], '#a9743c');
  p.op(voor(P, 34), () => { for (let i = 0; i < 4; i++) { deur(-120 + i * 60, -212, 60, 66); greep(`M${i % 2 ? -112 + i * 60 : -68 + i * 60} -166V-152`); } });
  // The counter: the plinth, the doors, the worktop
  doos(p, P, [-118, 116], [-10, 0], [0, 54], '#3a2614');
  doos(p, P, [-120, 120], [-86, -9], [0, 58], '#a9743c');
  p.op(voor(P, 58), () => {
    for (let i = 0; i < 3; i++) { deur(-120 + i * 60, -86, 60, 77); greep(`M${i % 2 ? -52 : i ? 8 : -68} -76V-60`); }
    for (let i = 0; i < 3; i++) { deur(60, -86 + i * 25.7, 60, 25.7); greep(`M80 ${-74 + i * 25.7}H100`); }
  });
  doos(p, P, [-122, 122], [-91, -86], [0, 62], '#4d5a62');
  p.op(boven(P, -91), () => p.p(blok(-34, 14, 62, 36, 4), '#e6ecef').p(blok(-30, 18, 54, 28, 4), p.lin(-30, 18, 24, 46, [0, '#4f5c64'], [1, '#a9b6bd'])).e(-3, 32, 3.4, 3.4, '#22292e').p(blok(34, 18, 20, 28, 1), '#6a7880'));
  // The tap
  const [kx, ky] = P(-3, -91, 8);
  p.l(`M${r1(kx)} ${r1(ky)}v-42c0 -26 34 -22 32 6v6`, '#4d5a62', 10).l(`M${r1(kx - 1)} ${r1(ky)}v-42c0 -26 34 -22 32 6v6`, '#eef2f4', 4);
  // The kettle
  p.op(voor(P, 26), () => p.e(-86, -92, 17, 4, '#14191c').p('M-101 -94L-97 -120Q-86 -126 -75 -120L-71 -94Z', p.buis('#8d99a1', -101, 0, -71, 0)).p('M-98 -116L-106 -121L-104 -124L-96 -121Z', '#aab5bc').l('M-75 -118C-60 -119 -60 -100 -71 -98', '#20282e', 9).p('M-96 -121Q-86 -131 -76 -121Z', '#20282e').e(-86, -128, 3, 2, '#20282e'));
  // The coffee machine with a cup under it
  doos(p, P, [68, 104], [-134, -91], [10, 44], '#39454d');
  p.op(voor(P, 44), () => p.p(blok(72, -116, 28, 22, 1.5), '#0c1012').p(blok(71, -131, 20, 9, 1), '#7cc4e8').e(97, -126.500, 2.6, 2.6, '#e0533f').p(blok(80, -116, 12, 5, 1), '#aab5bc').p('M79 -105H91L90 -95H80Z', '#ffffff').l('M91 -103C96 -103 96 -97 90 -97', '#ffffff', 3));
});

/** A corridor from nearby: the end of a door with its handle, the wall beside it with room for the plate. */
const GANG = zicht(24, 2, 330, 4.2, 244, 246);
export const kamermuur = teken('kamermuur', (p) => {
  p.v(blok(12, 26, 456, 416, 18), '#e9e3d5', () => {
    p.op(voor(GANG, 0), () => {
      p.p(blok(-90, -80, 220, 160), p.lin(-40, -60, 80, 60, [0, '#faf6ec'], [0.5, '#eae3d3'], [1, '#cfc5b0']));
      p.p(blok(-90, -80, 82, 160), p.lin(-90, 0, -8, 0, [0, '#b8c3c9'], [0.8, '#ffffff'], [1, '#d3dbdf'])).l('M-8 -80V80', '#8b98a0', 2.4);
    });
    // The leaf lies a little back in its frame
    p.op(zij(GANG, -14), () => p.p(blok(-6, -80, 6, 160), '#7f8b92'));
    p.op(voor(GANG, -6), () => {
      p.p(blok(-100, -80, 84, 160), p.lin(-90, 0, -16, 0, [0, '#b97f42'], [0.6, '#d9a565'], [1, '#c08a4a']));
      for (let i = 0; i < 13; i++) p.l(`M${-88 + i * 6} -80C${-86 + i * 6 + (i % 3) * 1.4} -30 ${-90 + i * 6} 20 ${-87 + i * 6} 80`, i % 2 ? '#8a5a2c' : '#efcb94', 2, { o: 0.45 });
      p.p(blok(-31, 8, 10, 36, 2), p.lin(-31, 0, -21, 0, [0, '#ffffff'], [0.5, '#b7c2c8'], [1, '#77858d'])).e(-26, 36, 2.2, 2.2, '#14191c').p('M-27 36H-25L-24.400 41H-27.600Z', '#14191c');
    });
    p.op(voor(GANG, 0), () => p.p('M-24 13H-46Q-50 16 -46 20H-24Z', '#3a2614', { o: 0.28, t: 'translate(2 6)' }));
    p.op(voor(GANG, 5), () => p.p('M-23 11.500H-44Q-49 14.500 -44 18H-23Z', p.lin(0, 11, 0, 18, [0, '#ffffff'], [0.5, '#aeb9bf'], [1, '#55616a'])).e(-25, 14.8, 4.6, 4.6, p.rad(-26, 13, 6, 6, [0, '#ffffff'], [1, '#77858d'])));
  });
});
/** The enamel plate on that wall; `cijfers`: the strokes of the number, in a box of 34 by 24. */
export const kamerbord = (cijfers: readonly string[]) => teken('kamerbord', (p) => {
  p.op(voor(GANG, 0), () => p.p(blok(12, -30, 46, 32, 2.4), '#3a3020', { o: 0.28, t: 'translate(2.4 3)' }));
  p.op(zij(GANG, 10), () => p.p(blok(0, -30, 2.4, 28), '#0f2f5c'));
  p.op(voor(GANG, 2.4), () => {
    p.p(blok(10, -32, 46, 32, 2.4), p.lin(10, -32, 56, 0, [0, '#4a94d6'], [0.5, '#1f66ad'], [1, '#123f73'])).p(blok(12.6, -29.400, 40.8, 26.8, 1.6), 'none', { stroke: '#ffffff', sw: 6 });
    for (const [x, y] of [[33, -30.700], [33, -1.300]]) p.e(x, y, 1, 1, '#0f2f5c');
    cijfers.forEach((d, i) => p.g(`translate(${i ? 39 : 25.5} -16) scale(.62)`, () => p.l(d, '#ffffff', 15)));
    p.p('M12 -31H34L22 -1H11Z', '#ffffff', { o: 0.14 });
  });
});

/** A steel holder on a tiled wall from the corner, three knives with blue grips in it, the blades down. */
export const messenhouder = teken('messenhouder', (p) => {
  const P = zicht(28, 12, 170, 7.4, 236, 214);
  const muur = voor(P, 0);
  p.op(muur, () => {
    p.p(blok(-27, -26, 56, 54, 0.8), p.lin(-27, -26, 29, 28, [0, '#fbfcfc'], [1, '#c5d2d7'])); for (const x of [-13, 1, 15]) p.l(`M${x} -26V28`, '#a9b9c0', 2.4); for (const y of [-12, 2, 16]) p.l(`M-27 ${y}H29`, '#a9b9c0', 2.4);
    p.p('M-20 -4H26L28 26H-14Z', '#33444e', { o: 0.12 });
  });
  // The blades, on their way out below the holder: a cook's knife, a slicer, a boning knife
  p.op(voor(P, 4), () => {
    const lem = p.lin(-20, 0, 20, 0, [0, '#ffffff'], [0.5, '#c3ced4'], [1, '#8b99a1']);
    p.p('M-19 -2H-9V24C-14 20 -18.500 12 -19 2Z', lem).p('M-4 -2H4V24C2 25 -4 24 -4 21Z', lem).p('M10 -2H16V18C13.500 15 10 8 10 2Z', lem);
    p.p('M-19 2C-18.500 12 -14 20 -9 24V22.800C-14 19 -18 11.500 -18.200 2ZM-4 2H-3.200V22.500L-4 21ZM10 2C10 8 13.500 15 16 18V16.600C14 13.500 10.800 7.500 10.800 2Z', '#ffffff').l('M-9 0V24M4 0V24M16 0V18', '#59656c', 2);
  });
  // The holder: a folded steel box on the wall, the slots in its top
  doos(p, P, [-24, 21], [-6, 5], [0, 9], STAAL, true);
  p.op(boven(P, -6), () => { for (const [x, w] of [[-20, 12], [-5, 10], [8.500, 9]]) p.p(blok(x, 2.8, w, 2.8, 1), '#1b2226'); });
  p.op(voor(P, 9), () => { p.p(blok(-24, -6, 45, 11), p.lin(-24, -6, 21, 5, [0, '#ffffff'], [0.3, '#b4c0c6'], [0.5, '#e9eef0'], [1, '#8a979f'])).l('M-23 -5.400H20', '#ffffff', 3); for (const x of [-21.500, 18.500]) p.e(x, 0, 1, 1, '#5d6a72').l(`M${x - 0.6} .4L${x + 0.6} -.4`, '#22292e', 1.6); });
  // The grips stand up out of the slots
  p.op(voor(P, 4.4), () => {
    for (const x of [-14, 0, 13]) {
      const d = `M${x - 3} -6.500V-10C${x - 4} -14 ${x - 2.6} -17 ${x - 3.4} -21C${x - 3.8} -25 ${x - 1} -26.500 ${x + 1} -26C${x + 4} -25 ${x + 3.6} -21 ${x + 3} -18V-6.500Z`;
      p.p(d, '#0f3d70', { t: 'translate(-.9 .2)' }).p(d, p.lin(x - 3.4, 0, x + 3.4, 0, [0, '#7db9ec'], [0.35, '#2f7dc6'], [1, '#164b85'])).p(blok(x - 3.2, -8.600, 6.4, 2.4, 0.4), '#dfe6ea');
      for (const y of [-12, -19]) p.e(x, y, 0.9, 0.9, '#eef2f4', { stroke: '#123d6b', sw: 1 }); p.l(`M${x - 1.8} -11V-22`, '#cfe6fa', 2.6, { o: 0.6 });
    }
  });
});

/** An assembly bench from the corner: a thick wooden top on a blue steel frame, a tool board, a lamp, bins with screws, a part in the vice. */
export const montagetafel = teken('montagetafel', (p) => {
  const P = zicht(-28, 15, 800, 2.06, 246, 412);
  p.op(boven(P, 0), () => p.gloed(4, 34, 104, 48, '#000000', 0.34));
  const B = '#2f77b8';
  // The posts and the board at the back, with the tools on it
  for (const x of [-76, 70]) doos(p, P, [x, x + 5], [-148, 0], [0, 5], B);
  doos(p, P, [-71, 70], [-146, -90], [1, 4], '#c9d3d8');
  p.op(voor(P, 4), () => {
    for (let r = 0; r < 6; r++) for (let c = 0; c < 15; c++) p.e(-66 + c * 9.4, -141 + r * 9, 1, 1, '#76848c');
    const S = p.lin(-60, -140, -20, -100, [0, '#ffffff'], [0.5, '#a5b1b8'], [1, '#5d6a72']);
    // Two spanners, a screwdriver, a hammer, pliers
    for (const [x, h] of [[-60, 34], [-49, 28]]) p.p(`M${x - 1.8} -132H${x + 1.8}V${-132 + h}H${x - 1.8}Z`, S).p(`M${x - 5} -142L${x - 1.6} -139V-135H${x + 1.6}V-139L${x + 5} -142L${x + 5} -134L${x + 2} -130H${x - 2}L${x - 5} -134Z`, S).e(x, -132 + h, 4.4, 4.4, S).e(x, -132 + h, 2, 2, '#c9d3d8');
    p.p(blok(-38, -141, 7, 18, 2.4), p.buis('#d8402c', -38, 0, -31, 0)).p(blok(-35.800, -123, 2.6, 20, 0.6), S);
    p.p(blok(-19, -134, 4, 34, 1.4), p.buis('#c98d4c', -19, 0, -15, 0)).p('M-28 -141H-10L-6 -137L-10 -134H-28Z', p.lin(0, -141, 0, -134, [0, '#8b98a0'], [1, '#262f35']));
    p.p('M3 -141L7 -141L8.500 -128L14 -104H10L6.500 -122L3 -104H-1L4 -128Z', '#d8402c').p('M2 -142H8V-130H2Z', S);
  });
  // The frame: the back legs, the shelf with a crate
  for (const x of [-76, 70]) doos(p, P, [x, x + 5], [-82, 0], [5, 10], tint(B, -0.2));
  doos(p, P, [-74, 74], [-28, -25], [8, 62], '#c69558');
  doos(p, P, [-52, -8], [-50, -28], [18, 52], '#e0573f');
  p.op(voor(P, 52), () => p.p(blok(-40, -45, 20, 5, 2), '#7c1f12'));
  doos(p, P, [14, 54], [-44, -28], [18, 52], '#c9985c');
  p.op(voor(P, 52), () => p.p(blok(31, -44, 6, 16), '#efe0c0', { o: 0.8 }));
  for (const x of [-76, 71]) doos(p, P, [x, x + 5], [-84, 0], [61, 66], B);
  doos(p, P, [-76, 76], [-86, -80], [60, 64], B);
  // The top
  doos(p, P, [-80, 80], [-93, -86], [2, 70], '#dcae70');
  p.op(boven(P, -93), () => { for (let i = 1; i < 7; i++) p.l(`M-80 ${2 + i * 9.7}H80`, '#a8743c', 1.6, { o: 0.45 }); p.p('M-20 14H50L64 66H-6Z', '#fff6d8', { o: 0.4 }); });
  // Open bins with screws at the back of the top
  for (const [x, c] of [[-74, '#e8b21c'], [-54, '#e8b21c'], [-34, '#e8b21c']] as const) { doos(p, P, [x, x + 17], [-103, -93], [8, 26], c); p.op(boven(P, -103), () => p.p(blok(x + 1.6, 9.600, 13.8, 14), '#5b4208')).op(boven(P, -101), () => { for (let i = 0; i < 7; i++) p.l(`M${x + 3 + i * 1.8} ${12 + ((i * 5) % 8)}l3 2`, '#d3dbe0', 2.6); }); }
  // The part that is put together: a blue housing with its bolts, a screwdriver beside it
  p.op(boven(P, -93), () => p.gloed(20, 46, 34, 16, '#3a1f08', 0.5));
  doos(p, P, [2, 40], [-108, -93], [30, 56], '#4a93d2'); doos(p, P, [12, 30], [-115, -108], [36, 50], '#8c9aa3');
  p.op(boven(P, -108), () => { for (const [x, z] of [[6, 33.500], [36, 33.500], [6, 52.500], [36, 52.500]]) p.e(x, z, 2, 2, '#e9eef0', { stroke: '#1b4a78', sw: 1.2 }); });
  p.op(voor(P, 56), () => p.e(21, -100.500, 4.4, 4.4, '#173f66').e(21, -100.500, 2.4, 2.4, '#0a1e33'));
  p.op(boven(P, -93.500), () => p.g('translate(-46 52) rotate(-14)', () => p.p(blok(0, -2.6, 18, 5.2, 2), p.lin(0, -2.6, 0, 2.6, [0, '#ff8a76'], [1, '#a82416'])).p(blok(18, -0.9, 22, 1.8, 0.4), '#7d8a92')));
  // The lamp on its arm
  const [a, b, c] = [P(60, -146, 3), P(66, -172, 14), P(24, -162, 40)].map(([x, y]) => `${r1(x)} ${r1(y)}`);
  p.l(`M${a}L${b}L${c}`, '#1b2226', 9).l(`M${a}L${b}L${c}`, '#76848c', 3);
  const [lx, ly] = P(24, -162, 40);
  p.g(`translate(${r1(lx)} ${r1(ly)})`, () => p.gloed(0, 60, 70, 60, '#fff1b0', 0.5).p('M-12 -10H12L16 6L40 40C20 50 -20 50 -40 40L-16 6Z', p.lin(-40, 0, 40, 0, [0, '#ffe27a'], [0.4, '#f2b81c'], [1, '#9c6c04'])).e(0, 40, 40, 9, '#fffbe6').e(0, 39, 14, 5, '#ffffff'));
});

/** A brick wall that is being built, a wooden gauge lath upright against it: a line on the lath at every bed joint. */
export const lagenmaatlat = teken('lagenmaatlat', (p) => {
  const P = zicht(-30, 9, 260, 5.2, 226, 406);
  const [L, S, N] = [6.6, 22, 10];
  p.op(boven(P, 0), () => p.gloed(0, 8, 48, 14, '#000000', 0.4));
  const steen = (x0: number, x1: number, r: number, i: number) => {
    const c = ['#c8603c', '#b8502f', '#d26f49', '#a9472a', '#c4583a'][(i * 7 + r * 3) % 5];
    const y = -r * L;
    p.op(voor(P, 0), () => p.p(blok(x0, y - L + 1.2, x1 - x0, L - 1.2, 0.4), p.lin(x0, y - L, x1, y, [0, tint(c, 0.16)], [1, tint(c, -0.14)])).l(`M${x0 + 1} ${y - L + 1.7}H${x1 - 1}`, tint(c, 0.4), 1.6, { o: 0.6 }));
    if (x1 - x0 > 16) p.op(voor(P, 0), () => p.e(x0 + 4 + ((i * 5) % 9), y - 2.6, 0.5, 0.4, tint(c, -0.4)).e(x0 + 9 + ((r * 5) % 4), y - 3.8, 0.4, 0.4, tint(c, -0.4)));
  };
  // The mortar behind everything, then the bricks; the top courses step down
  const einde = (r: number) => (r < N - 2 ? 38 : r < N - 1 ? 27 : 5);
  for (let r = 0; r < N; r++) {
    const y = -r * L;
    const e = einde(r);
    doos(p, P, [-34, e], [y - L + 0.6, y + 0.6], [-11, -0.4], '#b9b0a2');
    p.op(zij(P, e), () => p.p(blok(-11, y - L + 1.2, 10.8, L - 1.2, 0.3), r % 2 ? '#8a3a22' : '#97412a'));
    p.op(boven(P, y - L + 1.2), () => p.p(blok(-34, -11, e + 34, 10.8), '#cf7350'));
    let i = 0;
    for (let x = -34 - (r % 2 ? S / 2 : 0); x < e; x += S) { const [a, b] = [Math.max(-34, x), Math.min(e, x + S - 1)]; if (b - a > 1) steen(a, b, r, i++); }
  }
  p.op(boven(P, -N * L + 1.2 + L), () => p.p(blok(6, -9.500, 20, 8, 2), '#c9c1b3'));
  // The lath: its shade on the wall, its side, its face with the lines
  const H = -N * L - 7;
  p.op(voor(P, 0), () => p.p(blok(-13, H + 9, 11, -H - 9), '#2a0f06', { o: 0.35 }));
  doos(p, P, [-16, -6], [H, 0], [0.6, 3.6], '#e2b97c');
  p.op(voor(P, 3.6), () => {
    for (let i = 0; i < 4; i++) p.l(`M${-14.500 + i * 2.4} ${H + 1}C${-13.500 + i * 2.4} ${H * 0.6} ${-15.500 + i * 2.4} ${H * 0.3} ${-14.500 + i * 2.4} -1`, '#a87436', 1.6, { o: 0.5 });
    for (let r = 1; r <= N; r++) p.l(`M-16 ${r1(-r * L + 0.6)}H${r % 5 ? -9.500 : -6}`, '#1b2226', r % 5 ? 4 : 5, { cap: 'butt' });
    p.e(-11, H + 3.6, 1.5, 1.5, '#5c3a16');
  });
});

/** The grass of a pitch on a campsite, with the gravel path in front. */
const VELD = zicht(-24, 17, 1000, 0.7, 262, 268);
export const kampveld = teken('kampveld', (p) => {
  p.op(boven(VELD, 0), () => {
    p.p('M-200 -170H230V250H-200Z', p.lin(-230, -170, 230, 190, [0, '#a5d26c'], [0.5, '#7cb850'], [1, '#4f9239'])).p('M-200 190H230V250H-200Z', p.lin(0, 190, 0, 250, [0, '#d9cdb2'], [1, '#b7a988'])).l('M-200 191C-150 185 -80 196 0 190C80 185 160 196 230 190', '#3f7d2c', 5);
    for (let i = 0; i < 40; i++) p.e(-192 + ((i * 97) % 412), 200 + ((i * 37) % 44), 3.4, 2.4, i % 2 ? '#9c8d6c' : '#efe6d0');
    p.p('M-150 -170H-80L-110 190H-180ZM10 -170H90L80 190H-10Z', '#c3e58e', { o: 0.35 });
  });
  for (let i = 0; i < 46; i++) { const [x, y] = VELD(-185 + ((i * 89) % 400), 0, -130 + ((i * 53) % 310)); p.l(`M${r1(x)} ${r1(y)}l-3 -7m5 7l1 -9m3 9l4 -6`, i % 3 ? '#3f8230' : '#d2ec9e', 1.8, { o: 0.65 }); }
});
/** On it: a ridge tent from the corner with its guy ropes, the power point and the post with a blank plate. */
export const kampplek = teken('kampplek', (p) => {
  const P = VELD;
  const s = (x: number, y: number, z: number) => { const [a, b] = P(x, y, z); return `${r1(a)} ${r1(b)}`; };
  p.op(boven(P, 0), () => p.gloed(-10, 20, 190, 130, '#173a10', 0.5));
  // The far guy ropes, the side in the shade, the lit front
  p.l(`M${s(-60, -150, -110)}L${s(-60, 0, -160)}M${s(-60, -150, 100)}L${s(-150, 0, 170)}M${s(-60, -150, 100)}L${s(60, 0, 190)}`, '#f3efe2', 2.4);
  p.p(`M${s(-60, -150, 100)}L${s(-60, -150, -110)}L${s(60, 0, -110)}L${s(60, 0, 100)}Z`, p.lin(...P(-60, -150, 0), ...P(60, 0, 0), [0, '#ffa04a'], [0.4, '#e8761c'], [1, '#9c4206']));
  for (const z of [-40, 30]) p.l(`M${s(-60, -150, z)}L${s(60, 0, z)}`, '#8a3a06', 2, { o: 0.6 });
  p.p(`M${s(2, -72, -14)}L${s(2, -72, 24)}L${s(22, -47, 24)}L${s(22, -47, -14)}Z`, '#dfeef4', { stroke: '#8a3a06', sw: 2.4 });
  p.p(`M${s(-60, -150, 100)}L${s(60, 0, 100)}L${s(-180, 0, 100)}Z`, p.lin(...P(-120, -80, 100), ...P(20, 0, 100), [0, '#ffc27c'], [1, '#e8761c']));
  p.p(`M${s(-60, -140, 101)}L${s(-22, 0, 101)}L${s(-104, 0, 101)}Z`, '#1d2a30').p(`M${s(-60, -140, 101)}Q${s(-96, -40, 101)} ${s(-128, 0, 101)}L${s(-100, 0, 106)}Q${s(-84, -50, 101)} ${s(-60, -140, 101)}Z`, '#ffdcae').p(`M${s(-60, -140, 101)}Q${s(-40, -40, 101)} ${s(-2, 0, 101)}L${s(-26, 0, 106)}Q${s(-46, -50, 101)} ${s(-60, -140, 101)}Z`, '#f7a452');
  p.p(`M${s(-92, 0, 101)}L${s(-62, -26, 101)}L${s(-34, 0, 101)}Z`, '#3f6f9c').l(`M${s(-60, -150, 100)}L${s(-60, -164, 100)}`, '#8b98a0', 6);
  for (const [x, z] of [[-150, 170], [60, 190], [-60, -190]]) p.l(`M${s(x - 4, -8, z)}L${s(x + 4, 4, z)}`, '#59656c', 4);
  // The power point of the pitch
  const Q = (x: number, y: number, z: number): Pt => P(x + 176, y, z - 30);
  doos(p, Q, [-14, 14], [-92, 0], [-12, 12], '#4f7f5c'); p.op(voor(Q, 12), () => p.p(blok(-9, -82, 18, 24, 2), '#dfe6e9').p(blok(-6, -78, 12, 12, 2), '#2f77b8').e(0, -46, 3, 3, '#f2c21c'));
  // The post with its blank plate, at the front corner
  const R = (x: number, y: number, z: number): Pt => P(x + 150, y, z + 170);
  p.op(boven(R, 0), () => p.gloed(4, 0, 44, 18, '#000000', 0.4));
  doos(p, R, [-7, 7], [-132, 0], [-7, 7], '#b98247'); doos(p, R, [-40, 40], [-128, -78], [7, 11], '#f4f6f7');
  p.op(voor(R, 11), () => p.p(blok(-36, -124, 72, 42, 3), 'none', { stroke: '#2f7d3a', sw: 4 }).e(-30, -103, 1.8, 1.8, '#77858d').e(30, -103, 1.8, 1.8, '#77858d'));
});
