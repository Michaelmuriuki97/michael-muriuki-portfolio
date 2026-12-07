let programmaticScrollUntil = 0;
let activeAnchorRaf = 0;
let stopActiveAnchorScroll: (() => void) | null = null;

export function getProgrammaticScrollUntil(): number {
  return programmaticScrollUntil;
}

export function markProgrammaticScroll(durationMs = 950): void {
  programmaticScrollUntil = Math.max(
    programmaticScrollUntil,
    Date.now() + durationMs,
  );
}

export function scrollToSectionById(id: string, instant = false): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false;
  const target = document.getElementById(id);
  if (!target) return false;

  if (stopActiveAnchorScroll) {
    stopActiveAnchorScroll();
  }

  const getTargetTop = () => {
    const scrollMargin =
      Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 96;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    const rawTop = Math.round(
      target.getBoundingClientRect().top + window.scrollY - scrollMargin,
    );
    return Math.max(0, Math.min(maxScroll, rawTop));
  };

  const initialTop = getTargetTop();
  const startY = window.scrollY;
  const distance = Math.abs(initialTop - startY);

  if (instant || distance < 8) {
    window.scrollTo({ top: initialTop, behavior: 'auto' });
    return true;
  }

  const durationMs = Math.min(540, Math.max(280, Math.round(distance * 0.045)));
  markProgrammaticScroll(durationMs + 120);

  const startTime = performance.now();

  const cleanup = () => {
    if (activeAnchorRaf) {
      cancelAnimationFrame(activeAnchorRaf);
      activeAnchorRaf = 0;
    }
    window.removeEventListener('wheel', cleanup);
    window.removeEventListener('touchstart', cleanup);
    window.removeEventListener('pointerdown', cleanup);
    stopActiveAnchorScroll = null;
  };

  stopActiveAnchorScroll = cleanup;
  window.addEventListener('wheel', cleanup, { passive: true, once: true });
  window.addEventListener('touchstart', cleanup, { passive: true, once: true });
  window.addEventListener('pointerdown', cleanup, { passive: true, once: true });

  const step = (now: number) => {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / durationMs);
    const eased = 1 - Math.pow(1 - t, 3);
    const destTop = getTargetTop();
    const nextY = Math.round(startY + (destTop - startY) * eased);
    window.scrollTo({ top: nextY, behavior: 'auto' });

    if (t < 1) {
      activeAnchorRaf = requestAnimationFrame(step);
    } else {
      cleanup();
    }
  };

  activeAnchorRaf = requestAnimationFrame(step);
  return true;
}
