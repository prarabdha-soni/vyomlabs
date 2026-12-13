import Image from "next/image";
import { focus } from "@/content";
import { Eyebrow, h2Class, leadClass } from "./ui";

const colWidths = ["w-[24%]", "w-[30%]", "w-[30%]", "w-[16%]"];
const cell = "px-7 py-[26px] align-top border-b border-line";

export default function FocusAreas() {
  return (
    <section id="focus" aria-labelledby="focus-title" className="bg-white">
      <div className="mx-auto max-w-[1288px] px-6">
        <div
          data-reveal=""
          className="flex flex-wrap items-end gap-x-16 gap-y-6 border-t border-line pt-[clamp(56px,5.56vw,80px)]"
        >
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
            <Eyebrow>{focus.eyebrow}</Eyebrow>
            <h2 id="focus-title" className={`${h2Class} text-navy`}>
              {focus.title}
            </h2>
          </div>
          <p className={`${leadClass} min-w-0 max-w-[480px] flex-[1_1_380px] text-body`}>{focus.body}</p>
        </div>
      </div>

      <div className="px-4 pt-[clamp(32px,3.9vw,56px)]">
        <figure
          data-reveal=""
          className="relative m-0 mx-auto h-[360px] max-w-[1408px] overflow-hidden rounded-3xl bg-figure"
        >
          <Image
            src={focus.image.src}
            width={focus.image.width}
            height={focus.image.height}
            alt={focus.image.alt}
            sizes="(max-width: 1112px) 1080px, (min-width: 1440px) 1408px, calc(100vw - 32px)"
            className="absolute inset-0 size-full object-cover"
          />
          <figcaption className="absolute bottom-6 left-6 rounded-full bg-white px-3.5 py-2 text-[13px] leading-[18px] text-body">
            {focus.caption}
          </figcaption>
        </figure>
      </div>

      <div className="mx-auto max-w-[1288px] px-6 pt-[clamp(40px,3.9vw,56px)] pb-[clamp(72px,8.34vw,120px)]">
        <div
          data-reveal=""
          role="region"
          aria-labelledby="focus-title"
          tabIndex={0}
          className="overflow-x-auto rounded-2xl border border-line bg-white"
        >
          <table className="vy-table w-full min-w-[760px] text-base text-body">
            <thead>
              <tr>
                {focus.columns.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`${colWidths[i]} border-b border-line bg-table-head px-7 py-[18px] text-left text-xs leading-4 font-semibold tracking-[0.1em] text-muted uppercase`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {focus.rows.map((row) => (
                <tr key={row.area}>
                  <th scope="row" className={`${cell} text-left font-normal`}>
                    <span className="flex flex-col gap-1.5">
                      <span className="text-xl leading-[1.3] font-medium tracking-[-0.01em] text-navy">{row.area}</span>
                      <span className="text-[13px] leading-[18px] text-muted">{row.organ}</span>
                    </span>
                  </th>
                  <td className={`${cell} leading-[1.55]`}>{row.measure}</td>
                  <td className={`${cell} leading-[1.55]`}>{row.partners}</td>
                  <td className={`${cell} leading-[1.55]`}>
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
                      <span className="text-[13px] leading-[18px] font-semibold tracking-[0.06em] text-navy uppercase">
                        {row.status}
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
