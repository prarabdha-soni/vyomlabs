import { platform } from "@/content";
import { ArrowIcon, Eyebrow, h2Class, leadClass, pillBase } from "./ui";

const icons = {
  network: (
    <>
      <circle cx="6" cy="7" r="3" />
      <circle cx="22" cy="7" r="3" />
      <circle cx="14" cy="21" r="3" />
      <path d="M9 7h10M7.6 9.6l4.8 8.8M20.4 9.6l-4.8 8.8" />
    </>
  ),
  chart: (
    <>
      <path d="M4 23.5h20" strokeLinecap="round" />
      <path d="M7.5 19.5v-5M12.5 19.5v-9M17.5 19.5v-7M22.5 19.5V6.5" strokeLinecap="round" />
    </>
  ),
  monitor: (
    <>
      <rect x="3.5" y="5.5" width="21" height="17" rx="1.5" />
      <path d="M6.5 15h4l2-5 3 9 2-4h4" />
    </>
  ),
};

export default function Platform() {
  return (
    <section id="platform" aria-labelledby="platform-title" className="bg-white">
      <div className="mx-auto flex max-w-[1288px] flex-col gap-14 px-6 pt-[clamp(72px,9.45vw,136px)] pb-[clamp(72px,8.34vw,120px)]">
        <div data-reveal="" className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-6">
            <Eyebrow>{platform.eyebrow}</Eyebrow>
            <h2 id="platform-title" className={`${h2Class} text-navy`}>
              {platform.title}
            </h2>
            <p className={`${leadClass} max-w-[560px] text-body`}>{platform.body}</p>
          </div>
          <a
            href={platform.cta.href}
            className={`${pillBase} border border-outline text-navy hover:border-navy hover:text-navy`}
          >
            {platform.cta.label}
            <ArrowIcon className="stroke-navy" strokeWidth={1.6} />
          </a>
        </div>

        <div data-reveal="" className="rounded-3xl bg-panel px-[clamp(20px,2.78vw,40px)] py-[clamp(32px,3.9vw,56px)]">
          <ul
            role="list"
            className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-y-10 p-0"
          >
            {platform.products.map((p) => (
              <li
                key={p.number}
                className="flex flex-col gap-[18px] border-l border-divider px-[clamp(16px,2.23vw,32px)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[56px] leading-none font-light tracking-[-0.04em] text-navy">{p.number}</span>
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 28 28"
                    fill="none"
                    stroke="#2B4E9A"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    {icons[p.icon]}
                  </svg>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="m-0 text-[26px] leading-[1.2] font-medium tracking-[-0.02em] text-navy">{p.name}</h3>
                  <p className="m-0 text-xs leading-4 font-semibold tracking-[0.1em] text-muted uppercase">{p.tag}</p>
                </div>
                <p className="m-0 text-base leading-[1.6] text-pretty text-body">{p.body}</p>
                <p className="m-0 text-[13px] leading-[18px] text-muted">{p.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
