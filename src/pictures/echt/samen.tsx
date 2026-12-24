import { gezicht, hoofddoek, huid, kortHaar, meng, type Kop } from './mensen';
import { teken, type Teken } from './teken';

const AMINA: Kop = { huid: huid('#b9774d'), gezicht: 'praat', iris: '#3a2114', wenkbrauw: '#2a1711', zacht: true };
const HENK: Kop = { huid: huid('#e4ab85'), gezicht: 'lach', iris: '#5b7f95', wenkbrauw: '#a3a29d', ouder: true };

/** Shoulders and chest at three quarters, looking right. Local to the head. */
export function romp(p: Teken, kleur: string): void {
  p.v(
    'M-116 158C-150 170 -176 196 -184 250L-194 360H150L146 236C142 192 122 168 84 158C40 176 -60 178 -116 158Z',
    p.lin(-170, 150, 130, 360, [0, meng(kleur, '#ffffff', 0.25)], [0.4, kleur], [1, meng(kleur, '#0b1020', 0.5)]),
    () => {
      p.l('M-122 360C-130 310 -128 270 -112 236M96 360C108 310 108 270 98 232', meng(kleur, '#0b1020', 0.55), 5, { o: 0.6 });
      p.gloed(-150, 230, 26, 60, '#ffffff', 0.18, 'rotate(14 -150 230)');
    },
  );
}

/** Two people who talk: three quarters toward each other, she speaks, he listens with a smile. */
export const praten = teken('praten', (p) => {
  p.g('translate(120 268) scale(.72)', () => {
    romp(p, '#3f9a5c');
    hoofddoek(p, '#7b45ab', AMINA);
  });
  p.g('translate(364 268) scale(-.72 .72)', () => {
    const h = HENK.huid;
    p.p('M-62 40C-52 90 -56 130 -80 168L40 210L48 170C34 150 30 130 32 108Z', p.lin(0, 60, 0, 180, [0, h.schaduw], [0.5, meng(h.basis, h.schaduw, 0.45)], [1, h.basis]));
    romp(p, '#2f4f78');
    p.p('M-82 150C-70 142 -62 140 -56 146L6 214L44 152C54 150 62 154 70 162L24 262L-20 256Z', p.lin(-60, 140, 40, 250, [0, '#ffffff'], [1, '#cbd5df'])).p(
      'M-44 158L6 214L36 164C20 176 -20 176 -44 158Z',
      p.lin(0, 150, 0, 214, [0, h.schaduw], [1, h.basis]),
    );
    gezicht(p, HENK);
    kortHaar(p, '#b9bcbc', h);
    // Moustache and glasses
    p.p('M0 52C10 42 28 40 38 45C48 40 60 42 68 50C60 54 48 53 38 52C26 54 10 56 0 52Z', p.lin(0, 40, 0, 56, [0, '#e9e9e6'], [1, '#a9aaa8'])).l('M8 50C16 46 26 45 34 48M44 48C52 45 58 46 64 49', '#8f908e', 1.4, {
      o: 0.7,
    });
    p.p('M-18 -20H28Q33 -20 32 -14L30 6Q28 15 20 15H-6Q-15 15 -17 6L-20 -13Q-21 -20 -18 -20Z', '#dff0f6', { o: 0.22, stroke: '#23282d', sw: 4 }).p(
      'M50 -20H78Q82 -20 81 -14L79 6Q77 14 71 14H59Q52 14 51 6L48 -13Q47 -20 50 -20Z',
      '#dff0f6',
      { o: 0.22, stroke: '#23282d', sw: 4 },
    );
    p.l(
      'M-18 -20H28Q33 -20 32 -14L30 6Q28 15 20 15H-6Q-15 15 -17 6L-20 -13Q-21 -20 -18 -20ZM50 -20H78Q82 -20 81 -14L79 6Q77 14 71 14H59Q52 14 51 6L48 -13Q47 -20 50 -20ZM32 -13Q40 -20 48 -13M-20 -13L-62 -8',
      '#23282d',
      3.6,
    );
  });
});
