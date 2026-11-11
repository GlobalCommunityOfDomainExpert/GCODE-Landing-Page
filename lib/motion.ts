// Animation switch. Set NEXT_PUBLIC_DISABLE_ANIMATIONS=true in .env (or .env.local) to render every
// section fully visible with no scroll reveals, transitions or auto-cycling — e.g. for annotation tools.
// NEXT_PUBLIC_ values are inlined at build time: restart `npm run dev` / rebuild after changing it.

export const ANIMATIONS_OFF = process.env.NEXT_PUBLIC_DISABLE_ANIMATIONS === "true";

/** True when motion should be skipped: env switch on, or the visitor prefers reduced motion. Client-only. */
export const reduceMotion = () =>
  ANIMATIONS_OFF || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
