import { trust } from "@/content";
import { Eyebrow, container, h2Class, leadClass } from "./ui";

export default function Trust() {
  const last = trust.principles.length - 1;
  return (
    <section id="trust" aria-labelledby="trust-title" className="bg-ivory">
      <div className={container}>
        {/* From 1024px the intro stays just below the header while the principles scroll past. */}
        <div className="flex flex-col gap-y-10 border-t border-line py-[clamp(64px,9vw,128px)] sm:gap-y-12 lg:grid lg:grid-cols-12 lg:gap-x-8">
          <div className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-[152px] lg:col-span-5 lg:self-start">
            <Eyebrow reveal>{trust.eyebrow}</Eyebrow>
            <h2 id="trust-title" data-reveal="" className={`${h2Class} text-obsidian`}>
              {trust.title}
            </h2>
            <p data-reveal="" className={`${leadClass} max-w-[440px] text-body`}>
              {trust.body}
            </p>
          </div>
          <ol className="m-0 flex min-w-0 list-none flex-col p-0 lg:col-span-6 lg:col-start-7">
            {trust.principles.map((item, i) => (
              <li
                key={item.number}
                data-reveal=""
                className={`grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-x-5 sm:gap-x-8 lg:grid-cols-[64px_minmax(0,1fr)] ${
                  i === 0 ? "pt-1 pb-7 sm:pb-9" : i === last ? "pt-7 pb-1 sm:pt-9" : "py-7 sm:py-9"
                } ${i === last ? "" : "border-b border-line"}`}
              >
                <span
                  aria-hidden="true"
                  className="text-[clamp(32px,3.06vw,44px)] leading-none font-light tracking-[-0.04em] text-teal tabular-nums"
                >
                  {item.number}
                </span>
                <div className="flex min-w-0 flex-col gap-3">
                  <h3 className="m-0 text-2xl leading-[1.25] font-normal tracking-[-0.015em] text-obsidian">
                    {item.title}
                  </h3>
                  <p className="m-0 text-base leading-[1.6] text-pretty text-body">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
