import { vel } from './bouw';
import { bovenop, kijk, voor, zij } from './ruimte';
import { blok, teken, tint, type Teken } from './teken';

/** A parliament, a mosque, the recycling yard, a wheelie bin, a reception counter and a desk (25 December 2026), in "Echt licht". */

/** A box from (x0, y0, z0) to (x1, y1, z1). */
const kist = (p: Teken, r: ReturnType<typeof kijk>, [x0, x1]: number[], [y0, y1]: number[], z0: number, z1: number, kleur: string) => {
  vel(p, r, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], tint(kleur, 0.3));
  vel(p, r, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], tint(kleur, -0.32));
  vel(p, r, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], kleur);
};

const STEEN = '#dcd6c8';
/** The parliament: a wide building of pale stone; six columns carry a triangular gable over the steps, tall windows in both wings; flags are left out, no text. */
export const parlement = teken('parlement', (p) => {
  const [l, b, h] = [440, 150, 176];
  const r = kijk(l, b, 270, { hoek: 22, neer: 11, ver: 1700 }, [14, 466, 404]);
  const [gx, gy] = r(l / 2, b / 2, 0); p.grond(gx, gy + 8, 220, 40, 0.4);
  const raam = (x: number, y: number, w: number, k: number) => p.p(blok(x - 5, y - 9, w + 10, k + 13, 1), '#f3efe6').p(blok(x, y, w, k), p.lin(x, y, x + w, y + k, [0, '#a9d0e2'], [1, '#2f5a72'])).l(`M${x + w / 2} ${y}V${y + k}M${x} ${y + k * 0.34}H${x + w}`, '#f3efe6', 3).p(blok(x - 8, y + k + 4, w + 16, 5), '#aaa08c');
  p.op(voor(r, h, l), () => { p.p(blok(0, 0, b, h), p.lin(0, 0, b, 0, [0, '#b9b09c'], [1, '#93897a'])).p(blok(0, 0, b, 12), '#c9bfa9').p(blok(0, 150, b, 26), '#857c6c'); for (const u of [18, 62, 106]) { raam(u, 30, 24, 44); raam(u, 94, 24, 44); } });
  p.op(zij(r, h, 0), () => { p.p(blok(0, 0, l, h), p.lin(0, 0, l, 0, [0, '#eee9dc'], [1, STEEN])); for (let y = 20; y < 150; y += 13) p.l(`M0 ${y}H${l}`, '#aaa08c', 1.2, { o: 0.45 }); p.p(blok(0, 0, l, 12), '#f7f4ec').p(blok(0, 12, l, 4), '#aaa08c').p(blok(0, 150, l, 26), '#bdb4a2'); for (const u of [16, 58, 100, 316, 358, 400]) { raam(u, 32, 24, 42); raam(u, 94, 24, 44); } });
  vel(p, r, [[-6, -6, h], [l + 6, -6, h], [l + 6, b + 6, h], [-6, b + 6, h]], '#8b98a1'); vel(p, r, [[10, 10, h], [l - 10, 10, h], [l - 40, b / 2, h + 26], [40, b / 2, h + 26]], '#5f6f79'); vel(p, r, [[l - 10, 10, h], [l - 10, b - 10, h], [l - 40, b / 2, h + 26]], '#39434a');
  // the portico: floor, wall in shadow, columns, beam and gable
  const [a, c, d] = [140, 300, 40];
  p.op(zij(r, h, 0), () => p.p(blok(a, 10, c - a, 166), p.lin(0, 10, 0, 176, [0, '#6f6656'], [1, '#a89f8c'])).p(blok(200, 62, 40, 114, 1), '#4a2c16').l('M220 62V176', '#20120a', 2.4));
  for (const [z, u] of [[0, 34], [9, 23], [18, 12]]) { vel(p, r, [[a - u, -d - u, z], [c + u, -d - u, z], [c + u, -d - u, z + 9], [a - u, -d - u, z + 9]], tint(STEEN, -0.1 + z * 0.004)); vel(p, r, [[c + u, -d - u, z], [c + u, 0, z], [c + u, 0, z + 9], [c + u, -d - u, z + 9]], '#93897a'); vel(p, r, [[a - u, -d - u, z + 9], [c + u, -d - u, z + 9], [c + u, 0, z + 9], [a - u, 0, z + 9]], '#f3efe6'); }
  p.op(zij(r, h, -d), () => {
    for (let i = 0; i < 6; i++) { const x = a + 5 + i * 28; p.p(blok(x - 3, 143, 20, 6, 1), '#c9bfa9').p(`M${x} 143L${x + 1.6} 28H${x + 12.4}L${x + 14} 143Z`, p.lin(x, 0, x + 14, 0, [0, '#ffffff'], [0.45, '#e9e4d8'], [1, '#93897a'])).l(`M${x + 4} 30V142M${x + 7.4} 30V142M${x + 10.6} 30V142`, '#93897a', 1, { o: 0.6 }).p(blok(x - 3, 20, 20, 8, 1), '#f7f4ec'); }
    p.p(blok(a - 4, 2, c - a + 8, 19), p.lin(0, 2, 0, 21, [0, '#ffffff'], [1, '#cfc8b8'])).l(`M${a} 14H${c}`, '#aaa08c', 1.6);
    p.p(`M${a - 10} 2L${(a + c) / 2} -50L${c + 10} 2Z`, '#f7f4ec').p(`M${a + 14} -4L${(a + c) / 2} -41L${c - 14} -4Z`, '#b9b09c').e(220, -17, 9, 9, '#f3efe6').l('M180 -8C190 -16 200 -16 207 -12M260 -8C250 -16 240 -16 233 -12', '#f3efe6', 4);
  });
  vel(p, r, [[c + 10, -d, h - 2], [c + 10, 0, h - 2], [(a + c) / 2, 0, h + 50], [(a + c) / 2, -d, h + 50]], '#77858f');
});

