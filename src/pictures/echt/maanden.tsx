import { blok, teken, tint, type Teken } from './teken';

/** The pictures on the twelve months' calendar, and the land behind the parts of the day, in "Echt licht". */

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;
type Kleur = [number, string, number?];

const [X0, X1, Y0, Y1] = [68, 412, 104, 356];
/** The calendar sheet with its picture (68 to 412 by 104 to 356) and, below, the twelve months in small with `n` marked. */
const maand = (id: string, n: number, plaat: (p: Teken) => void) => teken(`maand-${id}`, (p) => {
  p.p(blok(48, 52, 384, 392, 4), '#9aa5ab').p(blok(48, 48, 384, 392, 4), p.lin(48, 48, 432, 440, [0, '#ffffff'], [1, '#eceae4']));
  p.p('M48 92V52Q48 48 52 48H428Q432 48 432 52V92Z', p.lin(0, 48, 0, 92, [0, '#e0523f'], [1, '#b5301f'])).p('M168 66H312V76H168Z', '#ffffff', { o: 0.9 });
  p.v(blok(X0, Y0, X1 - X0, Y1 - Y0), '#ffffff', () => plaat(p));
  p.l(`M${X0} ${Y0}H${X1}V${Y1}H${X0}Z`, '#6b7780', 1.6, { o: 0.5 });
  for (let i = 0; i < 12; i++) { const x = 68 + i * 29; const nu = i === n - 1; p.p(blok(x, nu ? 374 : 382, 25, nu ? 48 : 34, 3), nu ? '#cf3b2a' : '#dfe3e4').p(blok(x, nu ? 374 : 382, 25, 8, 2), nu ? '#8f1f12' : '#aab3b8'); if (!nu) p.p(`M${x + 4} 397h17v3h-17zM${x + 4} 404h17v3h-17z`, '#aab3b8'); else p.p(`M${x + 5} 392h15v4h-15zM${x + 5} 402h15v4h-15z`, '#ffffff'); }
  for (let i = 0; i < 9; i++) { const x = 74 + i * 41.5; p.e(x, 60, 5, 5, '#6b140a').l(`M${x} 60V40C${x} 30 ${x + 9} 30 ${x + 9} 42`, '#39434a', 5).l(`M${x - 1} 58V41C${x - 1} 34 ${x + 6} 32 ${x + 8} 40`, '#c9d2d7', 1.8); }
});

const lucht = (p: Teken, ...k: Kleur[]) => p.p(blok(X0, Y0, X1 - X0, Y1 - Y0), p.lin(0, Y0, 0, Y1, ...k));
const wolk = (p: Teken, x: number, y: number, s: number, k = '#ffffff', o = 0.9) => { for (const [a, b, r] of [[-34, 6, 20], [-12, -6, 26], [16, -2, 23], [38, 8, 17]]) p.gloed(x + a * s, y + b * s, r * s * 1.25, r * s, k, o); };
/** Far trees along a line: soft round tops. */
const bosrand = (p: Teken, y: number, h: number, k: string, x0 = X0, x1 = X1) => { for (let x = x0 - 10, i = 0; x < x1 + 14; x += 13, i++) p.e(x, y - h * 0.5 - los(i, h * 0.35), 13, h * 0.6 + los(i + 4, h * 0.3), i % 3 ? k : tint(k, 0.12)); p.p(blok(x0, y - h * 0.4, x1 - x0, h * 0.4 + 2), k); };
const gras = (p: Teken, y: number, y1: number, k: readonly string[], n = 90, x0 = X0, x1 = X1) => { for (let i = 0; i < n; i++) { const x = x0 + los(i, x1 - x0); const t = y + ((y1 - y) * i) / n; const h = 5 + ((t - y) / (y1 - y)) * 16; p.l(`M${x} ${t}q${los(i, 6) - 3} ${-h * 0.6} ${los(i + 9, 10) - 5} ${-h}`, k[i % k.length], 1.6 + h * 0.06); } };
const stam = (p: Teken, x: number, y: number, h: number, b: number, k = '#6b4a30') => {
  p.p(`M${x - b} ${y}C${x - b * 0.5} ${y - h * 0.3} ${x - b * 0.5} ${y - h * 0.6} ${x - b * 0.5} ${y - h}H${x + b * 0.5}C${x + b * 0.5} ${y - h * 0.6} ${x + b * 0.5} ${y - h * 0.3} ${x + b * 1.1} ${y}Z`, p.lin(x - b, 0, x + b, 0, [0, tint(k, -0.3)], [0.4, tint(k, 0.3)], [1, tint(k, -0.45)]));
  for (const [q, dx, dy] of [[0.62, -1.9, -0.36], [0.7, 1.9, -0.34], [0.9, -1.1, -0.4], [0.9, 1.2, -0.42]]) p.l(`M${x} ${y - h * q}Q${x + dx * b * 1.4} ${y - h * (q + 0.1)} ${x + dx * h * 0.24} ${y - h * q + dy * h}`, tint(k, -0.2), b * 0.55);
};
/** Leaves or blossom in a round crown. */
const kroon = (p: Teken, x: number, y: number, rx: number, ry: number, k: readonly string[], n: number, m = 7) => {
  for (let i = 0; i < n; i++) { const a = los(i, 6.283); const d = Math.sqrt(los(i + 77, 1)); const [u, v] = [x + Math.cos(a) * d * rx, y + Math.sin(a) * d * ry]; const diep = (u - x) / rx + (v - y) / ry; p.e(u, v, m + los(i, 3), m * 0.62, k[Math.max(0, Math.min(k.length - 1, Math.floor((diep + 1.1 + los(i + 5, 0.7)) * k.length * 0.36)))], { t: `rotate(${los(i, 180)} ${u.toFixed(1)} ${v.toFixed(1)})` }); }
};

