import { about } from "@/content";
import { Eyebrow } from "./ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white">
      <div className="mx-auto max-w-[1288px] px-6">
        <div className="flex flex-wrap gap-x-12 gap-y-6 border-t border-line pt-[clamp(40px,3.9vw,56px)] pb-[clamp(72px,8.34vw,120px)]">
          <div className="flex-[0_1_360px] self-start pt-2.5">
            <Eyebrow as="h2" id="about-title" reveal>
              {about.eyebrow}
            </Eyebrow>
          </div>
          <p
            data-reveal=""
            className="m-0 min-w-0 flex-[1_1_560px] text-[clamp(24px,2.5vw,36px)] leading-[1.25] tracking-[-0.015em] text-pretty text-navy"
          >
            {about.statement} <span className="text-soft">{about.statementMuted}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
