import { blok, teken } from './teken';

/** Small things beside people, in "Echt licht": a fever thermometer, a straw hat, a strawberry bed, a shop shelf. */

/** A digital fever thermometer: the steel tip at (0, 0), the body to the right. */
export const koortsstaaf = teken('koortsstaaf', (p) => {
  p.p('M-4 -5Q-8 0 -4 5L26 8V-8Z', p.lin(0, -8, 0, 8, [0, '#ffffff'], [0.6, '#aab5bc'], [1, '#59646c'])).p('M24 -8C44 -9 52 -17 70 -18H150Q162 -18 162 0Q162 18 150 18H70C52 17 44 9 24 8Z', p.lin(0, -18, 0, 18, [0, '#ffffff'], [0.6, '#eef2f4'], [1, '#a9b6bd'])).p(blok(78, -10, 44, 20, 4), '#3a464e').p(blok(81, -7, 38, 14, 2), '#ff8a72').l('M88 0H101M107 0H113', '#5a1a12', 4.4).e(142, 0, 9, 10, '#2f8fc4').l('M66 -14H148', '#ffffff', 3);
});

/** A straw sun hat seen from the front, its brim's middle at (0, 0). */
export const strohoed = teken('strohoed', (p) => {
  const s = p.lin(-90, -60, 90, 20, [0, '#f7e2ae'], [0.5, '#e2bd76'], [1, '#a9783a']); p.p('M-92 4C-84 -16 -50 -24 0 -24C50 -24 84 -16 92 4C74 14 46 6 0 6C-46 6 -74 14 -92 4Z', s).p('M-78 7C-50 2 -30 10 0 10C30 10 50 2 78 7C52 16 30 20 0 20C-30 20 -52 16 -78 7Z', '#7a5426', { o: 0.55 });
  p.l('M-84 0C-60 -14 -34 -17 0 -17C34 -17 60 -14 84 0M-74 3C-50 -7 -28 -10 0 -10C28 -10 50 -7 74 3', '#a9783a', 1.6, { o: 0.7 }); const k = 'M-44 -14C-46 -42 -36 -64 -14 -66C-6 -61 6 -61 14 -66C36 -64 46 -42 44 -14C22 -7 -22 -7 -44 -14Z'; p.p(k, s).v(k, 'none', () => { for (let i = 0; i < 8; i++) p.l(`M-48 ${-60 + i * 7}C-20 ${-53 + i * 7} 20 ${-53 + i * 7} 48 ${-60 + i * 7}`, '#a9783a', 1.5, { o: 0.6 }); }).p('M-44 -26C-22 -18 22 -18 44 -26V-13C22 -5 -22 -5 -44 -13Z', p.lin(-44, 0, 44, 0, [0, '#d8493c'], [1, '#8d1f18'])).p('M-14 -66C-6 -61 6 -61 14 -66C8 -54 -8 -54 -14 -66Z', '#8a5f2c', { o: 0.5 });
});

/** A raised bed of soil with strawberry plants at both ends; its top at y 392. */
export const aardbeibed = teken('aardbeibed', (p) => {
  const d = 'M14 418C22 396 46 388 80 390C160 384 320 386 400 390C436 388 458 398 466 418C468 436 450 440 420 440H60C28 440 12 434 14 418Z'; p.p(d, p.lin(0, 386, 0, 440, [0, '#8a6242'], [0.4, '#5f4029'], [1, '#33200f'])).v(d, 'none', () => { for (let i = 0; i < 60; i++) { const x = 20 + ((i * 0.618) % 1) * 440; const y = 392 + ((i * 0.7549) % 1) * 46; p.e(x, y, 3 + (i % 4), 2 + (i % 3), i % 2 ? '#a37a55' : '#26160a', { o: 0.6 }); } });
  for (const [cx, k] of [[70, 1], [408, 1.06]] as const) p.g(`translate(${cx} 396) scale(${k})`, () => { for (const [a, l] of [[-76, 48], [-46, 60], [-14, 64], [20, 62], [52, 56], [80, 44], [-34, 34], [4, 36], [40, 32]] as const) p.g(`rotate(${a})`, () => { p.l(`M0 0C2 ${-l * 0.4} -2 ${-l * 0.6} 0 ${-l * 0.7}`, '#5f8f3a', 3.4); for (const b of [-46, 46, 0]) p.p('M0 0C-13 -8 -14 -24 -5 -32L0 -28L5 -32C14 -24 13 -8 0 0Z', p.lin(-12, -30, 12, 0, [0, '#7fc25a'], [1, '#2f6b2a']), { t: `translate(0 ${-l * 0.68}) rotate(${b})` }).l(`M0 0V-24`, '#b9e08f', 1.6, { t: `translate(0 ${-l * 0.68}) rotate(${b})`, o: 0.7 }); }); for (const [x, y] of [[-20, -6], [16, -2], [34, -10]]) p.p(`M${x - 9} ${y - 9}C${x - 4} ${y - 14} ${x + 4} ${y - 14} ${x + 9} ${y - 9}C${x + 9} ${y + 2} ${x + 4} ${y + 9} ${x} ${y + 12}C${x - 4} ${y + 9} ${x - 9} ${y + 2} ${x - 9} ${y - 9}Z`, p.rad(x - 3, y - 6, 16, 18, [0, '#ff7a64'], [1, '#b31e1a'])).p(`M${x - 9} ${y - 10}L${x} ${y - 16}L${x + 9} ${y - 10}L${x} ${y - 7}Z`, '#4f8f34'); });
});

/** A narrow shop shelf in three boards, seen a little from the right; board tops at y 172 and 292. */
export const smalrek = teken('smalrek', (p) => {
  p.p('M196 58L216 48V414L196 424Z', '#59646c').p(blok(14, 58, 184, 366, 2), p.lin(14, 58, 198, 424, [0, '#eef2f4'], [1, '#a4b0b7'])); let g = ''; for (let r = 0; r < 15; r++) for (let i = 0; i < 9; i++) g += `M${30 + i * 19} ${72 + r * 23}v6`; p.l(g, '#8b98a1', 3, { o: 0.7 });
  for (const y of [172, 292, 398]) p.p(`M18 ${y - 12}H196L206 ${y}H8Z`, p.lin(0, y - 12, 0, y, [0, '#b5c0c6'], [1, '#ffffff'])).p(`M8 ${y}H206V${y + 20}H8Z`, p.lin(0, y, 0, y + 20, [0, '#dfe5e8'], [0.25, '#98a5ad'], [1, '#59646c'])).p(blok(26, y + 4, 44, 12, 1.5), '#ffffff').p(blok(132, y + 4, 44, 12, 1.5), '#ffffff').l(`M32 ${y + 10}h20M138 ${y + 10}h20`, '#59646c', 3).p(blok(58, y + 6, 9, 8, 1), '#d2402f').p(blok(164, y + 6, 9, 8, 1), '#d2402f').p(`M14 ${y + 20}H200V${y + 34}H14Z`, p.lin(0, y + 20, 0, y + 34, [0, '#39434a', 0.45], [1, '#39434a', 0]));
});
