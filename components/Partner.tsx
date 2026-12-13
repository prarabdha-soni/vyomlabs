import { partner } from "@/content";
import { ArrowIcon, Eyebrow, container, h2Class } from "./ui";

export default function Partner() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="on-dark bg-teal text-ivory">
      <div className={`${container} flex flex-col gap-14 py-[clamp(80px,9vw,128px)]`}>
        <div className="flex flex-col gap-6">
          <Eyebrow tone="dark" reveal>
            {partner.eyebrow}
          </Eyebrow>
          <h2 id="partner-title" data-reveal="" className={`${h2Class} text-ivory`}>
            {partner.title}
          </h2>
        </div>

        <ul role="list" className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
          {partner.cards.map((card) => (
            <li key={card.topic} data-reveal="" className="flex">
              <article className="lift lift-dark flex w-full flex-col gap-4 rounded-[2px] border border-ivory/15 bg-ivory/[0.03] p-[clamp(24px,2.5vw,36px)]">
                <h3 className="m-0 text-[clamp(24px,2vw,28px)] leading-[1.2] font-light tracking-[-0.02em] text-ivory">
                  {card.title}
                </h3>
                <p className="m-0 text-base leading-[1.6] text-pretty text-mist">{card.body}</p>
                {/* Goes to the contact form and pre-selects this topic (see ContactForm.tsx). */}
                <a
                  href="#contact"
                  data-topic={card.topic}
                  className="stretched mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-2 text-base font-medium text-ivory no-underline"
                >
                  <span className="u-link">{card.cta}</span>
                  <ArrowIcon className="stroke-gold" />
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
