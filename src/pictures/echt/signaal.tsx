import { metselwerk, kopwand } from './steen';
import { blok, plane, teken, tint, type Teken } from './teken';

/** Warning lamps, the bicycle chain, packed goods and a storey of a building (25 December 2026), in "Echt licht". */

/** A beacon: ribbed glass dome over a reflector and its bulb, on a screwed black foot. Middle `x`, foot at `y`, `b` wide, `h` high. */
function zwaai(p: Teken, x: number, y: number, b: number, h: number, kleur: string, aan = true): void {
  const r = b / 2;
  if (!aan) kleur = tint(kleur, -0.34);
  const kap = `M${x - r} ${y - 34}V${y - h + r * 0.9}C${x - r} ${y - h + r * 0.24} ${x - r * 0.6} ${y - h} ${x} ${y - h}S${x + r} ${y - h + r * 0.24} ${x + r} ${y - h + r * 0.9}V${y - 34}Z`;
  if (aan) p.gloed(x, y - h * 0.52, b * 1.05, h * 0.78, tint(kleur, 0.3), 0.55);
  p.p(kap, p.lin(x - r, 0, x + r, 0, [0, tint(kleur, 0.3)], [0.4, tint(kleur, 0.1)], [1, tint(kleur, -0.5)]));
  p.v(kap, 'none', () => {
    if (aan) p.e(x, y - h * 0.5, r * 0.8, h * 0.42, p.rad(x, y - h * 0.5, r * 0.8, h * 0.42, [0, '#fffbe6'], [0.35, tint(kleur, 0.6)], [1, kleur, 0]));
    p.p(`M${x - r * 0.42} ${y - 34}L${x - r * 0.34} ${y - h * 0.62}H${x + r * 0.34}L${x + r * 0.42} ${y - 34}Z`, tint(kleur, -0.45), { o: 0.35 });
    p.p(`M${x - 9} ${y - 36}V${y - h * 0.44}C${x - 12} ${y - h * 0.62} ${x + 12} ${y - h * 0.62} ${x + 9} ${y - h * 0.44}V${y - 36}Z`, p.lin(0, y - h * 0.6, 0, y - 36, [0, '#ffffff'], [1, '#ffe9a8']));
    for (let i = -4; i <= 4; i++) { const u = x + r * Math.sin(i * 0.36); p.l(`M${u} ${y - 34}V${y - h + r * 0.7}`, tint(kleur, -0.4), 2, { o: 0.35 }).l(`M${u + 3} ${y - 34}V${y - h + r * 0.7}`, '#ffffff', 1.4, { o: 0.25 }); }
    for (const k of [0.3, 0.56]) p.l(`M${x - r} ${y - 34 - (h - 34) * k}C${x - r * 0.4} ${y - 26 - (h - 34) * k} ${x + r * 0.4} ${y - 26 - (h - 34) * k} ${x + r} ${y - 34 - (h - 34) * k}`, tint(kleur, -0.45), 2.4, { o: 0.5 });
  });
  p.p(`M${x - r * 0.78} ${y - h * 0.4}V${y - h + r * 0.92}C${x - r * 0.78} ${y - h + r * 0.42} ${x - r * 0.52} ${y - h + r * 0.2} ${x - r * 0.3} ${y - h + r * 0.16}C${x - r * 0.52} ${y - h + r * 0.5} ${x - r * 0.6} ${y - h + r * 0.7} ${x - r * 0.6} ${y - h * 0.4}Z`, '#ffffff', { o: 0.6 });
  const v = r * 1.22;
  p.p(`M${x - r * 1.06} ${y - 44}H${x + r * 1.06}L${x + v} ${y - 30}V${y - 4}C${x + v * 0.6} ${y + 6} ${x - v * 0.6} ${y + 6} ${x - v} ${y - 4}V${y - 30}Z`, p.lin(x - v, 0, x + v, 0, [0, '#5b6871'], [0.3, '#39434a'], [1, '#0f1417'])).l(`M${x - r * 1.04} ${y - 42}H${x + r * 1.04}`, '#8b98a1', 2.4, { o: 0.8 }).l(`M${x - v + 3} ${y - 28}C${x - v * 0.5} ${y - 22} ${x + v * 0.5} ${y - 22} ${x + v - 3} ${y - 28}`, '#0f1417', 2, { o: 0.7 });
  for (const k of [-0.86, 0.86]) p.e(x + v * k, y - 14, 5, 5, p.rad(x + v * k - 2, y - 16, 6, 6, [0, '#dfe5e8'], [1, '#59646c']));
}
/** The amber beacon on the yellow roof of a machine. */
export const zwaailamp = teken('zwaailamp', (p) => {
  p.p('M20 400L84 344H396L460 400V452H20Z', '#8a5f08');
  p.p('M20 400L84 344H396L460 400Z', p.lin(60, 344, 400, 400, [0, '#ffe08a'], [1, '#e2a91c'])).p('M20 400H460V446C460 452 456 454 450 454H30C24 454 20 452 20 446Z', p.lin(20, 400, 460, 454, [0, '#f6c028'], [0.6, '#dc9f12'], [1, '#9a6c08'])).l('M24 402H456', '#fff2bf', 3, { o: 0.8 }).l('M60 428H420', '#8a5f08', 2.4, { o: 0.45 });
  p.e(240, 378, 124, 14, '#5a3f05', { o: 0.4 });
  zwaai(p, 240, 378, 176, 262, '#f08a1c');
});
/** The amber lamp on top of a machine: housing with a screen, a green and a red button. */
/** `aan`: the lamp shines. */
export const machinelamp = (aan = true) => teken(`machinelamp${aan}`, (p) => {
  p.p('M40 332L92 296H436L444 304V432L432 440H40Z', '#2d373e');
  p.p('M40 332L92 296H436L432 332Z', p.lin(60, 296, 430, 332, [0, '#f3f6f8'], [1, '#aab5bc'])).p(blok(40, 332, 392, 106, 5), p.lin(40, 332, 432, 438, [0, '#cfd8dc'], [0.6, '#98a5ad'], [1, '#65727b'])).l('M44 334H428', '#ffffff', 2.6, { o: 0.8 });
  p.p(blok(74, 356, 112, 60, 5), '#20282e').p(blok(82, 364, 96, 44, 2), p.lin(82, 364, 178, 408, [0, '#8fd0ee'], [1, '#2f7ca8'])).l('M92 396L112 384L128 390L148 372L168 378', '#eaf7ff', 3.4);
  for (const [x, c] of [[290, '#2f9a5c'], [356, '#cf3228']] as const) p.e(x, 388, 25, 25, '#4b565e').e(x, 386, 19, 19, p.rad(x - 6, 379, 22, 22, [0, tint(c, 0.6)], [0.5, c], [1, tint(c, -0.45)]));
  for (const [x, y] of [[52, 344], [420, 344], [52, 426], [420, 426]]) p.e(x, y, 4, 4, '#4b565e');
  zwaai(p, 240, 322, 128, 206, '#f29a1e', aan);
})();

