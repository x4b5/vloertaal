import type { JSX } from 'react';
import { teken, type Teken } from './teken';

/** A drinking glass on the table, `vol`: how high the water stands (0 empty). */
export function drinkglas(p: Teken, vol: number, schaduw = true): void {
  if (schaduw) p.gloed(262, 436, 150, 22, '#20303c', 0.4).gloed(300, 440, 90, 14, '#7ec4ee', 0.5);
  const buiten = 'M128 52L160 420C162 440 318 440 320 420L352 52C330 74 150 74 128 52Z';
  p.p(buiten, p.lin(128, 0, 352, 0, [0, '#8fb2c6', 0.75], [0.1, '#eef8fd', 0.5], [0.3, '#ffffff', 0.25], [0.7, '#d6ebf5', 0.35], [0.9, '#f7fcff', 0.6], [1, '#7ea3b8', 0.8]));
  if (vol) {
    const y = 400 - vol * 320;
    const dx = ((y - 52) / 368) * 32;
    const [l, r] = [138 + dx, 342 - dx];
    p.p(`M${l} ${y}L166 398C170 412 310 412 314 398L${r} ${y}Z`, p.lin(l, 0, r, 0, [0, '#3f93c4', 0.85], [0.18, '#9bd6f3', 0.75], [0.5, '#c5e9f9', 0.6], [0.8, '#74bfe6', 0.75], [1, '#2f7fae', 0.9]));
    p.e(240, y, (r - l) / 2, 15, p.lin(l, y - 14, r, y + 14, [0, '#6fbbe2'], [0.5, '#e3f6fe'], [1, '#8ccdee'])).l(`M${l + 4} ${y + 3}C${l + 40} ${y + 17} ${r - 40} ${y + 17} ${r - 4} ${y + 3}`, '#ffffff', 3, { o: 0.9 });
    p.l(`M${l + 26} ${y + 34}L${l + 40} 372`, '#ffffff', 11, { o: 0.65 });
    for (const [x, v, s] of [[214, 300, 5], [262, 250, 4], [288, 330, 5], [236, 352, 3.4], [276, 210, 3]] as const) if (v > y + 26) p.e(x, v, s, s, '#ffffff', { o: 0.6 });
  } else p.l('M168 92L188 372', '#ffffff', 13, { o: 0.75 }).l('M318 110L304 300', '#ffffff', 6, { o: 0.6 });
  // The thick bottom and the rim
  p.p('M160 412C166 394 314 394 320 412L320 420C318 440 162 440 160 420Z', p.lin(160, 0, 320, 0, [0, '#6f9ab2'], [0.2, '#f4fbff'], [0.45, '#a9cfe2'], [0.7, '#ffffff'], [1, '#7aa6bd'])).l('M170 422C200 434 280 434 310 422', '#5f8ba4', 3, { o: 0.6 });
  p.e(240, 52, 112, 19, 'none', { stroke: '#8fb0c2', sw: 6 }).e(240, 52, 112, 19, 'none', { stroke: '#ffffff', sw: 2.6 });
}

const gevuld = new Map<number, () => JSX.Element>();
/** The drinking glass, `w` wide and `h` high on `base`, filled to `level` (0 to 1); `mark` draws the line it should be filled to. */
export function Glas({ cx, base = 104, w = 44, h = 66, level, mark }: { cx: number; base?: number; w?: number; h?: number; level: number; mark?: number }) {
  if (!gevuld.has(level)) gevuld.set(level, teken(`glas-${Math.round(level * 100)}`, (p) => drinkglas(p, level)));
  const [k, m] = [(w * 1.08) / 56, h / 97];
  const y = (v: number) => base - (109 - (400 - v * 320) / 4) * m;
  return (
    <g>
      <g transform={`translate(${(cx - 60 * k).toFixed(2)} ${(base - 109 * m).toFixed(2)}) scale(${k.toFixed(3)} ${m.toFixed(3)})`}>{gevuld.get(level)!()}</g>
      {mark !== undefined && <path d={`M${cx - w / 2 - 4} ${y(mark)}H${cx + w / 2 + 4}`} stroke="#39434b" strokeWidth="3" strokeDasharray="5 3" />}
    </g>
  );
}
