import type { ReactNode } from "react";

/** Small uppercase label with the accent square, used above every heading. */
export function Eyebrow({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={`m-0 flex items-center gap-2.5 text-xs leading-4 font-semibold tracking-[0.1em] uppercase ${
        tone === "dark" ? "text-on-navy" : "text-navy"
      } ${className}`}
    >
      <span aria-hidden="true" className="size-2 shrink-0 rounded-[2px] bg-accent" />
      <span>{children}</span>
    </p>
  );
}

export function ArrowIcon({ className = "stroke-accent", strokeWidth = 1.8 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function LogoMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 28 28" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="14" cy="14" r="12" stroke="#0E2A5C" strokeWidth="1.6" />
      <ellipse
        cx="14"
        cy="14"
        rx="12.5"
        ry="4.5"
        transform="rotate(-24 14 14)"
        stroke="#F5A524"
        strokeWidth="1.8"
      />
      <circle cx="14" cy="14" r="2.6" fill="#0E2A5C" />
    </svg>
  );
}

export function Wordmark() {
  return <span className="text-xl font-semibold tracking-[0.18em]">VYOM</span>;
}

/** Shared heading styles from the design. */
export const h2Class =
  "m-0 text-[clamp(34px,3.6vw,52px)] leading-[1.08] font-normal tracking-[-0.03em] text-balance";

export const leadClass = "m-0 text-lg leading-[1.65] text-pretty";

export const pillBase =
  "inline-flex h-[52px] items-center gap-2.5 rounded-full px-[26px] text-base font-medium no-underline transition-colors";