/** The drive of a bicycle: chainring with its teeth and arms, the crank, the small sprocket and the chain, link by link. */
function kettingwiel(p: Teken, x: number, y: number, r: number, n: number): void {
  let d = '';
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const s = Math.PI / n; const q = (t: number, k: number) => `${(x + Math.cos(t) * k).toFixed(1)} ${(y + Math.sin(t) * k).toFixed(1)}`; d += `${i ? 'L' : 'M'}${q(a - s * 0.9, r - 8)}L${q(a - s * 0.3, r + 8)}L${q(a + s * 0.3, r + 8)}L${q(a + s * 0.9, r - 8)}`; }
  p.p(`${d}Z`, '#2d373e', { t: 'translate(4 5)' }).p(`${d}Z`, p.lin(x - r, y - r, x + r, y + r, [0, '#f3f6f8'], [0.5, '#a9b5bc'], [1, '#6c7a84']));
}
const [ax, ay, ar, bx, by, br] = [164, 256, 112, 384, 256, 42];
/** The drive of a bike in its parts: the chainring and the sprocket, the crank with its axle, the pedal, the oil. */
export const kettingblad = teken('kettingblad', (p) => {
  kettingwiel(p, ax, ay, ar, 36);
  for (let i = 0; i < 5; i++) { const g = i * 72 + 18; p.p('M34 -20C52 -16 72 -26 82 -40C92 -20 92 20 82 40C72 26 52 16 34 20Z', '#fffef9', { t: `translate(${ax} ${ay}) rotate(${g + 36})` }).l('M34 -20C52 -16 72 -26 82 -40C92 -20 92 20 82 40', '#4b565e', 3, { o: 0.6, t: `translate(${ax} ${ay}) rotate(${g + 36})` }); }
});
export const kettingkrans = teken('kettingkrans', (p) => {
  kettingwiel(p, bx, by, br, 14); p.e(bx, by, 20, 20, p.rad(bx - 6, by - 6, 22, 22, [0, '#dfe5e8'], [1, '#39434a'])).e(bx, by, 9, 9, '#171d22');
});
export const crank = teken('crank', (p) => {
  p.p('M150 246C164 240 178 248 178 262L120 406C116 416 94 408 98 396Z', '#171d22', { t: 'translate(5 6)' }).p('M150 246C164 240 178 248 178 262L120 406C116 416 94 408 98 396Z', p.lin(110, 300, 160, 320, [0, '#6c7a84'], [0.4, '#39434a'], [1, '#12181c'])).l('M156 262L108 390', '#aab5bc', 2.6, { o: 0.6 });
  p.e(ax, ay, 21, 21, p.rad(ax - 7, ay - 7, 24, 24, [0, '#dfe5e8'], [1, '#39434a'])).e(ax, ay, 8, 8, '#171d22');
});
export const trapper = teken('trapper', (p) => {
  p.p(blok(74, 400, 66, 20, 6), '#20282e').l('M84 406H130M84 414H130', '#59646c', 2.6);
});
export const oliedrup = teken('oliedrup', (p) => {
  p.p('M284 52C300 76 312 92 312 108C312 124 300 136 284 136S256 124 256 108C256 92 268 76 284 52Z', p.rad(276, 100, 34, 42, [0, '#ffe7a0'], [0.5, '#d9971a'], [1, '#8a5a06'])).e(274, 106, 5, 11, '#ffffff', { o: 0.7, t: 'rotate(16 274 106)' });
});
/** The links of the chain, `s` further on: their places round both wheels, `[x, y, turn]`. */
export function kettingpad(s = 0): [number, number, number][] {
  const d = Math.asin((ar - br) / (bx - ax));
  const [sn, cs] = [Math.sin(d), Math.cos(d)];
  const recht = (bx - ax) * cs;
  const [klein, groot] = [br * (Math.PI - 2 * d), ar * (Math.PI + 2 * d)];
  const rond = 2 * recht + klein + groot;
  const n = 2 * Math.round(rond / 36);
  return Array.from({ length: n }, (_, i) => {
    let u = ((i * rond) / n + s) % rond;
    if (u < recht) return [ax + ar * sn + u * cs, ay - ar * cs + u * sn, d];
    u -= recht;
    if (u < klein) { const a = -Math.PI / 2 + d + u / br; return [bx + br * Math.cos(a), by + br * Math.sin(a), a + Math.PI / 2]; }
    u -= klein;
    if (u < recht) return [bx + br * sn - u * cs, by + br * cs + u * sn, Math.PI - d];
    const a = Math.PI / 2 - d + (u - recht) / ar;
    return [ax + ar * Math.cos(a), ay + ar * Math.sin(a), a + Math.PI / 2];
  });
}

