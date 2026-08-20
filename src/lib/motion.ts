import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, CustomEase);

/* ------------------------------------------------------------------ *
 *  Easing signature
 *
 *  GSAP's stock power2/3/4 curves are what every template uses, and
 *  they are the reason generic motion reads as generic. These three are
 *  the house curves — a fast, decisive attack with a long settle. Used
 *  consistently they give the whole site one hand.
 * ------------------------------------------------------------------ */

/** Primary. Quick departure, long glide out. For reveals and entrances. */
export const EASE = CustomEase.create("mj", "M0,0 C0.16,1 0.3,1 1,1");

/** Weightier. A touch of resistance up front — for large masses: hero
 *  lines, full-bleed panels, the preloader curtain. */
export const EASE_HEAVY = CustomEase.create("mjHeavy", "M0,0 C0.62,0.05 0.01,0.99 1,1");

/** Snappy. For hovers and small UI that must feel instant. */
export const EASE_SNAP = CustomEase.create("mjSnap", "M0,0 C0.2,0.9 0.25,1 1,1");

export { gsap, ScrollTrigger };

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const SCRAMBLE_CHARS = "▚▞#/=+*<>—";

/** Scramble-decode a text element from glyphs to its final string. */
export function scrambleIn(
  el: HTMLElement | null,
  finalText: string,
  duration = 0.9
): gsap.core.Tween | null {
  if (!el) return null;
  if (prefersReducedMotion()) {
    el.textContent = finalText;
    return null;
  }
  const proxy = { p: 0 };
  return gsap.to(proxy, {
    p: 1,
    duration,
    ease: "power2.out",
    onUpdate: () => {
      const solved = Math.floor(proxy.p * finalText.length);
      el.textContent = finalText
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i < solved) return ch;
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");
    },
    onComplete: () => {
      el.textContent = finalText;
    },
  });
}

/** Smooth-scroll to an element id, honoring reduced motion. */
export function scrollToId(id: string) {
  const el = document.querySelector(id);
  if (!el) return;
  if (prefersReducedMotion()) {
    (el as HTMLElement).scrollIntoView();
    return;
  }
  // Route through Lenis when it owns the scroll position; two systems
  // animating scrollTop at once fight and produce a stutter.
  // Imported lazily to keep motion.ts free of a circular dependency.
  import("./smoothScroll").then(({ smoothScrollTo }) => {
    if (smoothScrollTo(id)) return;
    gsap.to(window, {
      scrollTo: { y: el as Element, offsetY: 64 },
      duration: 1.15,
      ease: EASE_HEAVY,
      overwrite: "auto",
    });
  });
}
