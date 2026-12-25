import { Bust } from '../pictures/bust';
import { lightDrawing } from '../pictures/licht';
import '../pictures/stof';

/**
 * The Vloertaal logo: Bram, the mascot, as a quiet portrait. Upright, a calm smile, an orange hi-vis vest,
 * on plain sand (a run of colour made the PNG icons six times as large). The owner's choice, 23 December 2026: the waving Bram before the sun was too childish;
 * light, friendly and warm, but businesslike, and without the vest he seemed to wear a suit. Since 25
 * December 2026 (his wish: "de favicon in de nieuwe stijl") it is the same Bram as in the word pictures,
 * with their soft light. Only drawn here, on /?shot=logo: scripts/icons/make-icons.cjs writes the files.
 *
 *  - `full` (the app's own logo from 56 px and the 180/192/512 app icons): head and shoulders.
 *  - `small` (under 56 px: top bar, favicon): closer by, so the face still reads in a browser tab.
 *
 * `shape`: 'round' is the app icon with rounded corners; 'square' fills the whole square (the phone
 * rounds it: apple-touch-icon); 'mask' also keeps everything inside the middle 80 % (Android's
 * maskable icon).
 */
export function LogoArt({ size, variant, shape }: { size: number; variant: 'full' | 'small'; shape: 'round' | 'square' | 'mask' }) {
  const id = `logo-${variant}-${shape}`;
  const [x, y, scale] = variant === 'small' ? [57.4, 166, 1.38] : shape === 'mask' ? [58.6, 126, 0.92] : [58.4, 138, 1.1];
  return (
    <svg viewBox="0 0 120 120" width={size} height={size}>
      <defs>
        <clipPath id={`${id}-c`}><rect width="120" height="120" rx={shape === 'round' ? 27 : 0} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect width="120" height="120" fill="#f8e5c4" />
        <g ref={(g) => lightDrawing(g)}><Bust who="bram" x={x} y={y} scale={scale} expr="pleased" gaze={[0.15, 0]} /></g>
      </g>
    </svg>
  );
}
