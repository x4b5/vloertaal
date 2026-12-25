import { kijk, voor, zij } from './ruimte';
import { teken, type Teken } from './teken';
import { bloei } from './huisspul';
import { grond, kist } from './werkplaats';

/** Tools and things of work, house and car in "Echt licht": the carpenter's squares, a steering wheel, a grinder, a tester, a tap with limescale. */

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;
const staal = (p: Teken, x1: number, y1: number, x2: number, y2: number) => p.lin(x1, y1, x2, y2, [0, '#f4f7f8'], [0.4, '#b4c0c7'], [0.7, '#8d9aa3'], [1, '#c3ced4']);

/** The plank the squares lie on, from above: grain, a knot, the front edge at y 312. */
export const meetplank = teken('meetplank', (p) => {
  p.gloed(250, 350, 236, 26, '#2b1a0c', 0.45);
  p.p('M14 312H466V352H14Z', p.lin(0, 312, 0, 352, [0, '#b57a42'], [1, '#7a4c20'])).l('M16 324C140 328 300 320 464 326M16 338C160 334 320 342 464 337', '#5a3416', 1.6, { o: 0.5 });
  p.v('M14 96H466V313H14Z', p.lin(14, 96, 466, 313, [0, '#f0cb96'], [0.5, '#e0b176'], [1, '#c9935a']), () => {
    for (let i = 0; i < 15; i++) { const y = 104 + i * 14.6; const b = y < 200 ? -12 : 12; const n = Math.max(0, 1 - Math.abs(y - 200) / 70); p.l(`M14 ${y}C80 ${y + 5} 290 ${y - 4} 330 ${y + b * n}C360 ${y + b * n * 1.6} 390 ${y + b * n * 1.6} 412 ${y + b * n * 0.6}C440 ${y} 460 ${y} 466 ${y}`, i % 3 ? '#a87340' : '#8a5a2c', i % 2 ? 1.6 : 2.8, { o: 0.42 }); }
    p.p('M350 200C358 190 388 190 396 200C388 211 358 211 350 200Z', '#7a4a20').p('M360 200C366 195 380 195 386 200C380 206 366 206 360 200Z', '#4a2a10');
  });
  p.l('M14 97H466', '#fbe6c2', 3, { o: 0.9 });
});
const klinkers = (p: Teken, xs: number[], y: number) => { for (const x of xs) p.e(x, y, 9, 9, '#7a5208').e(x - 1, y - 1, 7, 7, p.rad(x - 3, y - 4, 10, 10, [0, '#fff0b4'], [0.6, '#d9a12c'], [1, '#8a5a0c'])); };
/** The wooden stock against the plank's edge. */
const blokje = (p: Teken, x: number, w: number, k: readonly [string, string, string]) => {
  p.p(`M${x} 306h${w}v72q0 8-8 8h-${w - 16}q-8 0-8-8z`, '#1c0f05', { o: 0.35, t: 'translate(8 10)' });
  p.p(`M${x} 304h${w}v74q0 8-8 8h-${w - 16}q-8 0-8-8z`, p.lin(0, 304, 0, 386, [0, k[0]], [0.4, k[1]], [1, k[2]])).l(`M${x + 8} 330C${x + w * 0.3} 324 ${x + w * 0.6} 336 ${x + w - 8} 328M${x + 8} 350C${x + w * 0.4} 358 ${x + w * 0.7} 344 ${x + w - 8} 352M${x + 10} 368H${x + w - 14}`, k[2], 2, { o: 0.6 });
  p.p(`M${x + 2} 304h${w - 4}v7H${x + 2}z`, '#e6c46a').l(`M${x + 3} 305h${w - 6}`, '#fff3c4', 2);
};
const streepjes = (p: Teken, x: number, van: number, tot: number, b: number) => { for (let y = van, i = 0; y > tot; y -= 8, i++) p.l(`M${x + b} ${y}h-${i % 5 ? 9 : 17}`, '#39434a', 1.8, { cap: 'butt' }); };
export const winkelhaakje = teken('winkelhaakje', (p) => {
  p.p('M120 52H172V320H120Z', '#1c0f05', { o: 0.35, t: 'translate(7 5)' }).p('M118 50H170V318H118Z', staal(p, 118, 60, 170, 80), { stroke: '#59656d', sw: 1.6 }).l('M121 52V316', '#ffffff', 2.6); streepjes(p, 118, 296, 60, 51);
  blokje(p, 82, 236, ['#a8593a', '#7d3a22', '#451c0e']); klinkers(p, [132, 158, 290], 346);
});
export const verstekhaakje = teken('verstekhaakje', (p) => {
  p.g('translate(262 322) rotate(-45)', () => { p.p('M-26 -258H26V24H-26Z', '#1c0f05', { o: 0.35, t: 'translate(2 9)' }).p('M-26 -258H26V24H-26Z', staal(p, -26, 0, 26, 20), { stroke: '#59656d', sw: 1.6 }).l('M-23 -256V20', '#ffffff', 2.6); streepjes(p, -26, -20, -250, 51); });
  blokje(p, 208, 222, ['#4a7fb0', '#28598a', '#12304f']); klinkers(p, [246, 272, 404], 346);
});
/** The slotted blade of the sliding bevel, straight up from (104, 344); the picture turns it. */
export const zwaaiBlad = teken('zwaaiblad', (p) => p.g('translate(104 344) rotate(28)', () => {
  p.p('M-26 -300L26 -284V26C26 40 -26 40 -26 26Z', '#1c0f05', { o: 0.35, t: 'translate(8 4)' }).p('M-26 -300L26 -284V26C26 40 -26 40 -26 26ZM-6 -238C-6 -248 8 -248 8 -238V-74C8 -64 -6 -64 -6 -74Z', staal(p, -26, 0, 26, 20), { stroke: '#59656d', sw: 1.6 }).p('M-6 -238C-6 -248 8 -248 8 -238V-74C8 -64 -6 -64 -6 -74Z', '#8a5a2c').l('M-6 -74V-238C-6 -248 8 -248 8 -238', '#39434a', 3).l('M-23 -297V24', '#ffffff', 2.6);
}));
export const zwaaiHeft = teken('zwaaiheft', (p) => {
  blokje(p, 70, 354, ['#d98a4a', '#a8592a', '#5c2a10']); p.p('M392 304h32v74q0 8-8 8h-24z', '#d9a12c').p('M392 304h32v10h-32z', '#fff0b4');
  p.p('M100 340C70 300 34 306 32 334C32 356 70 362 98 352ZM108 340C138 300 174 306 176 334C176 356 138 362 110 352Z', '#5c3c06', { t: 'translate(3 6)', o: 0.7 }).p('M100 340C70 300 34 306 32 334C32 356 70 362 98 352ZM108 340C138 300 174 306 176 334C176 356 138 362 110 352Z', p.lin(32, 304, 176, 360, [0, '#fff0b4'], [0.4, '#d9a12c'], [1, '#8a5a0c'])).e(104, 344, 24, 24, '#6b4708').e(103, 342, 21, 21, p.rad(96, 334, 28, 28, [0, '#fff6d0'], [0.5, '#e0b040'], [1, '#8a5a0c'])).e(103, 342, 9, 9, '#7a5208');
});
/** A carpenter's pencil: flat, red, its point at (0, 0), lying to the right. */
export const Timmerpotlood = ({ x, y, h }: { x: number; y: number; h: number }) => <g transform={`translate(${x} ${y}) rotate(${h}) scale(.8)`}>{potlood()}</g>;
const potlood = teken('timmerpotlood', (p) => {
  p.p('M46 -14H234V20H46Z', '#1c0f05', { o: 0.3, t: 'translate(4 10)' });
  p.p('M50 -17L0 -2V3L50 17Z', p.lin(0, -17, 0, 17, [0, '#fbe3b8'], [0.6, '#e0b176'], [1, '#a87340'])).p('M18 -7.4L0 -2V3L18 8Z', '#1c2429');
  p.p('M50 -17C44 -10 50 -6 46 0C52 6 44 11 50 17H236V-17Z', p.lin(0, -17, 0, 17, [0, '#ff8f7a'], [0.3, '#d8301f'], [0.34, '#b8261a'], [1, '#7a120c'])).l('M54 -13H232', '#ffffff', 2.4, { o: 0.65 }).p('M236 -17h8v34h-8z', '#e6c896');
});

