import { why } from "@/content";
import { Eyebrow, container, h2Class, leadClass } from "./ui";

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
    <section id="why" aria-labelledby="why-title" className="on-dark bg-teal text-ivory">
      <div className={`${container} grid gap-x-8 gap-y-10 py-[clamp(64px,9vw,128px)] sm:gap-y-14 lg:grid-cols-12`}>
        <div className="flex min-w-0 flex-col gap-7 lg:col-span-5">
          <Eyebrow tone="dark" reveal>
            {why.eyebrow}
          </Eyebrow>
          <h2 id="why-title" data-reveal="" className={`${h2Class} text-ivory`}>
            {why.title}
          </h2>
          <p data-reveal="" className={`${leadClass} max-w-[520px] text-mist`}>
            {why.body}
          </p>
        </div>

        <ul
          role="list"
          className="m-0 grid list-none grid-cols-2 gap-x-5 gap-y-10 p-0 sm:gap-x-8 sm:gap-y-12 lg:col-span-6 lg:col-start-7 lg:self-center"
        >
          {why.stats.map((stat) => (
            <li key={stat.value} data-reveal="" className="flex min-w-0 flex-col gap-3 border-t border-ivory/20 pt-5 sm:pt-6">
              <p className="m-0 text-[40px] leading-none font-light tracking-[-0.04em] text-ivory tabular-nums sm:text-[clamp(52px,5vw,72px)]">
                <StatValue value={stat.value} />
              </p>
              <p className="m-0 text-[15px] leading-[1.5] text-pretty text-ivory sm:text-base sm:leading-[1.55]">{stat.text}</p>
              <p className="m-0 text-xs leading-[17px] text-mist sm:text-[13px] sm:leading-[18px]">{stat.source}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
