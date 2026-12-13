import type { ReactNode } from "react";
import { nav } from "@/content";
import Header from "./Header";
import Footer from "./Footer";
import Motion from "./Motion";

/** Skip link, header, main and footer shared by every page. */
export default function SiteShell({ home = false, children }: { home?: boolean; children: ReactNode }) {
  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only z-[60] rounded-[2px] bg-ivory px-5 py-3 text-base font-medium text-obsidian no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {nav.skipLink}
      </a>
      <Header home={home} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer home={home} />
      <Motion />
    </div>
  );
}
