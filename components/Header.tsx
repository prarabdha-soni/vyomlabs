"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { nav } from "@/content";
import { ArrowIcon, LogoMark, Wordmark } from "./ui";

const DESKTOP_QUERY = "(min-width: 1024px)";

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

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // White background + bottom rule once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  // Menu links: release the scroll lock before scrolling to the section.
  const onMenuLink = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    lockScroll(false);
    setOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", href);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-200 ${
        solid ? "bg-white shadow-[0_1px_0_var(--color-line)]" : "bg-transparent shadow-[0_1px_0_transparent]"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1288px] items-center justify-between gap-x-10 gap-y-3 px-6 py-7"
      >
        <a
          href="#top"
          aria-label={nav.homeLabel}
          className="flex min-h-11 items-center gap-3 text-navy no-underline"
        >
          <LogoMark />
          <Wordmark />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 lg:flex">
          <ul className="m-0 flex list-none items-center gap-8 p-0" role="list">
            {nav.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-base font-medium text-navy no-underline transition-colors hover:text-link-hover"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={nav.cta.href}
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-navy px-6 text-base font-medium text-white no-underline transition-colors hover:bg-[#163a78] hover:text-white"
          >
            {nav.cta.label}
            <ArrowIcon />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? nav.closeMenu : nav.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-outline bg-white p-0 text-navy lg:hidden"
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
        className={`absolute inset-x-0 top-full h-dvh bg-navy/20 transition-opacity duration-200 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-104px)] overflow-y-auto border-b border-line bg-white lg:hidden"
      >
        <div className="mx-auto max-w-[1288px] px-6 pt-2 pb-8">
          <ul className="m-0 list-none p-0" role="list">
            {nav.links.map((link) => (
              <li key={link.label} className="border-b border-line">
                <a
                  href={link.href}
                  onClick={(e) => onMenuLink(e, link.href)}
                  className="flex min-h-14 items-center text-xl text-navy no-underline hover:text-link-hover"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={nav.cta.href}
            onClick={(e) => onMenuLink(e, nav.cta.href)}
            className="mt-6 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-navy px-[26px] text-base font-medium text-white no-underline hover:text-white"
          >
            {nav.cta.label}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </header>
  );
}
