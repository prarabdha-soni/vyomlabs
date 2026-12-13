import { SITE_URL } from "@/content";

/**
 * Absolute base URL used for canonical, sitemap and social preview links.
 * Falls back to localhost until SITE_URL in content.ts is filled in.
 */
export const siteUrl = /^https?:\/\//.test(SITE_URL)
  ? SITE_URL.replace(/\/+$/, "")
  : "http://localhost:3000";