export const januari = maand('jan', 1, (p) => {
  lucht(p, [0, '#8fb4cf'], [0.6, '#d8e6ee'], [1, '#f4f8fa']); bosrand(p, 252, 40, '#8ba3b3');
  p.p('M68 256C150 240 260 262 412 246V356H68Z', p.lin(0, 246, 0, 356, [0, '#ffffff'], [1, '#c9dce8']));
  for (const [x, h] of [[104, 92], [372, 78]]) { p.p(`M${x - 4} 262h8v16h-8z`, '#4a3423'); for (let i = 0; i < 4; i++) { const w = h * (0.18 + i * 0.09); const y = 268 - h + i * h * 0.24; p.p(`M${x} ${y - 6}L${x + w} ${y + h * 0.28}Q${x} ${y + h * 0.22} ${x - w} ${y + h * 0.28}Z`, i % 2 ? '#2f5a44' : '#26503b').p(`M${x} ${y - 6}L${x + w * 0.7} ${y + h * 0.17}Q${x + w * 0.2} ${y + h * 0.1} ${x} ${y + h * 0.15}Q${x - w * 0.3} ${y + h * 0.08} ${x - w * 0.7} ${y + h * 0.17}Z`, '#ffffff', { o: 0.92 }); } }
  p.gloed(262, 336, 74, 12, '#5f86a0', 0.6);
  const bal = (y: number, r: number) => p.e(240, y, r, r * 0.95, p.rad(240 - r * 0.35, y - r * 0.4, r * 1.6, r * 1.6, [0, '#ffffff'], [0.55, '#f1f6f9'], [1, '#9dbacd']));
  bal(300, 44); bal(236, 31); bal(188, 22);
  p.l('M212 232C190 222 184 208 172 202M180 208L172 212M268 232C290 220 296 208 310 204M300 210L308 214', '#5a3f28', 4);
  p.p('M216 206C228 214 252 214 264 206L266 217C252 225 228 225 214 217ZM248 216L262 214L266 252L252 254Z', p.lin(214, 206, 266, 254, [0, '#e8604c'], [1, '#a02a1c'])).l('M254 250V258M260 250L261 257', '#a02a1c', 2.6);
  p.e(231, 184, 3, 3.4, '#1a1f22').e(249, 184, 3, 3.4, '#1a1f22').p('M239 189L266 196L239 197Z', p.lin(239, 189, 239, 197, [0, '#ffa94d'], [1, '#c95d12'])).e(240, 230, 3, 3, '#1a1f22').e(240, 244, 3, 3, '#1a1f22');
  p.e(240, 170, 30, 6, '#1a1f22').p('M221 168L223 134H257L259 168C250 172 230 172 221 168Z', p.lin(221, 0, 259, 0, [0, '#2b343a'], [0.35, '#5f6b73'], [1, '#12171a'])).p('M221.6 158H258.4L259 167C250 171 230 171 221 167Z', '#a02a1c').e(240, 134, 17, 4, '#3f4a52');
  for (let i = 0; i < 46; i++) p.e(70 + los(i, 340), 106 + los(i + 40, 210), 1.4 + los(i + 7, 2.2), 1.4 + los(i + 7, 2.2), '#ffffff', { o: 0.95 });
});
export const februari = maand('feb', 2, (p) => {
  lucht(p, [0, '#a9c8dc'], [0.5, '#f3e7d8'], [1, '#ffffff']); bosrand(p, 196, 30, '#8a9a9a');
  // A mill in the distance
  p.p('M340 194L346 150H362L368 194Z', '#6b5a4c').p('M344 150Q354 138 364 150Z', '#4a3c30').l('M354 150L334 120M354 150L382 132M354 150L374 180M354 150L326 168', '#4a3c30', 3);
  p.p('M68 192H412V356H68Z', p.lin(0, 192, 0, 356, [0, '#dcebf2'], [0.5, '#a9cadb'], [1, '#6f9db8']));
  p.l('M80 222C160 212 240 232 330 216M96 262C190 246 290 272 400 250M74 330C150 318 250 344 410 322M150 206L250 214M260 292L380 300', '#ffffff', 2.4, { o: 0.75 });
  p.gloed(244, 322, 130, 12, '#2b5a78', 0.6);
  // The skate: a leather boot on a steel blade
  p.p('M140 318C140 312 150 312 156 314H336C350 314 356 304 358 294L364 296C364 314 354 326 338 326H150C144 326 140 324 140 318Z', p.lin(0, 296, 0, 326, [0, '#59656d'], [0.5, '#ffffff'], [1, '#7f8c95']));
  p.p('M164 292H200L196 316H172ZM280 294H312L306 316H288Z', p.lin(0, 292, 0, 316, [0, '#4b565e'], [1, '#b7c2c9']));
  p.p('M152 278H338C344 278 346 296 336 296H156C148 296 146 280 152 278Z', p.lin(0, 278, 0, 296, [0, '#5c3a22'], [1, '#2b180c']));
  const l = 'M164 144C186 136 214 138 226 146L228 206C240 226 266 236 296 244C326 252 344 262 342 282H156C148 260 160 236 160 206C160 184 156 160 164 144Z';
  p.p(l, p.lin(150, 150, 330, 290, [0, '#8a4a26'], [0.3, '#c47a45'], [0.6, '#96522c'], [1, '#54290f'])).p('M160 246C160 226 172 220 186 226C206 236 204 262 200 282H156C152 270 158 258 160 246Z', '#4a230d', { o: 0.45 }).l('M168 150C186 144 210 146 222 152', '#e8b48a', 4, { o: 0.7 }).p('M214 146L228 146L230 206C240 224 260 234 276 238L266 248C240 240 220 226 214 208Z', '#6b3416');
  for (let i = 0; i < 6; i++) { const [x, y] = i < 4 ? [218 + i * 1.6, 160 + i * 14] : [236 + (i - 4) * 18, 222 + (i - 4) * 12]; p.l(`M${x - 6} ${y + 3}L${x + 13} ${y - 4}`, '#fff3dc', 4); }
  p.l('M222 156C210 140 196 146 208 156M222 156C240 136 248 150 232 156', '#fff3dc', 3.4);
});
export const maart = maand('mrt', 3, (p) => {
  lucht(p, [0, '#a5cbe2'], [0.7, '#eaf4f6'], [1, '#ffffff']); wolk(p, 140, 142, 1.1); bosrand(p, 220, 26, '#9aa98a');
  p.p('M68 216H412V356H68Z', p.lin(0, 216, 0, 356, [0, '#a3bd6c'], [1, '#4f7a30'])); gras(p, 224, 356, ['#6f9a42', '#8fb55a', '#3f6a26'], 150);
  for (const [x, y, w] of [[110, 330, 56], [356, 248, 52], [370, 346, 60]]) p.e(x, y + 4, w, 12, '#5f86a0', { o: 0.5 }).e(x, y, w, 11, '#ffffff').e(x + 6, y + 3, w * 0.8, 7, '#dfeaf0');
  const krokus = (x: number, y: number, s: number, k: readonly [string, string, string], open: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
    for (const a of [-34, -18, 16, 30]) p.l(`M0 4Q${a * 0.3} -30 ${a * 1.2} ${-58 + Math.abs(a) * 0.3}`, '#2f5a22', 5).l(`M0 4Q${a * 0.3} -30 ${a * 1.2} ${-58 + Math.abs(a) * 0.3}`, '#dfeccb', 1.2);
    p.p('M-3 4L-4 -44H4L3 4Z', '#efe8f4');
    for (const a of [-open, open]) p.g(`translate(0 -40) rotate(${a})`, () => p.p('M0 4C-20 -14 -18 -46 -2 -64C16 -46 18 -14 0 4Z', p.lin(-16, -30, 16, -30, [0, k[2]], [0.5, k[1]], [1, k[2]])));
    p.p('M-2 -62C-10 -60 -8 -80 0 -86C8 -80 10 -60 2 -62Z', '#f08a1c');
    for (const a of [-open * 0.5, open * 0.5, 0]) p.g(`translate(0 -38) rotate(${a})`, () => p.p('M0 4C-19 -10 -19 -42 0 -62C19 -42 19 -10 0 4Z', p.lin(-16, -50, 16, 0, [0, k[0]], [0.5, k[1]], [1, k[2]])).l('M0 0V-52M-6 -4Q-10 -26 -4 -46M6 -4Q10 -26 4 -46', k[2], 1.2, { o: 0.6 }));
  });
  const paars = ['#cdb0ee', '#8f5fc8', '#552a90'] as const; const geel = ['#ffe98a', '#f7c02a', '#c07a0a'] as const; const wit = ['#ffffff', '#ece4f4', '#b8a4cc'] as const;
  for (const [x, y, s, k] of [[92, 262, 0.5, paars], [150, 254, 0.45, geel], [300, 258, 0.5, paars], [238, 262, 0.5, wit], [396, 288, 0.6, geel]] as const) krokus(x, y, s, k, 14);
  krokus(148, 338, 1.35, paars, 17); krokus(236, 346, 1.5, geel, 14); krokus(322, 336, 1.35, wit, 18);
});
export const april = maand('apr', 4, (p) => {
  lucht(p, [0, '#7db9e2'], [0.8, '#e3f1f8'], [1, '#ffffff']); wolk(p, 330, 136, 1.2); wolk(p, 130, 152, 0.8);
  // Fields of tulips in stripes to the horizon
  bosrand(p, 208, 14, '#7f9a72');
  const k = ['#d8352a', '#f3c02c', '#d9629a', '#7a3f9c', '#f08a2c', '#d8352a', '#f3c02c'];
  for (let i = 0; i < 7; i++) { const [a, b] = [68 + i * 49.2, 117.2 + i * 49.2]; const [c, d] = [-240 + i * 138, -102 + i * 138]; p.p(`M${a} 206H${b}L${d} 356H${c}Z`, p.lin(0, 206, 0, 356, [0, tint(k[i], 0.25)], [1, k[i]])).p(`M${b - 6} 206H${b}L${d} 356H${d - 22}Z`, '#3f7a2c'); for (let j = 0; j < 34; j++) { const t = Math.pow(los(i * 40 + j, 1), 0.7); const x = a + (c - a) * t + (4 + los(j, 38)) * (1 + 1.8 * t); p.e(x, 208 + 146 * t, 2 + 5 * t, 2 + 6 * t, tint(k[i], j % 2 ? 0.25 : -0.22)); } }
  const tulp = (x: number, y: number, s: number, c: string) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.l('M0 0C2 -40 -2 -70 0 -104', '#2f6a22', 9).l('M-2 0C0 -40 -4 -70 -2 -104', '#8cc254', 3);
    p.p('M0 0C-34 -20 -44 -60 -40 -92C-16 -70 -4 -36 0 0Z', p.lin(-40, -90, 0, 0, [0, '#8cc25e'], [1, '#2f6a2c'])).p('M0 0C30 -16 46 -48 46 -80C18 -64 4 -34 0 0Z', p.lin(46, -80, 0, 0, [0, '#a3d070'], [1, '#2f6a2c']));
    p.p('M-26 -122C-34 -150 -30 -172 -22 -184C-10 -172 10 -172 22 -184C30 -172 34 -150 26 -122C18 -98 -18 -98 -26 -122Z', tint(c, -0.35)).p('M-2 -102C-34 -104 -40 -146 -26 -184C-8 -168 4 -132 -2 -102Z', p.lin(-34, 0, 4, 0, [0, tint(c, 0.35)], [0.5, c], [1, tint(c, -0.3)])).p('M2 -102C34 -104 40 -146 26 -184C8 -168 -4 -132 2 -102Z', p.lin(-4, 0, 34, 0, [0, tint(c, 0.1)], [1, tint(c, -0.4)])).p('M0 -100C-24 -106 -22 -152 0 -176C22 -152 24 -106 0 -100Z', p.lin(-20, -160, 20, -100, [0, tint(c, 0.4)], [0.5, tint(c, 0.05)], [1, tint(c, -0.25)])).l('M-8 -152C-14 -136 -12 -118 -6 -108', '#ffffff', 3, { o: 0.45 });
  });
  tulp(132, 372, 1.0, '#d8352a'); tulp(240, 378, 1.1, '#f3b91c'); tulp(346, 370, 1.0, '#8a45b0');
});
export const mei = maand('mei', 5, (p) => {
  lucht(p, [0, '#79b8e4'], [0.8, '#dff0f8'], [1, '#ffffff']); wolk(p, 110, 134, 0.9); wolk(p, 384, 150, 0.8); bosrand(p, 262, 30, '#7fae62');
  p.p('M68 258C170 246 300 266 412 254V356H68Z', p.lin(0, 250, 0, 356, [0, '#a5d06a'], [1, '#4f8a30'])); gras(p, 266, 356, ['#7ab548', '#c3e08a', '#4a8428'], 130);
  p.gloed(250, 324, 120, 15, '#1f4a14', 0.55); stam(p, 238, 324, 130, 14);
  kroon(p, 240, 184, 122, 66, ['#fff6f8', '#fbdbe4', '#f3b6c8', '#e08fa8', '#b8607e'], 460, 7);
  for (let i = 0; i < 40; i++) p.e(90 + los(i, 300), 270 + los(i + 20, 76), 3.4, 1.8, i % 3 ? '#fbdbe4' : '#ffffff', { t: `rotate(${los(i, 90)} ${90 + los(i, 300)} ${270 + los(i + 20, 76)})` });
});
const margriet = (p: Teken, x: number, y: number, s: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => { p.l('M0 0Q4 30 -2 70', '#3f7a2a', 4); for (let i = 0; i < 13; i++) p.g(`scale(1 .72) rotate(${i * 27.7})`, () => p.p('M-4 -8C-7 -20 -6 -30 0 -33C6 -30 7 -20 4 -8Z', i % 2 ? '#ffffff' : '#e6ecec')); p.e(0, 0, 10, 7.4, p.rad(-3, -3, 12, 10, [0, '#ffe27a'], [0.6, '#f0b01c'], [1, '#a86a08'])); });
const zon = (p: Teken, x: number, y: number, r: number) => { p.gloed(x, y, r * 3.4, r * 3.4, '#fff3b0', 0.9).gloed(x, y, r * 2, r * 2, '#ffe45c', 0.9).e(x, y, r, r, p.rad(x - r * 0.3, y - r * 0.3, r * 1.4, r * 1.4, [0, '#fffbe0'], [0.6, '#ffdf4a'], [1, '#f7b21c'])); };
export const juni = maand('jun', 6, (p) => {
  lucht(p, [0, '#4fa3de'], [0.8, '#c3e4f5'], [1, '#eef8fb']); zon(p, 296, 160, 28); wolk(p, 130, 150, 1); bosrand(p, 240, 26, '#4f8a3e');
  p.p('M68 236C170 226 300 246 412 232V356H68Z', p.lin(0, 230, 0, 356, [0, '#a5d25c'], [1, '#3f7f2a'])); gras(p, 246, 370, ['#6fb03e', '#b7dc78', '#3f7d26', '#8fc452'], 210);
  for (let i = 0; i < 26; i++) p.e(76 + los(i, 330), 250 + los(i + 9, 40), 3.4, 2.2, i % 4 ? '#ffffff' : '#e0402f');
  for (const [x, y, s] of [[108, 300, 0.8], [196, 292, 0.7], [292, 298, 0.8], [376, 304, 0.75], [152, 326, 1.15], [248, 320, 1.2], [340, 330, 1.15]]) margriet(p, x, y, s);
});
export const juli = maand('jul', 7, (p) => {
  lucht(p, [0, '#4a9fdc'], [0.6, '#bfe3f4'], [1, '#ffffff']); zon(p, 116, 142, 20); wolk(p, 350, 134, 0.9);
  p.p('M68 220H412V300H68Z', p.lin(0, 220, 0, 296, [0, '#1f6fa8'], [0.6, '#3fa3c8'], [1, '#9adbe0']));
  for (let i = 0; i < 26; i++) { const x = 72 + los(i, 320); const y = 226 + los(i + 4, 42); p.l(`M${x} ${y}h${6 + los(i, 18)}`, '#e6f7fb', 1.6, { o: 0.7 }); }
  p.p('M300 220L304 196L322 218Z', '#ffffff').p('M296 220H324L318 227H302Z', '#a33a22');
  p.p('M68 288C140 276 200 296 280 284C340 276 380 288 412 282V356H68Z', '#ffffff').p('M68 294C140 282 200 302 280 290C340 282 380 294 412 288V356H68Z', p.lin(0, 284, 0, 356, [0, '#e3c587'], [0.3, '#f7e3b2'], [1, '#d9b36c'])); for (let i = 0; i < 70; i++) p.e(70 + los(i, 340), 300 + los(i + 3, 54), 1.5, 1.1, i % 2 ? '#b08a4a' : '#fffaea', { o: 0.7 });
  p.gloed(268, 338, 100, 10, '#7a5a24', 0.5); p.l('M286 342L262 166', '#7a4a1f', 8).l('M284 342L260 166', '#f0d3a2', 2.6);
  const r = [[152, 226], [184, 204], [224, 194], [268, 190], [312, 192], [348, 202], [372, 220]];
  for (let i = 0; i < 6; i++) { const [a, b] = [r[i], r[i + 1]]; p.p(`M256 142Q${256 + (a[0] - 256) * 0.75} ${142 + (a[1] - 142) * 0.25} ${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 12} ${b[0]} ${b[1]}Q${256 + (b[0] - 256) * 0.75} ${142 + (b[1] - 142) * 0.25} 256 142Z`, i % 2 ? '#f7f4ec' : '#dd4433'); }
  p.p('M256 142Q178 163 152 226Q168 222 184 204Q224 194 268 190Q312 192 348 202Q360 212 372 220Q344 162 256 142Z', p.lin(160, 150, 370, 220, [0, '#ffffff', 0.35], [0.4, '#ffffff', 0], [1, '#3a0c08', 0.42])).e(256, 141, 5, 5, '#f0c04a');
  // A towel and a ball
  p.p('M106 336L186 322L210 342L124 356Z', '#2f78b8').p('M120 334L132 332L152 352L140 354ZM150 328L162 326L184 346L172 348Z', '#ffffff', { o: 0.85 });
  p.gloed(352, 346, 24, 5, '#7a5a24', 0.6).e(350, 328, 18, 18, p.rad(344, 320, 26, 26, [0, '#ffffff'], [0.7, '#e6eef0'], [1, '#9ab0b8'])).p('M350 310C338 316 338 340 350 346C344 346 333 340 332 328C333 316 344 310 350 310Z', '#e0402f').p('M352 310C366 314 368 324 368 330C362 332 356 330 352 310Z', '#f3c02c');
});
export const augustus = maand('aug', 8, (p) => {
  lucht(p, [0, '#4a9fdc'], [0.7, '#c9e6f4'], [1, '#fff6dc']); wolk(p, 116, 150, 0.9); wolk(p, 382, 134, 0.8);
  p.p('M68 280H412V356H68Z', '#5f8a2c'); for (let i = 0; i < 70; i++) { const y = 268 + Math.floor(i / 14) * 18; const x = 66 + (i % 14) * 27 + los(i, 12); const s = 5 + Math.floor(i / 14) * 2; p.e(x, y + 10, s * 1.6, s, '#3f6f22').e(x, y, s, s * 0.9, '#f3b91c').e(x, y, s * 0.42, s * 0.4, '#4a2a10'); }
  p.l('M242 372C246 330 238 300 240 262', '#2f6022', 14).l('M238 372C242 330 234 300 236 262', '#9ccc5e', 4);
  p.p('M240 326C206 330 170 316 156 284C196 276 230 292 240 326Z', p.lin(156, 284, 240, 326, [0, '#8cc254'], [1, '#2f6a26'])).p('M242 340C276 340 312 322 324 290C286 284 254 304 242 340Z', p.lin(324, 290, 242, 340, [0, '#a5d468'], [1, '#2f6a26'])).l('M238 324C214 308 190 294 166 288M244 338C268 316 294 300 316 294', '#d8efb0', 2, { o: 0.7 });
  for (const [n, r0, w, k] of [[19, 82, 13, '#d88f0c'], [19, 76, 12, '#f7bb1c'], [17, 66, 11, '#ffd545']] as const) for (let i = 0; i < n; i++) p.g(`translate(240 206) rotate(${(i * 360) / n + r0})`, () => p.p(`M0 -26C${-w} -44 ${-w} ${-r0 + 14} 0 ${-r0 - los(i, 8)}C${w} ${-r0 + 14} ${w} -44 0 -26Z`, k).l(`M0 -34V${-r0 + 12}`, '#a8640a', 1.4, { o: 0.5 }));
  p.e(240, 206, 41, 40, '#3a1f0a').e(240, 206, 37, 36, p.rad(232, 198, 40, 40, [0, '#6b4a1a'], [0.5, '#4f2a10'], [1, '#2b1406']));
  for (let i = 0; i < 150; i++) { const a = i * 2.39996; const r = Math.sqrt(i) * 3; p.e(240 + Math.cos(a) * r, 206 + Math.sin(a) * r * 0.97, 1.6, 1.6, i < 50 ? '#8a9a3a' : i < 100 ? '#b9782c' : '#e0a03a'); }
});
const blad = (p: Teken, x: number, y: number, a: number, s: number, k: string) => p.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, () => p.p('M0 20C-16 14 -20 0 -14 -8L-20 -14L-10 -16L-10 -26L-3 -20L0 -32L4 -20L11 -25L10 -15L20 -13L14 -7C20 2 14 14 0 20Z', p.lin(-18, -28, 18, 18, [0, tint(k, 0.35)], [0.5, k], [1, tint(k, -0.35)])).l('M0 30V-24M0 4L-12 -8M0 4L12 -8M0 -8L-6 -16M0 -8L6 -16', tint(k, -0.5), 1.6));
export const september = maand('sep', 9, (p) => {
  lucht(p, [0, '#a9c9da'], [0.6, '#f3ead2'], [1, '#fff6e0']); bosrand(p, 254, 40, '#c9944a');
  p.p('M68 250C160 240 300 260 412 246V356H68Z', p.lin(0, 246, 0, 356, [0, '#c3b45a'], [1, '#6f7a2c'])); gras(p, 262, 356, ['#8f9a3c', '#d9c468', '#5f6a22'], 90);
  p.gloed(200, 322, 120, 14, '#3a3a10', 0.5); stam(p, 182, 322, 128, 14, '#5c4030');
  kroon(p, 184, 184, 108, 66, ['#ffe07a', '#f7b53a', '#e8862c', '#c9541f', '#8a3214'], 380, 7);
  for (let i = 0; i < 90; i++) { const [x, y] = [80 + los(i, 320), 300 + los(i + 30, 52)]; p.e(x, y, 6, 2.8, ['#e8862c', '#f7c04a', '#b5451c', '#d86a22'][i % 4], { t: `rotate(${los(i, 180)} ${x} ${y})` }); }
  for (const [x, y, a, s, k] of [[322, 150, 30, 0.9, '#e07a22'], [372, 206, -40, 0.8, '#c4421c'], [310, 236, 70, 0.85, '#f0ae2c'], [366, 286, 20, 0.9, '#d8601c'], [280, 326, 100, 1.05, '#c4421c'], [116, 334, -60, 1, '#f0ae2c']] as const) blad(p, x, y, a, s, k);
});
export const oktober = maand('okt', 10, (p) => {
  lucht(p, [0, '#e8b46a'], [0.7, '#fbe6bd'], [1, '#fff3da']); bosrand(p, 240, 42, '#a8602c');
  p.p('M68 236H412V356H68Z', p.lin(0, 236, 0, 356, [0, '#a8823c'], [1, '#5c4218'])); gras(p, 250, 356, ['#7a6a2a', '#c9a552', '#4f3f14'], 80);
  const pompoen = (x: number, y: number, s: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.gloed(10, 66, 120, 14, '#2b1a04', 0.7);
    for (const [q, w, d] of [[-76, 30, 0.3], [76, 30, 0.42], [-50, 36, 0.12], [50, 36, 0.24], [-20, 36, 0], [22, 36, 0.1]]) p.e(q, 0, w, 66 - Math.abs(q) * 0.14, p.lin(q - w, 0, q + w, 0, [0, tint('#c9540f', -d)], [0.4, tint('#f58a2c', -d)], [0.62, tint('#ffa84a', -d)], [1, tint('#b5470c', -d)]));
    p.e(0, 2, 24, 65, p.lin(-24, 0, 24, 0, [0, '#c9540f'], [0.4, '#ffad52'], [1, '#c9540f'])).gloed(-34, -30, 34, 18, '#ffffff', 0.4);
    p.p('M-16 -58C-6 -70 -8 -86 -18 -96C-10 -104 4 -104 10 -98C8 -82 12 -70 20 -58C8 -50 -6 -50 -16 -58Z', p.lin(-16, 0, 16, 0, [0, '#3f4f1c'], [0.4, '#a5b05a'], [1, '#3a4414'])).l('M-6 -58C0 -72 -2 -88 -8 -98M6 -58C2 -74 4 -88 3 -99', '#2b3410', 2, { o: 0.6 });
  });
  pompoen(352, 270, 0.42); pompoen(104, 276, 0.46); pompoen(238, 272, 1.08);
  blad(p, 114, 338, 60, 0.9, '#c4421c'); blad(p, 366, 336, -50, 0.95, '#d8901c');
});
export const november = maand('nov', 11, (p) => {
  lucht(p, [0, '#6f7f8a'], [0.6, '#aab6bd'], [1, '#c9d2d6']); for (const [x, y, s] of [[120, 124, 1.5], [230, 116, 1.7], [350, 128, 1.5]]) wolk(p, x, y, s, '#4f5c66', 0.85);
  // Bare trees and a wet street
  for (const [x, h] of [[96, 96], [388, 110]]) { p.l(`M${x} 292V${292 - h}`, '#3f3a36', 6); for (let i = 0; i < 9; i++) p.l(`M${x} ${292 - h * (0.35 + i * 0.07)}q${(i % 2 ? 1 : -1) * 12} -8 ${(i % 2 ? 1 : -1) * (30 - i * 2)} ${-22 - los(i, 12)}`, '#3f3a36', 2.4); }
  p.p('M68 290H412V356H68Z', p.lin(0, 290, 0, 356, [0, '#7f8b92'], [1, '#49545b'])); for (let i = 0; i < 24; i++) p.e(74 + los(i, 330), 298 + los(i + 6, 52), 7 + los(i, 8), 2.4, 'none', { stroke: '#dfe9ee', sw: 1.4, o: 0.7 });
  for (let i = 0; i < 80; i++) { const [x, y] = [72 + los(i, 340), 130 + los(i + 50, 200)]; p.l(`M${x} ${y}l-5 17`, '#e6f0f5', 1.8, { o: 0.65 }); }
  // The umbrella
  p.l('M246 176V304C246 324 274 324 274 306', '#22292e', 7).l('M245 176V300', '#8d9aa3', 2.4);
  const r = [[132, 236], [170, 224], [208, 228], [246, 236], [284, 228], [322, 224], [360, 236]];
  p.p('M132 236Q150 218 170 224Q190 212 208 228Q228 222 246 236Q264 222 284 228Q302 212 322 224Q342 218 360 236C352 188 306 154 246 154C186 154 140 188 132 236Z', '#5c0f0a');
  for (let i = 0; i < 6; i++) { const [a, b] = [r[i], r[i + 1]]; p.p(`M246 152Q${246 + (a[0] - 246) * 0.82} ${152 + (a[1] - 152) * 0.3} ${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 6} ${b[0]} ${b[1]}Q${246 + (b[0] - 246) * 0.82} ${152 + (b[1] - 152) * 0.3} 246 152Z`, ['#e8604c', '#e0523f', '#d2402f', '#bf3324', '#a6281b', '#8a1f14'][i]); }
  p.l('M246 154V140', '#22292e', 5).l('M160 204C172 186 194 170 220 163', '#ffc4b8', 5, { o: 0.7 });
});
export const december = maand('dec', 12, (p) => {
  lucht(p, [0, '#0f1f3c'], [0.7, '#2f4a78'], [1, '#5f7fae']); for (let i = 0; i < 30; i++) p.e(74 + los(i, 332), 110 + los(i + 8, 110), 1.3, 1.3, '#ffffff', { o: 0.5 + los(i, 0.5) });
  bosrand(p, 276, 34, '#1d3050');
  p.p('M68 280C160 266 300 290 412 272V356H68Z', p.lin(0, 272, 0, 356, [0, '#f3f8fc'], [1, '#9fbad6']));
  p.gloed(240, 326, 120, 16, '#ffdf8a', 0.55).gloed(250, 328, 80, 9, '#2b4a6b', 0.7);
  p.p('M230 298H250V330H230Z', p.lin(230, 0, 250, 0, [0, '#3a2412'], [0.4, '#8a5a30'], [1, '#2b180a'])); p.gloed(240, 220, 130, 120, '#ffe9a0', 0.28);
  for (let l = 4; l >= 0; l--) { const w = 30 + l * 17; const y = 172 + l * 32; p.p(`M240 ${y - 48}C${240 + w * 0.4} ${y - 18} ${240 + w * 0.7} ${y - 4} ${240 + w} ${y + 4}C${240 + w * 0.6} ${y + 14} ${240 - w * 0.6} ${y + 14} ${240 - w} ${y + 4}C${240 - w * 0.7} ${y - 4} ${240 - w * 0.4} ${y - 18} 240 ${y - 48}Z`, p.lin(240 - w, 0, 240 + w, 0, [0, '#3f8a4a'], [0.4, '#2f6f3c'], [1, '#143a22'])); for (let i = 0; i < 26; i++) { const t = (i / 25) * 2 - 1; const x = 240 + t * w * 0.94; const yy = y + 6 - Math.abs(t) * 3; p.l(`M${x} ${yy - 4}l${t * 5} ${11 + los(i + l * 9, 5)}`, i % 3 ? '#2c6a3a' : '#5fa860', 2.6); } p.l(`M${240 - w * 0.62} ${y - 6}Q240 ${y + 16} ${240 + w * 0.62} ${y - 8}`, '#f0c04a', 2.4, { o: 0.9 }); }
  for (const [x, y, k] of [[226, 164, '#e0402f'], [252, 176, '#f0c04a'], [212, 204, '#f0c04a'], [250, 208, '#e0402f'], [276, 212, '#7fc4ee'], [196, 236, '#e0402f'], [232, 240, '#7fc4ee'], [270, 244, '#f0c04a'], [184, 270, '#7fc4ee'], [220, 274, '#f0c04a'], [256, 276, '#e0402f'], [294, 270, '#e0402f'], [168, 302, '#e0402f'], [206, 308, '#7fc4ee'], [246, 310, '#f0c04a'], [284, 308, '#7fc4ee'], [312, 300, '#f0c04a']] as const) p.e(x, y, 7.4, 7.4, p.rad(x - 2, y - 3, 11, 11, [0, '#ffffff'], [0.3, k], [1, tint(k, -0.45)]));
  p.gloed(240, 128, 40, 40, '#ffe58a', 0.8).p('M240 108L245.4 122L260 123L248.6 132L252.4 146L240 138L227.6 146L231.4 132L220 123L234.6 122Z', p.lin(222, 108, 258, 146, [0, '#fff6cf'], [0.5, '#ffd545'], [1, '#c98a0c']));
  for (const [x, y, w, h, k, l] of [[176, 322, 38, 28, '#c9372c', '#f0c04a'], [282, 320, 32, 32, '#2f78b8', '#ffffff']] as const) p.p(blok(x, y, w, h, 1), p.lin(x, y, x + w, y + h, [0, tint(k, 0.25)], [1, tint(k, -0.35)])).p(blok(x + w / 2 - 3, y, 6, h), l).p(blok(x, y + h * 0.4, w, 5), l).l(`M${x + w / 2} ${y}q-12 -12 -10 0q4 4 10 0q12 -12 10 0q-4 4 -10 0`, l, 2.6);
});

