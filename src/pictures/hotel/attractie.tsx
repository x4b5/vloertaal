import type { JSX } from 'react';
import { Ground, PAL, SKIN, Shine, limb } from '../kit';

export default {
  // "de attractie": the ride, an attraction in a theme park — a roller coaster: a blue track that
  // runs into a big loop on steel supports, and on it the red ride car (the car of "de beugel")
  // with two riders, their arms up.
  'w.attractie': () => (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Ground cx={62} cy={104} rx={52} ry={3.6} />
      {/* The steel supports */}
      <path d="M18 88V104M42 88V104M76 88V104M104 88V104M54 64L44 104M98 64L108 104" stroke={PAL.steel} strokeWidth="3" />
      {/* The track and the loop */}
      <circle cx="76" cy="57" r="29" fill="none" stroke={PAL.blue} strokeWidth="6" />
      <path d="M76 28A29 29 0 0 1 76 86" fill="none" stroke={PAL.blueShade} strokeWidth="6" />
      <path d="M8 86H112" stroke={PAL.blue} strokeWidth="6" />
      <path d="M10 84.4H110" stroke={PAL.blueLight} strokeWidth="1.6" />
      <path d="M52 38A29 29 0 0 1 90 31" fill="none" stroke={PAL.blueLight} strokeWidth="1.6" />
      {/* The ride car with two riders */}
      <g>
        {[[23, SKIN.jada, PAL.ink], [36, SKIN.bram, PAL.brown]].map(([x, skin, hair]) => {
          const cx = x as number;
          const [s] = skin as [string, string];
          return (
            <g key={cx}>
              <path d={limb([cx - 3, 66], [cx - 7, 52], 3.4, 3)} fill={PAL.blueLight} />
              <path d={limb([cx + 3, 66], [cx + 7, 52], 3.4, 3)} fill={PAL.blueLight} />
              <circle cx={cx - 7.4} cy={50.6} r="2.2" fill={s} />
              <circle cx={cx + 7.4} cy={50.6} r="2.2" fill={s} />
              <circle cx={cx} cy={61} r="4.6" fill={s} />
              <path d={`M${cx - 4.6} 60.6Q${cx - 4.6} 55.6 ${cx} 55.6Q${cx + 4.6} 55.6 ${cx + 4.6} 60.6Q${cx} 58.6 ${cx - 4.6} 60.6Z`} fill={hair as string} />
            </g>
          );
        })}
        <path d="M12 82V70Q12 68 14 68H19V64Q19 62 21 62H25Q27 62 27 64V68H32V64Q32 62 34 62H38Q40 62 40 64V68H44Q50 68 52 76L53 82Z" fill={PAL.red} />
        <path d="M44 68Q50 68 52 76L53 82H46Z" fill={PAL.redShade} />
        <path d="M12 76H53" stroke={PAL.yellow} strokeWidth="2.4" />
        <circle cx="19" cy="84" r="3" fill={PAL.tyre} />
        <circle cx="45" cy="84" r="3" fill={PAL.tyre} />
      </g>
      <Shine d="M50 44Q54 36 62 32" width={2} opacity={0.5} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
