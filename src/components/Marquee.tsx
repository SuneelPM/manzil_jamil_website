import type { CSSProperties } from "react";

type Tone = "brass" | "dark" | "sand";

const toneClass: Record<Tone, string> = {
  brass: "bg-brass text-ink border-brass",
  dark: "bg-coal text-sand/85 border-sand/10",
  sand: "bg-sand text-ink border-sand",
};

export default function Marquee({
  items,
  tone = "dark",
  speed = 26,
  tilt = false,
  large = false,
}: {
  items: string[];
  tone?: Tone;
  speed?: number;
  tilt?: boolean;
  large?: boolean;
}) {
  const row = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`font-display ${large ? "text-3xl sm:text-5xl" : "text-xl sm:text-2xl"} whitespace-nowrap uppercase tracking-[0.04em]`}
          >
            {item}
          </span>
          <span
            className={`mx-5 inline-block ${large ? "h-3 w-3 sm:h-4 sm:w-4" : "h-2 w-2"} rotate-45 bg-current opacity-70 sm:mx-8`}
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`relative overflow-hidden border-y py-3.5 sm:py-4 ${toneClass[tone]} ${
        tilt ? "-rotate-1 scale-[1.02]" : ""
      }`}
      style={{ "--marquee-speed": `${speed}s` } as CSSProperties}
    >
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
