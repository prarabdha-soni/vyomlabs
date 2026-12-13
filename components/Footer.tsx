import { CONTACT_EMAIL, footer } from "@/content";
import { LogoMark, Wordmark } from "./ui";

export default function Footer() {
  return (
    <footer id="contact" className="bg-white p-4">
      <div className="mx-auto max-w-[1408px] rounded-3xl bg-panel">
        <div className="mx-auto flex max-w-[1288px] flex-col gap-14 px-6 pt-[72px] pb-8">
          <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
            <div className="flex max-w-[420px] flex-[1_1_320px] flex-col gap-4">
              <div className="flex items-center gap-3 text-navy">
                <LogoMark />
                <Wordmark />
              </div>
              <p className="m-0 text-base leading-[1.6] text-body">{footer.tagline}</p>
            </div>
            <nav aria-label="Footer" className="flex-[0_1_220px]">
              <ul role="list" className="m-0 flex list-none flex-col gap-1 p-0">
                {footer.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="flex min-h-10 items-center text-xl text-navy no-underline hover:text-link-hover"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <address className="flex flex-[0_1_260px] flex-col gap-2.5 text-[13px] leading-[18px] font-semibold tracking-[0.08em] text-navy uppercase not-italic">
              <span>{footer.company}</span>
              <span className="font-normal text-body">{footer.location}</span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-3.5 text-base leading-[18px] font-normal tracking-normal text-navy normal-case no-underline hover:text-link-hover hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </address>
          </div>
          <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-rule pt-6 text-[13px] leading-[18px] text-muted">
            <span>{footer.copyright}</span>
            <span>{footer.note}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
