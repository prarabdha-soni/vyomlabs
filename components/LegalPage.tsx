import { legal } from "@/content";

function Placeholder() {
  return (
    <p className="m-0 rounded-xl border border-dashed border-outline bg-panel px-5 py-4 text-base leading-[1.5] font-medium text-muted">
      {legal.placeholder}
    </p>
  );
}

/** Privacy policy and terms of use: headings only, with clearly marked placeholders for the legal text. */
export default function LegalPage({ title, sections }: { title: string; sections: string[] }) {
  return (
    <section aria-labelledby="legal-title" className="bg-white">
      <div className="mx-auto max-w-[1288px] px-6 pt-[clamp(32px,6.67vw,96px)] pb-[clamp(72px,8.34vw,120px)]">
        <div className="flex max-w-[760px] flex-col gap-8">
          <h1
            id="legal-title"
            className="m-0 text-[clamp(40px,5vw,72px)] leading-[1.03] font-normal tracking-[-0.035em] text-navy"
          >
            {title}
          </h1>
          <Placeholder />
          <ol className="m-0 mt-6 flex list-none flex-col border-t border-line p-0">
            {sections.map((heading, i) => (
              <li key={heading} className="flex flex-col gap-4 border-b border-line py-8">
                <h2 className="m-0 flex gap-4 text-2xl leading-[1.25] font-medium tracking-[-0.015em] text-navy">
                  <span aria-hidden="true" className="w-8 shrink-0 font-light text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {heading}
                </h2>
                <Placeholder />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