/** The box a product comes in, standing: front, side and top in the colours of the brand. Draws `voor` on the front (0 to 1). */
function pakje(p: Teken, x: number, y: number, w: number, h: number, dx: number, dy: number, kleur: string): void {
  p.grond(x + (w + dx) / 2, y + h - 2, (w + dx) * 0.62, 18);
  p.p(`M${x + w} ${y}L${x + w + dx} ${y - dy}V${y + h - dy}L${x + w} ${y + h}Z`, p.lin(x + w, y, x + w + dx, y + h, [0, tint(kleur, -0.24)], [1, tint(kleur, -0.55)]));
  p.p(`M${x} ${y}L${x + dx} ${y - dy}H${x + w + dx}L${x + w} ${y}Z`, p.lin(x, y - dy, x + w, y, [0, tint(kleur, 0.5)], [1, tint(kleur, 0.2)])).l(`M${x + dx * 0.5} ${y - dy * 0.5}H${x + w + dx * 0.5}`, tint(kleur, -0.4), 2, { o: 0.6 });
  p.p(blok(x, y, w, h, 2), p.lin(x, y, x + w, y + h, [0, tint(kleur, 0.22)], [0.6, kleur], [1, tint(kleur, -0.24)])).l(`M${x + 2} ${y + 1}H${x + w - 1}V${y + h - 2}`, '#ffffff', 2, { o: 0.5 });
}
const streepcode = (p: Teken, x: number, y: number, w: number, h: number) => {
  p.p(blok(x, y, w, h, 3), '#ffffff');
  let u = x + 9; for (let i = 0; u < x + w - 9; i++) { const d = [2.4, 5, 2.4, 3.6, 6, 2.4, 4][i % 7]; p.p(blok(u, y + 7, d, h - 14), '#171d22'); u += d + [3, 4.4, 2.8, 5][i % 4]; }
};
/** One article: a light bulb in its box, seen through the window. */
export const lampdoosje = teken('lampdoosje', (p) => {
  pakje(p, 120, 116, 190, 296, 62, 42, '#6a44a8');
  p.p(blok(140, 136, 150, 34, 4), '#ffffff', { o: 0.95 }).p(blok(152, 147, 84, 12, 3), '#6a44a8').p(blok(244, 147, 34, 12, 3), '#f2b632');
  p.p(blok(140, 184, 150, 150, 10), '#2d1a52').p(blok(146, 190, 138, 138, 6), p.lin(146, 190, 284, 328, [0, '#f6efff'], [1, '#c9b6e6']));
  p.p('M215 200C244 200 264 220 264 246C264 266 250 274 244 290H186C180 274 166 266 166 246C166 220 186 200 215 200Z', p.rad(200, 232, 60, 60, [0, '#ffffff'], [0.5, '#fff0b0'], [1, '#e8b838'])).l('M202 288L206 252L215 262L224 252L228 288', '#b07a10', 3).p('M190 290H240V318C232 326 198 326 190 318Z', p.lin(190, 0, 240, 0, [0, '#dfe5e8'], [0.5, '#98a5ad'], [1, '#4b565e'])).l('M190 299H240M191 308H239', '#4b565e', 2.6).e(192, 228, 7, 14, '#ffffff', { o: 0.9, t: 'rotate(28 192 228)' });
  p.p('M146 190H208L160 328H146Z', '#ffffff', { o: 0.3 });
  streepcode(p, 150, 350, 130, 46);
});
/** A finished product: a pack of coffee with its folded top, the label and a bar code. */
export const koffiepak = teken('koffiepak', (p) => {
  p.grond(246, 412, 124, 18);
  p.p('M318 142L362 112C368 180 366 300 362 380L318 410Z', p.lin(318, 120, 366, 400, [0, '#1d5a8c'], [1, '#0d2c47']));
  p.p('M132 142C160 134 290 134 318 142C324 230 324 320 318 410C260 416 190 416 132 410C126 320 126 230 132 142Z', p.lin(132, 140, 318, 410, [0, '#5fb0e8'], [0.35, '#2f86c8'], [1, '#16507f']));
  p.p('M132 142L178 112H362L318 142C290 134 160 134 132 142Z', p.lin(140, 110, 350, 142, [0, '#9ad0f2'], [1, '#3a86bd'])).p('M170 88H352C356 96 358 104 356 114H176C170 106 168 98 170 88Z', p.lin(170, 88, 356, 114, [0, '#7cc0ec'], [1, '#1d5a8c'])).l('M174 96H352M176 104H354', '#16507f', 1.8, { o: 0.6 });
  p.l('M146 160C140 230 142 320 146 398M306 160C312 230 310 320 306 398', '#0d3a5e', 2.4, { o: 0.4 }).l('M156 150C150 240 152 320 156 400', '#ffffff', 5, { o: 0.35 });
  p.p('M150 190H300V312C262 326 188 326 150 312Z', p.lin(150, 190, 300, 320, [0, '#fff8ea'], [1, '#ecd6b0']));
  for (const [x, y, a] of [[196, 238, -30], [232, 262, 24], [262, 228, -16], [206, 284, 40], [256, 290, -36]]) p.e(x, y, 17, 12, p.rad(x - 4, y - 5, 18, 14, [0, '#a8703c'], [0.6, '#6b3f1c'], [1, '#3a1f0c']), { t: `rotate(${a} ${x} ${y})` }).l(`M${x - 14} ${y}C${x - 5} ${y - 6} ${x + 5} ${y + 6} ${x + 14} ${y}`, '#2a1507', 2.6, { t: `rotate(${a} ${x} ${y})` });
  p.p(blok(176, 200, 98, 12, 4), '#8a2f1e');
  streepcode(p, 164, 338, 120, 52);
});

