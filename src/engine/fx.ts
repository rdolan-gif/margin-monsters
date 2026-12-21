import confetti from 'canvas-confetti';

const base = { zIndex: 9999, disableForReducedMotion: true } as const;

/** Shake the panel the player is looking at (marked with data-shake-zone). */
export function shakeScreen(kind: 'micro' | 'heavy') {
  const zones = Array.from(document.querySelectorAll<HTMLElement>('[data-shake-zone]'));
  const el = zones.find((z) => z.offsetParent !== null);
  if (!el) return;
  const cls = kind === 'heavy' ? 'animate-bigshake' : 'animate-shake';
  el.classList.remove('animate-bigshake', 'animate-shake');
  void el.offsetWidth;
  el.classList.add(cls);
  window.setTimeout(() => el.classList.remove(cls), 750);
  if (kind === 'heavy') navigator.vibrate?.(60);
}

export function goldConfetti(intensity = 1) {
  const colors = ['#facc15', '#fde68a', '#f59e0b', '#ffffff', '#fbbf24'];
  confetti({ ...base, particleCount: Math.round(120 * intensity), spread: 100, startVelocity: 45, origin: { y: 0.55 }, colors, scalar: 1.1 });
  window.setTimeout(() => {
    confetti({ ...base, particleCount: Math.round(60 * intensity), angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors });
    confetti({ ...base, particleCount: Math.round(60 * intensity), angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors });
  }, 250);
}

export const PASTELS = ['#ffc9a8', '#bfe4ff', '#cdf2b8', '#fff3a6', '#e3d6ff', '#ff9fd8', '#ffffff'];

export function rainbowConfetti(ms = 1800) {
  const colors = ['#ff9fd8', '#9fe3ff', '#fff59a', '#b8a2ff', '#9fffd8', '#ffffff'];
  const end = Date.now() + ms;
  (function frame() {
    confetti({ ...base, particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.6 }, colors });
    confetti({ ...base, particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.6 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export function redConfetti() {
  const colors = ['#d7263d', '#ff6b6b', '#f5c518', '#ffffff', '#fff3a0'];
  confetti({ ...base, particleCount: 160, spread: 140, startVelocity: 50, origin: { y: 0.5 }, colors, scalar: 1.2 });
}

export function burstAt(x: number, y: number, colors: string[] = PASTELS, count = 40) {
  confetti({
    ...base,
    particleCount: count,
    spread: 360,
    startVelocity: 25,
    gravity: 0.6,
    ticks: 120,
    origin: { x: x / window.innerWidth, y: y / window.innerHeight },
    colors,
    scalar: 0.8,
  });
}
