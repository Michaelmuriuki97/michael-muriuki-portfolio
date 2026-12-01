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

export function scrollToSectionById(id: string, reducedMotion = false): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false;
  const target = document.getElementById(id);
  if (!target) return false;
  if (!reducedMotion) {
    markProgrammaticScroll(1200);
  }
  const scrollMargin =
    Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 96;
  const targetTop = Math.max(
    0,
    Math.round(target.getBoundingClientRect().top + window.scrollY - scrollMargin),
  );
  window.scrollTo({
    top: targetTop,
    behavior: reducedMotion ? 'auto' : 'smooth',
  });
  return true;
}

export function scheduleScrollTriggerRefresh(delayMs = 120): void {
  if (typeof window === 'undefined') return;
  ensureGsapRegistered();

  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    const now = Date.now();
    const isScrollingNow =
      now < programmaticScrollUntil || now - lastScrollEventAt < 180;
    if (isScrollingNow) {
      scheduleScrollTriggerRefresh(180);
      return;
    }
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, delayMs);
}

export interface GsapMotionProfile {
  reducedMotion: boolean;
  isLowPower: boolean;
  isCoarsePointer: boolean;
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
      duration: 0.38,
      stagger: 0.04,
      yOffset: 12,
      scaleFrom: 0.99,
      ease: 'power2.out',
    };
  }

  const isCoarsePointer =
    window.matchMedia?.('(pointer: coarse)').matches ||
    window.innerWidth < 768;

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
    duration: isLowPower ? 0.24 : 0.36,
    stagger: isLowPower ? 0.02 : 0.035,
    yOffset: isLowPower ? 8 : 14,
    scaleFrom: isLowPower ? 0.996 : 0.988,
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
 * Animates elements into view on scroll without ever hiding sections at opacity 0,
 * guaranteeing zero blank gaps during fast touch flings or mouse-wheel scrolling.
 */
export function animateScrollReveal(
  targets: gsap.DOMTarget,
  profile: GsapMotionProfile,
  options: ScrollRevealOptions = {},
): gsap.core.Tween | null {
  if (profile.reducedMotion) return null;

  ensureGsapRegistered();
  const elements = gsap.utils.toArray<HTMLElement>(targets);
  if (elements.length === 0) return null;

  const triggerEl = options.trigger ?? elements[0];
  const isTouchOrLowPower = profile.isCoarsePointer || profile.isLowPower;

  // On mobile/touch/low-power devices keep opacity locked at 1 and use ultra-light
  // vertical transform settling so fast Android swipes never encounter invisible cards.
  const startOpacity = isTouchOrLowPower ? 1 : 0.86;
  const yFrom = isTouchOrLowPower
    ? Math.min(options.y ?? profile.yOffset, 8)
    : Math.min(options.y ?? profile.yOffset, 14);
  const xFrom = isTouchOrLowPower ? 0 : (options.x ?? 0);
  const scaleFrom = isTouchOrLowPower ? 1 : (options.scale ?? 1);
  const staggerVal = Math.min(options.stagger ?? 0, isTouchOrLowPower ? 0.02 : 0.035);
  const durationVal = Math.min(options.duration ?? profile.duration, isTouchOrLowPower ? 0.24 : 0.38);

  return gsap.fromTo(
    elements,
    {
      opacity: startOpacity,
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
      clearProps: 'transform,opacity,willChange',
      onStart: () => {
        gsap.set(elements, {
          willChange: isTouchOrLowPower ? 'transform' : 'transform, opacity',
        });
      },
      scrollTrigger: {
        trigger: triggerEl,
        start: options.start ?? (isTouchOrLowPower ? 'top 100%' : 'top 96%'),
        once: true,
        fastScrollEnd: true,
      },
    },
  );
}

export { gsap, ScrollTrigger };
