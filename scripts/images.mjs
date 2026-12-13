// Converts the source JPEGs in /images into responsive WebP files in
// /public/images, plus the Open Graph preview and favicons.
// Run with: npm run images
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "images");
const out = path.join(root, "public", "images");

// Must stay in sync with IMAGE_WIDTHS in lib/image-loader.ts
const WIDTHS = {
  "hero-molecule": [640, 960, 1280, 1800],
  islet: [640, 960, 1280, 1600],
  "liver-cells": [640, 960, 1280, 1920, 2400],
  helix: [640, 960, 1280, 1920, 2400],
};

await mkdir(out, { recursive: true });

for (const [name, widths] of Object.entries(WIDTHS)) {
  for (const w of widths) {
    await sharp(path.join(src, `${name}.jpg`))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 76, effort: 6 })
      .toFile(path.join(out, `${name}-${w}.webp`));
  }
  console.log(`${name}: ${widths.join(", ")}`);
}

// Open Graph / Twitter preview: 1200x630 JPEG for widest compatibility.
await sharp(path.join(src, "hero-molecule.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(root, "app", "opengraph-image.jpg"));
await sharp(path.join(root, "app", "opengraph-image.jpg")).toFile(
  path.join(root, "app", "twitter-image.jpg"),
);

// Favicons from the header logo.
const logo = (accent = "#F5A524") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="12" stroke="#0E2A5C" stroke-width="1.6"/><ellipse cx="14" cy="14" rx="12.5" ry="4.5" transform="rotate(-24 14 14)" stroke="${accent}" stroke-width="1.8"/><circle cx="14" cy="14" r="2.6" fill="#0E2A5C"/></svg>`;
await writeFile(path.join(root, "app", "icon.svg"), logo());
const padded = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="-4 -4 36 36"><rect x="-4" y="-4" width="36" height="36" fill="#FFFFFF"/>${logo().replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>`;
await sharp(Buffer.from(padded)).png().toFile(path.join(root, "app", "apple-icon.png"));
console.log("og image, icon.svg, apple-icon.png written");
