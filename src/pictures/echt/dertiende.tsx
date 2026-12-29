import { AMINA, Vat } from '../vak/delen';
import { Film } from '../film';
import { r1 } from '../kit';
import { blok, teken, tint, type Teken } from './teken';

/** More things of the ninth group (26 December 2026): fasteners, paint, roots, laundry, sugar. */

const STAAL: [number, string][] = [[0, '#5b6770'], [0.22, '#f4f7f8'], [0.42, '#c0ccd2'], [0.75, '#6d7a83'], [1, '#95a2aa']];

/** A countersunk wood screw, lying at a slant: one thread that winds round the core down to the point. */
export const houtschroef = teken('houtschroef', (p) => {
  p.grond(206, 430, 120, 16, 0.4);
  p.g('rotate(28 240 240)', () => {
    const kern = (y: number) => (y < 330 ? 25 : 25 * Math.max(0, (446 - y) / 116));
    const rand = (y: number) => kern(y) + (y < 350 ? 16 : 16 * Math.max(0, (446 - y) / 96));
    p.p('M206 96L216 170V330L240 446L264 330V170L274 96Z', p.lin(212, 0, 268, 0, ...STAAL));
    for (let y = 182; y < 424; y += 25) {
      const [a, b] = [rand(y + 12), rand(y - 6)];
      const [k, l] = [kern(y + 22), kern(y + 6)];
      // The ridge comes round the front, from low on the left to high on the right
      p.p(`M${240 - a} ${y + 13}C${240 - a * 0.3} ${y + 14} ${240 + b * 0.4} ${y + 4} ${240 + b} ${y - 6}L${240 + l} ${y + 7}C${240 + l * 0.3} ${y + 14} ${240 - k * 0.4} ${y + 22} ${240 - k} ${y + 23}Z`, p.lin(240 - a, 0, 240 + b, 0, [0, '#7d8a93'], [0.28, '#ffffff'], [0.55, '#c3ced4'], [1, '#59656d']));
      p.l(`M${240 - k} ${y + 24}C${240 - k * 0.4} ${y + 23} ${240 + l * 0.3} ${y + 15} ${240 + l} ${y + 8}`, '#39434a', 2.6, { o: 0.55 });
    }
    p.p('M138 78C160 112 196 118 214 166H266C284 118 320 112 342 78Z', p.lin(150, 0, 330, 0, ...STAAL));
    p.e(240, 78, 102, 30, '#8d99a1').e(240, 74, 100, 28, p.rad(206, 62, 130, 44, [0, '#ffffff'], [0.6, '#ccd6db'], [1, '#93a1a9']));
    p.p('M188 68L204 62L240 70L276 62L292 68L258 75L292 82L276 88L240 80L204 88L188 82L222 75Z', '#2c363d').l('M204 88L240 80L276 88', '#ffffff', 2, { o: 0.7 });
  });
});

/** A big washer, a bolt with its nut behind it. */
export const sluitringen = teken('sluitringen', (p) => {
  p.grond(250, 414, 200, 24, 0.42);
  // The bolt lies behind, small
  p.g('translate(352 214) rotate(24)', () => {
    p.p('M-24 -92H24L30 -84V-54L24 -46H-24L-30 -54V-84Z', p.lin(-30, 0, 30, 0, [0, '#6d7a83'], [0.3, '#dfe6e9'], [0.34, '#aab6bd'], [0.68, '#8a97a0'], [0.7, '#59656d'], [1, '#39434a']));
    p.p('M-15 -46H15V92L10 98H-10L-15 92Z', p.lin(-15, 0, 15, 0, ...STAAL));
    for (let y = -4; y < 92; y += 8) p.l(`M-15 ${y + 4}L15 ${y}`, '#39434a', 2.4, { o: 0.65 }).l(`M-14 ${y + 7}L14 ${y + 3}`, '#ffffff', 1.4, { o: 0.6 });
  });
  // The washer, its thickness and its hole
  const ring = (dy: number) => `M58 ${292 + dy}A134 96 0 0 1 326 ${292 + dy}A134 96 0 0 1 58 ${292 + dy}ZM138 ${290 + dy}A54 37 0 0 0 246 ${290 + dy}A54 37 0 0 0 138 ${290 + dy}Z`;
  p.e(192, 312, 134, 96, '#4b565e').e(192, 304, 134, 96, '#7d8a93');
  p.e(192, 312, 56, 38, '#1c2327');
  p.p(ring(0), p.lin(70, 200, 320, 390, [0, '#ffffff'], [0.3, '#c3ced4'], [0.5, '#eef2f4'], [0.75, '#a3b0b8'], [1, '#d5dde1']));
  p.l('M138 290A54 37 0 0 1 246 290', '#59656d', 5).l('M138 290A54 37 0 0 0 246 290', '#ffffff', 3, { o: 0.9 }).l('M62 282A130 90 0 0 1 290 224', '#ffffff', 4, { o: 0.9 });
  p.l('M84 292A108 76 0 0 1 300 292A108 76 0 0 1 84 292M106 291A86 60 0 0 1 278 291A86 60 0 0 1 106 291', '#7d8a93', 1.6, { o: 0.35 });
});

