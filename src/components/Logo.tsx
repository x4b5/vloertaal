/** Raise it with the `?v=` in index.html when the icon changes, so a phone does not keep the old one. */
const V = 9;

/**
 * The Vloertaal logo: Bram, the mascot, as a quiet portrait in a hi-vis vest, his hard hat with the V. The
 * same files as the app icon and the favicon, so the drawing (src/dev/LogoArt.tsx) is not in the start
 * file: from 56 px head and shoulders, below that closer by, so the face still reads. Made by
 * `node scripts/icons/make-icons.cjs`. `check` is kept for older call sites and no longer changes the mark.
 */
export function LogoMark({ size = 40 }: { size?: number; check?: boolean }) {
  return <img className="logo-mark" src={`./${size >= 56 ? 'icon-full' : 'icon'}.svg?v=${V}`} width={size} height={size} alt="" draggable="false" />;
}

/** While the whole app is a test version (the pilot): a small "bèta" tag beside the wordmark. */
export const APP_BETA = true;

/** "vloertaal." in ink (white in dark mode) with a yellow full stop. Always left to right, isolated
 *  from the page direction: in Arabic or Persian the full stop must not jump to the front (".vloertaal").
 *  With APP_BETA a small "bèta" tag after it, wherever the name is shown (not a button).
 *  role="img": an aria-label on a plain span has no role to name, so screen readers may skip it. */
export function Wordmark({ className, beta = APP_BETA }: { className?: string; beta?: boolean }) {
  return (
    <span className={`wordmark ${className ?? ''}`} role="img" aria-label={beta ? 'Vloertaal bèta' : 'Vloertaal'} lang="nl" dir="ltr">
      vloertaal<span className="wordmark-dot">.</span>
      {beta && <span className="wordmark-beta" aria-hidden>bèta</span>}
    </span>
  );
}
