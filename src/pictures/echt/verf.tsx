import type { JSX } from 'react';
import { kijk, voor, zij } from './ruimte';
import { blok, teken, tint } from './teken';

const vlakken: Record<string, () => JSX.Element> = {};
const r = kijk(420, 24, 350, { hoek: 20, neer: 7, ver: 1700 }, [14, 446, 446]);
const vier = (...q: [number, number][]) => `M${q.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
/** A planed board painted in one colour, the brush with the same paint before it: the picture of a colour word. */
export function Verfvlak({ kleur }: { kleur: string }) {
  vlakken[kleur] ??= teken(`verf${kleur.slice(1)}`, (p) => {
    let zaad = 11;
    const kans = () => (zaad = (zaad * 16807) % 2147483647) / 2147483647;
    p.p(vier(r(-4, 0, 0), r(424, 0, 0), r(440, 90, 0), r(24, 90, 0)), '#000000', { o: 0.24 });
    p.p(vier(r(420, 0, 0), r(420, 24, 0), r(420, 24, 350), r(420, 0, 350)), '#9a7246').p(vier(r(0, 0, 350), r(420, 0, 350), r(420, 24, 350), r(0, 24, 350)), '#f0dab4');
    p.op(voor(r, 350, 420), () => p.l('M6 0V350M13 0V350M18 0V350', '#6f4f2c', 1.4, { o: 0.5 }));
    p.op(zij(r, 350), () => {
      p.p(blok(0, 0, 420, 350), '#dfc095');
      for (let i = 0; i < 25; i++) { const y = 8 + i * 13.6; p.l(`M0 ${y}C110 ${(y + kans() * 14 - 7).toFixed(1)} 250 ${(y + kans() * 16 - 8).toFixed(1)} 420 ${(y + kans() * 8 - 4).toFixed(1)}`, '#b98f5a', 1.6, { o: 0.55 }); }
      // Four strokes of the brush, one over the other, with the ragged ends the hairs leave
      for (let b = 0; b < 4; b++) {
        const y0 = 22 + b * 75; const [li, re] = [22 + kans() * 16, 392 - kans() * 18];
        let haren = '';
        for (let i = 0; i < 25; i++) { const y = y0 + 1 + i * 3.16; haren += `M${(li + kans() * 16).toFixed(1)} ${y.toFixed(1)}L${(re - Math.abs(i - 12) * 0.9 + kans() * 26 - 13).toFixed(1)} ${(y + kans() * 2 - 1).toFixed(1)}`; }
        p.p(blok(li + 12, y0, re - li - 34, 78), kleur).l(haren, kleur, 3.6);
        let licht = ''; let donker = '';
        for (let i = 0; i < 9; i++) { const y = y0 + 5 + i * 8.4; const s = `M${(li + 8 + kans() * 40).toFixed(1)} ${y.toFixed(1)}C150 ${(y + kans() * 4 - 2).toFixed(1)} 280 ${(y + kans() * 4 - 2).toFixed(1)} ${(re - 12 - kans() * 60).toFixed(1)} ${y.toFixed(1)}`; if (i % 2) licht += s; else donker += s; }
        p.l(licht, tint(kleur, 0.42), 2.4, { o: 0.5 }).l(donker, tint(kleur, -0.3), 2, { o: 0.4 }).l(`M${(li + 6).toFixed(1)} ${y0 + 76}H${(re - 8).toFixed(1)}`, tint(kleur, -0.4), 3, { o: 0.45 });
      }
    });
    // The brush, resting with its wet hairs on the paint
    p.g('translate(306 328) rotate(38)', () => {
      p.p('M-34 -44C-38 -12 -34 14 -26 34C-10 46 14 44 28 32C36 10 38 -14 34 -44Z', '#000000', { o: 0.22, t: 'translate(-10 12)' }).p('M-20 -96H20L16 -196C16 -214 -16 -214 -16 -196Z', '#000000', { o: 0.18, t: 'translate(-12 14)' });
      p.p('M-17 -92H17C15 -120 11 -140 12 -168C13 -192 9 -206 0 -206S-13 -192 -12 -168C-11 -140 -15 -120 -17 -92Z', p.lin(-16, 0, 16, 0, [0, '#c98a4a'], [0.3, '#f3c88e'], [1, '#7d4a1c'])).e(0, -192, 4.5, 4.5, '#4a2a0e');
      p.p('M-33 -42C-37 -14 -34 12 -26 32C-10 44 14 42 27 30C35 10 37 -14 33 -42Z', '#e9d3a2').l('M-22 -40L-24 0M-12 -40L-13 4M-2 -40V6M8 -40L9 4M18 -40L20 0', '#a8834a', 2, { o: 0.7 });
      p.p('M-35 -8L-26 -14L-18 -4L-8 -13L2 -3L12 -12L22 -4L35 -10C35 8 32 20 27 30C14 42 -10 44 -26 32C-32 18 -35 6 -35 -8Z', p.lin(-34, -10, 34, 40, [0, tint(kleur, 0.35)], [0.45, kleur], [1, tint(kleur, -0.35)]));
      p.p(blok(-36, -96, 72, 56, 4), p.lin(-36, 0, 36, 0, [0, '#7b8a93'], [0.28, '#ffffff'], [0.6, '#aab6bc'], [1, '#4d5a62'])).l('M-36 -86H36M-36 -50H36', '#59656c', 2, { o: 0.7 }); for (const x of [-22, 0, 22]) p.e(x, -68, 3, 3, '#59656c');
    });
  });
  return vlakken[kleur]();
}
