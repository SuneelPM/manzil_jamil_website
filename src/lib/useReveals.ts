import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion, scrambleIn } from "./motion";

/**
 * Wires up the shared reveal language for a section:
 *  - [data-scramble="TEXT"]  → scramble-decode on enter view
 *  - .reveal                 → fade-up on enter view (optional data-delay)
 *  - .reveal-line            → line-mask reveal of first child
 *  - [data-parallax="8"]     → scrubbed yPercent drift (wrap in [data-parallax-wrap] overflow hidden)
 */
export function useSectionReveals(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const scope = ref.current;
      if (!scope) return;

      scope.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
        const text = el.getAttribute("data-scramble") || "";
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => scrambleIn(el, text, 0.85),
        });
      });

      gsap.utils.toArray<HTMLElement>(".reveal", scope).forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".reveal-line", scope).forEach((el) => {
        const inner = el.firstElementChild as HTMLElement | null;
        if (inner)
          gsap.fromTo(
            inner,
            { yPercent: 118 },
            {
              yPercent: 0,
              duration: 1.05,
              ease: "power4.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            }
          );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((el) => {
        const amt = Number(el.dataset.parallax || 10);
        gsap.fromTo(
          el,
          { yPercent: -amt },
          {
            yPercent: amt,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("[data-parallax-wrap]") || el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, [ref]);
}
