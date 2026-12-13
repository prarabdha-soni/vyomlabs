import { mailto, partner } from "@/content";
import { ArrowIcon, Eyebrow, h2Class, leadClass } from "./ui";

export default function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="bg-white px-4">
      <div className="on-navy mx-auto max-w-[1408px] overflow-hidden rounded-3xl bg-navy">
        <div className="mx-auto flex max-w-[1288px] flex-col gap-14 px-6 py-[clamp(64px,7.23vw,104px)]">
          <div data-reveal="" className="flex flex-wrap items-end gap-x-16 gap-y-6">
            <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
              <Eyebrow tone="dark">{partner.eyebrow}</Eyebrow>
              <h2 id="partner-title" className={`${h2Class} text-white`}>
                {partner.title}
              </h2>
            </div>
            <p className={`${leadClass} min-w-0 max-w-[480px] flex-[1_1_380px] text-on-navy`}>{partner.body}</p>
          </div>

          <ul
            data-reveal=""
            role="list"
            className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5 p-0"
          >
            {partner.cards.map((card) => (
              <li
                key={card.subject}
                className="flex flex-col gap-4 rounded-2xl border border-white/[0.14] bg-white/[0.06] p-8"
              >
                <p className="m-0 text-xs leading-4 font-semibold tracking-[0.1em] text-on-navy-muted uppercase">
                  {card.audience}
                </p>
                <h3 className="m-0 text-[28px] leading-[1.2] font-normal tracking-[-0.02em] text-white">{card.title}</h3>
                <p className="m-0 text-base leading-[1.6] text-pretty text-on-navy">{card.body}</p>
                <a
                  href={mailto(card.subject)}
                  className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start text-base font-medium text-white no-underline hover:text-white"
                >
                  <span className="underline-offset-4 group-hover:underline">{card.cta}</span>
                  <ArrowIcon className="stroke-accent transition-transform group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
