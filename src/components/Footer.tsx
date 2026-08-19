import { CONTACT, NAV_LINKS, SERVICES } from "../data";
import { prefersReducedMotion, scrollToId } from "../lib/motion";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-sand/10 bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-[minmax(0,4fr)_minmax(0,2fr)_minmax(0,3fr)_minmax(0,3fr)]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border border-brass/60">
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
              <span className="font-display text-xl tracking-[0.06em] text-sand">
                MANZIL<span className="text-brass"> JAMIL</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-smoke">
              Manzil Jamil Technical Services LLC — interior works, villa
              renovation and turnkey fit-outs.{" "}
              <span className="font-accent italic text-brasslight">
                We build spaces
              </span>{" "}
              that feel like home, across Dubai & Abu Dhabi.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center border border-sand/20 text-sand transition-colors duration-300 hover:border-brass hover:text-brasslight"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4.5 w-4.5"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4.2"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
                </svg>
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center border border-sand/20 text-sand transition-colors duration-300 hover:border-brass hover:text-brasslight"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4.5 w-4.5"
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
              </a>
              <a
                href={CONTACT.emailHref}
                aria-label="Email"
                className="grid h-10 w-10 place-items-center border border-sand/20 text-sand transition-colors duration-300 hover:border-brass hover:text-brasslight"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4.5 w-4.5"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5.5"
                    width="18"
                    height="13"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="m4 7 8 6 8-6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <h4 className="text-[11px] font-semibold tracking-[0.28em] text-smoke uppercase">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(l.href);
                    }}
                    className="text-sm text-sand/75 transition-colors hover:text-brasslight"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.28em] text-smoke uppercase">
              Services
            </h4>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId("#services");
                    }}
                    className="text-sm text-sand/75 transition-colors hover:text-brasslight"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.28em] text-smoke uppercase">
              Reach us
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-sand/75">
              <li>
                <a
                  href={CONTACT.phone1Href}
                  className="transition-colors hover:text-brasslight"
                >
                  {CONTACT.phone1}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.phone2Href}
                  className="transition-colors hover:text-brasslight"
                >
                  {CONTACT.phone2}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.emailHref}
                  className="break-all transition-colors hover:text-brasslight"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="pt-2 text-smoke">Dubai, United Arab Emirates</li>
              <li className="text-smoke">Serving Dubai & Abu Dhabi</li>
            </ul>
          </div>
        </div>
      </div>

      {/* giant wordmark */}
      <div className="select-none overflow-hidden px-2" aria-hidden="true">
        <div className="font-display whitespace-nowrap text-center text-[13.5vw] leading-[0.85] text-outline opacity-50 transition-opacity duration-700 hover:opacity-90">
          MANZIL JAMIL
        </div>
      </div>

      <div className="border-t border-sand/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-5 py-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="text-[12px] tracking-wide text-smoke">
            © 2026 Manzil Jamil Technical Services LLC ·{" "}
            <span className="font-accent italic text-brasslight">
              We build spaces
            </span>
          </p>
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? "auto" : "smooth",
              })
            }
            className="group flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-sand/70 uppercase transition-colors hover:text-brasslight"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center border border-sand/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brass">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 19V5m-6 6 6-6 6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
