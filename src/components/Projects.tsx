import { useEffect, useRef } from "react";
import { CONTACT, PROJECTS } from "../data";
import { gsap, prefersReducedMotion } from "../lib/motion";
import { useSectionReveals } from "../lib/useReveals";

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  useSectionReveals(sectionRef);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!track || !pin) return;
      const dist = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressRef.current)
              progressRef.current.style.width = `${self.progress * 100}%`;
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative bg-ink pt-24 sm:pt-32">
      <div className="mx-auto mb-12 max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              data-scramble="SELECTED WORK — 03"
              className="reveal text-[11px] font-semibold tracking-[0.34em] text-brass uppercase"
            >
              SELECTED WORK — 03
            </p>
            <h2 className="mt-5">
              <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
                <span>Homes we're</span>
              </span>
              <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
                <span>
                  proud to <em className="font-accent font-medium normal-case italic text-brasslight">sign.</em>
                </span>
              </span>
            </h2>
          </div>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
            className="reveal group flex items-center gap-3 text-sm font-semibold text-brasslight"
          >
            Full photo diary lives on Instagram
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5" fill="none" aria-hidden="true">
              <path d="M6 18 18 6M9 6h9v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div ref={pinRef} className="overflow-x-auto pb-16 md:overflow-visible md:pb-20">
        <div ref={trackRef} className="flex w-max gap-5 px-5 sm:gap-7 sm:px-8 md:px-[6vw]">
          {PROJECTS.map((p, i) => (
            <a
              key={p.id}
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              data-cursor="VIEW"
              className="group block w-[80vw] shrink-0 snap-center sm:w-[56vw] md:w-[40vw] lg:w-[32vw]"
            >
              <div
                data-theme="dark"
                className="relative aspect-[4/5] overflow-hidden bg-bark"
              >
                <img
                  src={p.img}
                  alt={`${p.title} — ${p.category} in ${p.location}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/15 opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
                <span className="font-display absolute left-4 top-3 text-xl text-bone/90">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute right-4 top-4 border border-sand/30 bg-ink/50 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.18em] text-sand uppercase backdrop-blur-sm">
                  {p.category}
                </span>
                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="font-display text-2xl uppercase text-bone sm:text-3xl">{p.title}</h3>
                  <p className="mt-1 text-[12px] tracking-[0.16em] text-sand/75 uppercase">
                    {p.location} · {p.year}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-smoke">{p.scope}</p>
            </a>
          ))}

          {/* end card */}
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            data-cursor="BOOK"
            className="group flex w-[80vw] shrink-0 snap-center flex-col items-start justify-between bg-brass p-7 text-ink sm:w-[56vw] sm:p-9 md:w-[40vw] lg:w-[32vw]"
          >
            <span className="font-display text-6xl text-ink/25 sm:text-7xl">07</span>
            <div>
              <h3 className="font-display text-3xl uppercase leading-[1.02] sm:text-4xl">
                Your project<br />goes here.
              </h3>
              <p className="mt-4 max-w-xs text-sm font-medium leading-relaxed text-ink/80">
                Tell us about the space. We'll visit, measure and come back with a design and a
                fixed number — usually within 72 hours.
              </p>
              <span className="mt-7 inline-flex items-center gap-3 border border-ink/40 px-5 py-3 text-sm font-bold tracking-wide transition-colors duration-300 group-hover:bg-ink group-hover:text-brasslight">
                Start with a site visit
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" aria-hidden="true">
                  <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </div>

      <div className="mx-auto -mt-6 max-w-[1400px] px-5 sm:px-8">
        <div className="h-px w-full bg-bark">
          <div ref={progressRef} className="h-px w-0 bg-brass" />
        </div>
        <div className="flex justify-between py-3 text-[10.5px] font-semibold tracking-[0.24em] text-smoke uppercase">
          <span>Drag / scroll sideways</span>
          <span>{PROJECTS.length} of 240+ projects</span>
        </div>
      </div>
    </section>
  );
}
