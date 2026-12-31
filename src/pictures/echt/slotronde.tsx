import { AMINA, Vat } from '../vak/delen';
import { kijk, voor, zij } from './ruimte';
import { vel } from './bouw';
import { metselwerk } from './steen';
import { blok, teken, tint, type Teken } from './teken';
import { Film } from '../film';
import { zacht } from '../gang';
import { r1 } from '../kit';

/** Work and home things of the last strict round (25 December 2026), in "Echt licht": a field, ice, a car lift, buckets, a tray, rings, a wreath, a hob, walls, a scrubber, a station. */

/** Ploughed land with green rows running to the horizon, trees and a farm far away. */
export const akker = teken('akker', (p) => p.v(blok(34, 50, 412, 380, 14), '#9a6b3c', () => {
  p.p('M34 50H446V190H34Z', p.lin(0, 50, 0, 190, [0, '#7fbfe6'], [1, '#eaf6fb'])).p('M34 184C90 170 140 182 200 174C270 166 330 182 446 170V200H34Z', '#7fae6a').p('M34 192H446V430H34Z', p.lin(0, 192, 0, 430, [0, '#b58a58'], [1, '#6b4322']));
  for (const [x, y, w] of [[80, 116, 80], [90, 124, 40], [330, 92, 96]]) p.e(x, y, w / 2, 9, '#ffffff', { o: 0.75 }).e(x + 14, y - 8, w / 4, 8, '#ffffff', { o: 0.75 });
  for (const [x, r] of [[70, 17], [92, 22], [118, 15], [372, 18], [396, 13]]) p.e(x, 178 - r * 0.4, r, r * 0.9, p.rad(x - 5, 168 - r * 0.6, r * 1.4, r * 1.3, [0, '#7fb35c'], [1, '#2c5a2a'])); p.p('M276 188V170L292 158L308 170V188Z', '#b4533a').p('M270 172L292 154L314 172L308 174L292 161L276 174Z', '#39434a').p(blok(288, 176, 8, 12), '#ffffff');
  for (let i = -5; i <= 5; i++) { const a = 240 + i * 9; const b = 240 + i * 92; const w = 25; p.p(`M${a} 192L${b - w - 9} 430H${b + w + 9}Z`, '#4a2c14', { o: 0.35 }); for (let k = 0; k < 13; k++) { const t = ((k + 1) / 13) ** 1.9; const x = a + (b - a) * t; const y = 194 + 240 * t; const s = 2 + 24 * t; p.p(`M${x} ${y + s * 0.3}C${x - s * 1.3} ${y} ${x - s * 1.4} ${y - s * 0.9} ${x - s} ${y - s}C${x - s * 0.5} ${y - s * 1.1} ${x - s * 0.1} ${y - s * 0.5} ${x} ${y}C${x + s * 0.1} ${y - s * 0.8} ${x + s * 0.7} ${y - s * 1.3} ${x + s} ${y - s * 0.9}C${x + s * 1.3} ${y - s * 0.4} ${x + s} ${y} ${x} ${y + s * 0.3}Z`, k % 2 ? '#4f8f35' : '#6cae45').l(`M${x} ${y}V${y - s * 1.2}`, '#2f661f', Math.max(1, s * 0.14)); } }
}));

