"use client";

// Smaller copies made by scripts/images.mjs ("hero-cell-640.webp" and so on).
// Above the largest of these widths the original file is used.
// Keep this list in sync with WIDTHS in scripts/images.mjs.
const IMAGES: Record<string, number[]> = {
  "/images/vyom/hero-cell.webp": [640, 960, 1280],
  "/images/vyom/research-diabetes.webp": [640, 960, 1280],
  "/images/vyom/research-fatty-liver.webp": [640, 960, 1280],
  "/images/vyom/research-muscle-metabolism.webp": [640, 960, 1280],
  "/images/vyom/vyom-atlas.webp": [640, 960, 1280],
  "/images/vyom/vyom-insights.webp": [640, 960, 1280],
};

/** Returns the smallest copy at least `width` wide, or the original file. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const widths = IMAGES[src];
  if (!widths) return src;
  const best = widths.find((w) => w >= width);
  return best ? src.replace(/\.webp$/, `-${best}.webp`) : src;
}
