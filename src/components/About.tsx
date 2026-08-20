import { useEffect, useRef } from "react";
import { IMG, STATS } from "../data";
import { gsap, prefersReducedMotion, ScrollTrigger } from "../lib/motion";
import { useSectionReveals } from "../lib/useReveals";
import RotateBadge from "./RotateBadge";

const TAGS = [
  "Licensed & insured LLC",
  "Own carpentry workshop",
  "In-house MEP team",
  "12-month workmanship warranty",
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveals(sectionRef);

  // stat counters
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count || 0);
        const suffix = el.dataset.suffix || "";
        const proxy = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () =>
            gsap.to(proxy, {
              v: target,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = `${Math.round(proxy.v)}${suffix}`;
              },
            }),
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="studio" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        {/* sticky image column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="reveal relative">
            <span className="absolute -left-3 -top-3 hidden h-full w-full border border-brass/40 sm:block" />
            <div
              data-parallax-wrap
              data-wipe="up"
              className="relative aspect-[4/5] overflow-hidden bg-bark"
            >
              <img
                src={IMG.craft}
                alt="Craftsman fitting walnut wall panelling on a Manzil Jamil site"
                width={1024}
                height={1280}
                className="h-full w-full scale-110 object-cover"
                data-parallax="9"
                loading="lazy"
                decoding="async"
              />
              <div data-theme="dark" className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink/80 px-4 py-3 backdrop-blur-sm">
                <span className="text-[11px] font-semibold tracking-[0.22em] text-sand/80 uppercase">
                  On-site joinery
                </span>
                <span className="text-[11px] tracking-[0.22em] text-smoke uppercase">
                  Al Barsha Villa — 2025
                </span>
              </div>
            </div>
            <div className="absolute -bottom-9 -right-4 text-brass sm:-right-9">
              <RotateBadge text="WE BUILD SPACES · DUBAI · ABU DHABI ·" />
            </div>
          </div>
        </div>

        {/* copy column */}
        <div>
          <p
            data-scramble="THE STUDIO — 01"
            className="reveal text-[11px] font-semibold tracking-[0.34em] text-brass uppercase"
          >
            THE STUDIO — 01
          </p>

          <h2 className="mt-5">
            <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
              <span>Craftsmen first,</span>
            </span>
            <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
              <span>
                contractors <em className="font-accent font-medium normal-case italic text-brasslight">second.</em>
              </span>
            </span>
          </h2>

          <div className="mt-8 max-w-xl space-y-5 text-[15.5px] leading-relaxed text-sand/72">
            <p className="reveal">
              Manzil Jamil began with a tool belt and a borrowed van — a carpenter and his brother
              taking on fit-out jobs across Dubai. Twelve years later it is a licensed technical
              services company with its own workshop, its own MEP crew, and more than 240 homes
              finished across both emirates.
            </p>
            <p className="reveal" data-delay="0.1">
              Until today, our entire portfolio lived on Instagram — photo by photo, project by
              project. This site is the front door we never had time to build, for the simple
              reason that we were too busy building everyone else's.
            </p>
            <p className="reveal" data-delay="0.15">
              We stay deliberately hands-on: one site engineer per project, one WhatsApp group,
              and one promise — <span className="text-brasslight">the date we give you is the date we hand over.</span>
            </p>
          </div>

          {/* stats */}
          <div
            data-stagger="0.09"
            className="mt-12 grid grid-cols-2 gap-px border border-sand/12 bg-sand/12 sm:grid-cols-4"
          >
            {STATS.map((s, i) => (
              <div key={s.label} className="reveal bg-ink px-5 py-6" data-delay={String(i * 0.08)}>
                <div className="font-display text-4xl text-brass sm:text-5xl">
                  <span data-count={s.value} data-suffix={s.suffix}>
                    {s.value}
                    {s.suffix}
                  </span>
                </div>
                <div className="mt-2 text-[11px] font-semibold tracking-[0.18em] text-smoke uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <ul className="mt-10 flex flex-wrap gap-2.5">
            {TAGS.map((t, i) => (
              <li
                key={t}
                className="reveal border border-sand/15 px-4 py-2 text-[12px] font-medium tracking-wide text-sand/75 transition-colors duration-300 hover:border-brass hover:text-brasslight"
                data-delay={String(i * 0.06)}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