/** Three melting blocks of clear ice with frost inside. */
const ijsje = (p: Teken, x: number, y: number, s: number, hoek: number) => {
  const r = kijk(s, s, s * 0.86, { hoek, neer: 24, ver: 1300 }, [x, x + s * 1.36, y]); const h = s * 0.86;
  vel(p, r, [[0, s, 0], [s, s, 0], [s, s, h], [0, s, h]], '#8cc9e6', 0.7);
  const kant = (w: number, d: number) => { p.p(blok(0, 0, w, h, 9), p.lin(0, 0, w, h, [0, tint('#bfe6f7', 0.5), 0.9], [0.5, tint('#7cc3e6', d), 0.82], [1, tint('#a9dbf2', d), 0.92])); for (let i = 0; i < 7; i++) p.e(w * (0.3 + ((i * 37) % 40) / 100), h * (0.3 + ((i * 53) % 45) / 100), 3 + (i % 3) * 2, 5 + (i % 4) * 3, '#ffffff', { o: 0.4 }); p.l(`M${w * 0.12} ${h * 0.8}V${h * 0.2}C${w * 0.12} ${h * 0.12} ${w * 0.2} ${h * 0.1} ${w * 0.4} ${h * 0.1}`, '#ffffff', 5, { o: 0.75 }).l(`M${w * 0.5} ${h * 0.36}L${w * 0.66} ${h * 0.6}L${w * 0.6} ${h * 0.84}`, '#ffffff', 2, { o: 0.7 }); };
  p.op(voor(r, h, s), () => kant(s, -0.25)); p.op(zij(r, h, 0), () => kant(s, 0));
  vel(p, r, [[4, 4, h], [s - 4, 4, h], [s - 4, s - 4, h], [4, s - 4, h]], '#e9f7fd', 0.95); vel(p, r, [[s * 0.2, s * 0.25, h], [s * 0.6, s * 0.2, h], [s * 0.4, s * 0.7, h]], '#ffffff', 0.8);
};
export const ijsblokken = teken('ijsblokken', (p) => {
  p.grond(240, 424, 206, 16); p.p('M34 420C60 398 120 408 180 402C260 394 330 408 420 402C462 402 462 430 420 432H70C40 432 24 430 34 420Z', p.lin(0, 400, 0, 432, [0, '#d9f1fb'], [1, '#8cc9e6']));
  ijsje(p, 60, 416, 140, 30); ijsje(p, 236, 420, 132, 38); ijsje(p, 150, 284, 122, 24); for (const [x, y] of [[214, 300], [96, 344], [390, 350]]) p.p(`M${x} ${y}C${x + 7} ${y + 12} ${x + 6} ${y + 20} ${x} ${y + 20}C${x - 6} ${y + 20} ${x - 7} ${y + 12} ${x} ${y}Z`, '#ffffff', { o: 0.8 });
});

/** The two posts of a car lift: blue box steel with a slot, a motor on top, a foot bolted to the floor; and the arms. */
export const hefpalen = teken('hefpalen', (p) => { p.grond(240, 426, 214, 14); for (const [x, m] of [[36, 1], [400, -1]]) { p.p(`M${x - 14} 424L${x - 4} 404H${x + 48}L${x + 58} 424Z`, '#77858f').p(blok(x - 14, 424, 72, 8), '#39434a'); for (const a of [2, 42]) p.e(x + a, 415, 5, 3, '#20282e'); p.p(blok(x, 70, 44, 340, 2), p.lin(x, 0, x + 44, 0, [0, '#7cc0ee'], [0.3, '#2f74b5'], [1, '#143a5c'])).p(blok(m > 0 ? x + 27 : x + 7, 84, 10, 316), '#0a1c2c').l(`M${x + 3} 74V404`, '#ffffff', 2, { o: 0.6 }).p(blok(x - 5, 58, 54, 14, 3), '#1b4a78'); p.p('M0 0H44V10L0 40Z', '#f2b632', { t: `translate(${x} 354)`, o: 0 }); } p.p(blok(30, 22, 34, 38, 6), p.lin(30, 0, 64, 0, [0, '#dfe5e8'], [1, '#59646c'])).l('M34 32H60M34 41H60M34 50H60', '#39434a', 2.4).p(blok(74, 196, 26, 40, 4), '#39434a').e(87, 208, 5, 5, '#3fa566').e(87, 224, 5, 5, '#d5392d'); });
export const hefarmen = teken('hefarmen', (p) => { for (const [x, m] of [[58, 1], [422, -1]]) { p.p(blok(x - 24, 214, 48, 62, 3), p.lin(x - 24, 0, x + 24, 0, [0, '#59646c'], [1, '#20282e'])).p(`M${x} 236L${x + 118 * m} 246V262L${x} 266Z`, p.lin(0, 236, 0, 266, [0, '#aab5bc'], [0.4, '#59646c'], [1, '#20282e'])).p(blok(x + 106 * m - 14, 230, 28, 16, 3), '#12181c'); } });

