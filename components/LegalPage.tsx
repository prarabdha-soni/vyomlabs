import { legal } from "@/content";
import { container } from "./ui";

function Placeholder() {
  return (
    <p className="m-0 rounded-[2px] border border-dashed border-field bg-surface px-5 py-4 text-base leading-[1.5] font-medium text-muted">
      {legal.placeholder}
    </p>
  );
}

/** Privacy policy and terms of use: headings only, with clearly marked placeholders for the legal text. */
export default function LegalPage({ title, sections }: { title: string; sections: string[] }) {
  return (
    <section aria-labelledby="legal-title" className="bg-ivory">
      <div className={`${container} pt-[clamp(48px,7vw,104px)] pb-[clamp(80px,9vw,128px)]`}>
        <div className="flex max-w-[760px] flex-col gap-8">
          <h1
            id="legal-title"
            className="m-0 text-[clamp(40px,5vw,72px)] leading-[1.03] font-light tracking-[-0.035em] text-obsidian"
          >
            {title}
          </h1>
          <Placeholder />
          <ol className="m-0 mt-6 flex list-none flex-col border-t border-line p-0">
            {sections.map((heading, i) => (
              <li key={heading} className="flex flex-col gap-4 border-b border-line py-8">
                <h2 className="m-0 flex gap-4 text-2xl leading-[1.25] font-normal tracking-[-0.015em] text-obsidian">
                  <span aria-hidden="true" className="w-8 shrink-0 font-light text-teal tabular-nums">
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
