# Placeholders to fill in before launch

Everything below is a stand-in. Each one is marked `TODO` in `content.ts` (the form endpoint is an environment variable). Change the value, then rebuild or push to redeploy.

| What | Where | Current value | Shown in |
| --- | --- | --- | --- |
| Contact email | `CONTACT_EMAIL` in `content.ts` | `[CONTACT EMAIL]` | Contact section, form error message, email fallback |
| City | `CITY` in `content.ts` | `[City]` | Contact section ("[City], India") |
| Domain | `SITE_URL` in `content.ts` | `https://vyomlabs.vercel.app` | Canonical links, `sitemap.xml`, `robots.txt`, social previews. Change it if you move to a custom domain, e.g. `https://www.your-domain.com` (a trailing slash is fine). |
| Legal name | `LEGAL_NAME` in `content.ts` | `[Legal company name]` | Footer |
| CIN | `CIN` in `content.ts` | `[CIN]` | Footer |
| Registered address | `REGISTERED_ADDRESS` in `content.ts` | `[Registered office address]` | Footer |
| LinkedIn URL | `LINKEDIN_URL` in `content.ts` | `[LINKEDIN URL]` | Footer icon. Hidden until this is a full `https://` URL, so the site never shows a broken link. |
| Form endpoint | `NEXT_PUBLIC_FORM_ENDPOINT` environment variable (read into `FORM_ENDPOINT` in `content.ts`) | not set | Contact form. Until it's set, the contact section shows the email address instead of the form. |
| Team | `team` array and `SHOW_TEAM` in `content.ts` | 3 placeholder entries, `SHOW_TEAM = false` | Team section and its "Team" nav link, both hidden while `SHOW_TEAM` is `false` |

## Form endpoint

1. Create a form with a form service such as [Formspree](https://formspree.io) and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Locally: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORM_ENDPOINT`.
3. On Vercel: add `NEXT_PUBLIC_FORM_ENDPOINT` under **Project → Settings → Environment Variables**, then redeploy. The value is built into the page, so a redeploy is needed after changing it.

The form posts `name`, `email`, `organisation`, `topic`, `message` and `consent`, plus `_subject` (e.g. "Website enquiry: Careers") and a hidden `_gotcha` honeypot field. Formspree uses both automatically; with another service, configure it to drop submissions where `_gotcha` is filled in.

## Team

For each person, fill in `name`, `role`, a one-line `background`, a `photo` path and a `linkedin` URL. Put photos in `public/images/team/` (for example `public/images/team/jane-doe.jpg`, a square or 4:5 crop) and reference them as `/images/team/jane-doe.jpg`. Add or remove entries as needed, then set `SHOW_TEAM = true`.

## Also to review

- **Legal pages:** `/privacy` and `/terms` only have section headings, with "[To be written with a lawyer]" in place of every section's text. The headings are in `legal` in `content.ts`; your lawyer may want to change them.
- **Consent wording:** the contact form's checkbox text (`contact.form.consentBefore` in `content.ts`) should be checked by your lawyer along with the privacy policy.