/** The mosque: a white hall with a green dome on a drum of small windows, a slim minaret with a balcony on each side, a pointed gate. */
export const moskee = teken('moskee', (p) => {
  p.grond(240, 424, 210, 22);
  const toren = (x: number, y: number, s: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.p('M-19 0V-260H19V0Z', p.lin(-19, 0, 19, 0, [0, '#fffdf6'], [0.45, '#efe6d3'], [1, '#a3967c'])).p('M-23 0V-26H23V0Z', p.lin(-23, 0, 23, 0, [0, '#e4dac5'], [1, '#8f8268']));
    for (const v of [-80, -140, -196]) p.p(`M-5 ${v}V${v - 18}C-5 ${v - 25} -2 ${v - 28} 0 ${v - 31}C2 ${v - 28} 5 ${v - 25} 5 ${v - 18}V${v}Z`, '#39434a');
    p.p('M-20 -254C-26 -262 -32 -268 -33 -274H33C32 -268 26 -262 20 -254Z', p.lin(-33, 0, 33, 0, [0, '#fffdf6'], [1, '#93866c'])).p('M-33 -290H33V-274H-33Z', p.lin(-33, 0, 33, 0, [0, '#efe6d3'], [1, '#a3967c'])).l('M-26 -288V-276M-17 -288V-276M-8 -288V-276M2 -288V-276M12 -288V-276M22 -288V-276', '#7f7664', 2);
    p.p('M-13 -290V-322H13V-290Z', p.lin(-13, 0, 13, 0, [0, '#fffdf6'], [1, '#a3967c'])).p('M-5 -290V-306C-5 -312 5 -312 5 -306V-290Z', '#39434a').p('M-17 -320C-14 -340 -4 -354 0 -372C4 -354 14 -340 17 -320Z', p.lin(-17, 0, 17, 0, [0, '#58ad7c'], [0.5, '#2b7a4d'], [1, '#124227'])).l('M0 -372V-384', '#c9951a', 3);
  });
  toren(66, 418, 1); toren(414, 418, 1);
  p.p('M106 418V236H374V418Z', p.lin(106, 0, 374, 0, [0, '#fffaf0'], [0.6, '#efe6d3'], [1, '#bfb298'])).p('M98 236H382V222H98Z', p.lin(0, 222, 0, 236, [0, '#ffffff'], [1, '#cabda3'])); for (let x = 102; x < 380; x += 16.4) p.p(`M${x} 222V214L${x + 5} 206L${x + 10} 214V222Z`, p.lin(0, 206, 0, 222, [0, '#ffffff'], [1, '#d9cdb4']));
  p.p('M106 236H374V244H106Z', '#6b5f49', { o: 0.3 });
  p.p('M154 210V178H326V210Z', p.lin(154, 0, 326, 0, [0, '#fffaf0'], [0.5, '#efe6d3'], [1, '#a3967c'])); for (let i = 0; i < 9; i++) { const x = 162 + i * 19; p.p(`M${x - 4} 204V192C${x - 4} 186 ${x + 4} 186 ${x + 4} 192V204Z`, '#4d6a78'); }
  p.p('M148 180C138 128 190 104 222 80C232 72 238 62 240 48C242 62 248 72 258 80C290 104 342 128 332 180Z', p.rad(200, 118, 130, 110, [0, '#7cc79a'], [0.4, '#36905d'], [1, '#124227'])).l('M228 78C200 104 176 130 178 178M234 74C226 100 212 134 214 178M246 74C254 100 268 134 266 178M252 78C280 104 304 130 302 178', '#124227', 2, { o: 0.4 }).p('M170 150C172 128 188 114 202 104C190 122 184 140 184 160Z', '#ffffff', { o: 0.35 }).p('M144 178H336V186H144Z', p.lin(144, 0, 336, 0, [0, '#ffe9a8'], [1, '#a87a18']));
  p.l('M240 50V32', '#c9951a', 4).e(240, 38, 4, 4, '#e8b93a').p('M233 12C226 24 236 34 247 27C252 24 253 18 251 13C249 21 238 23 233 12Z', '#e8b93a');
  p.p('M178 418V252H302V418Z', p.lin(178, 0, 302, 0, [0, '#ffffff'], [1, '#d9cdb4'])).p('M172 252H308V242H172Z', '#fffdf6').p('M196 418V320C196 290 222 280 240 264C258 280 284 290 284 320V418Z', '#2b7a8a').p('M204 418V322C204 298 226 288 240 276C254 288 276 298 276 322V418Z', '#e9f1ee').p('M210 418V324C210 304 228 294 240 284C252 294 270 304 270 324V418Z', p.lin(210, 0, 270, 0, [0, '#a06a34'], [1, '#54290f'])).l('M240 286V418M222 330V404M258 330V404', '#3f1f0c', 2.6).e(234, 368, 3, 3, '#e8b93a').e(246, 368, 3, 3, '#e8b93a');
  for (const x of [130, 158, 322, 350]) p.p(`M${x - 13} 380V318C${x - 13} 302 ${x - 4} 296 ${x} 288C${x + 4} 296 ${x + 13} 302 ${x + 13} 318V380Z`, '#cabda3').p(`M${x - 9} 376V320C${x - 9} 306 ${x - 3} 302 ${x} 296C${x + 3} 302 ${x + 9} 306 ${x + 9} 320V376Z`, p.lin(x - 9, 0, x + 9, 0, [0, '#8fb8c9'], [1, '#2f5a72'])).l(`M${x} 298V376M${x - 9} 336H${x + 9}M${x - 9} 356H${x + 9}`, '#efe6d3', 2);
  for (const [y, u] of [[418, 0], [425, 8]]) p.p(blok(174 - u, y - 5, 132 + u * 2, 8, 1), p.lin(0, y - 5, 0, y + 3, [0, '#ffffff'], [1, '#aaa08c']));
});

