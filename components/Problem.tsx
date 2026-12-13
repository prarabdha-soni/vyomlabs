import Image from "next/image";
import { problem } from "@/content";
import { Eyebrow, h2Class, leadClass } from "./ui";

export default function Problem() {
  return (
    <section id="science" aria-labelledby="science-title" className="bg-white px-4">
      <div className="on-navy mx-auto max-w-[1408px] overflow-hidden rounded-3xl bg-navy">
        <div className="mx-auto flex max-w-[1288px] flex-col gap-[72px] px-6 py-[clamp(64px,7.23vw,104px)]">
          <div className="flex flex-wrap items-center gap-x-16 gap-y-12">
            <div data-reveal="" className="flex min-w-0 flex-[1_1_480px] flex-col gap-7">
              <Eyebrow tone="dark">{problem.eyebrow}</Eyebrow>
              <h2 id="science-title" className={`${h2Class} text-white`}>
                {problem.title}
              </h2>
              <p className={`${leadClass} max-w-[540px] text-on-navy`}>{problem.body}</p>
            </div>
            <figure data-reveal="" className="m-0 flex min-w-0 flex-[1_1_420px] flex-col gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-panel">
                <Image
                  src={problem.image.src}
                  width={problem.image.width}
                  height={problem.image.height}
                  alt={problem.image.alt}
                  sizes="(min-width: 1200px) 560px, calc(100vw - 80px)"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <figcaption className="text-[13px] leading-[18px] text-on-navy-muted">{problem.caption}</figcaption>
            </figure>
          </div>

          <ul
            data-reveal=""
            role="list"
            className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-x-8 gap-y-10 p-0"
          >
            {problem.stats.map((stat) => (
              <li key={stat.value} className="flex flex-col gap-3.5 border-t border-white/[0.18] pt-7">
                <p className="m-0 text-[68px] leading-none font-light tracking-[-0.04em] text-white">{stat.value}</p>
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
