import { partner } from "@/content";
import { ArrowIcon, Eyebrow, h2Class } from "./ui";

export default function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="bg-white px-4">
      <div className="on-navy mx-auto max-w-[1408px] overflow-hidden rounded-3xl bg-navy">
        <div className="mx-auto flex max-w-[1288px] flex-col gap-14 px-6 py-[clamp(64px,7.23vw,104px)]">
          <div className="flex flex-col gap-6">
            <Eyebrow tone="dark" reveal>
              {partner.eyebrow}
            </Eyebrow>
            <h2 id="partner-title" data-reveal="" className={`${h2Class} text-white`}>
              {partner.title}
            </h2>
          </div>

          <ul
            role="list"
            className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5 p-0"
          >
            {partner.cards.map((card) => (
              <li key={card.topic} data-reveal="" className="flex">
                <article className="lift lift-dark flex w-full flex-col gap-4 rounded-2xl border border-white/[0.14] bg-white/[0.06] p-8">
                  <h3 className="m-0 text-[28px] leading-[1.2] font-normal tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>
                  <p className="m-0 text-base leading-[1.6] text-pretty text-on-navy">{card.body}</p>
                  {/* Goes to the contact form and pre-selects this topic (see ContactForm.tsx). */}
                  <a
                    href="#contact"
                    data-topic={card.topic}
                    className="stretched mt-auto inline-flex min-h-11 items-center gap-2 self-start text-base font-medium text-white no-underline"
                  >
                    <span className="u-link">{card.cta}</span>
                    <ArrowIcon />
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
