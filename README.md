# Vyom website

The one-page marketing site for Vyom, built with Next.js (App Router), TypeScript and Tailwind CSS, and exported as a fully static site.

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
| `npm run images` | Re-creates the WebP images, social preview and favicons from `images/` |

To preview the production build, serve the `out/` folder with any static file server.

## Before launch

Open `content.ts` and fill in the three placeholders at the top:

- `CONTACT_EMAIL`: used by the footer and by the three "Work with us" cards. Each card opens an email with its own subject line.
- `CITY`: shown in the footer.
- `SITE_URL`: your full domain, such as `https://example.com`. It is used for the canonical link, `sitemap.xml`, `robots.txt` and social previews. Until you set it, those fall back to `http://localhost:3000`.

## Editing

- **Words**: all copy lives in `content.ts`. Change text there without touching layout.
- **Layout**: one component per section in `components/`, in page order: `Header`, `Hero`, `Problem`, `Platform`, `FocusAreas`, `DataTrust`, `Partner`, `Footer`.
- **Colours**: theme tokens in `app/globals.css` (`navy`, `body`, `muted`, `soft`, `line`, `panel`, `on-navy`, `on-navy-muted`, `accent`), used as Tailwind classes such as `text-navy` or `bg-panel`.
- **Images**: source JPEGs live in `images/`. After replacing one, run `npm run images`. To add a new image, list it in both `scripts/images.mjs` and `lib/image-loader.ts`.

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected defaults: framework **Next.js**, build command `npm run build`. Because `next.config.ts` sets `output: "export"`, Vercel serves the static `out/` folder.
4. Deploy, then add your domain under **Settings → Domains** and set `SITE_URL` in `content.ts` to match.

Or deploy from the terminal with the Vercel CLI:

```bash
npx vercel
```

Because the site is plain static files, any static host works as well (Netlify, Cloudflare Pages, S3 and others): upload the contents of `out/`.
