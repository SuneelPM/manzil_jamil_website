import { useEffect, useRef, useState } from "react";
import { CONTACT, NAV_LINKS } from "../data";
import { gsap, prefersReducedMotion, scrollToId } from "../lib/motion";
import { useTheme } from "../lib/theme";

export default function Nav() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (!document.body.classList.contains("mj-menu-open")) {
          if (y > 500 && y > lastY + 6) setHidden(true);
          else if (y < lastY - 6 || y < 500) setHidden(false);
        }
        lastY = y;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (barRef.current)
          barRef.current.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.classList.add("mj-menu-open");
      document.body.style.overflow = "hidden";
      if (!prefersReducedMotion()) {
        const links = overlayRef.current?.querySelectorAll(".mj-menu-link");
        const metas = overlayRef.current?.querySelectorAll(".mj-menu-meta");
        if (links)
          gsap.fromTo(
            links,
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: 0.7,
              stagger: 0.06,
              ease: "power3.out",
              delay: 0.1,
            },
          );
        if (metas)
          gsap.fromTo(
            metas,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: "power2.out",
              delay: 0.45,
            },
          );
      }
    } else {
      document.body.classList.remove("mj-menu-open");
      document.body.style.overflow = "";
    }
    return () => {
      document.body.classList.remove("mj-menu-open");
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    scrollToId(href);
  };

  return (
    <>
      {/* The bar is forced dark whenever what sits BEHIND it is dark,
          and otherwise follows the page theme:
            - at the top, it lies on the hero photograph (pinned dark,
              because a photograph has no theme)
            - with the mobile menu open, it lies on that overlay (also
              pinned dark)
          In both cases a light-theme bar would put charcoal text on a
          dark ground and disappear. Once scrolled with the menu closed
          it sits over ordinary page content, so it adopts the theme. */}
      <header
        data-theme={!scrolled || open ? "dark" : undefined}
        className={`mj-nav fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "border-b border-sand/10 bg-ink/85 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? "auto" : "smooth",
              })
            }
            className="flex items-center gap-2 text-left sm:gap-3"
            aria-label="Back to top"
          >
            <span className="grid h-9 w-9 place-items-center border border-brass/60 bg-ink/60 sm:h-10 sm:w-10">
              <svg
                viewBox="0 0 64 64"
                className="h-4 w-4 sm:h-5 sm:w-5"
                aria-hidden="true"
              >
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
            <span className="leading-none">
              <span className="font-display block text-base tracking-[0.08em] text-sand sm:text-lg">
                MANZIL<span className="text-brass"> JAMIL</span>
              </span>
              <span className="mt-1 hidden text-[9px] font-semibold tracking-[0.34em] text-smoke uppercase sm:block">
                Technical Services
              </span>
            </span>
          </button>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
                className="group relative text-[13px] font-medium tracking-[0.14em] text-sand/75 uppercase transition-colors hover:text-brasslight"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-brass transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              data-cursor={theme === "dark" ? "LIGHT" : "DARK"}
              className="grid h-10 w-10 place-items-center border border-sand/20 text-sand transition-colors duration-300 hover:border-brass hover:text-brasslight"
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                /* sun — offered when the site is dark */
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4.1" />
                  <path d="M12 2.4v2.2M12 19.4v2.2M4.2 12H2M22 12h-2.2M6.5 6.5 4.9 4.9M19.1 19.1l-1.6-1.6M17.5 6.5l1.6-1.6M4.9 19.1l1.6-1.6" />
                </svg>
              ) : (
                /* moon — offered when the site is light */
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1Z" />
                </svg>
              )}
            </button>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 bg-brass px-5 py-2.5 text-[13px] font-semibold tracking-wide text-ink transition-colors duration-300 hover:bg-brasslight sm:flex"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.8 9.1c.2 2.9 3.2 5.9 6.1 6.1l1-1.5-2-1.2-.9.7c-1-.4-2-1.4-2.4-2.4l.7-.9-1.2-2-1.3 1.2Z"
                  fill="currentColor"
                />
              </svg>
              WhatsApp Us
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-sand/20 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span
                className={`h-px w-5 bg-sand transition-all duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-5 bg-sand transition-all duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
        <div
          ref={barRef}
          className="absolute bottom-[-1px] left-0 h-[2px] w-0 bg-brass"
        />
      </header>

      {/* mobile overlay */}
      <div
        ref={overlayRef}
        data-theme="dark"
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-8 pt-28 transition-all duration-500 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                go(l.href);
              }}
              className="group flex items-baseline gap-4 border-b border-bark py-3"
            >
              <span className="font-display text-xs text-brass">0{i + 1}</span>
              <span className="mask-line">
                <span className="mj-menu-link font-display text-4xl uppercase text-sand transition-colors group-hover:text-brasslight">
                  {l.label}
                </span>
              </span>
            </a>
          ))}
        </nav>
        <div className="flex flex-col gap-3">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mj-menu-meta flex items-center justify-center gap-2 bg-brass px-5 py-3.5 text-sm font-bold tracking-wide text-ink"
          >
            WhatsApp {CONTACT.phone1}
          </a>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer"
            className="mj-menu-meta text-center text-[12px] tracking-[0.2em] text-smoke uppercase"
          >
            {CONTACT.instagramHandle}
          </a>
        </div>
      </div>
    </>
  );
}
