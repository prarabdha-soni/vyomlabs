import Image from "next/image";
import type { CSSProperties } from "react";
import { focus, hero } from "@/content";
import { ArrowIcon, container } from "./ui";

/** Entrance stagger for the hero text (see .hero-in in globals.css). */
const delay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    // Pulled up under the sticky header, which starts transparent on the home page.
    // Phones and tablets: the text, then the image below it.
    // From 1024px: the image fills the hero at 16:9 (capped at 1080px tall, and taller only if the text needs it),
    // with the cell on the right and the text on the image's pale left side.
    <section
      aria-labelledby="hero-title"
      className="relative isolate -mt-[104px] flex flex-col overflow-hidden bg-ivory lg:min-h-[min(56.25vw,1080px)] lg:justify-center"
    >
      <div className={`${container} relative z-10 pt-[calc(104px+clamp(28px,7vw,56px))] pb-2 lg:pt-[104px] lg:pb-12`}>
        <div className="flex flex-col gap-7">
          <h1
            id="hero-title"
            style={delay(80)}
            className="hero-in m-0 text-[clamp(44px,6vw,64px)] leading-[1.02] font-light tracking-[-0.035em] text-ink lg:text-[clamp(52px,5vw,76px)]"
          >
            {hero.titleLines[0]}
            <br />
            {hero.titleLines[1]}
          </h1>
          {/* From 1024px the text stays within the left half, clear of the cell. */}
          <p
            style={delay(200)}
            className="hero-in m-0 max-w-[560px] text-[clamp(18px,1.39vw,20px)] leading-[1.6] text-pretty text-body lg:max-w-[440px] xl:max-w-[520px]"
          >
            {hero.subline}
          </p>
          <div style={delay(320)} className="hero-in mt-2 flex flex-wrap gap-3">
            <a href={hero.primaryCta.href} className="btn btn-teal">
              {hero.primaryCta.label}
              <ArrowIcon />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-line">
              {hero.secondaryCta.label}
            </a>
          </div>
          {/* The focus areas, listed from content.ts so they stay in sync with the cards. */}
          <p style={delay(440)} className="hero-in m-0">
            <a
              href="#focus"
              className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] leading-6 text-body no-underline lg:max-w-[440px] xl:max-w-none"
            >
              <span className="text-xs leading-6 font-semibold tracking-[0.16em] text-teal uppercase">
                {focus.eyebrow}
              </span>
              {/* Each area carries its own dot, so a wrapped line starts cleanly. */}
              {focus.areas.map((area, i) => (
                <span key={area.title} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span aria-hidden="true" className="size-1 rounded-full bg-ink/30" />
                  <span className="u-link">{area.title}</span>
                  {i === focus.areas.length - 1 && <ArrowIcon className="stroke-teal" />}
                </span>
              ))}
            </a>
          </p>
        </div>
      </div>

      {/* The illustration is light, so it blends into the page (.hero-blend) instead of sitting under a dark shade.
          Phones: 4:3, cropped to the cell. Tablets: the full 16:9 picture. From 1024px: the hero's background. */}
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        {/* Drifts down gently on scroll (see Motion.tsx); the extra 20px above covers the gap it leaves.
            sizes: the width the image is drawn at once it covers this box. */}
        <div data-drift="" className="absolute inset-0 -top-5">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            sizes="(min-width: 640px) calc(100vw + 36px), calc(133vw + 36px)"
            preload
            fetchPriority="high"
            loading="eager"
            className="hero-settle object-cover object-right"
          />
        </div>
        <div aria-hidden="true" className="hero-blend pointer-events-none absolute inset-0" />
      </div>
    </section>
  );
}
