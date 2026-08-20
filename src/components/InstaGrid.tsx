import { useRef } from "react";
import { CONTACT, IG_POSTS } from "../data";
import { useSectionReveals } from "../lib/useReveals";

function IgGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

export default function InstaGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveals(sectionRef);

  return (
    <section ref={sectionRef} id="instagram" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              data-scramble="FRESH FROM THE SITE — 06"
              className="reveal text-[11px] font-semibold tracking-[0.34em] text-brass uppercase"
            >
              FRESH FROM THE SITE — 06
            </p>
            <h2 className="mt-5">
              <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
                <span>The daily build</span>
              </span>
              <span className="reveal-line mask-line font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-bone uppercase">
                <span>
                  diary, on <em className="font-accent font-medium normal-case italic text-brasslight">Instagram.</em>
                </span>
              </span>
            </h2>
          </div>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
            className="reveal group flex items-center gap-4 border border-sand/20 px-6 py-4 transition-colors duration-300 hover:border-brass hover:bg-coal"
          >
            <span className="text-brasslight"><IgGlyph className="h-8 w-8" /></span>
            <span className="text-left">
              <span className="block text-sm font-bold text-sand group-hover:text-brasslight">
                {CONTACT.instagramHandle}
              </span>
              <span className="block text-[11px] tracking-[0.2em] text-smoke uppercase">
                Follow the builds
              </span>
            </span>
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-brass transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" aria-hidden="true">
              <path d="M6 18 18 6M9 6h9v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {IG_POSTS.map((post, i) => (
            <a
              key={i}
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="reveal group relative aspect-square overflow-hidden bg-bark"
              data-delay={String((i % 3) * 0.08)}
            >
              <img
                src={post.img}
                alt={`Instagram post — ${post.caption}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
              />
              <div data-theme="dark" className="absolute inset-0 flex flex-col justify-between bg-ink/70 p-4 opacity-0 backdrop-blur-[2px] transition-opacity duration-400 group-hover:opacity-100">
                <span className="flex items-center gap-2 text-[12px] font-bold text-bone">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-brass" fill="currentColor" aria-hidden="true">
                    <path d="M12 20.7 4.7 13a4.8 4.8 0 0 1 0-6.8 4.6 4.6 0 0 1 6.6 0l.7.7.7-.7a4.6 4.6 0 0 1 6.6 0 4.8 4.8 0 0 1 0 6.8L12 20.7Z" />
                  </svg>
                  {post.likes}
                </span>
                <span className="flex items-end justify-between gap-2">
                  <span className="text-[12.5px] font-semibold leading-snug text-sand">{post.caption}</span>
                  <span className="text-brasslight"><IgGlyph className="h-5 w-5 shrink-0" /></span>
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className="reveal mt-8 max-w-2xl text-sm leading-relaxed text-smoke">
          Until this site existed, Instagram <span className="text-sand/80">was</span> the
          portfolio — 100+ posts of site days, material close-ups and handover smiles. New
          projects land there first.
        </p>
      </div>
    </section>
  );
}
