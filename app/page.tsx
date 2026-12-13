import { nav } from "@/content";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Platform from "@/components/Platform";
import FocusAreas from "@/components/FocusAreas";
import DataTrust from "@/components/DataTrust";
import Partner from "@/components/Partner";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export default function Home() {
  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-navy px-5 py-3 text-base font-medium text-white no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {nav.skipLink}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Problem />
        <Platform />
        <FocusAreas />
        <DataTrust />
        <Partner />
      </main>
      <Footer />
      <RevealObserver />
    </div>
  );
}