/** An open skip: a steel tub with sloping ends, ribs on its long side and a rim. The load is drawn between back and front. */
function container(p: Teken, x: number, y: number, s: number, kleur: string, lading: () => void): void {
  p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.p('M-104 -92L-74 -122H122L104 -92Z', tint(kleur, -0.62)).p('M-74 -122H122V-116H-78Z', tint(kleur, 0.1)); lading();
    p.p('M104 -92L122 -122L100 -30L84 0Z', p.lin(84, 0, 122, 0, [0, tint(kleur, -0.3)], [1, tint(kleur, -0.55)]));
    p.p('M-104 -92H104L84 0H-84Z', p.lin(0, -92, 0, 0, [0, tint(kleur, 0.22)], [0.5, kleur], [1, tint(kleur, -0.34)]));
    for (const u of [-66, -22, 22, 66]) p.p(`M${u - 7} -84H${u + 7}L${u * 0.92 + 6} -6H${u * 0.92 - 6}Z`, p.lin(u - 7, 0, u + 7, 0, [0, tint(kleur, 0.4)], [0.5, tint(kleur, 0.05)], [1, tint(kleur, -0.45)]));
    p.p('M-110 -98H108V-84H-108Z', p.lin(0, -98, 0, -84, [0, tint(kleur, 0.5)], [1, tint(kleur, -0.15)])).p('M108 -98L126 -126L124 -114L107 -84Z', tint(kleur, -0.25)).l('M-94 -40L-88 -12H-60M58 -4H80L84 -22', tint(kleur, -0.5), 1.6, { o: 0.6 });
  });
}
/** The recycling yard: a green skip with branches and planks, a blue one with rubble and a chair, on concrete with a low wall; a round recycling sign on a post. */
export const milieustraat = teken('milieustraat', (p) => {
  p.v(blok(20, 40, 440, 392, 10), '#cfd8dc', () => {
    p.p('M20 40H460V260H20Z', p.lin(0, 40, 0, 260, [0, '#a9d7ef'], [1, '#e9f5fa'])).p('M20 236C70 206 96 224 130 208C170 188 214 220 262 206C310 190 352 220 396 204C424 196 446 206 460 212V270H20Z', '#6f9f62').p('M20 252H460V300H20Z', p.lin(0, 252, 0, 300, [0, '#c4ced4'], [1, '#98a5ad'])).l('M94 252V300M186 252V300M278 252V300M370 252V300', '#77858f', 2, { o: 0.7 }).p('M20 300H460V432H20Z', p.lin(0, 300, 0, 432, [0, '#aab5bc'], [1, '#d5dde1'])).l('M20 352L460 340', '#8b98a1', 1.8, { o: 0.5 });
  });
  p.p(blok(236, 126, 12, 190, 2), p.lin(236, 0, 248, 0, [0, '#dfe5e8'], [1, '#77858f'])).e(243, 98, 48, 48, '#0b4d2f').e(241, 96, 48, 48, '#ffffff').e(241, 96, 43, 43, p.lin(200, 56, 280, 136, [0, '#2fae72'], [1, '#0f7a49']));
  for (const a of [0, 120, 240]) p.g(`translate(241 98) rotate(${a})`, () => p.p('M-13 -27H8L4 -34L24 -24L15 -5L11 -13H-5L-13 0L-24 -7Z', '#ffffff'));
  p.e(134, 398, 116, 14, '#39434a', { o: 0.4 }); p.e(350, 398, 112, 14, '#39434a', { o: 0.4 });
  container(p, 136, 398, 0.94, '#3a8f4c', () => {
    for (const [a, b, c, d, k] of [[-70, -86, -44, -178, '#c08a50'], [-40, -88, 6, -162, '#dcae74'], [-20, -88, -34, -160, '#a5713e']] as [number, number, number, number, string][]) p.p(`M${a} ${b}L${c} ${d}L${c + 14} ${d + 4}L${a + 16} ${b + 2}Z`, p.lin(a, 0, a + 30, 0, [0, tint(k, 0.2)], [1, tint(k, -0.25)]));
    p.l('M40 -88C46 -120 60 -140 72 -168M54 -128C66 -132 78 -132 92 -142M50 -118C40 -132 32 -140 22 -146M64 -152C58 -164 56 -170 54 -178', '#6b4726', 6);
    for (const [u, v, a] of [[72, -168, 10], [92, -142, 60], [22, -146, -50], [54, -178, -14], [80, -152, 30], [36, -136, -80], [64, -160, 80], [84, -134, 110], [48, -168, -60]]) p.p('M0 0C-10 -8 -9 -20 0 -28C10 -20 9 -8 0 0Z', a % 20 ? '#5c9c36' : '#7cb14a', { t: `translate(${u} ${v}) rotate(${a})` });
  });
  container(p, 344, 398, 0.94, '#2c6fa8', () => {
    p.l('M34 -88L42 -172M82 -88L78 -176M42 -166H78M40 -146H79M38 -126H80', '#8a5a30', 7).l('M34 -88L42 -172M82 -88L78 -176', '#c08a50', 2.4, { t: 'translate(-1.4 0)' });
    for (const [u, v, a, k] of [[-70, -100, -14, '#b8604a'], [-40, -108, 10, '#a34f3a'], [-8, -100, -8, '#c0674e'], [-56, -118, 22, '#c0674e'], [16, -106, 16, '#a34f3a'], [-24, -122, -20, '#b8604a']] as [number, number, number, string][]) p.g(`translate(${u} ${v}) rotate(${a})`, () => p.p('M-17 -8L-11 -14H23L17 -8Z', tint(k, 0.35)).p('M17 -8L23 -14V3L17 9Z', tint(k, -0.4)).p('M-17 -8H17V9H-17Z', k));
  });
});

