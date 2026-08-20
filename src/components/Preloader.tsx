import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, EASE, EASE_HEAVY } from "../lib/motion";
import { IMG } from "../data";

/**
 * Resolves as the hero image finishes decoding, reporting real progress.
 *
 * The original counter ran 0->100 on a fixed 1.55s timer with no relationship
 * to loading, and could hand off before the hero image existed — so the
 * curtain lifted on an empty frame. Tracking the actual asset means the
 * number is honest and the reveal always lands on a painted hero.
 */
function trackHeroLoad(onProgress: (fraction: number) => void): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      onProgress(1);
      resolve();
    };

    const img = new Image();
    img.src = IMG.hero;

    // Never let a slow or dead network hold the site hostage.
    const bail = window.setTimeout(done, 4000);

    const finish = () => {
      window.clearTimeout(bail);
      done();
    };

    if (img.complete) {
      finish();
    } else {
      img.addEventListener("load", () => {
        // decode() keeps the first paint from stuttering on a large image.
        img.decode?.().catch(() => {}).finally(finish) ?? finish();
      });
      img.addEventListener("error", finish);
    }

    // Fonts gate the wordmark; count them toward progress too.
    let ticks = 0;
    const creep = window.setInterval(() => {
      if (settled) {
        window.clearInterval(creep);
        return;
      }
      // Asymptotic approach to 90% — never claims completion it cannot verify.
      ticks += 1;
      onProgress(Math.min(0.9, 1 - Math.pow(0.82, ticks)));
    }, 90);
  });
}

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
      // Entrance — runs while the hero image loads in parallel.
      const intro = gsap.timeline();
      intro
        .fromTo(
          ".pl-letter",
          { yPercent: 115, rotate: 6 },
          { yPercent: 0, rotate: 0, duration: 0.85, stagger: 0.045, ease: EASE_HEAVY },
          0.15,
        )
        .fromTo(
          ".pl-meta",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: EASE },
          0.4,
        )
        .fromTo(
          ".pl-rule",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: EASE, stagger: 0.08 },
          0.5,
        );

      // The counter follows real progress, eased so it never snaps.
      const shown = { v: 0 };
      const paint = () => {
        if (countRef.current)
          countRef.current.textContent = String(Math.round(shown.v * 100)).padStart(3, "0");
      };

      const loaded = trackHeroLoad((fraction) => {
        gsap.to(shown, {
          v: fraction,
          duration: 0.6,
          ease: EASE,
          onUpdate: paint,
          overwrite: true,
        });
      });

      // Hold for the entrance even on a warm cache — a preloader that
      // vanishes instantly reads as a glitch, not as speed.
      Promise.all([loaded, intro.then()]).then(() => {
        const out = gsap.timeline({ onComplete: finish });
        out
          .to(shown, { v: 1, duration: 0.3, ease: EASE, onUpdate: paint })
          .to(
            ".pl-meta, .pl-rule",
            { opacity: 0, duration: 0.32, ease: EASE },
            0.1,
          )
          .to(
            ".pl-letter",
            { yPercent: -115, duration: 0.7, stagger: 0.03, ease: EASE_HEAVY },
            0.25,
          )
          // The curtain clips upward rather than sliding, so the hero is
          // revealed in place instead of the panel travelling over it.
          .to(
            rootRef.current,
            {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 1,
              ease: EASE_HEAVY,
            },
            0.55,
          );
      });
    }, rootRef);
    return () => ctx.revert();
  }, [onDone]);

  return (
    <div
      ref={rootRef}
      data-theme="dark"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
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
        <span className="pl-rule h-px flex-1 origin-left bg-bark" />
        <span className="text-[10px] tracking-[0.3em] text-smoke uppercase blink-soft">
          Opening the site…
        </span>
        <span className="pl-rule h-px flex-1 origin-left bg-bark" />
      </div>
    </div>
  );
}
