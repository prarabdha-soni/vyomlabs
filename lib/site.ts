import type { Metadata } from "next";
import { SITE_URL, site } from "@/content";

/**
 * Absolute base URL used for canonical, sitemap and social preview links.
 * Falls back to localhost if SITE_URL in content.ts is not a full URL.
 */
export const siteUrl = /^https?:\/\//.test(SITE_URL)
  ? SITE_URL.replace(/\/+$/, "")
  : "http://localhost:3000";

/** True once a placeholder has been replaced with a real http(s) URL. */
export function isUrl(value?: string): value is string {
  return !!value && /^https?:\/\/\S+$/.test(value);
}

/** Full metadata for a sub-page. Next merges metadata shallowly, so Open Graph and Twitter are restated here. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} — ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