/** The roots of a young plant in a cut block of soil: one main root that thins out, with side roots and hairs. */
export const wortels = teken('wortels', (p) => {
  p.grond(240, 432, 210, 18, 0.42);
  p.p('M36 176L96 136H446L392 176Z', p.lin(0, 136, 0, 176, [0, '#7cb33f'], [1, '#5f9130'])).p('M392 176L446 136V376L392 428Z', p.lin(392, 0, 446, 0, [0, '#4a2b16'], [1, '#371f0e']));
  p.v('M36 176H392V428H36Z', p.lin(0, 176, 0, 428, [0, '#5a3519'], [0.2, '#6f4524'], [1, '#4a2b16']), () => {
    for (let i = 0; i < 46; i++) { const [x, y] = [44 + ((i * 97) % 342), 204 + ((i * 61) % 218)]; p.e(x, y, 3 + (i % 4) * 1.7, 2.4 + (i % 3) * 1.3, i % 3 ? '#8a5c34' : '#3a2010', { o: 0.55 }); }
    for (const [x, y, s] of [[76, 384, 12], [336, 402, 14], [352, 238, 9], [92, 250, 8]] as const) p.e(x, y + 2, s, s * 0.7, '#2f1a0c').e(x, y, s, s * 0.7, p.rad(x - 3, y - 4, s, s, [0, '#b3a99e'], [1, '#6f665d']));
  });
  p.p(`M36 176H392V188${Array.from({ length: 20 }, (_, i) => `L${383 - i * 18} ${i % 2 ? 186 : 200}`).join('')}L36 188Z`, '#4d7a26');
  for (let x = 40; x < 372; x += 17) p.l(`M${x + 24} 164C${x + 22} 152 ${x + 28} 144 ${x + 34 - (x % 3) * 8} 134`, x % 2 ? '#8cc553' : '#4d7a26', 3);
  // The roots: filled shapes that run out to a point
  const licht = p.lin(120, 0, 330, 0, [0, '#f1ddb9'], [0.5, '#dcb986'], [1, '#b98f58']);
  const w = (d: string) => p.p(d, '#2f1a0c', { t: 'translate(3 4)', o: 0.45 }).p(d, licht);
  w('M224 168C222 220 218 262 226 304C230 340 228 380 236 420C240 380 244 340 240 304C240 262 246 220 246 168Z');
  w('M224 206C196 226 170 236 146 262C124 286 102 296 72 306C108 304 132 296 154 272C176 250 202 244 226 230Z');
  w('M244 202C276 214 300 222 322 246C340 264 352 268 374 272C350 278 332 274 312 256C292 238 268 232 244 226Z');
  w('M224 262C202 288 184 306 172 340C164 368 150 386 128 404C158 390 172 372 180 344C190 316 206 302 228 284Z');
  w('M241 258C264 280 282 296 294 326C304 354 320 370 344 384C314 378 298 360 286 332C274 306 258 296 241 280Z');
  p.l('M150 262C140 250 128 246 112 244M118 294C112 308 100 318 84 324M172 340C160 344 148 344 134 340M180 344C186 362 184 380 180 396M314 254C322 244 336 238 352 238M296 330C310 328 322 330 334 336M288 336C284 356 286 372 292 388M228 330C216 342 210 356 208 374M240 336C250 348 254 364 254 384M232 390C224 400 220 408 218 418M196 238C190 226 180 218 168 214M270 218C280 208 292 204 304 204', '#e3c596', 2.8, { o: 0.9 });
  // The plant runs on into the root
  const steel = p.lin(224, 0, 248, 0, [0, '#8cc553'], [0.5, '#4f8f34'], [1, '#2f6a24']);
  p.p('M224 178C228 140 226 96 230 56H240C242 96 244 140 246 178Z', steel);
  const blad = (t: string) => p.g(t, () => { p.p('M0 0C10 -40 54 -58 100 -44C84 -4 40 14 0 0Z', p.lin(0, -50, 60, 10, [0, '#8fd05a'], [1, '#3a7f2c'])).l('M2 -1C34 -16 62 -30 94 -42', '#c9ec9f', 2.4, { o: 0.9 }).l('M34 -16L44 -36M56 -26L70 -44M40 -18L58 -14M62 -30L78 -28', '#2f6a24', 1.6, { o: 0.5 }); });
  blad('translate(238 128) rotate(6)'); blad('translate(232 108) scale(-1 1) rotate(-4)'); blad('translate(236 62) rotate(-32) scale(.62)');
});