/** The wheelie bin: a tapering tub with a ribbed collar, the hinged lid with its bulge, the bar at the back and the wheels. */
export const kliko = teken('kliko', (p) => {
  p.grond(246, 432, 148, 18);
  const k = '#2f7d45';
  p.p('M316 122L392 104L370 388L296 418Z', p.lin(300, 0, 392, 0, [0, tint(k, -0.3)], [1, tint(k, -0.62)])).l('M334 150L320 392M362 142L346 380', tint(k, -0.7), 3, { o: 0.6 });
  p.e(362, 384, 38, 42, '#0c1012').e(356, 384, 37, 41, p.rad(344, 370, 46, 50, [0, '#4b565e'], [0.75, '#20282e'], [1, '#0c1012'])).e(354, 384, 21, 24, '#0f1417').e(353, 384, 18, 21, p.lin(336, 364, 370, 404, [0, '#e4eaed'], [1, '#7d8b94'])).e(353, 384, 6, 7, '#39434a');
  const d = 'M110 122H316L300 410C299 418 294 422 286 422H146C138 422 133 418 132 410Z';
  p.p(d, p.lin(110, 0, 316, 0, [0, tint(k, 0.3)], [0.4, k], [1, tint(k, -0.26)])); p.v(d, 'none', () => { p.p('M100 372H330V430H100Z', p.lin(0, 372, 0, 426, [0, 'rgba(8,30,16,0)'], [1, 'rgba(8,30,16,.45)'])); for (const [y, w] of [[176, 78], [200, 76]]) p.l(`M${213 - w} ${y}H${213 + w}`, tint(k, -0.4), 5).l(`M${213 - w} ${y + 4}H${213 + w}`, tint(k, 0.4), 2, { o: 0.7 }); p.l('M138 236L150 400M286 236L276 400', tint(k, -0.35), 4, { o: 0.6 }).p('M126 140L138 140L160 412H148Z', '#ffffff', { o: 0.16 }); });
  p.p('M176 254H250C258 254 260 260 258 266L250 322C248 330 244 332 236 332H190C182 332 178 330 176 322L168 266C166 260 168 254 176 254Z', tint(k, -0.16)).l('M178 257H248', tint(k, -0.5), 3);
  p.p('M100 112H322C328 112 330 116 329 121L326 134C325 139 322 141 317 141H107C102 141 99 139 98 134L95 121C94 116 96 112 100 112Z', p.lin(0, 112, 0, 141, [0, tint(k, 0.1)], [1, tint(k, -0.45)])).p('M322 112L398 96L396 118L324 140Z', tint(k, -0.55));
  p.p('M94 106C96 88 116 76 146 72C214 60 300 54 372 60C392 62 406 70 412 82L398 98L326 114H102C96 114 94 112 94 106Z', p.lin(120, 60, 330, 120, [0, tint(k, 0.5)], [0.45, tint(k, 0.1)], [1, tint(k, -0.3)])).p('M132 92C160 80 250 72 330 76C336 84 330 92 318 96H140C132 96 130 94 132 92Z', tint(k, -0.2), { o: 0.6 }).l('M106 104C112 92 130 84 156 80', '#d9f0df', 4, { o: 0.7 });
  p.l('M404 74C418 72 424 80 422 92L418 112', '#0f1417', 13).l('M404 73C417 71 423 79 421 91L417 110', '#4b565e', 7);
});

