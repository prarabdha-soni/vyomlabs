import Image from "next/image";
import { trust } from "@/content";
import { Eyebrow, h2Class, leadClass } from "./ui";

export default function Trust() {
  const last = trust.principles.length - 1;
  return (
    <section id="trust" aria-labelledby="trust-title" className="bg-white">
      <div className="mx-auto max-w-[1288px] px-6 pb-[clamp(72px,8.34vw,120px)]">
        <div className="flex flex-wrap gap-x-16 gap-y-12 border-t border-line pt-[clamp(56px,5.56vw,80px)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
            <Eyebrow reveal>{trust.eyebrow}</Eyebrow>
            <h2 id="trust-title" data-reveal="" className={`${h2Class} text-navy`}>
              {trust.title}
            </h2>
            <p data-reveal="" className={`${leadClass} max-w-[440px] text-body`}>
              {trust.body}
            </p>
          </div>
          <ol className="m-0 flex min-w-0 flex-[1.5_1_560px] list-none flex-col p-0">
            {trust.principles.map((item, i) => (
              <li
                key={item.number}
                data-reveal=""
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
                  <h3 className="m-0 text-2xl leading-[1.25] font-medium tracking-[-0.015em] text-navy">
                    {item.title}
                  </h3>
                  <p className="m-0 text-base leading-[1.6] text-pretty text-body">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="px-4 pb-[clamp(72px,8.34vw,120px)]">
        <div
          data-reveal=""
          className="relative mx-auto h-[400px] max-w-[1408px] overflow-hidden rounded-3xl bg-panel"
        >
          <Image
            src={trust.image.src}
            width={trust.image.width}
            height={trust.image.height}
            alt={trust.image.alt}
            sizes="(max-width: 1112px) 1080px, (min-width: 1440px) 1408px, calc(100vw - 32px)"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