/** A blue steel drum on the ground: ribs that go round with it, a lid with two bungs. */
export const olievat = teken('olievat', (p) => {
  p.grond(240, 418, 160, 26, 0.45);
  const verf = p.lin(112, 0, 368, 0, [0, '#174a7a'], [0.18, '#3f8fd6'], [0.3, '#8cc4f0'], [0.42, '#3482c8'], [0.75, '#1d5c98'], [1, '#123c66']);
  const rib = (y: number) => `L372 ${y - 10}C378 ${y - 4} 378 ${y + 6} 372 ${y + 12}L368 ${y + 16}`;
  const terug = (y: number) => `L108 ${y + 12}C102 ${y + 6} 102 ${y - 4} 108 ${y - 10}L112 ${y - 14}`;
  p.v(`M112 100V100H368V166${rib(180)}V270${rib(284)}V392A128 38 0 0 1 112 392V300${terug(284)}V196${terug(180)}Z`, verf, () => {
    for (const y of [180, 284]) p.l(`M100 ${y - 2}A140 40 0 0 0 380 ${y - 2}`, '#a9d4f5', 4, { o: 0.75 }).l(`M100 ${y + 14}A140 40 0 0 0 380 ${y + 14}`, '#0f3559', 7, { o: 0.45 });
    p.l('M112 384A128 38 0 0 0 368 384', '#0f3559', 6, { o: 0.6 }).l('M150 350L156 366M286 236L300 240M196 250L190 262', '#dfe6e9', 2.4, { o: 0.45 });
  });
  p.e(240, 96, 134, 40, '#174a7a').e(240, 90, 134, 40, p.lin(106, 0, 374, 0, [0, '#2a6fae'], [0.3, '#a9d4f5'], [1, '#1d5c98'])).e(240, 93, 121, 34, '#123c66').e(240, 97, 119, 32, p.lin(130, 70, 340, 130, [0, '#5ea6e0'], [1, '#2a6fae']));
  for (const [x, y, s] of [[186, 90, 1], [296, 106, 0.66]] as const) p.e(x, y + 4, 23 * s, 9 * s, '#123c66').e(x, y, 21 * s, 8 * s, p.lin(x - 20, 0, x + 20, 0, [0, '#ffffff'], [1, '#8d99a1'])).l(`M${x - 12 * s} ${y}H${x + 12 * s}`, '#4b565e', 3.4 * s);
});

/** Sugar: a bowl with a spoon in it, two lumps beside it. */
const suikerkom = teken('suikerpot', (p) => {
  p.grond(236, 412, 210, 24, 0.42);
  p.p('M92 218C92 330 130 404 206 404C282 404 320 330 320 218Z', p.lin(92, 0, 320, 0, [0, '#a9bfcc'], [0.22, '#ffffff'], [0.6, '#e6eef2'], [1, '#93aab8'])).l('M100 262C150 280 262 280 312 262', '#3f8fd0', 7).l('M103 278C152 296 260 296 309 278', '#3f8fd0', 2.600);
  p.e(206, 218, 114, 34, '#c5d3db').e(206, 217, 105, 29, '#7f97a6');
  p.p('M103 222C120 186 160 164 206 164C250 164 292 188 309 222C290 252 122 252 103 222Z', p.lin(120, 164, 300, 246, [0, '#ffffff'], [0.6, '#f1f5f7'], [1, '#c5d3db']));
  for (let i = 0; i < 70; i++) { const a = i * 2.4; const d = Math.sqrt(i / 70); p.e(206 + 88 * d * Math.cos(a), 210 + 30 * d * Math.sin(a) - 12 * (1 - d), 1.9, 1.6, i % 2 ? '#ffffff' : '#a9bcc7'); }
  const klont = (t: string) => p.g(t, () => { p.p('M0 0L30 12V50L0 36Z', '#dfe7eb').p('M30 12L64 0V36L30 50Z', '#bccad3').p('M0 0L34 -12L64 0L30 12Z', '#ffffff', { stroke: '#c5d3db', sw: 1.6 }); for (let i = 0; i < 26; i++) p.e(4 + ((i * 17) % 56), -4 + ((i * 11) % 14), 1.2, 1, '#c5d3db'); for (let i = 0; i < 16; i++) p.e(3 + ((i * 7) % 24), 12 + ((i * 13) % 26), 1.3, 1.2, '#ffffff'); });
  klont('translate(334 356)'); klont('translate(386 376) scale(.94)');
  for (const [x, y] of [[318, 412], [330, 420], [352, 424], [372, 420], [306, 418]] as const) p.e(x, y, 2.6, 2.2, '#ffffff', { stroke: '#a9bcc7', sw: 0.8 });
});
const suikerlepel = teken('suikerlepel', (p) => {
  // The spoon stands in the sugar
  p.p('M246 200L342 58C350 46 366 54 360 68L262 208Z', p.lin(290, 120, 312, 134, [0, '#8d99a1'], [0.4, '#ffffff'], [1, '#6d7a83'])).p('M234 214C240 198 252 190 262 194C272 200 268 214 254 222Z', '#dfe6e9');
});
/** The spoon digs into the sugar. */
export const suikerpot = () => (
  <g transform="translate(6 42) scale(.62)">
    {suikerkom()}
    <Film ms={3600} draw={(t) => <g transform={`translate(${r1(-5 + 5 * Math.cos(t * Math.PI * 4))} ${r1(1.500 * Math.sin(t * Math.PI * 4))}) rotate(${r1(7 * Math.sin(t * Math.PI * 4))} 62 53)`}><g transform="translate(62 53) scale(1.7) translate(-62 -53)">{suikerlepel()}<Vat v="pincet" op={[85, 21]} as={-55} s={1.05} arm={[40, -30]} wie={AMINA} /></g></g>} />
  </g>
);

