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
      <div className={`${container} grid gap-x-8 gap-y-14 py-[clamp(80px,9vw,128px)] lg:grid-cols-12`}>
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
          className="m-0 grid list-none gap-x-8 gap-y-12 p-0 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:self-center"
        >
          {why.stats.map((stat) => (
            <li key={stat.value} data-reveal="" className="flex flex-col gap-3 border-t border-ivory/20 pt-6">
              <p className="m-0 text-[clamp(52px,5vw,72px)] leading-none font-light tracking-[-0.04em] text-ivory tabular-nums">
                <StatValue value={stat.value} />
              </p>
              <p className="m-0 text-base leading-[1.55] text-ivory">{stat.text}</p>
              <p className="m-0 text-[13px] leading-[18px] text-mist">{stat.source}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