/** The steering wheel of a truck, a horn sign on its pad. */
export const stuurwiel = teken('stuurwiel', (p) => {
  const vorm = 'M216 72C320 72 396 150 396 248C396 346 320 424 216 424C112 424 36 346 36 248C36 150 112 72 216 72ZM216 110C132 110 74 170 74 248C74 326 132 386 216 386C300 386 358 326 358 248C358 170 300 110 216 110Z';
  p.gloed(226, 440, 160, 14, '#1c2a33', 0.4);
  p.p('M70 236C120 226 150 208 168 190H264C282 208 312 226 362 236L358 272C318 268 288 282 274 304H158C144 282 114 268 74 272ZM178 296H254L244 394H188Z', '#0d1215', { t: 'translate(3 7)' }).p('M70 236C120 226 150 208 168 190H264C282 208 312 226 362 236L358 272C318 268 288 282 274 304H158C144 282 114 268 74 272ZM178 296H254L244 394H188Z', p.lin(80, 190, 340, 390, [0, '#7f8c95'], [0.4, '#4b565e'], [1, '#2b343a']));
  p.p(vorm, '#0d1215', { t: 'translate(4 7)' }).p(vorm, p.lin(60, 80, 370, 420, [0, '#6b7881'], [0.35, '#2b343a'], [1, '#12171a']), { t: '' });
  p.l('M216 82C120 82 48 152 46 246', '#c3ced4', 5, { o: 0.65 }).l('M348 336C328 372 284 400 232 408', '#7f8c95', 4, { o: 0.5 });
  p.p('M160 190C176 168 256 168 272 190C290 214 290 280 270 304C252 324 180 324 162 304C142 280 142 214 160 190Z', '#0d1215', { t: 'translate(2 6)' }).p('M160 190C176 168 256 168 272 190C290 214 290 280 270 304C252 324 180 324 162 304C142 280 142 214 160 190Z', p.rad(190, 200, 120, 130, [0, '#6b7881'], [0.6, '#39434a'], [1, '#1c2429']));
  p.p('M196 214L222 200V244L196 230H184V214Z', '#e9eef0').l('M232 208Q242 222 232 236', '#e9eef0', 5);
});

