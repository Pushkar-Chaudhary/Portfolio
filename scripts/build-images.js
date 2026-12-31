/**
 * Turns the original screenshots and the avatar into small WebP files.
 * Replace a PNG in src/assets/projects, then run: npm run images
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT = "src/assets/web";
const PUBLIC = "public";
const PROJECTS = "src/assets/projects";
const SHOT_WIDTHS = [720, 1440];
const AVATAR_WIDTHS = [224, 448, 896];

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(PUBLIC, { recursive: true });

const jobs = [];
for (const file of fs.readdirSync(PROJECTS).filter((name) => name.endsWith(".png"))) {
  for (const width of SHOT_WIDTHS) {
    jobs.push(sharp(path.join(PROJECTS, file))
      .resize({ width })
      .webp({ quality: 80, effort: 5 })
      .toFile(path.join(OUT, `${path.parse(file).name}-${width}.webp`)));
  }
}
for (const width of AVATAR_WIDTHS) {
  jobs.push(sharp("src/assets/avatar-original.png")
    .resize({ width })
    .webp({ quality: 84, alphaQuality: 90, effort: 5 })
    .toFile(path.join(OUT, `avatar-${width}.webp`)));
}
for (const width of [224, 448]) {
  jobs.push(sharp("src/assets/avatar-original.png")
    .resize({ width })
    .webp({ quality: 84, alphaQuality: 90, effort: 5 })
    .toFile(path.join(PUBLIC, `avatar-${width}.webp`)));
}

const sizes = await Promise.all(jobs);
console.log(`Wrote ${sizes.length} images, ${Math.round(sizes.reduce((sum, { size }) => sum + size, 0) / 1024)} KB in total`);
