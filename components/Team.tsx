import Image from "next/image";
import { team, teamSection } from "@/content";
import { isUrl } from "@/lib/site";
import { Eyebrow, LinkedInIcon, container, h2Class, leadClass } from "./ui";

/** Shown until a photo path is added for a team member. */
function PhotoPlaceholder() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-field">
      <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1">
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/** Rendered only when SHOW_TEAM is true in content.ts. */
export default function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="bg-ivory">
      <div className={`${container} pb-[clamp(80px,9vw,128px)]`}>
        <div className="flex flex-wrap items-end gap-x-16 gap-y-6 border-t border-line pt-[clamp(80px,9vw,128px)]">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
            <Eyebrow reveal>{teamSection.eyebrow}</Eyebrow>
            <h2 id="team-title" data-reveal="" className={`${h2Class} text-obsidian`}>
              {teamSection.title}
            </h2>
          </div>
          <p data-reveal="" className={`${leadClass} max-w-[460px] min-w-0 flex-[1_1_360px] text-body`}>
            {teamSection.body}
          </p>
        </div>

        <ul
          role="list"
          className="m-0 mt-[clamp(40px,4.5vw,64px)] grid list-none grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))] gap-5 p-0"
        >
          {team.map((person, i) => (
            <li key={`${person.name}-${i}`} data-reveal="" className="flex">
              <article className="lift flex w-full flex-col rounded-[2px] border border-line bg-surface">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[2px] bg-[#e9e5dc]">
                  {person.photo ? (
                    <Image
                      src={person.photo}
                      alt={person.name}
                      fill
                      unoptimized
                      sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 100vw"
                      className="zoom object-cover"
                    />
                  ) : (
                    <PhotoPlaceholder />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h3 className="m-0 text-xl leading-[1.3] font-normal tracking-[-0.01em] text-obsidian">{person.name}</h3>
                  <p className="m-0 text-xs leading-4 font-semibold tracking-[0.12em] text-teal uppercase">{person.role}</p>
                  <p className="m-0 mt-1 text-base leading-[1.55] text-pretty text-body">{person.background}</p>
                  {isUrl(person.linkedin) && (
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${person.name} on LinkedIn`}
                      className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-2 text-sm font-medium text-obsidian no-underline"
                    >
                      <LinkedInIcon size={16} />
                      <span className="u-link">{teamSection.linkedinLabel}</span>
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
