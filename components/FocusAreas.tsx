import Image from "next/image";
import { focus } from "@/content";
import { Eyebrow, container, h2Class, leadClass } from "./ui";

export default function FocusAreas() {
  return (
    <section id="focus" aria-labelledby="focus-title" className="bg-ivory">
      <div className={`${container} py-[clamp(64px,9vw,128px)]`}>
        <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
            <Eyebrow reveal>{focus.eyebrow}</Eyebrow>
            <h2 id="focus-title" data-reveal="" className={`${h2Class} text-ink`}>
              {focus.title}
            </h2>
          </div>
          <p data-reveal="" className={`${leadClass} max-w-[460px] min-w-0 flex-[1_1_360px] text-body`}>
            {focus.body}
          </p>
        </div>

        {/* Research cards: 5:4 images, hairline borders, a faint shadow. */}
        <ul
          role="list"
          className="m-0 mt-[clamp(40px,4.5vw,64px)] grid list-none gap-5 p-0 md:grid-cols-3"
        >
          {focus.areas.map((area, i) => (
            <li key={area.title} data-reveal="" className="flex">
              <article className="flex w-full flex-col rounded-[2px] border border-line bg-surface shadow-card">
                <div className="relative aspect-[5/4] overflow-hidden rounded-t-[2px] bg-ivory">
                  <Image
                    src={area.image.src}
                    alt={area.image.alt}
                    fill
                    sizes="(min-width: 1288px) 400px, (min-width: 768px) 31vw, calc(100vw - 48px)"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-[clamp(24px,2.2vw,32px)]">
                  <p aria-hidden="true" className="m-0 text-xs leading-4 font-semibold tracking-[0.16em] text-teal tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="m-0 text-[clamp(22px,1.8vw,26px)] leading-[1.2] font-normal tracking-[-0.015em] text-ink">
                    {area.title}
                  </h3>
                  <p className="m-0 text-base leading-[1.6] text-pretty text-body">{area.body}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