/** A paint bucket, open, with the paint in it; and its front rim with a run of paint. */
export const verfemmer = teken('verfemmer', (p) => {
  p.grond(240, 424, 150, 14); const d = 'M96 250C120 284 360 284 384 250L354 404C348 430 132 430 126 404Z';
  p.e(240, 248, 146, 36, '#59646c').p(d, p.lin(96, 0, 384, 0, [0, '#c4ced4'], [0.25, '#ffffff'], [0.6, '#c4ced4'], [1, '#6a7880'])).l('M108 306C150 334 330 334 372 306M114 334C156 360 324 360 366 334', '#77858f', 3, { o: 0.6 }).p('M170 318C200 326 280 326 310 318L304 384C280 392 200 392 176 384Z', '#ffffff').p('M170 318C200 326 280 326 310 318L308 340C280 348 200 348 172 340Z', '#2a8fd6').l('M196 364C220 368 260 368 284 364', '#98a5ad', 5);
  p.e(240, 252, 132, 28, '#39434a').e(240, 257, 128, 24, p.lin(112, 240, 368, 280, [0, '#7cc6f2'], [0.5, '#2a8fd6'], [1, '#1b5f95'])).l('M170 254C200 242 280 242 308 256C290 268 214 268 206 258', '#a9dcf7', 3, { o: 0.8 });
});
export const verfrand = teken('verfrand', (p) => p.l('M95 250C112 292 368 292 385 250', '#6a7880', 9).l('M95 247C112 288 368 288 385 247', '#eef3f4', 5).p('M296 274C312 272 326 268 338 264C340 288 336 330 328 330C320 330 322 298 314 296C306 296 308 312 302 312C296 312 296 290 296 274Z', '#2a8fd6').l('M331 276V316', '#a9dcf7', 2.4));
export const roerlat = teken('roerlat', (p) => p.p('M262 14L312 26L268 262L222 252Z', p.lin(262, 0, 312, 40, [0, '#f0cb98'], [1, '#c58f4f'])).p('M312 26L322 23L278 262H268Z', '#8a5a30').p('M262 14L312 26L322 23L274 12Z', '#f7dfb8').l('M274 30L238 214M290 40L254 226', '#a5713e', 2, { o: 0.6 }).p('M242 160C256 172 270 156 288 172L268 262L222 252Z', '#2a8fd6').l('M252 180L238 244', '#a9dcf7', 5));

/** A desk tray of smoked steel mesh: back and front, a paper goes between. */
export const bakjeAchter = teken('bakje-achter', (p) => { p.grond(236, 426, 176, 14); p.p('M84 290H392L420 340H56Z', '#143a5c').p('M84 290H392V376H84Z', p.lin(0, 290, 0, 376, [0, '#235a8c'], [1, '#0f2c44'])); });
export const bakjeVoor = teken('bakje-voor', (p) => {
  const d = 'M50 332H174C184 332 186 352 198 352H278C290 352 292 332 302 332H426L404 414C402 420 398 424 390 424H86C78 424 74 420 72 414Z';
  p.p(d, p.lin(50, 332, 426, 424, [0, '#6cb0e0'], [0.4, '#2f74b5'], [1, '#163f63'])).p('M84 290L50 332L58 360L92 306ZM392 290L426 332L418 360L384 306Z', '#1d4d78').l('M52 334H174C184 334 186 354 198 354H278C290 354 292 334 302 334H424', '#a9d6f5', 4).p(blok(180, 372, 116, 30, 3), '#ffffff').l('M194 387H282', '#59646c', 5).l('M84 291H392', '#a9d6f5', 3, { o: 0.7 });
});

