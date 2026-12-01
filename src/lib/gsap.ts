import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;
let refreshTimer: number | null = null;
let programmaticScrollUntil = 0;
let lastScrollEventAt = 0;

export function ensureGsapRegistered(): typeof gsap {
  if (!isRegistered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
      limitCallbacks: true,
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
    });
    window.addEventListener(
      'scroll',
      () => {
        lastScrollEventAt = Date.now();
      },
      { passive: true },
    );
    isRegistered = true;
  }
  return gsap;
}

export function markProgrammaticScroll(durationMs = 950): void {
  programmaticScrollUntil = Math.max(
    programmaticScrollUntil,
    Date.now() + durationMs,
  );
}

let activeAnchorRaf = 0;
let stopActiveAnchorScroll: (() => void) | null = null;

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

export function scheduleScrollTriggerRefresh(delayMs = 140): void {
  if (typeof window === 'undefined') return;
  ensureGsapRegistered();

  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    if (ScrollTrigger.getAll().length === 0) return;

    const now = Date.now();
    const isScrollingNow =
      now < programmaticScrollUntil || now - lastScrollEventAt < 180;
    if (isScrollingNow) {
      scheduleScrollTriggerRefresh(180);
      return;
    }
    window.requestAnimationFrame(() => {
      if (ScrollTrigger.getAll().length > 0) {
        ScrollTrigger.refresh();
      }
    });
  }, delayMs);
}

export interface GsapMotionProfile {
  reducedMotion: boolean;
  isLowPower: boolean;
  isCoarsePointer: boolean;
  enableScrollReveal: boolean;
  duration: number;
  stagger: number;
  yOffset: number;
  scaleFrom: number;
  ease: string;
}

export function getGsapMotionProfile(reducedMotion: boolean): GsapMotionProfile {
  if (typeof window === 'undefined') {
    return {
      reducedMotion,
      isLowPower: false,
      isCoarsePointer: false,
      enableScrollReveal: !reducedMotion,
      duration: 0.36,
      stagger: 0.035,
      yOffset: 12,
      scaleFrom: 0.99,
      ease: 'power2.out',
    };
  }

  const isCoarsePointer =
    window.matchMedia?.('(pointer: coarse)').matches ||
    window.innerWidth < 1024;

  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowCores =
    typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  const lowMemory =
    typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const isLowPower = isCoarsePointer || lowCores || lowMemory;

  return {
    reducedMotion,
    isLowPower,
    isCoarsePointer,
    enableScrollReveal: !reducedMotion && !isCoarsePointer,
    duration: 0.34,
    stagger: 0.035,
    yOffset: 12,
    scaleFrom: 0.99,
    ease: 'power2.out',
  };
}

export interface ScrollRevealOptions {
  trigger?: gsap.DOMTarget;
  start?: string;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  ease?: string;
}

/**
 * Desktop-only scroll entrance animation. Mobile, touch devices, and reduced-motion
 * users keep 100% native static document flow with zero ScrollTriggers, zero inline
 * transforms, and zero will-change layer churn during fast touch flings.
 */
export function animateScrollReveal(
  targets: gsap.DOMTarget,
  profile: GsapMotionProfile,
  options: ScrollRevealOptions = {},
): gsap.core.Tween | null {
  if (!profile.enableScrollReveal) return null;

  ensureGsapRegistered();
  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (elements.length === 0) return null;

  const triggerEl = options.trigger ?? elements[0];
  const yFrom = Math.min(options.y ?? profile.yOffset, 14);
  const xFrom = options.x ?? 0;
  const scaleFrom = options.scale ?? 1;
  const staggerVal = Math.min(options.stagger ?? 0, 0.035);
  const durationVal = Math.min(options.duration ?? profile.duration, 0.36);

  return gsap.fromTo(
    elements,
    {
      opacity: 1,
      y: yFrom,
      x: xFrom,
      scale: scaleFrom,
    },
    {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      duration: durationVal,
      stagger: staggerVal,
      delay: 0,
      ease: options.ease ?? profile.ease,
      force3D: true,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: triggerEl,
        start: options.start ?? 'top 96%',
        once: true,
        fastScrollEnd: true,
      },
    },
  );
}

export { gsap, ScrollTrigger };
