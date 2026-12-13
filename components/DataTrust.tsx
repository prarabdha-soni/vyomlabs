import Image from "next/image";
import { data } from "@/content";
import { Eyebrow, h2Class, leadClass } from "./ui";

export default function DataTrust() {
  const last = data.principles.length - 1;
  return (
    <section id="data" aria-labelledby="data-title" className="bg-white">
      <div className="mx-auto max-w-[1288px] px-6 pb-[clamp(72px,8.34vw,120px)]">
        <div className="flex flex-wrap gap-x-16 gap-y-12 border-t border-line pt-[clamp(56px,5.56vw,80px)]">
          <div data-reveal="" className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2 id="data-title" className={`${h2Class} text-navy`}>
              {data.title}
            </h2>
            <p className={`${leadClass} max-w-[440px] text-body`}>{data.body}</p>
          </div>
          <ol data-reveal="" className="m-0 flex min-w-0 flex-[1.5_1_560px] list-none flex-col p-0">
            {data.principles.map((item, i) => (
              <li
                key={item.number}
                className={`flex flex-wrap gap-x-10 gap-y-4 ${
                  i === 0 ? "pt-2 pb-9" : i === last ? "pt-9 pb-2" : "py-9"
                } ${i === last ? "" : "border-b border-line"}`}
              >
                <span
                  aria-hidden="true"
                  className="flex-[0_0_140px] text-[clamp(64px,6.12vw,88px)] leading-[0.9] font-light tracking-[-0.05em] text-navy"
                >
                  {item.number}
                </span>
                <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3">
                  <h3 className="m-0 text-2xl leading-[1.25] font-medium tracking-[-0.015em] text-navy">{item.title}</h3>
                  <p className="m-0 text-base leading-[1.6] text-pretty text-body">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="px-4 pb-[clamp(72px,8.34vw,120px)]">
        <figure
          data-reveal=""
          className="relative m-0 mx-auto h-[400px] max-w-[1408px] overflow-hidden rounded-3xl bg-panel"
        >
          <Image
            src={data.image.src}
            width={data.image.width}
            height={data.image.height}
            alt={data.image.alt}
            sizes="(max-width: 1112px) 1080px, (min-width: 1440px) 1408px, calc(100vw - 32px)"
            className="absolute inset-0 size-full object-cover"
          />
          <figcaption className="absolute bottom-6 left-6 rounded-full bg-white px-3.5 py-2 text-[13px] leading-[18px] text-body">
            {data.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