/** Two gold wedding rings, the left one passing through the right one. */
const ring = (p: Teken, x: number, y: number, r: number, i: number) => p.g(`translate(${x} ${y}) rotate(${r})`, () => { p.e(0, 6, 92, 80, 'none', { stroke: '#7a5710', sw: 26 }).e(0, 0, 92, 80, 'none', { stroke: p.lin(-100, -90, 100, 90, [0, '#fff2bd'], [0.25, '#e3ae34'], [0.5, '#fbe08a'], [0.72, '#b8821c'], [1, '#f0c95a']), sw: 25 }).e(0, 3, 81, 69, 'none', { stroke: '#8a6212', sw: 3, o: 0.7 }).e(0, -2, 100, 88, 'none', { stroke: '#fff7d6', sw: 2.4, o: 0.7 }); if (i) p.p('M-14 -94L0 -112L14 -94L0 -76Z', p.lin(-14, -112, 14, -76, [0, '#ffffff'], [0.5, '#b5def2'], [1, '#6fa9c8'])).l('M-14 -94H14M-5 -94L0 -76L5 -94L0 -112Z', '#ffffff', 1.6); });
export const trouwringen = teken('trouwringen', (p) => { p.grond(240, 404, 176, 14); ring(p, 306, 302, 12, 1); ring(p, 176, 296, -12, 0); p.v('M270 196H330V300H270Z', 'none', () => ring(p, 306, 302, 12, 0)); });

/** A mourning wreath of fir and leaves on a wooden easel with white flowers and a purple ribbon; a burning candle beside it. */
export const rouwkrans = teken('rouwkrans', (p) => {
  p.grond(230, 428, 186, 12); p.l('M150 426L196 120M282 426L236 120', '#6b4018', 12).l('M152 424L198 120M280 424L234 120', '#b17f45', 7); p.e(216, 208, 122, 122, 'none', { stroke: '#183a1c', sw: 56 });
  for (let i = 0; i < 120; i++) { const a = i * 2.399; const r = 122 + (((i * 37) % 53) - 26); const [x, y] = [216 + Math.cos(a) * r, 208 + Math.sin(a) * r]; const h = (a * 180) / Math.PI + 60 + ((i * 29) % 60); p.p('M0 0C8 -10 24 -10 34 0C24 9 8 9 0 0Z', ['#2f6b33', '#3f8544', '#1f4f27', '#5c9a4c'][i % 4], { t: `translate(${x} ${y}) rotate(${h})` }); }
  for (const a of [20, 78, 142, 200, 262, 320]) { const [x, y] = [216 + Math.cos(a / 57.3) * 122, 208 + Math.sin(a / 57.3) * 122]; for (let j = 0; j < 11; j++) p.p('M0 -4C-9 -14 -8 -30 0 -32C8 -30 9 -14 0 -4Z', j % 2 ? '#ffffff' : '#e6ebed', { t: `translate(${x} ${y}) rotate(${j * 32.7 + a})` }); p.e(x, y, 8, 8, '#e3b448').e(x - 1, y - 2, 4, 4, '#fbe08a'); }
  p.p('M206 330C180 350 176 390 160 424L186 410L204 426C206 396 212 360 222 336Z', '#5b2f80').p('M222 332C236 356 238 396 244 428L262 410L286 420C272 390 262 350 238 328Z', '#7c48a8').p('M218 330C190 300 166 306 166 326C166 346 196 346 218 334C242 348 270 344 270 324C268 304 242 302 218 330Z', p.lin(166, 306, 270, 346, [0, '#a576cf'], [1, '#5b2f80'])).p(blok(208, 318, 20, 24, 8), '#4a2469');
  p.p('M376 296C388 302 412 302 424 296V416C424 426 376 426 376 416Z', p.lin(376, 0, 424, 0, [0, '#ffffff'], [0.6, '#f1ece0'], [1, '#c9c0ad'])).e(400, 296, 24, 7, '#fff9ea').l('M400 296V282', '#20282e', 3).gloed(400, 262, 46, 50, '#ffd977', 0.6).p('M400 230C416 254 414 280 400 284C386 280 384 254 400 230Z', p.lin(0, 230, 0, 284, [0, '#ffe27a'], [1, '#f08a2a'])).p('M400 256C406 266 406 278 400 282C394 278 394 266 400 256Z', '#fff9e0').e(400, 422, 40, 8, '#77858f').e(400, 419, 40, 8, '#c4ced4').p('M378 296H422V418C414 424 386 424 378 418Z', '#fffaf0', { o: 0.5 });
});

