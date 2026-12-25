import { teken, type Teken } from './teken';

/** Smoke, steam and dust: soft plumes that run into each other, dark below and light above; never a pile of balls. */
type Wolk = [x: number, y: number, r: number];
/** A plume from (90, 470) that widens as it rises to the right. */
const PLUIM: Wolk[] = [[92, 452, 26], [104, 410, 38], [92, 366, 46], [122, 330, 54], [112, 280, 60], [164, 262, 62], [150, 208, 70], [222, 212, 76], [206, 142, 78], [284, 156, 88], [270, 90, 74], [350, 112, 82], [352, 62, 54], [410, 86, 56]];
/** A plume that goes straight up from (240, 470). */
const RECHT: Wolk[] = [[240, 456, 26], [232, 414, 38], [256, 372, 46], [228, 330, 58], [272, 290, 66], [214, 262, 70], [262, 216, 84], [186, 200, 78], [316, 206, 76], [146, 148, 74], [232, 134, 92], [330, 136, 84], [188, 84, 68], [286, 74, 72]];

function rook(p: Teken, wolken: Wolk[], [licht, midden, donker]: [string, string, string], o = 1): void {
  // The body, then the curls: each one light at the top left and dark where the next begins
  for (const [x, y, r] of wolken) p.gloed(x + r * 0.1, y + r * 0.14, r * 1.36, r * 1.24, donker, 0.62 * o);
  wolken.forEach(([x, y, r], i) => {
    p.gloed(x, y, r * 1.12, r * 1.02, midden, 0.86 * o);
    p.gloed(x - r * 0.26, y - r * 0.3, r * 0.74, r * 0.62, licht, 0.84 * o, `rotate(-24 ${x} ${y})`);
    if (i % 2) p.l(`M${x - r * 0.1} ${y + r * 0.52}C${x + r * 0.36} ${y + r * 0.56} ${x + r * 0.62} ${y + r * 0.2} ${x + r * 0.5} ${y - r * 0.14}`, donker, r * 0.1, { o: 0.34 * o });
  });
}
const GRIJS: [string, string, string] = ['#c5cbcf', '#8a9299', '#444c54'];
const WIT: [string, string, string] = ['#ffffff', '#e4eaed', '#a9b6be'];
const STOF: [string, string, string] = ['#e6cfa8', '#c0a075', '#8a6a44'];
const plaat = {
  grijs: teken('rook-grijs', (p) => rook(p, PLUIM, GRIJS)),
  wit: teken('rook-wit', (p) => rook(p, PLUIM, WIT)),
  stof: teken('rook-stof', (p) => rook(p, PLUIM, STOF)),
  grijsRecht: teken('rook-recht', (p) => rook(p, RECHT, GRIJS)),
  witRecht: teken('stoom-recht', (p) => rook(p, RECHT, WIT)),
};

/** The plume with its foot on (x, y), `h` high; `recht`: straight up instead of to the right; `links`: to the left. */
export function Rook({ x, y, h, soort = 'grijs', recht = false, links = false }: { x: number; y: number; h: number; soort?: 'grijs' | 'wit' | 'stof'; recht?: boolean; links?: boolean }) {
  const k = h / 117;
  return <g transform={`translate(${x} ${y - 117 * k}) scale(${links ? -k : k} ${k}) translate(${recht ? -60 : -23} 0)`}>{plaat[recht && soort !== 'stof' ? (`${soort}Recht` as 'grijsRecht') : soort]()}</g>;
}
