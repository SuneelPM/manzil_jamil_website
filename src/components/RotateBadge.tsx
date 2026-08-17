import { useId } from "react";

export default function RotateBadge({
  text,
  className = "h-28 w-28 sm:h-36 sm:w-36",
}: {
  text: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" className="spin-slow h-full w-full" aria-hidden="true">
        <defs>
          <path id={id} d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
        </defs>
        <text className="fill-current" style={{ fontSize: "8.2px", letterSpacing: "2.2px" }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden="true">
          <path
            d="M14 46V20l18 16 18-16v26"
            fill="none"
            stroke="currentColor"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