/** A gas hob: two burners with blue flames under an iron grate, three knobs on the front. */
const gasplaat = teken('gasfornuis', (p) => {
  p.grond(240, 424, 196, 14); p.p('M84 236H396L446 316H34Z', p.lin(0, 236, 0, 316, [0, '#8b98a1'], [0.5, '#dfe5e8'], [1, '#aab5bc'])).p(blok(34, 316, 412, 104, 5), p.lin(34, 316, 446, 420, [0, '#ffffff'], [0.4, '#c4ced4'], [1, '#77858f'])).l('M36 318H444', '#ffffff', 4).p(blok(34, 408, 412, 14, 4), '#39434a');
  for (const x of [152, 328]) p.e(x, 282, 78, 24, '#59646c', { o: 0.5 }).e(x, 276, 44, 14, '#12181c').e(x, 268, 44, 14, '#39434a').e(x, 264, 34, 10, '#59646c');
  for (const [x] of [[118, 0], [240, 0], [362, 0]]) p.e(x, 367, 27, 27, '#39434a', { o: 0.4 }).e(x, 363, 26, 26, p.lin(x - 26, 337, x + 26, 389, [0, '#77858f'], [1, '#12181c'])).e(x, 361, 20, 20, '#2d373e');
  p.p('M-4 -20H4V16H-4Z', '#aab5bc', { t: 'translate(118 361)' }).p('M-3 -19H3V-10H-3Z', '#ffffff', { t: 'translate(118 361)' });
});
const gasvlam = (x: number) => teken(`gasvlam${x}`, (p) => {
  for (let i = 0; i < 11; i++) { const a = Math.PI * (i / 10); const [u, v] = [x - Math.cos(a) * 46, 268 + Math.sin(a) * 13]; const s = 44 + ((i * 7) % 4) * 5; p.p(`M${u - 9} ${v}C${u - 13} ${v - s * 0.4} ${u - 3} ${v - s * 0.6} ${u + 1} ${v - s}C${u + 5} ${v - s * 0.6} ${u + 13} ${v - s * 0.4} ${u + 9} ${v}Z`, p.lin(0, v - s, 0, v, [0, '#9fdcff', 0.5], [0.4, '#3aa0ea', 0.9], [1, '#1b4fa8'])).p(`M${u - 4} ${v}C${u - 6} ${v - s * 0.25} ${u} ${v - s * 0.3} ${u + 1} ${v - s * 0.5}C${u + 2} ${v - s * 0.3} ${u + 6} ${v - s * 0.25} ${u + 4} ${v}Z`, '#d9f3ff', { o: 0.9 }); }
})();
const gasrooster = teken('gasrooster', (p) => {
  for (const x of [152, 328]) p.l(`M${x - 84} 292V224H${x + 84}V292M${x - 60} 212H${x + 60}M${x} 208V236M${x - 84} 224L${x - 60} 206M${x + 84} 224L${x + 60} 206`, '#12181c', 9).l(`M${x - 82} 221H${x + 82}`, '#77858f', 2.4);
});
const gasknop = (x: number) => teken(`gasknop${x}`, (p) => { p.p('M-4 -20H4V16H-4Z', '#aab5bc', { t: `translate(${x} 361)` }).p('M-3 -19H3V-10H-3Z', '#ff6a4a', { t: `translate(${x} 361)` }); })();
/** The knobs turn and the flames come up, first left, then right. */
export const gasfornuis = () => (
  <>
    {gasplaat()}
    <Film ms={4000} draw={(t) => (
      <>
        {[[152, 240, 0.06], [328, 362, 0.3]].map(([x, k, a]) => {
          const s = zacht(t, a + 0.12, a + 0.24) * (1 + 0.07 * Math.sin(t * 43 + x) * Math.min(1, (1 - t) * 6));
          return (
            <g key={x}>
              {s > 0.02 && <g transform={`translate(${x / 4} 69) scale(${(0.7 + 0.3 * s).toFixed(3)} ${s.toFixed(3)}) translate(${-x / 4} -69)`}>{gasvlam(x)}</g>}
              <g transform={`rotate(${r1(62 * zacht(t, a, a + 0.14))} ${k / 4} 90.250)`}>{gasknop(k)}</g>
            </g>
          );
        })}
      </>
    )} />
    {gasrooster()}
    <Film ms={4000} draw={(t) => {
      const naar = zacht(t, 0.22, 0.3);
      const weg = zacht(t, 0.5, 0.7);
      return <g transform={`translate(${r1(30.5 * naar)} ${r1(50 * weg + 40 * (1 - zacht(t, 0, 0.06)))}) rotate(${r1(62 * (zacht(t, 0.06, 0.2) - naar + zacht(t, 0.3, 0.44)))} 60 90.25)`}><Vat v="bol" op={[60, 90]} as={-90} s={0.6} arm={[8, 44]} wie={AMINA} /></g>;
    }} />
  </>
);