/** The reception counter: a wooden front with panels, a stone ledge, a lower worktop behind it with a screen; a brass bell. */
export const balie = teken('balie', (p) => {
  const [l, b, h] = [380, 120, 220];
  const r = kijk(l, b, 330, { hoek: 25, neer: 17, ver: 1500 }, [16, 464, 420]);
  const [gx, gy] = r(l / 2, b / 2, 0); p.grond(gx, gy + 8, 216, 44, 0.4);
  const hout = '#c08a50';
  // the screen behind the ledge, seen from its back
  kist(p, r, [196, 226], [84, 96], h - 30, h + 40, '#39434a');
  kist(p, r, [142, 284], [76, 86], h + 22, h + 106, '#4b565e');
  p.op(zij(r, h + 106, 76), () => p.p(blok(200, 30, 24, 24, 4), '#20282e').l('M152 74H188M152 68H188M238 74H274M238 68H274', '#20282e', 2));
  p.op(voor(r, h, l), () => { p.p(blok(0, 0, b, h), p.lin(0, 0, b, 0, [0, tint(hout, -0.32)], [1, tint(hout, -0.5)])).p(blok(0, h - 22, b, 22), '#20282e'); p.l('M20 40V176H100V40Z', tint(hout, -0.62), 3); });
  p.op(zij(r, h, 0), () => {
    p.p(blok(0, 0, l, h), p.lin(0, 0, l, h, [0, tint(hout, 0.24)], [1, tint(hout, -0.1)]));
    for (let i = 0; i < 4; i++) { const x = 14 + i * 91; p.p(blok(x, 22, 79, 162, 2), tint(hout, -0.4)).p(blok(x + 4, 27, 75, 157, 1), tint(hout, 0.45), { o: 0.7 }).p(blok(x + 4, 27, 71, 153, 1), p.lin(x, 0, x + 75, 0, [0, tint(hout, -0.04)], [1, tint(hout, 0.12)])).l(`M${x + 18} 34C${x + 14} 80 ${x + 24} 120 ${x + 18} 172M${x + 38} 34C${x + 46} 70 ${x + 32} 130 ${x + 40} 172M${x + 58} 34C${x + 54} 90 ${x + 64} 130 ${x + 58} 172`, tint(hout, -0.3), 1.6, { o: 0.45 }); }
    p.p(blok(0, h - 22, l, 22), '#39434a').p(blok(0, 0, l, 16), '#2a1608', { o: 0.32 });
  });
  kist(p, r, [-16, l + 14], [-26, 52], h, h + 15, '#e9edef');
  p.op(bovenop(r, h + 15), () => p.p('M10 -16C80 -6 120 -22 200 -10C260 0 320 -18 380 -8L380 -4C320 -12 260 6 200 -5C120 -16 80 0 10 -10Z', '#aab5bc', { o: 0.6 }).p('M20 30C100 40 180 22 260 34L260 38C180 28 100 45 20 34Z', '#aab5bc', { o: 0.5 }));
  const [x, y] = r(74, 8, h + 15);
  p.e(x + 4, y + 4, 40, 11, '#20282e', { o: 0.3 }).e(x, y, 36, 10, '#20282e').e(x, y - 4, 36, 10, p.lin(x - 36, 0, x + 36, 0, [0, '#77858f'], [1, '#20282e'])).p(`M${x - 31} ${y - 7}C${x - 31} ${y - 48} ${x + 31} ${y - 48} ${x + 31} ${y - 7}C${x + 16} ${y + 1} ${x - 16} ${y + 1} ${x - 31} ${y - 7}Z`, p.rad(x - 10, y - 28, 42, 36, [0, '#fff6d2'], [0.35, '#f0c24a'], [1, '#8a5f08'])).p(`M${x - 5} ${y - 38}H${x + 5}V${y - 48}H${x - 5}Z`, '#59646c').e(x, y - 49, 9, 4.4, '#39434a');
});