/** A brick building of three storeys from the side: the middle one in full light with its lamps on, the others dim. */
export const verdiepingen = teken('verdiepingen', (p) => {
  p.grond(286, 424, 180, 18);
  const [x, w, d, o] = [136, 212, 82, 50];
  const ruit = (u: number, v: number, aan: boolean) => p.p(blok(u - 5, v - 5, 48, 66, 2), '#eef1f3').p(blok(u, v, 38, 56, 1), aan ? p.lin(u, v, u, v + 56, [0, '#fff6cf'], [1, '#ffcf5a']) : p.lin(u, v, u + 38, v + 56, [0, '#8fb0c4'], [0.5, '#4b6a7e'], [1, '#2a3f4d'])).l(`M${u + 19} ${v}V${v + 56}M${u} ${v + 24}H${u + 38}`, '#eef1f3', 4).p(blok(u - 9, v + 60, 56, 8, 2), '#c4ccd0');
  metselwerk(p, x, 84, w, 336, { sl: 44, sh: 16, voeg: 3.4 });
  kopwand(p, x + w, 84, d, 336, o, 16);
  p.p('M126 196H358V302H126Z', '#f2b632').p('M358 196L440 146V252L358 302Z', p.lin(358, 170, 440, 280, [0, '#c98a14'], [1, '#8a5a06'])).p('M126 196H358V302H126Z', p.lin(126, 196, 358, 302, [0, '#ffe08a', 0.9], [1, '#eaa91c', 0.5])).p('M126 196L208 146H440L358 196Z', '#ffe9a8', { o: 0.75 }).l('M128 198H356M128 300H356', '#ffffff', 2.4, { o: 0.6 });
  for (const u of [154, 224, 294]) { ruit(u, 112, false); ruit(u, 214, true); if (u !== 224) ruit(u, 326, false); }
  p.p(blok(218, 324, 50, 96, 2), '#eef1f3').p(blok(224, 330, 38, 90, 1), p.lin(224, 330, 262, 420, [0, '#3f6a4e'], [1, '#1b3526'])).p(blok(230, 338, 26, 30, 1), '#8fb0c4').e(256, 378, 3, 3, '#e8c25a');
  for (const v of [92, 200, 312]) p.p(`M378 ${v}L406 ${v - 17}V${v + 40}L378 ${v + 57}Z`, v === 200 ? '#ffe08a' : '#3c5666').l(`M378 ${v}L406 ${v - 17}V${v + 40}L378 ${v + 57}ZM392 ${v - 8}V${v + 49}`, '#dfe5e8', 3.4);
  p.p('M122 84L208 32H446L434 40V46L352 92H122Z', '#39434a').p('M130 78L212 34H438L354 78Z', p.lin(130, 34, 430, 78, [0, '#8b98a1'], [1, '#4b565e'])).p('M122 78H354V92H122Z', '#dfe5e8').p('M354 78L440 32V46L354 92Z', '#98a5ad');
});

