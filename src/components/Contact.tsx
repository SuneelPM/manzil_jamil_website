import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { CONTACT, SERVICES } from "../data";
import { useSectionReveals } from "../lib/useReveals";
import RotateBadge from "./RotateBadge";

const inputClass =
  "w-full border-b border-sand/25 bg-transparent py-3 text-[15px] text-sand placeholder:text-smoke/60 outline-none transition-colors duration-300 focus:border-brass";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveals(sectionRef);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: SERVICES[0].title,
    message: "",
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const rows = [
    {
      label: "WhatsApp / Call",
      value: CONTACT.phone1,
      href: CONTACT.whatsapp,
      external: true,
    },
    {
      label: "Second line",
      value: CONTACT.phone2,
      href: CONTACT.phone2Href,
      external: false,
    },
    {
      label: "Email",
      value: CONTACT.email,
      href: CONTACT.emailHref,
      external: false,
    },
    {
      label: "Instagram",
      value: CONTACT.instagramHandle,
      href: CONTACT.instagram,
      external: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden bg-bark py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brass/8 blur-3xl" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p
              data-scramble="START A PROJECT — 07"
              className="reveal text-[11px] font-semibold tracking-[0.34em] text-brass uppercase"
            >
              START A PROJECT — 07
            </p>
            <h2 className="mt-5">
              <span className="reveal-line mask-line font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.95] text-bone uppercase">
                <span>Let's build</span>
              </span>
              <span className="reveal-line mask-line font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.95] uppercase">
                <span>
                  your <span className="text-outline-brass">manzil.</span>
                </span>
              </span>
            </h2>
          </div>
          <div className="reveal hidden shrink-0 text-brasslight lg:block">
            <RotateBadge text="FREE SITE VISIT · DUBAI · ABU DHABI · " />
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          {/* contact lines */}
          <div>
            {rows.map((r, i) => (
              <a
                key={r.label}
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="reveal group flex flex-col items-start justify-between gap-2 border-t border-sand/15 py-5 transition-colors duration-300 last:border-b hover:bg-umber/40 sm:flex-row sm:items-center sm:gap-4"
                data-delay={String(i * 0.07)}
              >
                <span className="pl-2 text-[11px] font-semibold tracking-[0.26em] text-smoke uppercase">
                  {r.label}
                </span>
                <span className="flex items-center gap-4 pr-2 pl-2 sm:pl-0">
                  <span className="text-left text-[15px] font-semibold text-sand transition-colors group-hover:text-brasslight sm:text-right sm:text-lg">
                    {r.value}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 text-brass transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 18 18 6M9 6h9v9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            ))}

            <div className="reveal mt-10 grid grid-cols-1 gap-6 text-sm sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-smoke uppercase">
                  Working hours
                </p>
                <p className="mt-2 text-sand/85">
                  Sat – Thu · 9:00 – 19:00 GST
                </p>
                <p className="mt-1 text-sand/60">Site visits by appointment</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-smoke uppercase">
                  Coverage
                </p>
                <p className="mt-2 text-sand/85">Dubai & Abu Dhabi</p>
                <p className="mt-1 text-sand/60">Sharjah on request</p>
              </div>
            </div>
          </div>

          {/* form */}
          <div className="reveal border border-sand/12 bg-coal p-7 sm:p-10">
            {sent ? (
              <div className="flex h-full min-h-[380px] flex-col items-start justify-center">
                <span className="grid h-14 w-14 place-items-center border border-brass text-brass">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="m4.5 12.5 5 5 10-11"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3 className="font-display mt-6 text-3xl uppercase text-bone">
                  Shukran, {form.name.split(" ")[0] || "friend"}!
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-sand/70">
                  Your note is with us. For the fastest reply, send the same
                  details on WhatsApp — we usually answer within the hour during
                  working time.
                </p>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-3 bg-brass px-6 py-3 text-sm font-bold text-ink transition-colors duration-300 hover:bg-brasslight"
                >
                  Continue on WhatsApp
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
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
                  onClick={() => setSent(false)}
                  className="mt-5 text-[12px] font-semibold tracking-[0.18em] text-smoke uppercase underline-offset-4 hover:text-brasslight hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h3 className="font-display text-2xl uppercase text-bone">
                  Tell us about the space
                </h3>
                <p className="mt-2 text-sm text-smoke">
                  A rough idea is enough — we'll fill in the blanks on site.
                </p>
                <div className="mt-8 grid gap-7 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold tracking-[0.22em] text-smoke uppercase">
                      Your name *
                    </span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Ahmed Al Mansoori"
                      className={inputClass}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold tracking-[0.22em] text-smoke uppercase">
                      Phone / WhatsApp *
                    </span>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+971 5X XXX XXXX"
                      className={inputClass}
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-[11px] font-semibold tracking-[0.22em] text-smoke uppercase">
                      What do you need?
                    </span>
                    <select
                      value={form.service}
                      onChange={(e) =>
                        setForm({ ...form, service: e.target.value })
                      }
                      className={`${inputClass} appearance-none`}
                    >
                      {SERVICES.map((s) => (
                        <option
                          key={s.id}
                          value={s.title}
                          className="bg-coal text-sand"
                        >
                          {s.title}
                        </option>
                      ))}
                      <option
                        value="Something else"
                        className="bg-coal text-sand"
                      >
                        Something else
                      </option>
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-[11px] font-semibold tracking-[0.22em] text-smoke uppercase">
                      The space, in your words
                    </span>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="4-bedroom villa in Mirdif, living room + kitchen need a full refresh before Ramadan…"
                      className={`${inputClass} resize-none`}
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  className="group mt-9 flex w-full items-center justify-center gap-3 bg-brass px-7 py-4 text-sm font-bold tracking-wide text-ink transition-colors duration-300 hover:bg-brasslight sm:w-auto"
                >
                  Request my free site visit
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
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
                </button>
                <p className="mt-4 text-[12px] text-smoke">
                  Prefer talking? Call {CONTACT.phone1} — a human answers.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
