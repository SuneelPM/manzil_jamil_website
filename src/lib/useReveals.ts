import { useEffect } from "react";
import type { RefObject } from "react";
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  scrambleIn,
  EASE,
  EASE_HEAVY,
} from "./motion";

/**
 * The shared reveal language for a section.
 *
 * The point of having several treatments rather than one is variety of
 * *kind*, not variety of duration. When every element on a page enters the
 * same way, the page reads as generated. Each treatment below is matched to
 * what the element actually is — an image is uncovered, a heading rises off
 * a baseline, a row of cards arrives in sequence, a number counts.
 *
 *  [data-scramble="TEXT"]   glyph-scramble decode on enter
 *  .reveal                  fade-up (optional data-delay)
 *  .reveal-line             line-mask reveal of the first child
 *  [data-wipe]              clip-path uncover — for images
 *  [data-wipe="left"]         directional: up | left | right
 *  [data-stagger]           sequence direct children; value = seconds
 *  [data-rise]              per-word rise for headings
 *  [data-drift="8"]         scrubbed parallax drift, tied to scroll position
 *  [data-scale-in]          scrubbed scale — continuous, not fire-and-forget
 */
export function useSectionReveals(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const scope = ref.current;
      if (!scope) return;

      /* ---- scramble decode ------------------------------------------- */
      scope.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
        const text = el.getAttribute("data-scramble") || "";
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => scrambleIn(el, text, 0.85),
        });
      });

      /* ---- fade-up ---------------------------------------------------- */
      gsap.utils.toArray<HTMLElement>(".reveal", scope).forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: EASE,
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      /* ---- line mask -------------------------------------------------- */
      gsap.utils.toArray<HTMLElement>(".reveal-line", scope).forEach((el) => {
        const inner = el.firstElementChild as HTMLElement | null;
        if (inner)
          gsap.fromTo(
            inner,
            { yPercent: 118 },
            {
              yPercent: 0,
              duration: 1.05,
              ease: EASE_HEAVY,
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
      });

      /* ---- clip-path wipe --------------------------------------------
         An image should be *uncovered*, not faded. The inner media also
         counter-scales so the picture settles rather than sitting still
         behind a moving edge — the detail that separates this from a
         plain CSS transition.                                            */
      gsap.utils.toArray<HTMLElement>("[data-wipe]", scope).forEach((el) => {
        const dir = el.dataset.wipe || "up";
        const from =
          dir === "left"
            ? "inset(0% 100% 0% 0%)"
            : dir === "right"
              ? "inset(0% 0% 0% 100%)"
              : "inset(100% 0% 0% 0%)";

        const media = el.querySelector<HTMLElement>("img, video, [data-wipe-media]");

        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
        tl.fromTo(
          el,
          { clipPath: from },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: EASE_HEAVY },
          0,
        );
        if (media) {
          tl.fromTo(
            media,
            { scale: 1.28 },
            { scale: 1, duration: 1.6, ease: EASE },
            0,
          );
        }
      });

      /* ---- staggered children ----------------------------------------- */
      gsap.utils.toArray<HTMLElement>("[data-stagger]", scope).forEach((el) => {
        const each = Number(el.dataset.stagger) || 0.08;
        const kids = Array.from(el.children) as HTMLElement[];
        if (!kids.length) return;
        gsap.fromTo(
          kids,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: EASE,
            stagger: each,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      /* ---- per-word rise ---------------------------------------------
         Splits on words, not characters. Character-splitting a headline
         is the most over-used effect on the web and it hurts screen
         readers; words keep the phrase legible and read as considered.  */
      gsap.utils.toArray<HTMLElement>("[data-rise]", scope).forEach((el) => {
        if (el.dataset.riseReady === "1") return;
        const words = (el.textContent || "").split(/(\s+)/);
        el.setAttribute("aria-label", el.textContent || "");
        el.textContent = "";
        const spans: HTMLElement[] = [];
        words.forEach((w) => {
          if (/^\s+$/.test(w)) {
            el.appendChild(document.createTextNode(w));
            return;
          }
          const outer = document.createElement("span");
          outer.style.display = "inline-block";
          outer.style.overflow = "hidden";
          outer.style.verticalAlign = "bottom";
          const inner = document.createElement("span");
          inner.style.display = "inline-block";
          inner.style.willChange = "transform";
          inner.textContent = w;
          outer.appendChild(inner);
          outer.setAttribute("aria-hidden", "true");
          el.appendChild(outer);
          spans.push(inner);
        });
        el.dataset.riseReady = "1";

        gsap.fromTo(
          spans,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1,
            ease: EASE_HEAVY,
            stagger: 0.055,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      /* ---- scrubbed drift --------------------------------------------
         Tied to scroll position rather than fired once. This is what
         makes a page feel connected to the reader's hand.               */
      gsap.utils.toArray<HTMLElement>("[data-drift]", scope).forEach((el) => {
        const amt = Number(el.dataset.drift || 10);
        gsap.fromTo(
          el,
          { yPercent: -amt },
          {
            yPercent: amt,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("[data-drift-wrap]") || el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      /* ---- scrubbed scale --------------------------------------------- */
      gsap.utils.toArray<HTMLElement>("[data-scale-in]", scope).forEach((el) => {
        gsap.fromTo(
          el,
          { scale: Number(el.dataset.scaleIn) || 1.14 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "top 40%",
              scrub: true,
            },
          },
        );
      });

      /* ---- legacy alias ------------------------------------------------
         The original hook used [data-parallax]; keep it working so the
         existing markup does not need a sweep.                           */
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
          },
        );
      });
    }, ref);
    return () => ctx.revert();
  }, [ref]);
}
