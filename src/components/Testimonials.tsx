import { useRef } from "react";
import type { CSSProperties } from "react";
import { TESTIMONIALS } from "../data";
import { useSectionReveals } from "../lib/useReveals";

function Stars() {
  return (
    <div className="flex gap-1 text-brass" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
          <path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveals(sectionRef);

  return (
    <section ref={sectionRef} id="reviews" className="relative overflow-hidden bg-coal py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              data-scramble="WORD OF MOUTH — 05"
              className="reveal text-[11px] font-semibold tracking-[0.34em] text-brass uppercase"
            >
              WORD OF MOUTH — 05
            </p>
            <h2 className="mt-5">
              <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
                <span>Homeowners talk.</span>
              </span>
              <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
                <span>
                  We <em className="font-accent font-medium normal-case italic text-brasslight">listen.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="reveal max-w-xs text-sm leading-relaxed text-smoke">
            Pulled from our Instagram DMs and Google reviews — the messages that keep the
            workshop busy.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className={`reveal relative rotate-(--rot) border border-ink/10 bg-bone p-7 text-ink shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] transition-all duration-500 hover:z-10 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_28px_60px_-20px_rgba(0,0,0,0.7)] ${
                i === 1 ? "lg:mt-14" : i === 3 ? "lg:-mt-6" : i === 4 ? "lg:mt-8" : ""
              }`}
              style={{ "--rot": t.rotate } as CSSProperties}
            >
              <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-coal bg-brass" />
              <Stars />
              <blockquote className="mt-4">
                <p className="font-accent text-[17px] italic leading-relaxed text-ink/85">
                  “{t.quote}”
                </p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-4">
                <span className="font-display grid h-10 w-10 place-items-center bg-ink text-sm text-brasslight">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </span>
                <span>
                  <span className="block text-sm font-bold">{t.name}</span>
                  <span className="block text-[11.5px] tracking-[0.14em] text-ink/55 uppercase">
                    {t.meta}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}

          {/* filler card linking to IG reviews */}
          <a
            href="https://www.instagram.com/manzil_jamil_technical/"
            target="_blank"
            rel="noreferrer"
            data-cursor="READ"
            className={`reveal group flex flex-col items-start justify-between border border-dashed border-sand/25 p-7 transition-colors duration-500 hover:border-brass ${
              "lg:mt-2"
            }`}
          >
            <span className="font-display text-5xl text-outline">+235</span>
            <div>
              <p className="text-[15px] font-semibold text-sand">
                more happy homeowners on our Instagram highlights.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brasslight">
                Read the DMs
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-0.5" fill="none" aria-hidden="true">
                  <path d="M6 18 18 6M9 6h9v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
