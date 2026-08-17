import { useEffect, useRef } from "react";
import { SERVICES } from "../data";
import type { Service } from "../data";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { useSectionReveals } from "../lib/useReveals";

const toneClass: Record<Service["tone"], string> = {
  coal: "bg-coal border border-sand/12",
  bark: "bg-bark border border-sand/10",
  umber: "bg-umber border border-sand/10",
  olivedeep: "bg-olivedeep border border-sand/10",
  brassdark: "bg-[#57431f] border border-brass/30",
  inkline: "bg-ink border border-brass/50",
};

function ServiceIcon({ name }: { name: Service["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "sofa":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
          <path {...common} d="M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11" />
          <path {...common} d="M4 11a2 2 0 0 0-2 2v4h20v-4a2 2 0 0 0-4 0v1H6v-1a2 2 0 0 0-2-2Z" />
          <path {...common} d="M4 17v2m16-2v2M6 13h12" />
        </svg>
      );
    case "villa":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
          <path {...common} d="m3 11 9-7 9 7" />
          <path {...common} d="M5.5 9.5V20h13V9.5" />
          <path {...common} d="M9.5 20v-5.5h5V20M3 20h18" />
        </svg>
      );
    case "kitchen":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
          <path {...common} d="M4 4h16v16H4zM4 10h16M12 10v10" />
          <path {...common} d="M7 6.8h2M9 13.5v3m6-3v3" />
        </svg>
      );
    case "roller":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
          <path {...common} d="M4 5h13a1.5 1.5 0 0 1 1.5 1.5v2A1.5 1.5 0 0 1 17 10H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
          <path {...common} d="M18.5 6.5H21v3.8a2 2 0 0 1-2 2h-6.5v2" />
          <path {...common} d="M11 14.3h3V21h-3z" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
          <path {...common} d="M13 2 5 13.2h5L10.5 22 19 10.3h-5.4L13 2Z" />
          <path {...common} d="M3.5 20.5h4" />
        </svg>
      );
    case "blueprint":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
          <path {...common} d="M4 4h16v16H4z" />
          <path {...common} d="M8 20V9h8v11M8 12.5h8M12 9v3.5" />
          <path {...common} d="M4 6.5h4" />
        </svg>
      );
  }
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  useSectionReveals(sectionRef);

  // stacked-card compression as the next card arrives
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".svc-card", cardsRef.current);
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: next,
            start: "top 88%",
            end: "top 18%",
            scrub: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="relative bg-coal py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              data-scramble="WHAT WE DO — 02"
              className="reveal text-[11px] font-semibold tracking-[0.34em] text-brass uppercase"
            >
              WHAT WE DO — 02
            </p>
            <h2 className="mt-5">
              <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
                <span>Six trades,</span>
              </span>
              <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
                <span>
                  one <em className="font-accent font-medium normal-case italic text-brasslight">accountable</em> team.
                </span>
              </span>
            </h2>
          </div>
          <p className="reveal max-w-xs text-sm leading-relaxed text-smoke">
            No subcontractor roulette. Every trade below is performed by our own crew — which is
            why our snag lists are short and our dates hold.
          </p>
        </div>

        <div ref={cardsRef} className="relative flex flex-col gap-6">
          {SERVICES.map((s, i) => (
            <article
              key={s.id}
              className={`svc-card sticky px-6 py-8 sm:px-10 sm:py-10 ${toneClass[s.tone]}`}
              style={{ top: `${86 + i * 16}px` }}
            >
              <div className="grid gap-6 md:grid-cols-[110px_1fr] md:gap-10">
                <div className="flex items-start justify-between md:flex-col md:justify-start md:gap-8">
                  <span className="font-display text-5xl text-outline sm:text-6xl">{s.num}</span>
                  <span className="grid h-14 w-14 place-items-center border border-brass/50 text-brass">
                    <ServiceIcon name={s.icon} />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl uppercase text-bone sm:text-4xl">{s.title}</h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-sand/70">{s.desc}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="border border-sand/18 px-3 py-1.5 text-[11.5px] font-medium tracking-wide text-sand/70"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
