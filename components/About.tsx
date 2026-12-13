import { about } from "@/content";
import { Eyebrow, container } from "./ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-ivory">
      <div className={container}>
        <div className="flex flex-wrap gap-x-12 gap-y-6 py-[clamp(64px,9vw,128px)]">
          <div className="flex-[0_1_360px] self-start pt-3">
            <Eyebrow as="h2" id="about-title" reveal>
              {about.eyebrow}
            </Eyebrow>
          </div>
          <p
            data-reveal=""
            className="m-0 min-w-0 flex-[1_1_560px] text-[clamp(26px,2.8vw,40px)] leading-[1.25] font-light tracking-[-0.02em] text-pretty text-obsidian"
          >
            {about.statement} <span className="text-muted">{about.statementMuted}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
