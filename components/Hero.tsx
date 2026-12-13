import Image from "next/image";
import { hero } from "@/content";
import { ArrowIcon } from "./ui";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-white">
      <div className="mx-auto max-w-[1288px] px-6 pt-6 pb-[clamp(56px,6.67vw,96px)]">
        <div className="flex flex-wrap gap-8">
          <div className="relative z-[1] flex min-w-0 flex-[1_1_640px] flex-col gap-8 self-end pt-[clamp(32px,6.67vw,96px)]">
            <div className="flex flex-col gap-6">
              <h1
                id="hero-title"
                className="m-0 text-[clamp(40px,5vw,72px)] leading-[1.03] font-normal tracking-[-0.035em] text-navy"
              >
                {hero.titleLines[0]}
                <br />
                {hero.titleLines[1]}
              </h1>
              <p className="m-0 max-w-[560px] text-[clamp(18px,1.39vw,20px)] leading-[1.6] text-pretty text-body">
                {hero.subline}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={hero.primaryCta.href} className="btn btn-primary">
                {hero.primaryCta.label}
                <ArrowIcon />
              </a>
              <a href={hero.secondaryCta.href} className="btn btn-outline">
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_480px] self-start">
            {/* Drifts down gently on scroll (see Motion.tsx). */}
            <div data-drift="">
              <Image
                src={hero.image.src}
                width={hero.image.width}
                height={hero.image.height}
                alt={hero.image.alt}
                sizes="(min-width: 1200px) 640px, calc(110vw - 53px)"
                preload
                fetchPriority="high"
                loading="eager"
                className="block h-auto w-full origin-top-right scale-110"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
