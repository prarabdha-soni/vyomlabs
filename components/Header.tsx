"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { nav } from "@/content";
import { ArrowIcon, HashLink, Logo } from "./ui";

const DESKTOP_QUERY = "(min-width: 1024px)";
/** A section counts as "in view" while it crosses this band: from just below the header to 40% down the screen. */
const SPY_MARGIN = "-120px 0px -60% 0px";

function lockScroll(lock: boolean) {
  const root = document.documentElement;
  if (lock) {
    const gap = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (gap > 0) root.style.paddingRight = `${gap}px`;
  } else {
    root.style.overflow = "";
    root.style.paddingRight = "";
  }
}

export default function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Solid background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the home page, mark the nav link for the section in view (aria-current="location").
  // Nothing is marked over the hero, over sections without a link, or on other pages.
  useEffect(() => {
    if (!home || !("IntersectionObserver" in window)) return;
    const inView = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const hash = `#${entry.target.id}`;
          if (entry.isIntersecting) inView.add(hash);
          else inView.delete(hash);
        }
        // nav.links is in page order, so the first match is the section nearest the top.
        setActive(nav.links.find((link) => inView.has(link.href))?.href ?? null);
      },
      { rootMargin: SPY_MARGIN },
    );
    for (const link of nav.links) {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [home]);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // While the menu is open: lock scroll, close on Esc, outside click or desktop resize.
  useEffect(() => {
    if (!open) return;
    lockScroll(true);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      close();
    };
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onMq = () => mq.matches && close();

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    mq.addEventListener("change", onMq);
    return () => {
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  // Menu links: release the scroll lock first. On the home page, scroll to the
  // section ourselves; on other pages, let the link navigate to the home page.
  const onMenuLink = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    lockScroll(false);
    setOpen(false);
    if (!home) return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", hash);
  };

  // On the home page the header starts transparent over the dark hero.
  const solid = scrolled || open || !home;

  return (
    <header className="on-dark sticky top-0 z-50 text-ivory">
      {/* Background layer fades in, so only opacity animates. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 bg-obsidian shadow-[0_1px_0_rgb(244_242_237/0.08)] transition-opacity duration-200 ${
          solid ? "opacity-100" : "opacity-0"
        }`}
      />
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1288px] items-center justify-between gap-x-10 gap-y-3 px-6 py-7"
      >
        <HashLink
          home={home}
          hash="#top"
          aria-label={nav.homeLabel}
          className="flex min-h-11 items-center gap-3 no-underline"
        >
          <Logo />
        </HashLink>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 lg:flex">
          <ul className="m-0 flex list-none items-center gap-8 p-0" role="list">
            {nav.links.map((link) => (
              <li key={link.label}>
                <HashLink
                  home={home}
                  hash={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className="u-link text-[15px] font-medium tracking-[0.01em] text-ivory no-underline"
                >
                  {link.label}
                </HashLink>
              </li>
            ))}
          </ul>
          <HashLink home={home} hash={nav.cta.href} className="btn btn-ivory">
            {nav.cta.label}
            <ArrowIcon />
          </HashLink>
        </div>

        {/* Mobile menu button */}
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? nav.closeMenu : nav.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="btn btn-ghost size-12 p-0 lg:hidden"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
          </svg>
        </button>
      </nav>

      {/* Mobile panel */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-full h-dvh bg-obsidian/60 transition-opacity duration-200 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="menu-in absolute inset-x-0 top-full max-h-[calc(100dvh-104px)] overflow-y-auto border-y border-ivory/10 bg-obsidian lg:hidden"
      >
        <div className="mx-auto max-w-[1288px] px-6 pt-2 pb-8">
          <ul className="m-0 list-none p-0" role="list">
            {nav.links.map((link) => (
              <li key={link.label} className="border-b border-ivory/10">
                <HashLink
                  home={home}
                  hash={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  onClick={(e) => onMenuLink(e, link.href)}
                  className="flex min-h-14 items-center text-xl font-light text-ivory no-underline aria-[current=location]:text-gold"
                >
                  {link.label}
                </HashLink>
              </li>
            ))}
          </ul>
          <HashLink
            home={home}
            hash={nav.cta.href}
            onClick={(e) => onMenuLink(e, nav.cta.href)}
            className="btn btn-ivory mt-6 flex w-full"
          >
            {nav.cta.label}
            <ArrowIcon />
          </HashLink>
        </div>
      </div>
    </header>
  );
}
