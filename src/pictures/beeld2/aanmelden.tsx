import { useId, type JSX } from 'react';
import { CurveArrow } from '../kitMeer';
import { PAL } from '../kit';
import { Bust } from '../bust';
import group25 from '../group25';

/** The sign-up form: a sheet with Jada's photo, her details as lines, and her signature at the bottom. */
function SignUpForm() {
  const id = `am-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g transform="translate(-4 -2) scale(1.12) rotate(-6 32 62)">
      <rect x="10" y="33" width="44" height="64" rx="3" fill={PAL.paperShade} />
      <rect x="10" y="30" width="44" height="64" rx="3" fill={PAL.white} />
      {/* The photo */}
      <defs>
        <clipPath id={id}><rect x="15" y="36" width="17" height="21" rx="1.4" /></clipPath>
      </defs>
      <rect x="15" y="36" width="17" height="21" rx="1.4" fill={PAL.ice} />
      <g clipPath={`url(#${id})`}>
        <Bust who="jada" x={23.5} y={65} scale={0.2} />
      </g>
      <path d="M36 40H49M36 46H47M36 52H49" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 64H48M16 71H44M16 78H48" stroke={PAL.line} strokeWidth="2.4" strokeLinecap="round" />
      {/* The signature */}
      <path d="M17 88c2 -6 4 -7 5 -3s-3 6 1 4 4 -6 6 -4 1 4 4 2 3 -3 5 -1" fill="none" stroke={PAL.navy} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export default {
  // "aanmelden": to sign up (for a school or a course) — your form with your photo goes to the school
  // of "de school" (the arrow): you sign up there. A memory picture ('hook'): "de open dag" of the same
  // lesson is the same school with its door open.
  'w.aanmelden': () => (
    <g>
      <g transform="translate(46 44) scale(0.58)">{group25['w.school']()}</g>
      <SignUpForm />
      <CurveArrow from={[42, 18]} to={[82, 44]} bend={-14} color={PAL.sky} width={6.4} head={12} />
    </g>
  ),
} as Record<string, () => JSX.Element>;