/** A black rubber mortar tub with two grips, full of grey mortar with a trowel's marks. */
export const mortelkuip = teken('mortelkuip', (p) => {
  p.grond(240, 410, 196, 18); p.e(240, 244, 198, 52, '#12181c').p('M42 244C60 312 420 312 438 244L394 384C386 410 94 410 86 384Z', p.lin(42, 0, 438, 0, [0, '#59646c'], [0.3, '#39434a'], [1, '#0a0d0f'])).l('M58 296C120 342 360 342 422 296M70 336C130 376 350 376 410 336', '#77858f', 3, { o: 0.5 });
  p.e(240, 248, 184, 42, '#20282e').p('M64 254C84 226 118 220 146 206C176 188 204 160 246 162C290 166 306 196 338 212C368 226 400 230 416 254C400 296 82 296 64 254Z', p.lin(120, 170, 380, 290, [0, '#d2d6d4'], [0.5, '#a6aba8'], [1, '#6e7472']));
  p.p('M246 162C290 166 306 196 338 212C368 226 400 230 416 254C410 270 370 280 330 284C346 250 300 210 246 162Z', '#4a504e', { o: 0.35 }).l('M150 232C190 214 220 218 252 236M180 252C220 240 262 246 300 262M210 192C230 182 250 184 266 194', '#5c625f', 4, { o: 0.6 }).l('M150 228C190 210 220 214 252 232M210 188C230 178 250 180 266 190', '#f0f2f1', 2.6, { o: 0.7 }); for (let i = 0; i < 40; i++) p.e(96 + ((i * 67) % 290), 226 + ((i * 23) % 50), 2, 1.6, i % 2 ? '#5c625f' : '#eef0ef', { o: 0.6 });
  p.l('M42 246C60 316 420 316 438 246', '#0a0d0f', 14).l('M42 243C60 311 420 311 438 243', '#77858f', 5); for (const x of [30, 420]) p.p(blok(x, 240, 32, 34, 8), '#2d373e').p(blok(x + 8, 250, 16, 14, 5), '#fffef8');
});

