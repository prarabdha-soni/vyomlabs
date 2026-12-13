import Image from "next/image";
import { why } from "@/content";
import { Eyebrow, h2Class, leadClass } from "./ui";

/**
 * A stat with a single number ("101M", "BMI 22", "0.8%") counts up when it
 * scrolls into view (see Motion.tsx). Screen readers get the final value only.
 * Ratios like "1 in 4" stay static: counting them would show wrong values.
 */
function StatValue({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
  if (!match) return <>{value}</>;
  const [, prefix, number, suffix] = match;
  const decimals = number.includes(".") ? number.split(".")[1].length : 0;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span
        aria-hidden="true"
        data-count-to={number}
        data-count-decimals={decimals}
        data-count-prefix={prefix}
        data-count-suffix={suffix}
      >
        {value}
      </span>
    </>
  );
}

export default function WhyItMatters() {
  return (
    <section id="why" aria-labelledby="why-title" className="bg-white px-4">
      <div className="on-navy mx-auto max-w-[1408px] overflow-hidden rounded-3xl bg-navy">
        <div className="mx-auto flex max-w-[1288px] flex-col gap-[72px] px-6 py-[clamp(64px,7.23vw,104px)]">
          <div className="flex flex-wrap items-center gap-x-16 gap-y-12">
            <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
              <Eyebrow tone="dark" reveal>
                {why.eyebrow}
              </Eyebrow>
              <h2 id="why-title" data-reveal="" className={`${h2Class} text-white`}>
                {why.title}
              </h2>
              <p data-reveal="" className={`${leadClass} max-w-[540px] text-on-navy`}>
                {why.body}
              </p>
            </div>
            <div
              data-reveal=""
              className="relative aspect-[4/3] min-w-0 flex-[1_1_420px] overflow-hidden rounded-2xl bg-panel"
            >
              <Image
                src={why.image.src}
                width={why.image.width}
                height={why.image.height}
                alt={why.image.alt}
                sizes="(min-width: 1200px) 560px, calc(100vw - 80px)"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
          </div>

          <ul
            role="list"
            className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-x-8 gap-y-10 p-0"
          >
            {why.stats.map((stat) => (
              <li
                key={stat.value}
                data-reveal=""
                className="flex flex-col gap-3.5 border-t border-white/[0.18] pt-7"
              >
                <p className="m-0 text-[68px] leading-none font-light tracking-[-0.04em] text-white">
                  <StatValue value={stat.value} />
                </p>
                <p className="m-0 text-base leading-[1.55] text-on-navy">{stat.text}</p>
                <p className="m-0 text-[13px] leading-[18px] text-on-navy-muted">{stat.source}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