/** The desk: a thick wooden top, a drawer block with handles on the right, a steel leg frame on the left, a back panel. */
export const bureau = teken('bureau', (p) => {
  const [l, b, h] = [400, 190, 212];
  const r = kijk(l, b, h, { hoek: 25, neer: 19, ver: 1500 }, [16, 464, 408]);
  const [gx, gy] = r(l / 2, b / 2, 0); p.grond(gx, gy + 6, 214, 56, 0.4);
  const hout = '#c08a50';
  vel(p, r, [[16, b - 26, 70], [262, b - 26, 70], [262, b - 26, h - 18], [16, b - 26, h - 18]], tint(hout, -0.45));
  for (const y of [b - 20, 8]) kist(p, r, [12, 26], [y, y + 12], 0, h - 18, '#7d8b94');
  kist(p, r, [12, 26], [20, b - 20], 0, 12, '#7d8b94');
  const [d0, d1] = [262, 388];
  kist(p, r, [d0, d1], [12, b - 12], 10, h - 18, hout);
  p.op(voor(r, h, d1), () => p.l('M24 50C60 46 120 56 168 50M24 100C70 108 110 92 168 102M24 156C60 150 120 162 168 156', tint(hout, -0.6), 2, { o: 0.4 }));
  p.op(zij(r, h, 12), () => {
    for (const [y, k] of [[22, 46], [72, 46], [122, 76]]) { p.p(blok(d0 + 6, y, d1 - d0 - 12, k, 2), tint(hout, -0.5)).p(blok(d0 + 9, y + 3, d1 - d0 - 18, k - 6, 2), p.lin(d0, y, d1, y + k, [0, tint(hout, 0.34)], [1, tint(hout, 0.02)])).l(`M${d0 + 16} ${y + k * 0.3}C${d0 + 50} ${y + k * 0.24} ${d0 + 80} ${y + k * 0.4} ${d1 - 16} ${y + k * 0.3}`, tint(hout, -0.3), 1.4, { o: 0.5 }).p(blok(d0 + 38, y + k / 2 - 1, 50, 8, 4), '#20282e', { o: 0.4 }).p(blok(d0 + 38, y + k / 2 - 5, 50, 8, 4), p.lin(0, y + k / 2 - 5, 0, y + k / 2 + 3, [0, '#ffffff'], [0.5, '#b5c0c6'], [1, '#59646c'])); }
    p.p(blok(12, 16, 376, 12), '#2a1608', { o: 0.35 });
  });
  kist(p, r, [0, l], [0, b], h - 18, h, tint(hout, 0.06));
  p.op(bovenop(r, h), () => { p.p(blok(0, 0, l, b), p.lin(0, 0, l, b, [0, '#efc997'], [1, '#d3a066'])); for (const y of [30, 66, 104, 142, 170]) p.l(`M0 ${y}C80 ${y - 9} 150 ${y + 10} 230 ${y}C300 ${y - 8} 350 ${y + 6} ${l} ${y - 2}`, '#a5713e', 1.8, { o: 0.4 }); p.p('M150 60C190 50 230 60 240 70C220 84 180 82 150 60Z', 'none', { stroke: '#a5713e', sw: 1.6, o: 0.4 }); });
});