/** The knee pad: a moulded cap with grip ribs on thick foam, elastic straps with a hook-and-loop end. In a `translate`, about 180 by 300 round (0, 0). */
export const kniestuk = teken('kniestuk', (p) => {
  for (const y of [-74, 70]) p.p(`M-70 ${y - 16}C-110 ${y - 26} -128 ${y - 10} -124 ${y + 6}C-120 ${y + 18} -96 ${y + 20} -70 ${y + 16}Z`, p.lin(0, y - 20, 0, y + 20, [0, '#4b565e'], [1, '#12181c'])).p(`M70 ${y - 16}C104 ${y - 24} 120 ${y - 14} 122 ${y - 2}C122 ${y + 14} 100 ${y + 20} 70 ${y + 16}Z`, p.lin(0, y - 20, 0, y + 20, [0, '#4b565e'], [1, '#12181c'])).l(`M-118 ${y}C-104 ${y - 8} -90 ${y - 6} -74 ${y - 2}M76 ${y - 2}C92 ${y - 8} 104 ${y - 6} 116 ${y}`, '#8b98a1', 2, { o: 0.6, dash: '5 4' }).p(blok(84, y - 14, 20, 28, 3), p.lin(84, 0, 104, 0, [0, '#dfe5e8'], [1, '#77858f']));
  p.p('M-62 -142C-30 -156 30 -156 62 -142C84 -120 88 -60 82 0C88 60 84 118 62 140C30 154 -30 154 -62 140C-84 118 -88 60 -82 0C-88 -60 -84 -120 -62 -142Z', p.rad(-26, -60, 120, 210, [0, '#7c8a94'], [0.5, '#4b565e'], [1, '#20282e']));
  p.l('M-58 -128C-28 -140 28 -140 58 -128C74 -108 78 -56 72 0C78 56 74 106 58 126C28 138 -28 138 -58 126C-74 106 -78 56 -72 0C-78 -56 -74 -108 -58 -128', '#aab5bc', 2.4, { o: 0.6, dash: '7 5' });
  p.p('M-44 -104C-20 -116 20 -116 44 -104C62 -80 64 -40 58 0C64 40 60 80 42 102C20 114 -20 114 -42 102C-60 80 -64 40 -58 0C-64 -40 -62 -80 -44 -104Z', '#7a3406', { t: 'translate(4 6)' }).p('M-44 -104C-20 -116 20 -116 44 -104C62 -80 64 -40 58 0C64 40 60 80 42 102C20 114 -20 114 -42 102C-60 80 -64 40 -58 0C-64 -40 -62 -80 -44 -104Z', p.rad(-22, -44, 96, 160, [0, '#ffc07a'], [0.4, '#f0801e'], [1, '#a04a08']));
  for (const y of [-72, -44, -16, 12, 40, 68]) p.p(`M-40 ${y}C-18 ${y + 12} 18 ${y + 12} 40 ${y}C42 ${y + 6} 42 ${y + 10} 40 ${y + 14}C18 ${y + 26} -18 ${y + 26} -40 ${y + 14}C-42 ${y + 10} -42 ${y + 6} -40 ${y}Z`, '#20282e', { o: 0.86 }).l(`M-37 ${y + 2}C-16 ${y + 13} 16 ${y + 13} 37 ${y + 2}`, '#8b98a1', 2, { o: 0.7 });
  p.p('M-46 -78C-40 -96 -26 -102 -12 -104C-30 -84 -42 -56 -48 -24C-52 -44 -52 -62 -46 -78Z', '#ffffff', { o: 0.42 });
});

