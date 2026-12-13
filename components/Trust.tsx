import { trust } from "@/content";
import { Eyebrow, container, h2Class, leadClass } from "./ui";

export default function Trust() {
  const last = trust.principles.length - 1;
  return (
    <section id="trust" aria-labelledby="trust-title" className="bg-ivory">
      <div className={container}>
        <div className="flex flex-wrap gap-x-16 gap-y-12 border-t border-line py-[clamp(80px,9vw,128px)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
            <Eyebrow reveal>{trust.eyebrow}</Eyebrow>
            <h2 id="trust-title" data-reveal="" className={`${h2Class} text-obsidian`}>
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
                  className="flex-[0_0_140px] text-[clamp(64px,6.12vw,88px)] leading-[0.9] font-light tracking-[-0.05em] text-teal tabular-nums"
                >
                  {item.number}
                </span>
                <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3">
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