/** An angle grinder over the steel bar; its grip runs from x 210 to 430 at y 268. */
export const slijptol = teken('slijptol', (p) => {
  p.g('translate(0 0)', () => {
    p.e(166, 286, 74, 74, p.rad(150, 268, 90, 90, [0, '#8a7f70'], [0.7, '#5a5147'], [1, '#2b2620'])).e(166, 286, 64, 64, 'none', { stroke: '#a89c8a', sw: 2, o: 0.5 }).e(166, 286, 40, 40, '#d9c8a0').p('M150 262h32l-6 10h-20z', '#a8322a').e(166, 286, 18, 18, p.rad(160, 280, 22, 22, [0, '#ffffff'], [1, '#6b7881'])).e(166, 286, 7, 7, '#2b343a');
    p.p('M82 278C84 226 122 196 168 196C216 198 250 232 252 282L226 282C222 246 198 224 166 224C134 224 112 246 108 278Z', p.lin(82, 196, 252, 282, [0, '#f4f7f8'], [0.4, '#a5b1b8'], [1, '#59656d']));
    p.p('M170 244C176 214 210 214 236 222L252 226V304L228 306C200 310 172 300 170 270Z', p.lin(0, 214, 0, 308, [0, '#c3ced4'], [0.3, '#7f8c95'], [1, '#2b343a'])).l('M186 232H236M186 292H232', '#ffffff', 2.4, { o: 0.5 });
    p.p('M248 222H300C316 222 322 230 340 232H414C432 232 442 244 442 264C442 288 432 300 412 300H336C318 302 314 310 298 310H248Z', p.lin(0, 222, 0, 310, [0, '#ffb27a'], [0.3, '#e8702a'], [0.7, '#b84a10'], [1, '#6b2606']));
    p.p('M330 240H424C434 240 436 292 422 294H330Z', '#22292e', { o: 0.88 }); for (let x = 340; x < 424; x += 12) p.l(`M${x} 244V290`, '#59656d', 3, { o: 0.7 });
    for (let i = 0; i < 5; i++) p.l(`M${264 + i * 9} 240v18`, '#5c2206', 4); p.p('M276 268h34v14h-34z', '#ffe0c4').p('M302 222h26v-9q0-4-4-4h-18q-4 0-4 4z', '#1c2429');
    p.l('M442 266C466 268 462 316 480 320', '#161c20', 10);
  });
});
export const vonken = teken('vonken', (p) => p.g('translate(34 -2)', () => {
  p.gloed(112, 344, 60, 34, '#ffb52e', 0.75).gloed(120, 344, 22, 14, '#ffffff', 0.95);
  for (let i = 0; i < 34; i++) { const a = 2.7 + los(i, 1.15); const [s, l] = [16 + los(i + 5, 60), 16 + los(i + 9, 42)]; const [x, y] = [116 + Math.cos(a) * s, 344 - Math.sin(a) * s + (s * s) / 400]; p.l(`M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * l).toFixed(1)} ${(-Math.sin(a) * l + l * 0.24).toFixed(1)}`, ['#ffdf7a', '#ff9a2e', '#ffffff', '#f2641c'][i % 4], 1.6 + los(i, 2)); }
}));
export const staafOpBlok = teken('staaf-op-blok', (p) => {
  p.grond(190, 428, 170, 18, 0.45);
  for (const x of [50, 250]) p.p(`M${x} 380h52v46h-52z`, p.lin(0, 380, 0, 426, [0, '#d9a56a'], [1, '#8a5a2c'])).p(`M${x + 52} 380l14-12v46l-14 12z`, '#6b4320').l(`M${x + 6} 394h40M${x + 4} 410h44`, '#7a4a20', 1.6, { o: 0.6 });
  p.p('M22 344H346L364 326H40Z', '#e9eef0').p('M346 344L364 326V364L346 382Z', '#59656d').p('M22 344H346V382H22Z', p.lin(0, 344, 0, 382, [0, '#c3ced4'], [0.4, '#8d9aa3'], [1, '#59656d'])).l('M24 346H344', '#ffffff', 2.4).p('M96 330h84l-6 6h-84z', '#ffb27a', { o: 0.8 });
});

