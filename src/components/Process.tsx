import { useEffect, useRef } from "react";
import { PROCESS } from "../data";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { useSectionReveals } from "../lib/useReveals";
import { scrollToId } from "../lib/motion";

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  useSectionReveals(sectionRef);

  useEffect(() => {
    if (prefersReducedMotion()) {
      if (lineRef.current) lineRef.current.style.transform = "scaleY(1)";
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: stepsRef.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="process" className="relative bg-sand py-24 text-ink sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p
            data-scramble="HOW WE WORK — 04"
            className="reveal text-[11px] font-semibold tracking-[0.34em] text-umber uppercase"
          >
            HOW WE WORK — 04
          </p>
          <h2 className="mt-5">
            <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] uppercase">
              <span>From first walk-through</span>
            </span>
            <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] uppercase">
              <span>
                to handed-over <em className="font-accent font-medium normal-case italic text-brass">keys.</em>
              </span>
            </span>
          </h2>
          <p className="reveal mt-7 max-w-md text-[15px] leading-relaxed text-ink/70">
            Four stages, one site engineer, zero mystery. You'll know what's happening on site
            every single week — because we send the photos before you ask for them.
          </p>
          <button
            onClick={() => scrollToId("#contact")}
            className="reveal group mt-9 inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-sm font-bold tracking-wide text-bone transition-colors duration-300 hover:bg-umber"
          >
            Start at step one
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" aria-hidden="true">
              <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div ref={stepsRef} className="relative">
          <div className="absolute bottom-6 left-[27px] top-6 w-px bg-ink/15 sm:left-[31px]" />
          <div
            ref={lineRef}
            className="absolute bottom-6 left-[27px] top-6 w-px origin-top bg-brass sm:left-[31px]"
            style={{ transform: "scaleY(0)" }}
          />
          <ol className="flex flex-col gap-12">
            {PROCESS.map((step, i) => (
              <li key={step.num} className="reveal relative grid grid-cols-[56px_1fr] gap-5 sm:grid-cols-[64px_1fr] sm:gap-7" data-delay={String(i * 0.05)}>
                <span className="font-display relative z-10 grid h-14 w-14 place-items-center border border-ink/25 bg-sand text-xl sm:h-16 sm:w-16">
                  {step.num}
                </span>
                <div className="border-b border-ink/12 pb-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl uppercase sm:text-3xl">{step.title}</h3>
                    <span className="border border-brass bg-brass/15 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.16em] text-umber uppercase">
                      {step.time}
                    </span>
                  </div>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
