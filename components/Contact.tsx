import { CONTACT_EMAIL, FORM_ENDPOINT, contact, mailtoHref } from "@/content";
import ContactForm from "./ContactForm";
import { Eyebrow, container, h2Class, leadClass } from "./ui";

const detailLabel = "text-xs leading-4 font-semibold tracking-[0.14em] text-muted uppercase";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ivory">
      <div className={`${container} py-[clamp(80px,9vw,128px)]`}>
        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
            <Eyebrow reveal>{contact.eyebrow}</Eyebrow>
            <h2 id="contact-title" data-reveal="" className={`${h2Class} text-obsidian`}>
              {contact.title}
            </h2>
            <p data-reveal="" className={`${leadClass} max-w-[440px] text-body`}>
              {contact.body}
            </p>
            <dl data-reveal="" className="m-0 mt-4 flex flex-col gap-6 border-t border-line pt-8">
              {/* Without a form, the email is shown large on the right instead, so don't repeat it here. */}
              {FORM_ENDPOINT && (
                <div className="flex flex-col gap-2">
                  <dt className={detailLabel}>{contact.emailLabel}</dt>
                  <dd className="m-0">
                    <a href={mailtoHref()} className="text-xl font-light text-obsidian no-underline [overflow-wrap:anywhere]">
                      <span className="u-link">{CONTACT_EMAIL}</span>
                    </a>
                  </dd>
                </div>
              )}
              <div className="flex flex-col gap-2">
                <dt className={detailLabel}>{contact.locationLabel}</dt>
                <dd className="m-0 text-xl font-light text-obsidian">{contact.location}</dd>
              </div>
            </dl>
          </div>

          <div data-reveal="" className="min-w-0 flex-[1.5_1_560px]">
            {/* Without NEXT_PUBLIC_FORM_ENDPOINT this shows the email address instead of the form. */}
            <ContactForm endpoint={FORM_ENDPOINT} email={CONTACT_EMAIL} />
          </div>
        </div>
      </div>
    </section>
  );
}