/** A voltage tester: a screwdriver with a clear handle; point at the top right, the neon lamp at (166, 316). */
export const spanningstester = teken('spanningstester', (p) => p.g('translate(232 252) rotate(-38)', () => {
  p.gloed(10, 46, 200, 12, '#1c2a33', 0.35);
  p.p('M52 -9H178L212 -14V14L178 9H52Z', p.lin(0, -14, 0, 14, [0, '#ffffff'], [0.4, '#b4c0c7'], [1, '#4b565e'])).p('M58 -13H158V13H58Z', p.lin(0, -13, 0, 13, [0, '#ff8f7a'], [0.4, '#cf3527'], [1, '#7a1610']));
  p.p('M-198 -12C-204 -12 -204 12 -198 12H-182V-12Z', staal(p, 0, -12, 0, 12));
  const d = 'M-184 -22C-160 -34 -132 -26 -110 -30C-60 -36 -20 -32 20 -28C40 -26 50 -18 62 -14V14C50 18 40 26 20 28C-20 32 -60 36 -110 30C-132 26 -160 34 -184 22Z';
  p.v(d, p.lin(0, -34, 0, 34, [0, '#fff3c4', 0.96], [0.3, '#ffd45a', 0.94], [0.7, '#e09a1c', 0.95], [1, '#8a5208', 0.98]), () => {
    p.p('M-176 -9H40V9H-176Z', '#5c3606', { o: 0.35 }).l('M-170 0C-164 -9 -158 9 -152 0C-146 -9 -140 9 -134 0C-128 -9 -122 9 -118 0', '#e9eef0', 4).p('M-40 -8H36V8H-40Z', p.lin(0, -8, 0, 8, [0, '#d9c8a0'], [1, '#7a5a2c'])).l('M-30 -8V8M-18 -8V8', '#a8322a', 3);
    for (const y of [-19, 19]) p.l(`M-170 ${y}H36`, y < 0 ? '#ffffff' : '#7a4a08', 4, { o: 0.65 });
  });
  p.p('M-116 -10C-122 -10 -122 10 -116 10H-44V-10Z', '#fff6e0', { o: 0.9, stroke: '#c98a2a', sw: 1.4 });
}));
export const neonlicht = teken('neonlicht', (p) => p.g('translate(232 252) rotate(-38)', () => { p.gloed(-80, 0, 96, 78, '#ff7a1c', 0.65).gloed(-80, 0, 50, 30, '#ffb52e', 0.95).p('M-104 -5H-56V5H-104Z', '#fff6d0'); }));

