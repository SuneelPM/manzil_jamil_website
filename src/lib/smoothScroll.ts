import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./motion";
import { prefersReducedMotion } from "./motion";

let lenis: Lenis | null = null;

/**
 * Smooth scrolling, driven by GSAP's ticker.
 *
 * The browser's native wheel events arrive in coarse, uneven steps. Any
 * scrub-linked animation reading that directly inherits the unevenness —
 * which is why untuned parallax feels cheap. Lenis interpolates scroll
 * position every frame, so scrubbed timelines get a continuous signal.
 *
 * Two details matter and are easy to get wrong:
 *  1. Lenis must be driven by GSAP's ticker, not its own RAF loop, or the
 *     two run on separate clocks and scrubbed animations lag a frame.
 *  2. lagSmoothing(0) must be off, or GSAP will "catch up" after a stall and
 *     desynchronise the scrubbed timelines from the interpolated position.
 */
export function initSmoothScroll(): (() => void) | undefined {
  // Honour the OS setting. Smooth scroll is a vestibular trigger for some
  // people, and hijacking scroll against an explicit preference is hostile.
  if (prefersReducedMotion()) return;

  lenis = new Lenis({
    duration: 1.05,
    // Exponential decay: fast response to input, long settle. Matches the
    // easing signature in motion.ts so scroll and reveals feel related.
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Never smooth touch. Mobile browsers have momentum scrolling already,
    // and overriding it makes a phone feel broken.
    syncTouch: false,
    touchMultiplier: 1.6,
    wheelMultiplier: 1,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const tick = (time: number) => {
    // GSAP ticker reports seconds; Lenis expects milliseconds.
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // No scrollerProxy: Lenis drives the real window scroll position, so
  // ScrollTrigger's default scroller is already correct. Registering a proxy
  // here would point ScrollTrigger at a scroller that does not exist and
  // silently break every pinned section — including the Projects track.
  ScrollTrigger.refresh();

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll to an element id, routed through Lenis when it is active. */
export function smoothScrollTo(target: string, offset = -64) {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.2 });
    return true;
  }
  return false;
}

/** Lock/unlock scrolling — used while the preloader and mobile menu are open. */
export function setScrollLocked(locked: boolean) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}
