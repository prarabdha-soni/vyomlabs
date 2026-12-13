import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

/** Small uppercase label with the gold square, used above section headings. */
export function Eyebrow({
  children,
  tone = "light",
  as: Tag = "p",
  id,
  reveal = false,
  className = "",
}: {
  children: ReactNode;
  /** "light" sections: teal text. "dark" sections: gold text. */
  tone?: "light" | "dark";
  as?: "p" | "h2";
  id?: string;
  reveal?: boolean;
  className?: string;
}) {
  return (
    <Tag
      id={id}
      data-reveal={reveal ? "" : undefined}
      className={`m-0 flex items-center gap-3 text-xs leading-4 font-semibold tracking-[0.16em] uppercase ${
        tone === "dark" ? "text-gold" : "text-teal"
      } ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 bg-gold" />
      <span>{children}</span>
    </Tag>
  );
}

export function ArrowIcon({ className = "stroke-current", strokeWidth = 1.6 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={`arrow ${className}`}
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** The ring-and-orbit mark, drawn for dark backgrounds. */
export function LogoMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 28 28" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="14" cy="14" r="12" stroke="#F4F2ED" strokeWidth="1.6" />
      <ellipse
        cx="14"
        cy="14"
        rx="12.5"
        ry="4.5"
        transform="rotate(-24 14 14)"
        stroke="#C9A66B"
        strokeWidth="1.8"
      />
      <circle cx="14" cy="14" r="2.6" fill="#F4F2ED" />
    </svg>
  );
}

/** "VYOM" (600) followed by "LABS" (400, muted), same letter-spacing. */
export function Wordmark() {
  return (
    <span className="text-xl whitespace-nowrap tracking-[0.18em]">
      <span className="font-semibold text-ivory">VYOM</span> <span className="font-normal text-mist">LABS</span>
    </span>
  );
}

export function Logo() {
  return (
    <>
      <LogoMark />
      <Wordmark />
    </>
  );
}

type HashLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** Section hash on the home page, e.g. "#about". */
  hash: string;
  /** True on the home page: a plain in-page anchor. Elsewhere: a link to the home page section. */
  home: boolean;
};

/** Links to a home-page section from any page. */
export function HashLink({ hash, home, children, ...rest }: HashLinkProps) {
  if (home) {
    return (
      <a href={hash} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={`/${hash}`} {...rest}>
      {children}
    </Link>
  );
}

/** Shared heading styles: large, light and tightly tracked. */
export const h2Class =
  "m-0 text-[clamp(34px,3.9vw,56px)] leading-[1.06] font-light tracking-[-0.03em] text-balance";

export const leadClass = "m-0 text-lg leading-[1.65] text-pretty";

/** Section container: same width and gutters everywhere. */
export const container = "mx-auto w-full max-w-[1288px] px-6";
