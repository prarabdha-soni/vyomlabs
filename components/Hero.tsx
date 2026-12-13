import Image from "next/image";
import { hero } from "@/content";
import { ArrowIcon, Eyebrow, pillBase } from "./ui";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-white">
      <div className="mx-auto max-w-[1288px] px-6 pt-6">
        <div className="flex flex-wrap gap-8">
          <div className="relative z-[1] flex min-w-0 flex-[1_1_640px] flex-col gap-8 self-end pt-[clamp(32px,6.67vw,96px)]">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1
              id="hero-title"
              className="m-0 text-[clamp(40px,5vw,72px)] leading-[1.03] font-normal tracking-[-0.035em] text-navy"
            >
              {hero.titleLines[0]}
              <br />
              {hero.titleLines[1]}
            </h1>
            <div className="flex flex-wrap gap-3">
              <a
                href={hero.primaryCta.href}
                className={`${pillBase} bg-navy text-white hover:bg-[#163a78] hover:text-white`}
              >
                {hero.primaryCta.label}
                <ArrowIcon />
              </a>
              <a
                href={hero.secondaryCta.href}
                className={`${pillBase} border border-outline bg-white text-navy hover:border-navy hover:text-navy`}
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
          <div className="min-w-0 flex-[1_1_480px] self-start">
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

        <div
          data-reveal=""
          className="mt-[clamp(56px,6.67vw,96px)] flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-[clamp(40px,3.9vw,56px)] pb-[clamp(72px,8.34vw,120px)]"
        >
          <div className="flex-[0_1_360px] self-start pt-2.5">
            <Eyebrow>{hero.missionLabel}</Eyebrow>
          </div>
          <p className="m-0 min-w-0 flex-[1_1_560px] text-[clamp(24px,2.5vw,36px)] leading-[1.25] tracking-[-0.015em] text-pretty text-navy">
            {hero.mission} <span className="text-soft">{hero.missionMuted}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
