import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (prefersReducedMotion()) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    gsap.set([dot, ring], { x: -100, y: -100 });
    const dx = gsap.quickTo(dot, "x", { duration: 0.16, ease: "power3" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.16, ease: "power3" });
    const rx = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest?.("a, button, [data-cursor]");
      if (t) {
        const tag = t.getAttribute("data-cursor");
        if (tag) {
          label.textContent = tag;
          gsap.to(ring, { scale: 2.6, backgroundColor: "rgba(201,162,75,0.95)", borderColor: "transparent", duration: 0.35, ease: "power3.out" });
          gsap.to(label, { opacity: 1, duration: 0.2 });
          gsap.to(dot, { opacity: 0, duration: 0.2 });
        } else {
          gsap.to(ring, { scale: 1.8, borderColor: "#e6c87e", backgroundColor: "transparent", duration: 0.3, ease: "power3.out" });
          gsap.to(label, { opacity: 0, duration: 0.15 });
          gsap.to(dot, { opacity: 1, duration: 0.2 });
        }
      } else {
        gsap.to(ring, { scale: 1, borderColor: "rgba(231,220,195,0.35)", backgroundColor: "transparent", duration: 0.35, ease: "power3.out" });
        gsap.to(label, { opacity: 0, duration: 0.15 });
        gsap.to(dot, { opacity: 1, duration: 0.2 });
      }
    };

    const onDown = () => gsap.to(ring, { scale: 0.85, duration: 0.15 });
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.25 });

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div className="mj-cursor pointer-events-none fixed inset-0 z-[95]" aria-hidden="true">
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass"
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-sand/35"
      >
        <span
          ref={labelRef}
          className="font-display text-[8px] uppercase tracking-[0.18em] text-ink opacity-0"
        />
      </div>
    </div>
  );
}
