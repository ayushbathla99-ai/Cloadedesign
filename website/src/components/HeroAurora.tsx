/**
 * Home hero background: a dark deep-teal field lit by slow-drifting aurora light
 * in the Aqua Splash family, a faint dot grid and a soft horizon glow.
 * CSS only (no canvas, no objects). Motion stops under prefers-reduced-motion.
 */
export function HeroAurora() {
  return (
    <div aria-hidden className="hero-aurora absolute inset-0 overflow-hidden">
      <div className="hero-aurora__light hero-aurora__light--a" />
      <div className="hero-aurora__light hero-aurora__light--b" />
      <div className="hero-aurora__light hero-aurora__light--c" />
      <div className="hero-aurora__grid" />
      <div className="hero-aurora__horizon" />
      <div className="hero-aurora__grain" />
    </div>
  );
}
