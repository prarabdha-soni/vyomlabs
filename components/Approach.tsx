import Image from "next/image";
import { approach } from "@/content";
import { ArrowIcon, Eyebrow, container, h2Class, leadClass } from "./ui";

const icons = {
  network: (
    <>
      <circle cx="6" cy="7" r="3" />
      <circle cx="22" cy="7" r="3" />
      <circle cx="14" cy="21" r="3" />
      <path d="M9 7h10M7.6 9.6l4.8 8.8M20.4 9.6l-4.8 8.8" />
    </>
  ),
  chart: (
    <>
      <path d="M4 23.5h20" strokeLinecap="round" />
      <path d="M7.5 19.5v-5M12.5 19.5v-9M17.5 19.5v-7M22.5 19.5V6.5" strokeLinecap="round" />
    </>
  ),
  monitor: (
    <>
      <rect x="3.5" y="5.5" width="21" height="17" rx="1.5" />
      <path d="M6.5 15h4l2-5 3 9 2-4h4" />
    </>
  ),
};

type Pillar = (typeof approach.pillars)[number];

function PillarHeading({ pillar }: { pillar: Pillar }) {
  return (
    <>
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="text-[clamp(44px,4vw,56px)] leading-none font-light tracking-[-0.04em] text-gold tabular-nums"
        >
          {pillar.number}
        </span>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#C9A66B" strokeWidth="1.4" aria-hidden="true">
          {icons[pillar.icon]}
        </svg>
      </div>
      <h3 className="m-0 text-[clamp(26px,2.2vw,32px)] leading-[1.2] font-light tracking-[-0.02em] text-ivory">
        {pillar.title}
      </h3>
    </>
  );
}

const bodyClass = "m-0 max-w-[460px] text-[17px] leading-[1.65] text-pretty text-mist";
const rowClass = "grid gap-x-8 border-t border-ivory/12 py-[clamp(40px,4.5vw,64px)] md:grid-cols-12";

export default function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="on-dark bg-obsidian text-ivory">
      <div className={`${container} pt-[clamp(80px,9.45vw,136px)] pb-[clamp(80px,9vw,128px)]`}>
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-6">
            <Eyebrow tone="dark" reveal>
              {approach.eyebrow}
            </Eyebrow>
            <h2 id="approach-title" data-reveal="" className={`${h2Class} text-ivory`}>
              {approach.title}
            </h2>
            <p data-reveal="" className={`${leadClass} max-w-[560px] text-mist`}>
              {approach.body}
            </p>
          </div>
          <div data-reveal="">
            <a href={approach.cta.href} className="btn btn-ghost">
              {approach.cta.label}
              <ArrowIcon />
            </a>
          </div>
        </div>

        {/* Split rows: image and text side by side, alternating sides. */}
        <div className="mt-[clamp(48px,5.5vw,80px)] border-b border-ivory/12">
          {approach.pillars.map((pillar, i) => {
            if (!("image" in pillar)) {
              return (
                <article key={pillar.number} className={`${rowClass} gap-y-5 md:items-end`}>
                  <div data-reveal="" className="flex flex-col gap-5 md:col-span-6 lg:col-span-5">
                    <PillarHeading pillar={pillar} />
                  </div>
                  <p data-reveal="" className={`${bodyClass} md:col-span-5 md:col-start-8 lg:col-start-7`}>
                    {pillar.body}
                  </p>
                </article>
              );
            }
            const flip = i % 2 === 1;
            const { image } = pillar;
            return (
              <article key={pillar.number} className={`${rowClass} items-center gap-y-8`}>
                <figure
                  data-reveal=""
                  className={`m-0 md:row-start-1 ${flip ? "md:col-span-6 md:col-start-7" : "md:col-span-6 md:col-start-1 lg:col-span-5"}`}
                >
                  <div
                    className="relative overflow-hidden rounded-[2px] border border-ivory/10 bg-teal"
                    style={{ aspectRatio: `${image.width} / ${image.height}` }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes={
                        flip
                          ? "(min-width: 1288px) 604px, (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)"
                          : "(min-width: 1288px) 498px, (min-width: 1024px) 39vw, (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)"
                      }
                      className="object-cover"
                    />
                  </div>
                </figure>
                <div
                  data-reveal=""
                  className={`flex flex-col gap-5 md:row-start-1 ${flip ? "md:col-span-5 md:col-start-1" : "md:col-span-5 md:col-start-8 lg:col-start-7"}`}
                >
                  <PillarHeading pillar={pillar} />
                  <p className={bodyClass}>{pillar.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