/** Limescale: a rough white crust, its middle at (x, y). */
function kalkkorst(p: Teken, x: number, y: number, rx: number, ry: number, z: number): void {
  const n = 22; const rand = (s: number) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832; const q = s * (0.78 + los(i + z, 0.36)); return `${(x + Math.cos(a) * rx * q).toFixed(1)} ${(y + Math.sin(a) * ry * q).toFixed(1)}`; }).join('L');
  p.p(`M${rand(1.05)}Z`, '#8a8577', { o: 0.65, t: 'translate(2 4)' }).v(`M${rand(1)}Z`, p.lin(x - rx, y - ry, x + rx, y + ry, [0, '#ffffff'], [0.6, '#ece7da'], [1, '#bfb8a5']), () => { for (let i = 0; i < 44; i++) { const [a, b, s] = [x - rx + los(i + z, rx * 2), y - ry + los(i + z + 30, ry * 2), 2 + los(i, 5)]; p.e(a + 1.4, b + 2, s, s * 0.8, '#a39c89', { o: 0.7 }).e(a, b, s, s * 0.8, i % 3 ? '#ffffff' : '#f3efe4'); } });
}
export const kalkkraan = teken('kalkkraan', (p) => {
  p.v('M30 24H450Q460 24 460 34V446H20V34Q20 24 30 24Z', '#c9d9de', () => { for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) p.p(`M${x * 78 - 4} ${22 + y * 78}h74v74h-74z`, p.lin(x * 78, 22 + y * 78, x * 78 + 70, 96 + y * 78, [0, '#ffffff'], [1, ['#dde9ed', '#e6eff2', '#d3e2e7'][(x * 2 + y) % 3]])); });
  p.p('M20 372H460V398C460 404 456 408 450 408H30C24 408 20 404 20 398Z', p.lin(0, 372, 0, 408, [0, '#ffffff'], [1, '#c3ced4'])).p('M20 404H460V446H20Z', p.lin(0, 404, 0, 446, [0, '#b9c6cd'], [1, '#e9eef0'])).p('M96 380H396C392 392 104 392 96 380Z', '#8d9aa3', { o: 0.7 });
  const chroom = (y0: number, y1: number) => p.lin(0, y0, 0, y1, [0, '#ffffff'], [0.3, '#c9d2d7'], [0.55, '#7d8a92'], [0.75, '#dfe5e8'], [1, '#59646c']);
  p.p('M20 106H44C56 106 60 120 60 146S56 186 44 186H20Z', chroom(106, 186));
  p.p('M56 122H226C280 122 316 152 316 206V256H266V210C266 184 252 172 226 172H56Z', '#39434a', { t: 'translate(2 4)' }).p('M56 122H226C280 122 316 152 316 206V256H266V210C266 184 252 172 226 172H56Z', p.lin(130, 122, 260, 240, [0, '#ffffff'], [0.3, '#c9d2d7'], [0.62, '#8a969e'], [1, '#e9eef0']));
  p.p('M258 246H324V270C324 280 258 280 258 270Z', p.lin(258, 0, 324, 0, [0, '#8a969e'], [0.3, '#ffffff'], [1, '#59646c']));
  p.p('M128 122V98H168V122C168 130 128 130 128 122Z', p.lin(128, 0, 168, 0, [0, '#8a969e'], [0.35, '#ffffff'], [1, '#59646c'])).p('M92 86C88 72 104 66 122 70C134 62 162 62 174 70C192 66 208 72 204 86C206 98 188 102 174 98C162 104 134 104 122 98C108 102 90 98 92 86Z', chroom(64, 104));
  kalkkorst(p, 292, 270, 46, 26, 0); kalkkorst(p, 172, 172, 40, 16, 40); kalkkorst(p, 312, 210, 13, 30, 90); kalkkorst(p, 60, 180, 18, 14, 130);
  for (const [x, h] of [[270, 22], [290, 38], [308, 18]]) p.p(`M${x - 7} 284C${x - 4} ${290 + h * 0.6} ${x - 2} ${284 + h} ${x} ${288 + h}C${x + 2} ${284 + h} ${x + 5} ${290 + h * 0.6} ${x + 7} 284Z`, p.lin(x - 7, 0, x + 7, 0, [0, '#ffffff'], [1, '#c3bca9']));
  kalkkorst(p, 292, 386, 50, 9, 160); p.p('M282 334C290 346 296 352 296 360A10 10 0 0 1 276 360C276 352 280 344 282 334Z', p.rad(284, 354, 14, 18, [0, '#eafaff'], [1, '#5fa9d0']));
});

