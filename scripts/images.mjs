// Makes smaller copies (640, 960 and 1280 px wide) of the Vyom Labs images in
// /public/images/vyom, plus the social preview image and favicons.
// The original files keep their exact names and are used at full size.
// Run with: npm run images
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dir = path.join(root, "public", "images", "vyom");

// Must stay in sync with IMAGES in lib/image-loader.ts
const WIDTHS = {
  "hero-cell": [640, 960, 1280],
  "research-diabetes": [640, 960, 1280],
  "research-fatty-liver": [640, 960, 1280],
  "research-muscle-metabolism": [640, 960, 1280],
  "vyom-atlas": [640, 960, 1280],
  "vyom-insights": [640, 960, 1280],
};

for (const [name, widths] of Object.entries(WIDTHS)) {
  for (const w of widths) {
    await sharp(path.join(dir, `${name}.webp`))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 74, effort: 6 })
      .toFile(path.join(dir, `${name}-${w}.webp`));
  }
  console.log(`${name}: ${widths.join(", ")}`);
}

// Open Graph / Twitter preview: 1200x630 JPEG for widest compatibility.
// Cropped from the bottom, which drops a faint mark in the hero image's top-right corner.
await sharp(path.join(dir, "hero-cell.webp"))
  .resize(1200, 630, { fit: "cover", position: "south" })
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path.join(root, "app", "opengraph-image.jpg"));
await sharp(path.join(root, "app", "opengraph-image.jpg")).toFile(
  path.join(root, "app", "twitter-image.jpg"),
);

// Favicons from the logo mark: ink ring, gold orbit.
const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="12" stroke="#14282B" stroke-width="1.6"/><ellipse cx="14" cy="14" rx="12.5" ry="4.5" transform="rotate(-24 14 14)" stroke="#C9A66B" stroke-width="1.8"/><circle cx="14" cy="14" r="2.6" fill="#14282B"/></svg>`;
await writeFile(path.join(root, "app", "icon.svg"), logo);
const padded = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="-4 -4 36 36"><rect x="-4" y="-4" width="36" height="36" fill="#F8F4ED"/>${logo.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>`;
await sharp(Buffer.from(padded)).png().toFile(path.join(root, "app", "apple-icon.png"));
console.log("og image, icon.svg, apple-icon.png written");
