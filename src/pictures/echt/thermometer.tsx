import type { ReactNode } from 'react';
import { blok, teken, tint, type Teken } from './teken';

/** The thermometer on the wall: a glass tube on a board with an even scale (no digits). The liquid is apart, so it can rise and fall. */
const plaat = (naam: string, hout: string) => teken(naam, (p: Teken) => {
  // The board, its edge, and the shade it throws
  p.gloed(250, 250, 90, 236, '#1c2a33', 0.22);
  p.p(blok(180, 14, 128, 452, 26), tint(hout, -0.45), { t: 'translate(9 5)' });
  p.p(blok(180, 14, 128, 452, 26), p.lin(180, 0, 308, 60, [0, tint(hout, 0.35)], [0.5, hout], [1, tint(hout, -0.14)]));
  p.l('M206 17H282', '#ffffff', 3, { o: 0.7 });
  p.e(244, 36, 7, 7, '#8b989f').e(243, 34.6, 4, 4, '#e9eef0').l('M239 39L249 33', '#5a666d', 1.6);
  // The scale on both sides of the tube
  let kort = '', lang = '';
  for (let i = 0; i <= 24; i++) { const y = 74 + i * 12; if (i % 4) kort += `M208 ${y}H219M269 ${y}H280`; else lang += `M198 ${y}H219M269 ${y}H290`; }
  p.l(kort, '#5a666d', 2.4, { cap: 'butt' }).l(lang, '#2c363c', 4, { cap: 'butt' });
  // The glass
  p.p('M229 68C229 58 236 52 244 52C252 52 259 58 259 68V380C272 387 280 399 280 413C280 433 264 448 244 448C224 448 208 433 208 413C208 399 216 387 229 380Z', p.lin(208, 0, 280, 0, [0, '#93a5ae'], [0.3, '#f7fbfc'], [0.6, '#dbe6ea'], [1, '#8a9ca6']));
  p.p('M235 70C235 62 239 58 244 58C249 58 253 62 253 70V384C266 390 274 401 274 413C274 429 260 442 244 442C228 442 214 429 214 413C214 401 222 390 235 384Z', '#eef5f7');
});
const wit = plaat('thermometer-plaat', '#eceae2');
const houten = plaat('thermometer-hout', '#c99a62');
const bol = (naam: string, k: string) => teken(naam, (p) => {
  p.e(244, 413, 25, 25, p.rad(236, 404, 34, 34, [0, tint(k, 0.4)], [0.5, k], [1, tint(k, -0.5)])).gloed(235, 402, 8, 10, '#ffffff', 0.85);
});
const rood = bol('thermometer-rood', '#d8301f');
const blauw = bol('thermometer-blauw', '#1f7fc4');
const glans = teken('thermometer-glans', (p) => { p.l('M238 72V372', '#ffffff', 3.4, { o: 0.65 }); });

/**
 * (x, y) is the middle of the foot, `h` its height, `stand` how high the liquid is (0–1). `om` wraps the
 * liquid (a <Move>), so it can rise. The board spans about 0.29 of the height.
 */
export function Thermometer({ x, y, h = 100, stand = 0.6, koud = false, hout = false, om }: { x: number; y: number; h?: number; stand?: number; koud?: boolean; hout?: boolean; om?: (vloeistof: ReactNode) => ReactNode }) {
  const top = 98 - 80 * stand;
  const vloeistof = <rect x="59.2" y={top} width="3.8" height={100 - top} rx="1.6" fill={koud ? '#1f7fc4' : '#d8301f'} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${h / 114}) translate(-61 -117)`}>
      {hout ? houten() : wit()}
      {om ? om(vloeistof) : vloeistof}
      {koud ? blauw() : rood()}
      {glans()}
    </g>
  );
}
