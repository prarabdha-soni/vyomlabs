import Image from "next/image";
import { focus } from "@/content";
import { Eyebrow, h2Class, leadClass } from "./ui";

export default function FocusAreas() {
  return (
    <section id="focus" aria-labelledby="focus-title" className="bg-white">
      <div className="mx-auto max-w-[1288px] px-6">
        <div className="flex flex-wrap items-end gap-x-16 gap-y-6 border-t border-line pt-[clamp(56px,5.56vw,80px)]">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
            <Eyebrow reveal>{focus.eyebrow}</Eyebrow>
            <h2 id="focus-title" data-reveal="" className={`${h2Class} text-navy`}>
              {focus.title}
            </h2>
          </div>
          <p data-reveal="" className={`${leadClass} max-w-[480px] min-w-0 flex-[1_1_380px] text-body`}>
            {focus.body}
          </p>
        </div>
      </div>

      <div className="px-4 pt-[clamp(32px,3.9vw,56px)]">
        <div
          data-reveal=""
          className="relative mx-auto h-[360px] max-w-[1408px] overflow-hidden rounded-3xl bg-figure"
        >
          <Image
            src={focus.image.src}
            width={focus.image.width}
            height={focus.image.height}
            alt={focus.image.alt}
            sizes="(max-width: 1112px) 1080px, (min-width: 1440px) 1408px, calc(100vw - 32px)"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1288px] px-6 pt-[clamp(40px,3.9vw,56px)] pb-[clamp(72px,8.34vw,120px)]">
        <ul
          role="list"
          className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5 p-0"
        >
          {focus.areas.map((area) => (
            <li key={area.title} data-reveal="" className="flex">
              <article className="lift flex w-full flex-col gap-3 rounded-2xl border border-line bg-white p-8">
                <span aria-hidden="true" className="mb-3 size-2 rounded-full bg-accent" />
                <h3 className="m-0 text-2xl leading-[1.25] font-medium tracking-[-0.015em] text-navy">
                  {area.title}
                </h3>
                <p className="m-0 text-base leading-[1.6] text-pretty text-body">{area.body}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
