import type { JSX } from 'react';
import { LyingHead, SideBed } from '../bed';
import { PAL } from '../kit';

export default {
  // "overdag slapen": to sleep in the daytime (after a night shift) — Jada asleep in bed under a blue
  // blanket, a purple sleep mask over her eyes; above her the window with its dark curtains closed, the
  // bright sun shining outside, next to it.
  'w.overdagslapen': () => (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* The sun outside, behind the window */}
      <circle cx="98" cy="20" r="10" fill={PAL.yellow} />
      <path d="M98 4.6V7.4M98 32.6V36M113.4 20H110.6M87 9L89.4 11.4M109 9L106.6 11.4M109 31L106.6 28.6" stroke={PAL.yellow} strokeWidth="3.2" />
      {/* The window frame and the closed dark curtains */}
      <rect x="42" y="11" width="44" height="36" rx="2" fill={PAL.mist} />
      <path d="M42 11H64V47H44Q48 29 42 11Z" fill={PAL.navy} />
      <path d="M64 11H86Q81 29 84 47H64Z" fill={PAL.navyShade} />
      <path d="M53.6 15V44M74.4 15V44" stroke={PAL.navyShade} strokeWidth="2" opacity=".8" />
      <rect x="38" y="8" width="52" height="5" rx="1.6" fill={PAL.slate} />
      <SideBed blanket={[PAL.white, PAL.sky, PAL.skyShade]} head={(
        <LyingHead who="jada" emotion="rest" over={<>
          <path d="M42.6 53Q60 49.6 79 53L78 67Q71 69.4 65 65Q56 70 44 67Z" fill={PAL.purple} />
          <path d="M47 57Q60 53.4 74 57" fill="none" stroke={PAL.purpleLight} strokeWidth="2.6" />
        </>} />
      )} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