/** A piece of clothing hanging over the edge of the basket. */
const stof = (p: Teken, d: string, k: string, vouwen: string): void => {
  p.p(d, tint(k, -0.45), { t: 'translate(2 4)', o: 0.6 }).v(d, p.lin(120, 90, 360, 300, [0, tint(k, 0.35)], [0.5, k], [1, tint(k, -0.3)]), () => p.l(vouwen, tint(k, -0.4), 7, { o: 0.4 }).l(vouwen, tint(k, 0.6), 2.6, { t: 'translate(-6 -3)', o: 0.7 }));
};
/** The laundry basket: a towel, a jumper, trousers and a sock over the edge. */
export const wasmand = teken('wasmand', (p) => {
  p.grond(240, 424, 190, 24, 0.45);
  p.e(240, 224, 182, 44, '#7c8a94');
  stof(p, 'M96 226C80 170 104 122 154 124C172 92 226 92 240 124C262 150 256 206 250 240H110Z', '#f1f4f6', 'M124 214C116 180 130 150 156 138M176 220C168 180 184 142 210 120M224 226C222 196 226 160 236 136');
  stof(p, 'M218 232C208 176 236 118 288 122C330 102 380 128 384 168C396 194 390 220 380 240H232Z', '#3f7fc4', 'M250 220C246 184 262 152 290 136M306 224C300 188 316 154 344 136M352 226C352 200 360 180 372 166');
  stof(p, 'M160 236C158 198 178 168 214 166C254 158 290 176 296 204C300 222 298 232 292 242H168Z', '#d5533f', 'M190 228C188 206 200 188 218 182M238 230C236 208 244 192 262 184');
  const wand = 'M62 228H418L388 396C386 410 378 418 364 418H116C102 418 94 410 92 396Z';
  p.v(wand, p.lin(62, 0, 418, 0, [0, '#9fb3c0'], [0.2, '#eaf1f4'], [0.6, '#c3d1da'], [1, '#7b909d']), () => {
    for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const x = 92 + i * 37 + (4.5 - i) * j * 2.6; const y = 272 + j * 34; p.p(blok(x - 11, y, 23, 18, 8), '#5b7180').p(blok(x - 10, y + 5, 21, 13, 6), '#3c4f5c'); }
    p.l('M62 252H418', '#6f8492', 4, { o: 0.6 });
  });
  p.p(blok(50, 214, 380, 28, 13), p.lin(0, 214, 0, 242, [0, '#ffffff'], [0.5, '#d5e0e6'], [1, '#8fa3b0'])).p(blok(56, 224, 40, 10, 5), '#5b7180').p(blok(384, 224, 40, 10, 5), '#5b7180');
  // The towel and the sock hang over the edge
  stof(p, 'M120 210C140 202 172 202 190 210L194 336C172 344 144 342 122 334Z', '#5fae7a', 'M142 214L144 334M168 212L172 334');
  p.p('M121 306C144 314 172 314 193 308V320C172 326 144 326 121 318Z', '#f1f4f6', { o: 0.9 });
  stof(p, 'M300 208C312 202 332 202 342 208L344 268C346 282 334 290 322 300C308 312 288 304 290 292C294 280 302 278 302 262Z', '#e8b23a', 'M324 210L326 262');
  p.p('M299 214H343V226H300Z', '#b5402f').p('M301 234H343V242H301Z', '#b5402f');
});