/* The parts of the day: the same land with fields and trees under another sky, the house comes on it. */
const RAND = blok(36, 44, 408, 384, 12);
const land = (id: string, hemel: Kleur[], gr: [string, string], bos: string, erbij: (p: Teken) => void, sprieten: readonly string[]) => teken(id, (p) => {
  p.p(RAND, '#5c564a', { o: 0.35, t: 'translate(3 6)' }).v(RAND, p.lin(0, 44, 0, 340, ...hemel), () => {
    erbij(p); bosrand(p, 306, 32, bos, 36, 444);
    p.p('M36 306C140 290 300 316 444 300V428H36Z', p.lin(0, 296, 0, 428, [0, gr[0]], [1, gr[1]]));
    p.p('M230 428C240 398 210 384 196 370L216 368C250 384 300 400 312 428Z', tint(gr[0], 0.3), { o: 0.7 }); gras(p, 330, 440, sprieten, 130, 36, 444);
  }).l(RAND, '#ffffff', 3, { o: 0.35 });
});
const DAGGROEN = ['#6fae40', '#a9d472', '#4a8a2c'] as const; const NACHTGROEN = ['#1f3a30', '#2f5040', '#16291f'] as const;
const sterren = (p: Teken, n: number) => { for (let i = 0; i < n; i++) { const s = 1.2 + los(i + 3, 2); p.e(46 + los(i, 390), 54 + los(i + 9, 200), s, s, '#fff6d8', { o: 0.5 + los(i, 0.5) }); } };
const maan = (p: Teken, x: number, y: number, r: number) => p.gloed(x, y, r * 2.6, r * 2.6, '#fff0c0', 0.4).e(x, y, r, r, p.rad(x - r * 0.3, y - r * 0.3, r * 1.5, r * 1.5, [0, '#fffdf0'], [0.6, '#f7ebc4'], [1, '#cbb98a'])).e(x - r * 0.3, y - r * 0.1, r * 0.22, r * 0.18, '#d6c594', { o: 0.7 }).e(x + r * 0.25, y + r * 0.35, r * 0.28, r * 0.2, '#d6c594', { o: 0.6 }).e(x + r * 0.2, y - r * 0.4, r * 0.15, r * 0.13, '#d6c594', { o: 0.6 });
export const landDag = land('land-dag', [[0, '#4fa3e0'], [0.7, '#c3e4f5'], [1, '#eef8fb']], ['#a5d25c', '#4f8a30'], '#5f9a4a', (p) => { wolk(p, 150, 108, 1.4); wolk(p, 396, 210, 1); }, DAGGROEN);
export const landMiddag = land('land-middag', [[0, '#5fb0e4'], [0.7, '#d6ecf4'], [1, '#fff3d0']], ['#b0d25c', '#5f8f30'], '#6f9f46', (p) => { wolk(p, 260, 96, 1.1); }, DAGGROEN);
export const landOchtend = land('land-ochtend', [[0, '#7fb4dc'], [0.4, '#f3d3b4'], [0.75, '#ffb066'], [1, '#ffe29a']], ['#b9c25a', '#5f7f34'], '#8a7f52', (p) => {
  p.gloed(240, 262, 220, 170, '#fff0a8', 0.95).e(240, 262, 66, 66, p.rad(236, 256, 74, 74, [0, '#fffce0'], [0.6, '#ffe05a'], [1, '#ffb52e']));
  for (const [x, y, s] of [[110, 110, 1.2], [368, 126, 1.1]]) wolk(p, x, y, s, '#ffe0c4', 0.9);
}, ['#8f9a40', '#d9cf72', '#5f6f28']);
export const landAvond = land('land-avond', [[0, '#16224a'], [0.5, '#4a4a86'], [0.8, '#c9708a'], [1, '#f3a468']], ['#3f5a44', '#1c2f28'], '#2b3050', (p) => { sterren(p, 34); maan(p, 350, 118, 30); for (const [x, y] of [[120, 230], [330, 246]]) wolk(p, x, y, 1.2, '#8a5a86', 0.6); }, NACHTGROEN);
export const landNacht = land('land-nacht', [[0, '#070d1f'], [0.6, '#16254a'], [1, '#2f4468']], ['#24382f', '#101c18'], '#0f1a30', (p) => { sterren(p, 80); maan(p, 352, 124, 38); }, NACHTGROEN);
export const lantaarn = teken('lantaarn', (p) => {
  p.gloed(374, 252, 92, 86, '#ffd98a', 0.7).p('M330 402L356 268H392L424 402C400 412 352 412 330 402Z', p.lin(0, 262, 0, 402, [0, '#ffe6a0', 0.5], [1, '#ffe6a0', 0.06]));
  p.p('M369 396V268H379V396Z', p.lin(369, 0, 379, 0, [0, '#12171a'], [0.4, '#7f8c95'], [1, '#12171a'])).p('M362 400H386V392H362Z', '#22292e');
  p.p('M356 224H392L385 264H363Z', p.lin(0, 224, 0, 264, [0, '#fff8d8'], [0.6, '#ffe08a'], [1, '#f2b23a'])).l('M356 224L363 264M392 224L385 264M374 224V264', '#22292e', 2.6).p('M350 226L374 206L398 226Z', '#2b343a').e(374, 205, 3.4, 5, '#2b343a').p('M361 263H387V269H361Z', '#22292e');
});