/** The end of a low brick wall in depth, its front face from x0 to x1 and y0 to y1, `d` deep. */
const muur = (p: Teken, x0: number, x1: number, y0: number, y1: number, [dx, dy]: [number, number]) => {
  p.grond((x0 + x1) / 2 + dx / 2, y1 + 4, (x1 - x0) * 0.62 + dx, 12); p.p(`M${x0} ${y0}L${x0 + dx} ${y0 + dy}H${x1 + dx}L${x1} ${y0}Z`, '#cf7a5c').p(`M${x1} ${y0}L${x1 + dx} ${y0 + dy}V${y1 + dy}L${x1} ${y1}Z`, '#6e3121'); const n = Math.round((y1 - y0) / 27); for (let i = 0; i <= n; i++) p.l(`M${x1} ${y0 + (i * (y1 - y0)) / n}l${dx} ${dy}`, '#a89a86', 4, { o: 0.7 }); for (let i = 1; i < 6; i++) p.l(`M${x0 + ((x1 - x0) * i) / 6} ${y0}l${dx} ${dy}`, '#a89a86', 3, { o: 0.6 });
  metselwerk(p, x0, y0, x1 - x0, y1 - y0, { sl: 74, sh: (y1 - y0) / n });
};
export const klosmuur = teken('klosmuur', (p) => {
  muur(p, 4, 256, 216, 414, [44, -34]); const h = '#c99a60';
  p.g('translate(108.4 90.7) scale(.58)', () => {
    p.p('M184 146L212 124H362L334 146Z', tint(h, 0.45)).p('M334 146L362 124V328L334 350Z', tint(h, -0.45)).p('M184 146H334V350H258V216H184Z', p.lin(184, 146, 334, 350, [0, tint(h, 0.2)], [1, tint(h, -0.16)])).l('M192 164C240 158 290 172 326 164M192 188C236 182 262 196 300 186M280 210C284 260 276 300 282 344M308 200C314 250 304 300 310 344', tint(h, -0.4), 2, { o: 0.5 }).p('M258 216H184V228H258Z', '#20282e', { o: 0.3 });
  for (const y of [246, 270, 294]) p.l(`M258 ${y}H334L362 ${y - 21}`, '#8f3f06', 9).l(`M258 ${y - 2}H334L362 ${y - 23}`, '#ff9a3c', 5);
  });
  p.l('M0 224H252L264 236', '#8f3f06', 8).l('M0 222H252L264 233', '#ff9a3c', 4.4);
});
export const profielmuur = teken('profielmuur', (p) => {
  muur(p, 44, 300, 222, 418, [44, -34]); p.p('M300 62L324 44H376L352 62Z', '#ffffff').p('M352 62L376 44V398L352 418Z', '#59646c').p('M300 62H352V418H300Z', p.lin(300, 0, 352, 0, [0, '#ffffff'], [0.3, '#c4ced4'], [0.7, '#eef3f4'], [1, '#98a5ad'])); for (let i = 0; i < 14; i++) p.l(`M300 ${92 + i * 24.5}h${i % 2 ? 14 : 26}`, '#20282e', 3.4);
  p.l('M30 196H300V206H354', '#8f3f06', 7).l('M30 194H300V204H354', '#ff9a3c', 4).p('M292 184H308V212H292Z', '#c9372c').p('M30 178H52V214H30Z', p.lin(30, 0, 52, 0, [0, '#e4bd88'], [1, '#8a5a30']));
});

/** A walk-behind floor scrubber: tank, battery hood, brush deck, squeegee, and a T-handle with its display. */
export const schrobber = teken('schrobber', (p) => {
  p.p('M126 226C104 190 84 150 66 112L84 104C104 144 126 184 148 214Z', p.lin(66, 0, 148, 0, [0, '#59646c'], [1, '#12181c'])).p('M40 72H118C126 72 130 78 128 86L122 116H44C36 114 30 80 40 72Z', p.lin(0, 72, 0, 116, [0, '#59646c'], [1, '#12181c'])).p(blok(60, 80, 44, 20, 3), '#c8ec9a').l('M44 108L16 122', '#12181c', 14).l('M42 105L18 117', '#59646c', 4).e(114, 92, 5, 5, '#d5392d');
  p.p('M120 214H366C390 214 402 226 406 248L416 344H108V230C108 220 112 214 120 214Z', p.lin(108, 214, 416, 344, [0, '#ffe07a'], [0.4, '#f2b632'], [1, '#b87a0c'])).p('M112 212C112 184 126 170 150 170H336C366 170 382 184 388 212L390 230H112Z', p.lin(0, 170, 0, 230, [0, '#77858f'], [0.4, '#39434a'], [1, '#12181c'])).l('M130 184C140 178 150 177 166 177H330', '#dfe5e8', 4, { o: 0.6 }).l('M122 250V330', '#fff6d0', 6, { o: 0.7 }).p('M340 240L396 240L404 330H350Z', '#8a5a08', { o: 0.25 });
  p.p(blok(150, 252, 150, 50, 6), '#20282e').l('M166 268H246M166 284H222', '#ffffff', 6).e(274, 277, 12, 12, '#2a8fd6').p('M108 334H416V352H108Z', '#20282e').l('M320 196C356 200 372 250 368 344', '#12181c', 8).l('M318 194C354 198 370 248 366 344', '#59646c', 2.6);
  p.p('M236 352H424L432 388H228Z', p.lin(0, 352, 0, 388, [0, '#59646c'], [1, '#12181c'])).p('M242 388H420L426 414C400 422 260 422 236 414Z', p.lin(0, 388, 0, 418, [0, '#2a8fd6'], [1, '#144066'])); let b = ''; for (let i = 0; i < 24; i++) b += `M${246 + i * 7.6} 392l${(i - 12) * 0.5} 24`; p.l(b, '#a9dcf7', 1.8, { o: 0.7 });
  p.e(168, 374, 44, 44, '#0a0d0f').e(168, 374, 30, 30, p.lin(138, 344, 198, 404, [0, '#dfe5e8'], [1, '#59646c'])).e(168, 374, 9, 9, '#20282e').l('M104 372L70 398', '#39434a', 10).p('M36 398H112C120 398 120 416 112 416H36C28 416 28 398 36 398Z', '#12181c').p('M34 412H114V420H34Z', '#d5392d');
});