/** A sponge float: the yellow sponge under a plastic plate with its handle. */
export const spaan = teken('sponsspaan', (p) => {
  const r = kijk(420, 170, 190, { hoek: 24, neer: 20, ver: 1500 }, [16, 464, 420]);
  grond(p, r, 420, 170, 226, 44);
  kist(p, r, [0, 0, 0], 420, 170, 54, '#f0bd3a');
  const gat = (w: number, z: number, n: number) => { for (let i = 0; i < n; i++) { const [x, y, s] = [6 + los(i + z, w - 14), 5 + los(i + z + 40, 44), 1.6 + los(i + z + 9, 5)]; p.p(`M${x - s} ${y}C${x - s} ${y - s} ${x + s} ${y - s} ${x + s} ${y}C${x + s} ${y + s} ${x - s} ${y + s} ${x - s} ${y}Z`, '#a06a0c', { o: 0.85 }); } };
  p.op(zij(r, 54, 0), () => gat(420, 0, 80)); p.op(voor(r, 54, 420), () => gat(170, 300, 34));
  kist(p, r, [0, 0, 54], 420, 170, 16, '#3f8f5a');
  const [a, b, c, d] = [r(70, 85, 70), r(70, 85, 168), r(350, 85, 168), r(350, 85, 70)];
  p.gloed((a[0] + d[0]) / 2 + 10, (a[1] + d[1]) / 2 + 6, 150, 22, '#0f3a1e', 0.55);
  const pad = `M${a.join(' ')}C${a[0] - 4} ${b[1] + 10} ${b[0] + 6} ${b[1] - 6} ${b[0] + 50} ${b[1] + 2}L${c[0] - 50} ${c[1] - 6}C${c[0] - 4} ${c[1] + 2} ${d[0] + 6} ${c[1] + 30} ${d.join(' ')}`;
  p.l(pad, '#0f3a1e', 40).l(pad, '#2f7a48', 34, { t: 'translate(-1 -2)' }).l(pad, '#6fbf86', 11, { t: 'translate(-4 -9)' }).l(pad, '#ffffff', 3, { t: 'translate(-6 -12)', o: 0.6 });
});

