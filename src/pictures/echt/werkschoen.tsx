import { r1 } from '../kit';
import { teken, type Teken } from './teken';

/** The boot of the safety shoes: leather, the steel nose, a sole with a profile. */
export const werkschoen = (donker: boolean) => (donker ? schoenAchter() : schoenVoor());
const laars = (p: Teken, k: readonly [string, string, string]) => {
  const zool = 'M66 350C60 372 62 390 74 392H176L186 380L202 392H398C414 390 418 372 414 350Z';
  p.p(zool, p.lin(0, 346, 0, 394, [0, '#39434a'], [0.4, '#22292e'], [1, '#0a0d0f'])); for (const x of [92, 118, 144, 226, 256, 286, 316, 346, 376]) p.l(`M${x} 376L${x + 5} 391`, '#59646c', 4);
  const leer = 'M84 112C80 104 92 98 116 98C150 96 186 98 200 104C206 146 212 178 226 200C262 238 322 240 370 262C402 278 414 312 414 350H68C58 312 82 268 86 224C88 184 86 150 84 112Z';
  p.v(leer, p.lin(70, 100, 400, 360, [0, k[0]], [0.5, k[1]], [1, k[2]]), () => {
    p.p('M60 258C100 250 130 274 136 352H56Z', k[2], { o: 0.45 }).p('M296 226C336 240 392 254 420 352H304C316 310 312 262 296 226Z', p.lin(300, 240, 410, 350, [0, '#f4f7f8'], [0.45, '#aab5bc'], [1, '#59646c'])).p('M326 262C352 270 376 284 388 306C364 294 344 288 328 286Z', '#ffffff', { o: 0.75 });
    p.l('M296 226C314 262 316 310 304 352M136 352C130 274 100 250 62 258', k[2], 3).l('M290 230C306 264 308 310 296 352M144 352C138 268 104 242 64 250', '#f0c890', 2, { dash: '7 6', o: 0.8 }).l('M96 140C98 180 98 214 90 244', '#ffffff', 7, { o: 0.18 }).p('M174 196C196 206 210 216 226 232L196 270C176 252 168 226 174 196Z', k[2], { o: 0.35 });
  });
  // The padded collar, the tongue, eyelets and laces, the pull loop at the heel
  p.p('M76 104C76 92 92 86 118 86C150 84 188 86 204 94C212 100 210 114 202 118C166 108 124 110 86 122C78 120 76 112 76 104Z', p.lin(0, 86, 0, 120, [0, '#59646c'], [1, '#22292e'])).p('M168 90C182 72 212 70 222 80L226 112L202 110Z', p.lin(170, 74, 226, 112, [0, k[0]], [1, k[2]])).l('M80 118C66 106 68 86 86 92', '#22292e', 7);
  for (let i = 0; i < 5; i++) { const [x, y] = [180 + i * 4 + (i > 2 ? (i - 2) * 9 : 0), 126 + i * 24]; p.e(x, y, 5.4, 5.4, '#dfe6e9').e(x, y, 2.4, 2.4, '#39434a').l(`M${x} ${y}C${x + 12} ${y - 6} ${x + 22} ${y - 2} ${x + 30} ${y + 9}`, '#8a5e10', 8).l(`M${x} ${y}C${x + 12} ${y - 6} ${x + 22} ${y - 2} ${x + 30} ${y + 9}`, '#f6c21c', 5); }
  p.l('M186 122C160 126 150 146 162 154S190 138 188 122C196 148 214 158 222 148', '#f6c21c', 5).l('M68 350H414', '#f0b429', 6);
};
const schoenVoor = teken('werkschoen', (p) => laars(p, ['#c98a4e', '#9a5f2c', '#5c3414']));
const schoenAchter = teken('werkschoen-achter', (p) => laars(p, ['#9a6433', '#70421c', '#40220c']));
/**
 * A leather safety boot seen from the side, toe to the right: padded collar and pull tab, laces in
 * eyelets, a silver steel toe cap, a yellow welt and a thick sole with a heel and deep tread (what
 * makes it a safety boot and not a shoe). Drawn in the 120 box, 90 wide and 81 tall at s = 1, with
 * its top left corner (the pull tab) near (16, 18); (x, y) moves it, s scales it from (0, 0).
 * `dark` gives the second boot of a pair, a step darker.
 */
export function Boot({ x = 0, y = 0, s = 1, dark = false }: { x?: number; y?: number; s?: number; dark?: boolean }) {
  return <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s})`}>{werkschoen(dark)}</g>;
}
