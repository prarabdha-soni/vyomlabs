# Vyom Labs website

The Vyom Labs marketing site: a one-page home page plus `/privacy` and `/terms`, built with Next.js (App Router), TypeScript and Tailwind CSS, and exported as a fully static site.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Edits to the code reload on save.

Other commands:

| Command          | What it does                                                         |
| ---------------- | -------------------------------------------------------------------- |
| `npm run build`  | Builds the static site into `out/`                                   |
| `npm run lint`   | Runs ESLint                                                          |
| `npm run images` | Makes the smaller image copies, social preview and favicons            |

To preview the production build, serve the `out/` folder with any static file server.

## Before launch

[PLACEHOLDERS.md](PLACEHOLDERS.md) lists every placeholder still to fill in: email, city, domain, legal name, CIN, registered address, LinkedIn URL, the contact form endpoint and the team. Each one is marked `TODO` in `content.ts`.

The contact form posts to the URL in the `NEXT_PUBLIC_FORM_ENDPOINT` environment variable (see `.env.example`). Until it is set, the contact section shows the email address instead of the form.

## Editing

- **Words**: all copy lives in `content.ts`. Change text there without touching layout.
- **Layout**: one component per section in `components/`, in page order: `Header`, `Hero`, `About`, `WhyItMatters`, `Approach`, `FocusAreas`, `Trust`, `Team` (hidden until `SHOW_TEAM` is true), `Partner`, `Contact`, `Footer`. `SiteShell` wraps every page with the header and footer, and `LegalPage` lays out `/privacy` and `/terms`. On the home page, `Header` marks the nav link for the section in view (`aria-current="location"`).
- **Motion**: `components/Motion.tsx` runs the scroll fade-ins, the stat count-up and the hero drift. Hover and press effects are CSS classes in `app/globals.css` (`.btn`, `.lift`, `.u-link`, `.arrow`). All motion turns off when the visitor's system asks for reduced motion.
- **Colours**: a light theme throughout. Theme tokens in `app/globals.css`: the palette (`ivory` #F8F4ED page background, `surface` #FFFFFF, `tint` #E5EFEC, `teal` #123B40 brand, `gold` #C9A66B accent, `ink` #14282B text) plus supporting tones (`body`, `muted`, `line`, `field`, `error`), used as Tailwind classes such as `bg-tint` or `text-ink`. Gold is decoration only (the logo and the small squares beside section labels): its contrast on light backgrounds is too low for text. The illustrations have light backgrounds; the hero image blends into the page through `.hero-blend` (ivory fades, no dark overlays).
- **Images**: the six scientific illustrations live in `public/images/vyom/` under their original file names. `npm run images` makes smaller copies of each (640, 960 and 1280 px wide; browsers pick the right one for the screen), plus the social preview image and favicons; run it after replacing an image. To add a new image, list it in both `scripts/images.mjs` and `lib/image-loader.ts`. Team photos go in `public/images/team/` and are used as they are.

## Deploy to Vercel

The GitHub repository is connected to Vercel, so every push to `main` deploys automatically.

To set it up again from scratch:

1. In Vercel, choose **Add New → Project** and import the repository.
2. Keep the detected defaults: framework **Next.js**, build command `npm run build`. Because `next.config.ts` sets `output: "export"`, Vercel serves the static site.
3. Add `NEXT_PUBLIC_FORM_ENDPOINT` under **Settings → Environment Variables** to turn on the contact form.
4. Deploy, then add your domain under **Settings → Domains** and set `SITE_URL` in `content.ts` to match.

Because the site is plain static files, any static host works as well (Netlify, Cloudflare Pages, S3 and others): upload the contents of `out/`. The host needs to serve `privacy.html` at `/privacy` and `terms.html` at `/terms` (Vercel and Netlify do this by default).
