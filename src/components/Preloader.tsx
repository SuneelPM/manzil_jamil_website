import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/motion";

const WORD = "MANZIL JAMIL";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const fired = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (!fired.current) {
        fired.current = true;
        onDone();
      }
    };
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        if (countRef.current) countRef.current.textContent = "100";
        finish();
        return;
      }
      const proxy = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(rootRef.current, {
            yPercent: -100,
            duration: 0.85,
            ease: "power4.inOut",
            onComplete: finish,
          });
        },
      });
      tl.fromTo(
        ".pl-letter",
        { yPercent: 115, rotate: 6 },
        { yPercent: 0, rotate: 0, duration: 0.75, stagger: 0.04, ease: "power3.out" },
        0.15
      )
        .fromTo(
          ".pl-meta",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          0.4
        )
        .to(
          proxy,
          {
            v: 100,
            duration: 1.55,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current)
                countRef.current.textContent = String(Math.round(proxy.v)).padStart(3, "0");
            },
          },
          0.15
        );
    }, rootRef);
    return () => ctx.revert();
  }, [onDone]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 py-6 sm:px-10 sm:py-8"
      aria-label="Loading"
    >
      <div className="flex items-center justify-between pl-meta opacity-0">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center border border-brass/60">
            <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
              <path
                d="M14 46V20l18 16 18-16v26"
                fill="none"
                stroke="#C9A24B"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-[11px] font-semibold tracking-[0.3em] text-smoke uppercase">
            Technical Services LLC
          </span>
        </div>
        <span className="text-[11px] tracking-[0.3em] text-smoke uppercase">
          Dubai · Abu Dhabi
        </span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <h1 className="font-display text-[13vw] leading-[0.92] text-sand sm:text-[9vw] lg:text-[7vw]">
          {WORD.split("").map((ch, i) =>
            ch === " " ? (
              <span key={i} className="inline-block w-[0.35em]" />
            ) : (
              <span key={i} className="mask-line inline-block align-bottom">
                <span className="pl-letter">{ch}</span>
              </span>
            )
          )}
        </h1>
        <div className="flex flex-col items-end gap-2 pb-1 sm:pb-3">
          <span className="font-display text-5xl text-brass sm:text-7xl">
            <span ref={countRef}>000</span>
            <span className="text-2xl text-brass/60 sm:text-3xl">%</span>
          </span>
          <span className="pl-meta text-[10px] tracking-[0.35em] text-smoke uppercase opacity-0">
            We build spaces
          </span>
        </div>
      </div>

      <div className="pl-meta flex items-center gap-4 opacity-0">
        <span className="h-px flex-1 bg-bark" />
        <span className="text-[10px] tracking-[0.3em] text-smoke uppercase blink-soft">
          Opening the site…
        </span>
        <span className="h-px flex-1 bg-bark" />
      </div>
    </div>
  );
}
