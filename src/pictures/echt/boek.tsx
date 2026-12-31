import type { JSX } from 'react';
import { teken, tint } from './teken';

/**
 * An open book held up, its pages towards us (the owner, 25 December 2026: "dat boek mag ook iets realistischer"):
 * the cover sticks out all round, a stack of pages lies on each half, and the top page curves down into the
 * fold. 88 wide in the middle of the card, its lower edge at y 113. `plaat`: a picture on the left page (a
 * children's book); `leeg`: no print, the picture puts its own on it.
 */
const boek = (id: string, kleur: string, plaat?: 'plaat' | 'leeg') => teken(id, (p) => {
  // One half: `s` is -1 for the left. x runs from the fold (0) to the outer edge
  const X = (s: number, x: number) => Math.round((240 + s * x) * 10) / 10;
  // The cover: two boards and the spine between them
  for (const s of [-1, 1]) {
    p.p(`M${X(s, 0)} 324L${X(s, 170)} 304Q${X(s, 177)} 303 ${X(s, 177)} 310V434Q${X(s, 177)} 441 ${X(s, 170)} 442L${X(s, 0)} 456Z`, p.lin(X(s, 0), 0, X(s, 177), 0, [0, tint(kleur, -0.45)], [0.2, s < 0 ? tint(kleur, 0.08) : kleur], [1, s < 0 ? tint(kleur, 0.18) : tint(kleur, -0.28)]));
    p.l(`M${X(s, 6)} 455L${X(s, 170)} 441.4Q${X(s, 176)} 440.6 ${X(s, 176)} 434`, tint(kleur, -0.45), 2.4);
  }
  p.p('M228 325Q240 329 252 325V455Q240 460 228 455Z', p.lin(228, 0, 252, 0, [0, tint(kleur, -0.4)], [0.5, tint(kleur, 0.05)], [1, tint(kleur, -0.5)]));
  for (const s of [-1, 1]) {
    // The pages under the top one: their edges at the side and below, each a little further out
    for (let i = 5; i > 0; i--) {
      const u = i * 1.9;
      p.p(`M${X(s, 0)} ${328 + u}C${X(s, 26)} ${296 + u * 0.4} ${X(s, 96)} 292 ${X(s, 158 + u)} ${302 + u * 0.7}L${X(s, 159 + u)} ${420 + u * 1.5}C${X(s, 100)} ${410 + u * 1.7} ${X(s, 30)} ${412 + u * 1.7} ${X(s, 0)} ${440 + u * 1.2}Z`, i % 2 ? '#e4dac4' : '#f6f0e2', { stroke: '#b5a88c', sw: 0.7 });
    }
    const blad = `M${X(s, 0)} 328C${X(s, 26)} 296 ${X(s, 96)} 290 ${X(s, 158)} 302L${X(s, 159)} 420C${X(s, 100)} 408 ${X(s, 30)} 410 ${X(s, 0)} 440Z`;
    p.v(blad, p.lin(X(s, 0), 0, X(s, 159), 0, [0, '#a89c86'], [0.07, '#d9cfbc'], [0.2, '#f7f2e7'], [0.5, '#fffdf7'], [1, s < 0 ? '#f6f0e4' : '#e2d9c8']), () => {
      // The lines of print follow the curve of the paper
      const regel = (y: number, van: number, tot: number, w = 3.4, c = '#6d7377') => {
        const h = (x: number) => Math.round((y + 22 * Math.exp(-x / 20) - 5 * Math.sin((x / 159) * 3.1)) * 10) / 10;
        const [a, b] = [van + (tot - van) / 3, van + ((tot - van) * 2) / 3];
        p.l(`M${X(s, van)} ${h(van)}C${X(s, a)} ${h(a)} ${X(s, b)} ${h(b)} ${X(s, tot)} ${h(tot)}`, c, w, { o: 0.85 });
      };
      if (plaat === 'leeg') return;
      if (plaat && s < 0) {
        p.p('M108 318C140 308 180 308 214 324V404C184 394 140 394 108 402Z', p.lin(0, 310, 0, 404, [0, '#a9d9f2'], [0.6, '#e4f4fb'], [0.62, '#8cc063'], [1, '#5c9440']));
        p.e(136, 334, 11, 11, p.rad(133, 331, 13, 13, [0, '#fff0a0'], [1, '#f2b820'])).p('M168 382V352L188 336L207 354V386Z', '#e9d4b0').p('M162 355L188 331L213 357L206 359L188 341L168 359Z', '#b3322a').p('M182 384V364H194V385Z', '#6f4522').l('M136 388V368', '#6f4522', 5).e(136, 360, 14, 13, p.rad(132, 355, 17, 16, [0, '#7fc05a'], [1, '#2f6b2c']));
      } else {
        if (s < 0) regel(326, 40, 112, 6, '#39434a');
        for (let i = s < 0 ? 1 : 0; i < 7; i++) regel(324 + i * 13, 24, i === 6 ? 84 : i === 3 ? 122 : 142);
      }
    });
    p.l(`M${X(s, 3)} 325C${X(s, 26)} 296 ${X(s, 96)} 290 ${X(s, 158)} 302`, '#ffffff', 1.6, { o: 0.8 });
  }
  p.l('M240 329V440', '#6b5f4b', 2, { o: 0.7 });
});
export const blauwBoek = boek('open-boek-blauw', '#2b5f96');
export const roodBoek = boek('open-boek-rood', '#b3322a');
export const prentenboek = boek('open-prentenboek', '#c23a2e', 'plaat');
/** Two tall, empty books, for a page of one's own: y 34 to 102 in the card, the fold at x 60. */
const [leegNavy, leegBlauw] = [boek('leeg-boek-navy', '#27405f', 'leeg'), boek('leeg-boek-blauw', '#2b6ca3', 'leeg')];
const hoog = (deel: JSX.Element) => <g transform="translate(-16.2 -98) scale(1.27 1.75)">{deel}</g>;
export const logBoek = () => hoog(leegNavy());
export const handBoek = () => hoog(leegBlauw());