/** A baby's sleeping bag: quilted cotton with a zip, armholes, a little print. */
export const babyslaapzak = teken('babyslaapzak', (p) => {
  p.gloed(250, 448, 140, 16, '#1c2a33', 0.35);
  const d = 'M172 40C184 60 200 72 240 72C280 72 296 60 308 40L340 52C342 90 350 112 376 128C388 190 400 300 398 392C396 430 372 446 340 448C280 454 200 454 140 448C108 446 84 430 82 392C80 300 92 190 104 128C130 112 138 90 140 52Z';
  p.p(d, '#12304f', { o: 0.4, t: 'translate(9 7)' });
  p.p('M172 40C190 26 290 26 308 40C298 62 280 74 240 74C200 74 182 62 172 40Z', '#5f7f9a');
  p.v(d, p.lin(90, 40, 400, 450, [0, '#cfe3f2'], [0.5, '#9fc3de'], [1, '#5f8fb4']), () => {
    for (let i = -6; i < 12; i++) p.l(`M${i * 52 - 80} 0L${i * 52 + 380} 470M${i * 52 + 400} 0L${i * 52 - 60} 470`, '#6f9cc0', 2, { o: 0.45, dash: '7 5' });
    for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { const [a, b] = [104 + x * 58 + (y % 2) * 26, 128 + y * 72]; if (Math.abs(a - 240) > 22) (x + y) % 3 ? p.p('M0 -9L2.6 -2.8L9 -2.6L4 1.6L5.8 8L0 4.4L-5.8 8L-4 1.6L-9 -2.6L-2.6 -2.8Z', '#fff3c4', { t: `translate(${a} ${b}) rotate(${los(x + y * 6, 40)})` }) : p.p('M4 -13A13 13 0 1 0 13 5A11 11 0 0 1 4 -13Z', '#fff3c4', { t: `translate(${a} ${b})` }); }
    p.gloed(130, 260, 34, 150, '#ffffff', 0.4).gloed(384, 300, 44, 170, '#1f4a70', 0.45).gloed(240, 440, 170, 30, '#1f4a70', 0.4);
    p.l('M150 410C156 380 152 350 160 320M330 420C322 392 330 366 322 340', '#4a7a9f', 6, { o: 0.4 });
  });
  p.l('M172 42C184 62 200 74 240 74C280 74 296 62 308 42M142 54C140 92 132 114 106 129M338 54C342 92 350 114 374 129', '#ffffff', 9).l('M172 42C184 62 200 74 240 74C280 74 296 62 308 42M142 54C140 92 132 114 106 129M338 54C342 92 350 114 374 129', '#8fb3cf', 1.8, { dash: '6 5' });
  p.l('M240 78V430', '#e9f1f7', 17, { cap: 'butt' }).l('M240 80V428', '#7f8c95', 6, { dash: '3 3.4', cap: 'butt' }).p('M233 84h14v14l-3 26h-8l-3-26z', p.lin(233, 0, 247, 0, [0, '#ffffff'], [1, '#6b7881']));
});

/** A steel drinking bottle, drops of cold on it. */
export const drinkfles = teken('drinkfles', (p) => {
  p.grond(244, 440, 96, 18, 0.5);
  p.l('M196 78C186 20 294 20 284 78', '#12171a', 20).l('M196 76C188 24 290 24 282 74', '#7f8c95', 5, { t: 'translate(-1 -4)' });
  p.p('M184 70H296C302 70 304 74 304 80V126H176V80C176 74 178 70 184 70Z', p.lin(176, 0, 304, 0, [0, '#161c20'], [0.28, '#8d9aa3'], [0.5, '#39434a'], [1, '#0d1215'])); for (let x = 184; x < 300; x += 11) p.l(`M${x} 78V120`, '#0d1215', 2.6, { o: 0.6 });
  p.p('M182 124H298V138H182Z', p.lin(182, 0, 298, 0, [0, '#6b7881'], [0.3, '#ffffff'], [0.6, '#a5b1b8'], [1, '#4b565e']));
  const d = 'M182 136H298C300 160 324 166 326 200V416C326 432 314 440 298 440H182C166 440 154 432 154 416V200C156 166 180 160 182 136Z';
  p.v(d, p.lin(154, 0, 326, 0, [0, '#0f4a72'], [0.14, '#3f94cc'], [0.28, '#b9e2f7'], [0.42, '#3f94cc'], [0.8, '#19608f'], [1, '#0a3352']), () => {
    p.p('M150 404H330V440H150Z', p.lin(154, 0, 326, 0, [0, '#6b7881'], [0.28, '#ffffff'], [0.5, '#a5b1b8'], [1, '#39434a']));
    p.p('M240 236C262 268 276 288 276 310C276 332 260 344 240 344C220 344 204 332 204 310C204 288 218 268 240 236Z', '#ffffff', { o: 0.92 }).p('M218 310C218 322 226 330 236 332', 'none', { stroke: '#3f94cc', sw: 5 });
    for (let i = 0; i < 40; i++) { const [x, y, s] = [160 + los(i, 160), 176 + los(i + 50, 220), 2 + los(i + 7, 4)]; p.e(x + 0.6, y + 1.4, s, s * 1.2, '#0a3352', { o: 0.4 }).e(x, y, s, s * 1.2, '#d9f0fb', { o: 0.7 }).e(x - s * 0.3, y - s * 0.4, s * 0.3, s * 0.3, '#ffffff'); }
  });
});

