import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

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
  gsap.to(window, {
    scrollTo: { y: el as Element, offsetY: 64 },
    duration: 1.15,
    ease: "power3.inOut",
    overwrite: "auto",
  });
}
