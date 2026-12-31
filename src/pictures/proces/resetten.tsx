import type { JSX } from 'react';
import { KastKnop } from '../echt/loods';
import { Hand, PAL, SKIN, r1 } from '../kit';
import { Film, Langs } from '../film';
import { zacht } from '../gang';

/** Where a pressing hand's wrist goes (kit `Hand pose="press"`, mirrored) so that the pad of its index finger lands on (tx, ty). */
const wrist = (tx: number, ty: number, rot: number, s: number): [number, number] => {
  const a = (rot * Math.PI) / 180;
  const [fx, fy] = [5 * s, -46 * s];
  return [r1(tx - (fx * Math.cos(a) - fy * Math.sin(a))), r1(ty - (fx * Math.sin(a) + fy * Math.cos(a)))];
};

export default {
  // "resetten": to reset (clear a fault) — a panel with two lamps at the top, the red one dark (the fault is
  // gone) and the green one lit, and a big blue reset button with a white circular arrow; a finger presses
  // it. On the intro card the finger comes to the button, then the green lamp goes on (once).
  'w.resetten': () => {
    const [wx, wy] = wrist(55, 80, -34, 0.78);
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        {KastKnop()}
        {/* The two lamps: red dark, green lit */}
        <circle cx="36" cy="38" r="11" fill={PAL.slate} />
        <circle cx="36" cy="38" r="7.5" fill={PAL.redShade} opacity=".45" />
        {/* Red until the button has been pushed */}
        <Film ms={3000} draw={(t) => <>{t < 0.46 && <><circle cx="36" cy="38" r="7.5" fill={PAL.red} /><circle cx="33.500" cy="35.500" r="2.400" fill={PAL.blush} /></>}</>} />
        <circle cx="66" cy="38" r="11" fill={PAL.slate} />
        <circle cx="66" cy="38" r="7.5" fill={PAL.okShade} opacity=".45" />
        <Film ms={3000} draw={(t) => <>{t > 0.6 && <><circle cx="66" cy="38" r="7.5" fill={PAL.leaf} /><circle cx="63.5" cy="35.5" r="2.4" fill={PAL.lime} /></>}</>} />
        {/* The blue reset button with its circular arrow */}
        <circle cx="50" cy="76" r="18" fill={PAL.slateDark} />
        <circle cx="50" cy="78" r="14" fill={PAL.blueShade} />
        <Film ms={3000} draw={(t) => (
          <g transform={`translate(0 ${r1(2.500 * (zacht(t, 0.36, 0.46) - zacht(t, 0.58, 0.7)))})`}>
            <circle cx="50" cy="75.5" r="14" fill={PAL.blue} />
            <path d="M57.5 71A8.5 8.5 0 1 0 58 79" fill="none" stroke={PAL.white} strokeWidth="3.4" />
            <path d="M53.5 69.5L59 69L59.5 63.5" fill="none" stroke={PAL.white} strokeWidth="3.4" />
          </g>
        )} />
        {/* The finger pressing it, seen from the side (hands of 5 December 2026, pose "press") */}
        <Langs ms={3000} weg={[[0, 22, 20], [0.36, 0.5, 0.5], [0.46, -0.3, 2.4], [0.58, -0.3, 2.4]]}>
          <Hand pose="press" x={wx} y={wy} rotate={-34} scale={0.78} skin={SKIN.jada} sleeve={[PAL.orange, PAL.orangeShade]} mirror />
        </Langs>
      </g>
    );
  },
} as Record<string, () => JSX.Element>;