/** A bunch of flowers in paper. */
export const boeketje = teken('boeketje', (p) => {
  p.g('translate(136 420) rotate(-4) scale(.8)', () => {
    for (let i = 0; i < 11; i++) { const a = -1.57 + (i - 5) * 0.15; const l = 236 + los(i, 50); p.l(`M0 -60L${Math.cos(a) * l} ${Math.sin(a) * l}`, '#3f7a2a', 5); p.g(`translate(${Math.cos(a) * l * 0.82} ${Math.sin(a) * l * 0.82}) rotate(${(a * 180) / 3.14 + (i % 2 ? 30 : -30)})`, () => p.p('M0 0C18 -20 50 -20 72 -2C50 16 18 16 0 0Z', p.lin(0, -14, 0, 14, [0, '#8cc254'], [1, '#2f6b1c'])).l('M4 0H64', '#dff0b4', 1.6, { o: 0.7 })); }
    const k: [string, string, string][] = [['#ff8f7a', '#e0402f', '#8c1d16'], ['#ffe89a', '#f5c02a', '#b8790c'], ['#ffd0e2', '#ee7fae', '#a83c72'], ['#ffffff', '#efeaf4', '#b3a9c4'], ['#d9b3f2', '#9a5ac8', '#5a2a85']];
    for (const [i, [x, y, s]] of ([[-78, -236, 36], [0, -292, 40], [76, -240, 38], [-44, -270, 34], [44, -278, 34], [-88, -180, 32], [86, -186, 32], [-34, -212, 40], [32, -218, 40], [0, -176, 38]] as const).entries()) bloei(p, x, y, s, k[i % 5], i);
    p.p('M-92 -166C-60 -128 -30 -140 0 -124C30 -140 60 -128 94 -168C66 -96 36 -40 24 -8L-22 -8C-34 -40 -66 -96 -92 -166Z', p.lin(-90, -160, 90, -20, [0, '#e6d0a8'], [0.5, '#cdae7a'], [1, '#8f6c3a'])).l('M-86 -156C-56 -90 -24 -40 -10 -12M88 -158C52 -96 20 -44 10 -12M0 -122L2 -12', '#a5824e', 3, { o: 0.7 });
    p.p('M-32 -52C-10 -44 12 -44 34 -52L30 -36C10 -30 -10 -30 -28 -36Z', '#cf3527').p('M0 -42C-24 -66 -50 -58 -44 -40C-34 -26 -12 -32 0 -42C22 -66 50 -60 46 -40C36 -24 14 -32 0 -42ZM0 -40L-22 6L-8 0L0 -34L10 2L24 4Z', p.lin(-44, -60, 40, 0, [0, '#ff8f7a'], [1, '#a82218']));
  });
});
/** The angle you set: a two-headed arc round the bevel's nut at (104, 344). */
export const hoekboog = teken('hoekboog', (p) => {
  const q = (r: number, a: number) => `${(104 + Math.cos(a) * r).toFixed(1)} ${(344 + Math.sin(a) * r).toFixed(1)}`;
  for (const [t, c] of [['translate(2 5)', '#15527f'], ['', '#2f8fd0']] as const) p.p(`M${q(196, -0.36)}Q${q(203, -0.6)} ${q(196, -0.84)}L${q(214, -0.84)}L${q(187, -0.97)}L${q(160, -0.84)}L${q(178, -0.84)}Q${q(185, -0.6)} ${q(178, -0.36)}L${q(160, -0.36)}L${q(187, -0.23)}L${q(214, -0.36)}Z`, c, { t });
});