/** A steel serving dish with a portion of food: carrots, beans and potatoes with parsley. */
export const etensschaal = teken('etensschaal', (p) => {
  p.grond(240, 384, 200, 20);
  p.p('M52 262C60 330 84 372 118 376H362C396 372 420 330 428 262Z', p.lin(52, 0, 428, 0, [0, '#77858f'], [0.2, '#f3f6f8'], [0.45, '#aab5bc'], [0.7, '#dfe5e8'], [1, '#4b565e']));
  const m = plane([72, 176], [408, 176], [452, 280], [28, 280]);
  p.p('M92 166H388C404 166 412 170 418 180L450 258C458 276 450 288 432 288H48C30 288 22 276 30 258L62 180C68 170 76 166 92 166Z', p.lin(40, 166, 440, 288, [0, '#ffffff'], [0.4, '#c4ced4'], [0.6, '#eef2f4'], [1, '#8b98a1']));
  p.p('M104 178H376C386 178 392 182 396 188L418 250C422 262 418 270 406 270H74C62 270 58 262 62 250L84 188C88 182 94 178 104 178Z', p.lin(0, 178, 0, 270, [0, '#4b565e'], [1, '#98a5ad']));
  p.v('M104 158H376C386 178 392 182 396 188L418 250C422 262 418 270 406 270H74C62 270 58 262 62 250L84 188C88 182 94 158 104 158Z', 'none', () => {
    const r = (i: number, n: number) => ((((Math.sin(i * 12.9 + 4.1) * 43758.5) % 1) + 1) % 1) * n;
    for (let i = 0; i < 26; i++) { const v = (i / 26); const [x, y] = m(0.06 + r(i, 0.24), 0.1 + v * 0.74); p.e(x, y + 3, 17, 10, '#8f3d08').e(x, y, 17, 10, p.rad(x - 4, y - 3, 18, 11, [0, '#ffb066'], [0.7, '#ee7f1c'], [1, '#c45f0c'])).e(x, y, 7, 4, '#ffc78c', { o: 0.7 }); }
    for (let i = 0; i < 26; i++) { const v = (i / 26); const [x, y] = m(0.4 + r(i + 40, 0.18), 0.12 + v * 0.72); const k = r(i + 9, 24) - 12; p.l(`M${x - 34} ${y + k * 0.5 + 3}C${x - 12} ${y - 6} ${x + 12} ${y + 8} ${x + 32} ${y - k * 0.5 + 3}`, '#1d4a1b', 11).l(`M${x - 34} ${y + k * 0.5}C${x - 12} ${y - 9} ${x + 12} ${y + 5} ${x + 32} ${y - k * 0.5}`, i % 3 ? '#4f9a35' : '#6bb544', 9).l(`M${x - 28} ${y + k * 0.5 - 3}C${x - 12} ${y - 11} ${x + 4} ${y - 2} ${x + 18} ${y - k * 0.3 - 3}`, '#b8e08a', 1.8, { o: 0.7 }); }
    for (let i = 0; i < 15; i++) { const v = (i / 15); const [x, y] = m(0.72 + r(i + 77, 0.2), 0.12 + v * 0.7); p.e(x + 1, y + 5, 25, 17, '#8a6414').e(x, y, 25, 17, p.rad(x - 8, y - 7, 28, 20, [0, '#fff3c0'], [0.55, '#f0cd62'], [1, '#c99a2c']), { t: `rotate(${r(i, 40) - 20} ${x} ${y})` }); for (let k = 0; k < 3; k++) p.e(x - 10 + r(i * 3 + k, 22), y - 6 + r(i * 5 + k, 10), 2.6, 1.8, '#3f8a33'); }
  });
  p.l('M96 172H384', '#ffffff', 3, { o: 0.9 }).l('M66 300C76 336 92 360 112 366', '#ffffff', 4, { o: 0.6 });
});
