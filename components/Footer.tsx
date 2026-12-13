import Link from "next/link";
import { CIN, LEGAL_NAME, LINKEDIN_URL, REGISTERED_ADDRESS, footer, nav } from "@/content";
import { isUrl } from "@/lib/site";
import { HashLink, LinkedInIcon, Logo, container } from "./ui";

export default function Footer({ home }: { home: boolean }) {
  return (
    <footer className="border-t border-line bg-surface text-ink">
      <div className={`${container} flex flex-col gap-14 pt-[clamp(64px,6vw,88px)] pb-10`}>
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          <div className="flex max-w-[420px] flex-[1_1_320px] flex-col items-start gap-4">
            <HashLink
              home={home}
              hash="#top"
              aria-label={nav.homeLabel}
              className="flex min-h-11 items-center gap-3 no-underline"
            >
              <Logo />
            </HashLink>
            <p className="m-0 text-base leading-[1.6] text-body">{footer.tagline}</p>
            {isUrl(LINKEDIN_URL) && (
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={footer.linkedinLabel}
                className="btn btn-line mt-2 size-11 p-0"
              >
                <LinkedInIcon />
              </a>
            )}
          </div>

          <nav aria-label={footer.navLabel} className="flex-[0_1_220px]">
            <ul role="list" className="m-0 flex list-none flex-col gap-1 p-0">
              {nav.links.map((link) => (
                <li key={link.label}>
                  <HashLink
                    home={home}
                    hash={link.href}
                    className="flex min-h-10 items-center text-lg font-light text-ink no-underline"
                  >
                    <span className="u-link">{link.label}</span>
                  </HashLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-[0_1_300px] flex-col gap-2.5 text-[13px] leading-[18px]">
            <p className="m-0 font-semibold tracking-[0.12em] text-ink uppercase">{LEGAL_NAME}</p>
            <p className="m-0 text-muted">
              {footer.cinLabel}: {CIN}
            </p>
            <address className="text-muted not-italic">
              {footer.addressLabel}: {REGISTERED_ADDRESS}
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-6 text-[13px] leading-[18px] text-muted">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <p className="m-0">{footer.copyright}</p>
            <ul role="list" className="m-0 flex list-none flex-wrap gap-x-6 gap-y-1 p-0">
              {footer.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-6 items-center text-muted no-underline">
                    <span className="u-link">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="m-0 text-xs leading-[18px] text-muted">{footer.imageNote}</p>
        </div>
      </div>
    </footer>
  );
}
