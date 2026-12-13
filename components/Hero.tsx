import Image from "next/image";
import type { CSSProperties } from "react";
import { focus, hero } from "@/content";
import { ArrowIcon, container } from "./ui";

/** Entrance stagger for the hero text (see .hero-in in globals.css). */
const delay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    // Pulled up under the sticky header, which starts transparent on the home page.
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate -mt-[104px] overflow-hidden bg-obsidian text-ivory"
    >
      <div
        className={`${container} relative z-10 flex flex-col pt-[calc(104px+clamp(28px,7vw,56px))] pb-10 sm:pb-14 lg:min-h-[clamp(640px,56.25vw,880px)] lg:justify-center lg:pt-[104px] lg:pb-14`}
      >
        <div className="flex max-w-[680px] flex-col gap-7">
          <h1
            id="hero-title"
            style={delay(80)}
            className="hero-in m-0 text-[clamp(44px,6vw,80px)] leading-[1.02] font-light tracking-[-0.035em] text-ivory"
          >
            {hero.titleLines[0]}
            <br />
            {hero.titleLines[1]}
          </h1>
          {/* Narrower from 1024 to 1279px, where a wider line would run onto the bright edge of the cell. */}
          <p
            style={delay(200)}
            className="hero-in m-0 max-w-[560px] text-[clamp(18px,1.39vw,20px)] leading-[1.6] text-pretty text-mist lg:max-w-[480px] xl:max-w-[560px]"
          >
            {hero.subline}
          </p>
          <div style={delay(320)} className="hero-in mt-2 flex flex-wrap gap-3">
            <a href={hero.primaryCta.href} className="btn btn-ivory">
              {hero.primaryCta.label}
              <ArrowIcon />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-ghost">
              {hero.secondaryCta.label}
            </a>
          </div>
          {/* The focus areas, listed from content.ts so they stay in sync with the cards.
              From 1024 to 1279px the line wraps after two areas, keeping clear of the image's bright DNA strand. */}
          <p style={delay(440)} className="hero-in m-0">
            <a
              href="#focus"
              className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] leading-6 text-mist no-underline lg:max-w-[400px] xl:max-w-none"
            >
              <span className="text-xs leading-6 font-semibold tracking-[0.16em] text-gold uppercase">
                {focus.eyebrow}
              </span>
              {/* Each area carries its own dot, so a wrapped line starts cleanly. */}
              {focus.areas.map((area, i) => (
                <span key={area.title} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span aria-hidden="true" className="size-1 rounded-full bg-ivory/40" />
                  <span className="u-link">{area.title}</span>
                  {i === focus.areas.length - 1 && <ArrowIcon className="stroke-gold" />}
                </span>
              ))}
            </a>
          </p>
        </div>
      </div>

      {/* Phones and tablets: the image sits below the text, uncropped around the cell.
          From 1024px: a full-bleed background with the cell on the right. */}
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        {/* Drifts down gently on scroll (see Motion.tsx); the extra 20px above covers the gap. */}
        <div data-drift="" className="absolute inset-0 lg:-top-5">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            sizes="(min-width: 640px) 100vw, 134vw"
            preload
            fetchPriority="high"
            loading="eager"
            className="hero-settle object-cover object-[92%_50%] sm:object-center lg:object-[62%_45%]"
          />
        </div>
        <div aria-hidden="true" className="hero-shade absolute inset-0" />
      </div>
    </section>
  );
}