/** An old brick station with a round window clock (the clock is drawn over it), a slate roof, tall windows, a canopy and the blue train sign. */
export const stationshal = teken('stationshal', (p) => {
  p.grond(240, 426, 214, 14); const raam = (x: number, y: number, w: number, h: number) => p.p(`M${x - 6} ${y + h + 6}V${y}C${x - 6} ${y - w * 0.8} ${x + w + 6} ${y - w * 0.8} ${x + w + 6} ${y}V${y + h + 6}Z`, '#f1e6cf').p(`M${x} ${y + h}V${y}C${x} ${y - w * 0.62} ${x + w} ${y - w * 0.62} ${x + w} ${y}V${y + h}Z`, p.lin(x, y, x + w, y + h, [0, '#e4f4fb'], [1, '#5d93b0'])).l(`M${x + w / 2} ${y - w * 0.44}V${y + h}M${x} ${y + h * 0.4}H${x + w}`, '#ffffff', 4);
  for (const x of [22, 320]) { metselwerk(p, x, 240, 138, 180, { sl: 34, sh: 13, voeg: 2.4 }); p.p(`M${x - 8} 240L${x + 14} 196H${x + 124}L${x + 146} 240Z`, p.lin(0, 196, 0, 240, [0, '#77858f'], [1, '#2d373e'])).p(blok(x - 10, 236, 158, 10, 2), '#f1e6cf').p(blok(x, 404, 138, 16), '#98a5ad'); raam(x + 24, 290, 34, 70); raam(x + 82, 290, 34, 70); }
  metselwerk(p, 146, 130, 188, 290, { sl: 34, sh: 13, voeg: 2.4, kap: 'M146 420V152L240 66L334 152V420Z' }); p.p('M128 164L240 58L352 164L338 176L240 84L142 176Z', p.lin(0, 58, 0, 176, [0, '#8b98a1'], [1, '#2d373e'])).l('M142 178L240 86L338 178', '#f1e6cf', 6).p(blok(146, 404, 188, 16), '#98a5ad').p(blok(232, 34, 16, 30), '#59646c');
  p.p('M172 420V300C172 252 308 252 308 300V420Z', '#f1e6cf').p('M182 420V302C182 266 298 266 298 302V420Z', '#1b2126').p('M188 330V302C188 274 292 274 292 302V330Z', '#ffe6a8').p(blok(190, 336, 48, 80, 2), p.lin(190, 336, 238, 416, [0, '#bfe0ee'], [1, '#4a7d98'])).p(blok(242, 336, 48, 80, 2), p.lin(242, 336, 290, 416, [0, '#a9d0e2'], [1, '#3a6a84'])).l('M232 366V390M248 366V390', '#f2c14a', 4); p.p('M158 330H322L336 346H144Z', '#59646c').p('M144 346H336V354H144Z', '#dfe5e8');
  p.p(blok(168, 420, 144, 8), '#77858f');
});
export const treinbord = teken('treinbord', (p) => p.p(blok(46, 92, 96, 96, 14), '#12334f', { t: 'translate(3 5)' }).p(blok(46, 92, 96, 96, 14), p.lin(46, 92, 142, 188, [0, '#5aa9e0'], [1, '#1f5f95'])).p('M70 160V126C70 112 78 106 88 106H100C110 106 118 112 118 126V160C118 166 114 168 110 168H78C74 168 70 166 70 160Z', '#ffffff').p(blok(78, 118, 32, 20, 4), '#1f5f95').e(82, 153, 5, 5, '#1f5f95').e(106, 153, 5, 5, '#1f5f95').l('M80 170L74 180M108 170L114 180', '#ffffff', 5));
