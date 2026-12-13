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

/** A short sequence, read left to right: gold nodes joined by thin lines. */
function Steps({ steps }: { steps: readonly string[] }) {
  return (
    <ol data-reveal="" className="m-0 mt-4 grid list-none grid-cols-3 p-0 md:col-span-12 md:mt-6 lg:max-w-[880px]">
      {steps.map((step, i) => (
        <li key={step} className="relative pt-7 pr-4">
          <span aria-hidden="true" className="absolute top-0 left-0 size-[7px] rounded-full bg-gold" />
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute top-0 right-3 left-4 flex h-[7px] items-center">
              <span className="h-px flex-1 bg-ivory/25" />
              <svg width="5" height="9" viewBox="0 0 5 9" fill="none" stroke="#C9A66B" strokeWidth="1.2" className="-ml-px shrink-0">
                <path d="M.6.6l3.6 3.9L.6 8.4" />
              </svg>
            </span>
          )}
          <span className="block text-[15px] leading-[1.45] text-pretty text-ivory sm:text-[17px]">{step}</span>
        </li>
      ))}
    </ol>
  );
}

const bodyClass = "m-0 max-w-[460px] text-[17px] leading-[1.65] text-pretty text-mist";
/** A row inside the page container, with a hairline above it. */
const rowClass = "grid gap-x-8 border-t border-ivory/12 py-[clamp(40px,4.5vw,64px)] md:grid-cols-12";

export default function Approach() {
  const last = approach.pillars.length - 1;
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="on-dark bg-obsidian pt-[clamp(64px,9.45vw,136px)] pb-[clamp(64px,9vw,128px)] text-ivory"
    >
      <div className={`${container} flex flex-wrap items-end justify-between gap-x-16 gap-y-8`}>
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

      {/* Image rows: stacked on phones, side by side in the page container from 768px.
          From 1024px they go split screen: each image runs to the screen edge on its side,
          uncropped, and its text stays just below the header while the image scrolls past. */}
      <div className="mt-[clamp(48px,5.5vw,80px)] flex flex-col lg:gap-[clamp(64px,7vw,112px)]">
        {approach.pillars.map((pillar, i) => {
          const end = i === last ? "border-b" : "";
          if (!("image" in pillar)) {
            return (
              <article key={pillar.number} className={container}>
                <div className={`${rowClass} ${end} gap-y-5 md:items-end`}>
                  <div data-reveal="" className="flex flex-col gap-5 md:col-span-6 lg:col-span-5">
                    <PillarHeading pillar={pillar} />
                  </div>
                  <p data-reveal="" className={`${bodyClass} md:col-span-5 md:col-start-8 lg:col-start-7`}>
                    {pillar.body}
                  </p>
                  {"steps" in pillar && <Steps steps={pillar.steps} />}
                </div>
              </article>
            );
          }
          const flip = i % 2 === 1;
          const { image } = pillar;
          return (
            <article key={pillar.number} className={`${container} lg:max-w-none lg:px-0`}>
              <div
                className={`${rowClass} ${end} items-center gap-y-8 lg:grid-cols-2 lg:items-start lg:gap-0 lg:border-0 lg:py-0`}
              >
                <figure
                  data-reveal=""
                  className={`m-0 md:col-span-6 md:row-start-1 ${flip ? "md:col-start-7 lg:col-[2]" : "md:col-start-1 lg:col-[1]"}`}
                >
                  <div
                    className="relative overflow-hidden rounded-[2px] border border-ivory/10 bg-teal lg:rounded-none lg:border-0"
                    style={{ aspectRatio: `${image.width} / ${image.height}` }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, (min-width: 768px) calc(50vw - 40px), calc(100vw - 48px)"
                      className="object-cover"
                    />
                  </div>
                </figure>
                <div
                  data-reveal=""
                  className={`flex flex-col gap-5 md:col-span-5 md:row-start-1 lg:sticky lg:top-[152px] ${
                    flip
                      ? "md:col-start-1 lg:col-[1] lg:pr-[clamp(48px,6vw,96px)] lg:pl-[max(24px,100%_-_620px)]"
                      : "md:col-start-8 lg:col-[2] lg:pr-6 lg:pl-[clamp(48px,6vw,96px)]"
                  }`}
                >
                  <PillarHeading pillar={pillar} />
                  <p className={bodyClass}>{pillar.body}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
