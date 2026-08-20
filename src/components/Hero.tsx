import { useEffect, useRef } from "react";
import { CONTACT, IMG } from "../data";
import {
  gsap,
  prefersReducedMotion,
  scrambleIn,
  ScrollTrigger,
  scrollToId,
} from "../lib/motion";

export default function Hero({ active }: { active: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const kickerRef = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  // intro timeline
  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        imgRef.current,
        { opacity: 0, scale: 1.35 },
        { opacity: 1, scale: 1.12, duration: 2.2, ease: "power2.out" },
        0,
      )
        .fromTo(
          ".hero-line > span",
          { yPercent: 118 },
          { yPercent: 0, duration: 1.15, stagger: 0.13 },
          0.35,
        )
        .fromTo(
          ".hero-fade",
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          0.9,
        );
      scrambleIn(
        kickerRef.current,
        "MANZIL JAMIL TECHNICAL SERVICES — EST. UAE",
        1.1,
      );
      // slow Ken Burns breathing
      gsap.to(imgRef.current, {
        scale: 1.22,
        duration: 26,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 2.2,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [active]);

  // scroll parallax
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-content", {
        yPercent: -8,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      data-theme="dark"
      className="relative flex min-h-svh flex-col overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        <img
          ref={imgRef}
          src={IMG.hero}
          alt="Warm double-height living room finished by Manzil Jamil Technical Services"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-ink/40" />
      </div>

      {/* right vertical rail */}
      <div className="hero-fade absolute right-7 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-5 lg:flex">
        <span className="h-24 w-px bg-brass/50" />
        <span className="text-[11px] font-semibold tracking-[0.5em] text-sand/60 uppercase [writing-mode:vertical-rl]">
          Interior · Renovation · Turnkey
        </span>
      </div>

      <div className="hero-content relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pb-10 pt-28 sm:px-8 sm:pt-32">
        <div className="hero-fade mb-5 flex items-center gap-3">
          <span className="h-2.5 w-2.5 bg-brass" />
          <span
            ref={kickerRef}
            className="text-[10px] font-semibold tracking-[0.18em] text-brasslight uppercase sm:text-xs sm:tracking-[0.32em]"
          >
            MANZIL JAMIL TECHNICAL SERVICES — EST. UAE
          </span>
        </div>

        <h1 className="font-display text-[clamp(2.9rem,11vw,10.5rem)] leading-[0.88] tracking-[-0.04em] text-bone uppercase">
          <span className="hero-line mask-line block">
            <span>We build</span>
          </span>
          <span className="hero-line mask-line block">
            <span>
              <em className="font-accent font-medium normal-case italic text-brasslight">
                spaces
              </em>{" "}
              that
            </span>
          </span>
          <span className="hero-line mask-line block">
            <span>
              feel like <span className="text-outline-brass">home.</span>
            </span>
          </span>
        </h1>

        <div className="hero-fade mt-9 flex flex-col gap-6 border-t border-sand/15 pt-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-[15px] leading-relaxed text-sand/70">
            <span className="font-accent italic text-brasslight">Manzil</span>{" "}
            means home. From villa renovations to glass wardrobes and full
            turnkey fit-outs — we design, build and hand over spaces across
            Dubai &amp; Abu Dhabi.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group flex w-full items-center justify-center gap-3 bg-brass px-7 py-3.5 text-sm font-bold tracking-wide text-ink transition-colors duration-300 hover:bg-brasslight sm:w-auto"
            >
              Book a free site visit
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12h15m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <button
              onClick={() => scrollToId("#projects")}
              className="w-full border border-sand/30 px-7 py-3.5 text-sm font-semibold tracking-wide text-sand transition-colors duration-300 hover:border-brass hover:text-brasslight sm:w-auto"
            >
              See the work
            </button>
          </div>
        </div>
      </div>

      {/* bottom meta strip */}
      <div className="hero-fade relative z-10 border-t border-sand/10 bg-ink/55 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-4 py-3.5 sm:px-8">
          <span className="flex items-center gap-2 text-[9px] font-semibold tracking-[0.18em] text-sand/65 uppercase sm:text-[11px] sm:tracking-[0.22em]">
            <span className="h-1.5 w-1.5 rounded-full bg-brass blink-soft" />
            Dubai · Abu Dhabi
          </span>
          <span className="hidden items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-sand/65 uppercase sm:flex">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-brass"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2Z" />
            </svg>
            5.0 rated by homeowners
          </span>
          <span className="hidden items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-sand/65 uppercase md:flex">
            Scroll
            <span className="relative h-8 w-px overflow-hidden bg-sand/20">
              <span className="float-y absolute left-0 top-0 h-3 w-px bg-brass" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
