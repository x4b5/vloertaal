import { kijk, voor, zij, type Plek } from './ruimte';
import { blok, teken, tint, type Stop, type Teken } from './teken';

/** Things of the fifteenth group of the weaker pictures (26 December 2026). */

const STAAL: Stop[] = [[0, '#7b8a93'], [0.3, '#f6f8f9'], [0.65, '#aab6bc'], [1, '#59656c']];
const vier = (...q: [number, number][]) => `M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
/** A closed box standing in the room at (x, y, z): the near side, the front (right) and the top. */
function kist(p: Teken, r: Plek, [x, y, z]: number[], [l, b, h]: number[], hex: string): void {
  p.p(vier(r(x, y, z), r(x + l, y, z), r(x + l, y, z + h), r(x, y, z + h)), tint(hex, 0.06));
  p.p(vier(r(x + l, y, z), r(x + l, y + b, z), r(x + l, y + b, z + h), r(x + l, y, z + h)), tint(hex, -0.3));
  p.p(vier(r(x, y, z + h), r(x + l, y, z + h), r(x + l, y + b, z + h), r(x, y + b, z + h)), tint(hex, 0.36));
}

/** A crossing of paths with a signpost that points every way: which one is it? Without words. */
export const kruispunt = teken('kruispunt', (p) => {
  p.v('M28 16H452Q466 16 466 30V446Q466 460 452 460H28Q14 460 14 446V30Q14 16 28 16Z', p.lin(0, 16, 0, 260, [0, '#9cc9e6'], [1, '#eaf5fa']), () => {
    p.gloed(90, 172, 66, 14, '#ffffff', 0.9);
    p.p('M10 236C60 200 120 216 170 206S280 186 330 204S430 192 470 214V280H10Z', '#7fa88c').p('M10 254C90 226 190 240 260 236S400 230 470 246V470H10Z', p.lin(0, 230, 0, 460, [0, '#a4c97a'], [1, '#5f9440']));
    const pad = (d: string, rand: string) => p.p(d, p.lin(0, 240, 0, 460, [0, '#d9c8a2'], [1, '#c0a472'])).l(rand, '#8f7a4c', 2.4, { o: 0.6 });
    pad('M10 300C90 288 150 300 214 324L282 324C340 296 400 290 470 296V326C410 322 366 336 330 360C350 392 366 430 372 470H118C130 430 146 392 160 360C116 338 70 332 10 336Z', 'M10 336C70 332 116 338 160 360C146 392 130 430 118 470M470 326C410 322 366 336 330 360C350 392 366 430 372 470M10 300C90 288 150 300 214 324');
    pad('M226 328C226 296 216 262 232 238H248C244 264 262 296 276 328Z', 'M226 328C226 296 216 262 232 238M276 328C262 296 244 264 248 238');
    for (const [x, y, s] of [[52, 246, 1], [96, 238, 0.8], [352, 236, 0.8], [404, 242, 1], [446, 238, 0.8]]) p.p(blok(x - 3 * s, y - 12 * s, 6 * s, 20 * s), '#5f4636').e(x, y - 34 * s, 22 * s, 28 * s, p.rad(x - 8 * s, y - 46 * s, 34 * s, 40 * s, [0, '#8cc06a'], [1, '#2f6b34']));
    for (let i = 0; i < 34; i++) { const x = 20 + ((i * 113) % 436); const y = 372 + ((i * 47) % 82); if (x > 104 && x < 384) continue; p.l(`M${x} ${y}l-3 -11M${x + 3} ${y}l2 -13M${x + 6} ${y}l6 -9`, '#3f7a34', 2, { o: 0.7 }); }
  });
  // The signpost on the corner
  p.e(376, 356, 34, 7, '#000000', { o: 0.25 }).p(blok(365, 72, 16, 284, 3), p.lin(365, 0, 381, 0, [0, '#a87848'], [0.35, '#d9ab74'], [1, '#6b4423'])).p('M362 74L373 60L384 74Z', '#7d5228');
  const bord = (d: string, dik: string, k: string) => p.p(dik, tint(k, -0.5)).p(d, p.lin(0, 80, 0, 260, [0, tint(k, 0.2)], [1, tint(k, -0.1)]));
  bord('M292 92L268 113L292 134L424 126V96Z', 'M268 113L292 134L424 126V132L292 141Z', '#f3f6f8'); bord('M330 146L436 140L462 160L436 180L330 178Z', 'M330 178L436 180L462 160V166L436 187L330 184Z', '#f3f6f8'); bord('M306 196L284 214L306 234L416 226V194Z', 'M284 214L306 234L416 226V232L306 241Z', '#f3f6f8');
  p.l('M306 113H396M352 160H424M320 214H392', '#8b98a1', 7, { cap: 'butt', dash: '26 7 14 7' }); for (const y of [110, 160, 212]) p.e(373, y, 3.4, 3.4, '#4d5a62');
});

/** The electricity meter of a house: the turning disc behind glass, the counter, use low and high beside it. */
export const stroommeter = teken('stroommeter', (p) => {
  const r = kijk(270, 100, 350, { hoek: 24, neer: 7, ver: 1500 }, [34, 356, 440]);
  p.p('M30 40H452V452H30Z', p.lin(30, 40, 452, 452, [0, '#e9e2d3'], [1, '#c9bfa9']));
  p.p(vier(r(20, 100, 0), r(300, 100, 0), r(300, 100, 345), r(20, 100, 345)), '#4b4030', { o: 0.3, t: 'translate(10 12)' });
  kist(p, r, [0, 0, 0], [270, 100, 350], '#dfe5e8');
  p.op(voor(r, 350, 270), () => { for (let y = 30; y < 330; y += 16) p.p(blok(24, y, 52, 6, 3), '#6f7d86', { o: 0.55 }); });
  p.op(zij(r, 350), () => {
    p.p(blok(12, 12, 246, 252, 10), '#59656c').p(blok(18, 18, 234, 240, 8), '#f6f3ea');
    // The counter
    p.p(blok(34, 38, 202, 54, 5), '#14191c'); for (let i = 0; i < 6; i++) p.p(blok(41 + i * 32, 45, 28, 40, 2), i === 5 ? '#c92f24' : '#f4f7f8');
    for (const [i, c] of [...'084275'].entries()) p.text(55 + i * 32, 76, 32, c, i === 5 ? '#ffffff' : '#14191c');
    // The disc behind its slot
    p.p(blok(46, 112, 178, 46, 4), '#2b3338').e(135, 136, 84, 13, '#59656c').e(135, 133, 84, 13, '#d9e0e4').e(135, 133, 16, 3, '#8b98a1').p('M176 124L196 127L188 143L170 145Z', '#c92f24');
    p.p('M60 214L78 178L72 202H88L66 240L72 214Z', '#f2b632').l('M112 200H216M112 218H190M112 236H204', '#9aa7ae', 6);
    p.p('M24 24H110L40 252H24Z', '#ffffff', { o: 0.2 });
    p.p(blok(0, 276, 270, 74), '#59656c').p(blok(0, 276, 270, 5), '#aab6bc'); for (const x of [40, 104, 166, 230]) p.e(x, 314, 13, 13, '#c3cdd2').l(`M${x - 8} 310L${x + 8} 318`, '#2b3338', 3.4);
  });
  // The cables out of the bottom
  for (const [x, k] of [[96, '#2b3338'], [142, '#2f78ae'], [186, '#8a4f26']] as const) p.l(`M${x} 424V470`, tint(k, -0.3), 14, { cap: 'butt' }).l(`M${x - 3} 428V470`, tint(k, 0.4), 3, { cap: 'butt', o: 0.8 });
});

/** The strip of tape with a numbered lead seal that shows whether a box has been opened. */
export const verzegeldeDoos = teken('verzegelde-doos', (p) => {
  const r = kijk(330, 220, 240, { hoek: 32, neer: 20, ver: 1500 }, [22, 458, 430]);
  p.grond(246, 424, 218, 20, 0.45); kist(p, r, [0, 0, 0], [330, 220, 240], '#cf9a5c');
  p.op(voor(r, 240, 330), () => p.p(blok(0, 0, 220, 240), '#7a4f26', { o: 0.12 }).p(blok(26, 160, 70, 50, 2), '#f4ead6', { o: 0.75 }).l('M36 176H84M36 190H70', '#7a6446', 5));
  p.op((x, y) => r(x, y, 240), () => p.l('M0 110H330', '#8a5a2c', 3).p(blok(134, 0, 62, 220), '#cf3226').p(blok(134, 0, 7, 220), '#f08a7c', { o: 0.7 }));
  p.op(zij(r, 240), () => {
    p.p(blok(134, 0, 62, 130), '#c92f24').p(blok(134, 0, 7, 130), '#ef7a6b', { o: 0.7 });
    // The tamper pattern: it tears here
    for (const y of [12, 104]) for (let i = 0; i < 4; i++) p.p(`M${138 + i * 15} ${y}L${146 + i * 15} ${y + 12}L${138 + i * 15} ${y + 12}Z`, '#ffffff', { o: 0.75 });
    p.p('M134 130L142 122L150 130L158 122L166 130L174 122L182 130L190 122L196 130V124H134Z', '#c92f24');
    p.p(blok(140, 32, 50, 62, 4), '#ffffff').p('M165 38L182 44V58C182 72 175 80 165 85C155 80 148 72 148 58V44Z', '#2f78ae').l('M156 60L163 68L175 52', '#ffffff', 6);
    p.p(blok(22, 176, 84, 42, 2), '#fbf6ea').l('M32 190H92M32 203H74', '#8b98a1', 5);
  });
});

/** A round hard tag, as shops pin it on clothes. */
export const beveiligingsknop = teken('beveiligingsknop', (p) => {
  p.e(300, 350, 45, 46, '#000000', { o: 0.3 }).e(296, 344, 45, 46, '#77858f').e(291, 338, 45, 46, p.lin(256, 300, 326, 380, [0, '#ffffff'], [0.6, '#dfe5e8'], [1, '#aab6bc'])).e(291, 338, 34, 35, 'none', { stroke: '#b1bec5', sw: 2.4 }).e(291, 338, 14, 14, p.rad(286, 332, 18, 18, [0, '#ffffff'], [1, '#77858f'])).e(291, 338, 5, 5, '#59656c');
  p.l('M356 306C372 326 372 352 356 372M378 290C402 320 402 358 378 388', '#d8352a', 11);
});

/** A bathroom mixer tap with one lever, standing behind the basin. */
export const mengkraan = (p: Teken): void => {
  p.e(226, 104, 34, 11, '#6b777f').e(226, 100, 32, 10, p.lin(194, 0, 258, 0, ...STAAL));
  p.p('M206 100V44C206 30 246 30 246 44V100C240 106 212 106 206 100Z', p.lin(206, 0, 246, 0, ...STAAL));
  p.p('M236 54C262 50 288 60 298 82L300 106H278L276 92C270 82 256 78 238 80Z', p.lin(0, 50, 0, 106, [0, '#f6f8f9'], [0.5, '#aab6bc'], [1, '#59656c'])).e(289, 106, 11, 4, '#39434b');
  p.p('M208 40C208 26 244 26 244 40L240 46H212Z', p.lin(206, 0, 246, 0, ...STAAL)).p('M214 32C206 20 188 10 168 8C160 8 160 18 168 20C184 24 196 32 204 42Z', p.lin(166, 6, 206, 42, [0, '#ffffff'], [1, '#7b8a93']));
};
