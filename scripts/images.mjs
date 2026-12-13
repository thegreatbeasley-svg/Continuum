#!/usr/bin/env node
/**
 * Image pipeline for Continuum Lifestyle™
 *
 *   npm run images:index     Scan public/images/** and regenerate
 *                            content/images.generated.json (dimensions + blur
 *                            placeholders). Run this after you drop in or
 *                            replace any photograph. This is the only step you
 *                            need when final photography arrives.
 *
 *   npm run images:prepare   Re-create every web image from its source and
 *                            index them: approved photography from
 *                            ./New Photography (exported untouched, WebP) and
 *                            the remaining V1.0 concept renders from
 *                            ../Pictures (cropped / graded JPEG).
 *
 *   npm run brand            One-off: build transparent logo variants, the
 *                            favicon / app icons and the Open Graph image.
 *
 * Source folder defaults to ../Pictures (override with SOURCE_DIR=...).
 */
import sharp from "sharp";
import { mkdir, readdir, stat, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = process.env.SOURCE_DIR
  ? path.resolve(process.env.SOURCE_DIR)
  : path.resolve(ROOT, "../Pictures");
/**
 * Approved photography (V1.1+). Originals are never modified.
 * This folder is local-only (git-ignored): the optimised web versions in
 * public/images/** are what gets committed and deployed.
 */
const PHOTO_DIR = path.join(ROOT, "New Photography");
const OUT_DIR = path.join(ROOT, "public/images");
const GENERATED = path.join(ROOT, "content/images.generated.json");

const MAX_WIDTH = 2400; // never upscale; cap very large sources
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

/**
 * Crops are in source-pixel coordinates. They deliberately stay clear of the
 * AI-generator watermark in the lower-right corner of two renders, and avoid
 * anything that reads as clinical (signage, wheelchairs, uniforms) or as a
 * specific real-world site.
 *
 * `saturation` pulls the renders toward one consistent, warm, natural grade.
 */
const JOBS = [
  /* ── Approved photography (V1.1+): no crop, no grading, high-quality WebP ── */
  // Versioned output name: a new photo must get a new URL, or image caches keep serving the old one.
  { out: "hero/continuum-01-hero-v4", src: "continuum-01-hero-v4.png", dir: PHOTO_DIR, format: "webp" },
  {
    out: "intro/continuum-02-community",
    src: "continuum-02-community.png",
    dir: PHOTO_DIR,
    format: "webp",
  },
  {
    out: "lifestyle/continuum-03-motorhome",
    src: "continuum-03-motorhome.png",
    dir: PHOTO_DIR,
    format: "webp",
  },

  {
    out: "lifestyle/continuum-04-find-your-home",
    src: "continuum-04-find-your-home.png.jpg", // supplied as a JPEG
    dir: PHOTO_DIR,
    format: "webp",
  },

  {
    out: "lifestyle/continuum-05-find-your-people",
    src: "continuum-05-find-your-people.png.jpeg", // supplied as a JPEG
    dir: PHOTO_DIR,
    format: "webp",
  },

  /* ── V1.0 concept renders (temporary placeholders) ── */
  {
    out: "lifestyle/find-your-balance",
    src: "Active Senior.jpg",
    extract: { left: 0, top: 200, width: 1024, height: 1024 },
    saturation: 0.95,
  },
  {
    out: "human/belonging",
    src: "Generated Image March 31, 2026 - 9_02PM.jpeg",
    saturation: 0.88,
  },
];

async function prepare() {
  for (const job of JOBS) {
    const input = path.join(job.dir ?? SOURCE_DIR, job.src);
    const ext = job.format === "webp" ? "webp" : "jpg";
    const dest = path.join(OUT_DIR, `${job.out}.${ext}`);
    await mkdir(path.dirname(dest), { recursive: true });
    let img = sharp(input).rotate();
    if (job.extract) img = img.extract(job.extract);
    const meta = await sharp(await img.clone().toBuffer()).metadata();
    if (meta.width > MAX_WIDTH) img = img.resize({ width: MAX_WIDTH });
    if (job.saturation !== undefined) img = img.modulate({ saturation: job.saturation });
    if (ext === "webp") {
      // Photographic master for next/image (which serves AVIF/WebP per device).
      // High quality, full chroma: no visible loss, no colour shift.
      img = img.webp({ quality: 90, smartSubsample: true, effort: 6 });
    } else {
      img = img.jpeg({ quality: 88, mozjpeg: true, progressive: true });
    }
    await img.toFile(dest);
    console.log("prepared", path.relative(ROOT, dest));
  }
}

async function walk(dir) {
  const out = [];
  for (const name of await readdir(dir)) {
    const p = path.join(dir, name);
    if ((await stat(p)).isDirectory()) out.push(...(await walk(p)));
    else if (EXT.has(path.extname(name).toLowerCase())) out.push(p);
  }
  return out;
}

async function index() {
  const files = (await walk(OUT_DIR)).sort();
  const map = {};
  for (const file of files) {
    const rel = path.relative(OUT_DIR, file).split(path.sep).join("/");
    const key = rel.replace(/\.[^.]+$/, "");
    const { width, height } = await sharp(file).metadata();
    const blur = await sharp(file)
      .resize({ width: 24 })
      .blur(1)
      .jpeg({ quality: 60 })
      .toBuffer();
    map[key] = {
      src: `/images/${rel}`,
      width,
      height,
      blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
    };
  }
  await mkdir(path.dirname(GENERATED), { recursive: true });
  await writeFile(GENERATED, JSON.stringify(map, null, 2) + "\n");
  console.log(`indexed ${files.length} images → content/images.generated.json`);
}

/* ------------------------------ brand assets ------------------------------ */

const IVORY = "#F5F2E9";

async function brand() {
  const logoSrc = path.join(SOURCE_DIR, "CLS_Logo text.png");
  // Mark only (the wordmark beneath it is set in live type on the site).
  const mark = sharp(logoSrc)
    .flatten({ background: "#ffffff" }) // source PNG carries an alpha channel
    .extract({ left: 220, top: 90, width: 1540, height: 1540 })
    .resize(640);

  // Alpha channel = "how far from white" — turns the white-background logo into a
  // transparent one, preserving soft edges.
  // (Done on the pixel buffer: sharp reorders negate/linear internally.)
  const { data: grey, info } = await mark
    .clone()
    .greyscale()
    .toColourspace("b-w")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const alpha = Buffer.alloc(grey.length);
  for (let i = 0; i < grey.length; i++) {
    alpha[i] = Math.max(0, Math.min(255, Math.round((255 - grey[i]) * 6.5)));
  }

  const rgbaFrom = async (rgbInput) =>
    sharp(rgbInput, { raw: { width: info.width, height: info.height, channels: 3 } })
      .joinChannel(alpha, { raw: { width: info.width, height: info.height, channels: 1 } })
      .png({ compressionLevel: 9 });

  const brandDir = path.join(ROOT, "public/brand");
  await mkdir(brandDir, { recursive: true });

  // 1) Ivory monochrome (for use over photography / forest green)
  const solid = await sharp({
    create: { width: info.width, height: info.height, channels: 3, background: IVORY },
  })
    .raw()
    .toBuffer();
  await (await rgbaFrom(solid)).toFile(path.join(brandDir, "mark-ivory.png"));

  // 2) Original colour mark on transparent (for light backgrounds)
  const colour = await mark.clone().removeAlpha().raw().toBuffer();
  await (await rgbaFrom(colour)).toFile(path.join(brandDir, "mark-color.png"));
  console.log("brand marks written");

  // Icons: colour mark centred on ivory.
  const markBuf = await sharp(path.join(brandDir, "mark-color.png")).toBuffer();
  const icon = async (size, pad) => {
    const inner = Math.round(size * (1 - pad * 2));
    const m = await sharp(markBuf).resize(inner, inner).toBuffer();
    return sharp({ create: { width: size, height: size, channels: 3, background: IVORY } })
      .composite([{ input: m, gravity: "centre" }])
      .png();
  };
  await (await icon(512, 0.1)).toFile(path.join(ROOT, "app/icon.png"));
  await (await icon(180, 0.1)).toFile(path.join(ROOT, "app/apple-icon.png"));

  // favicon.ico — PNG payload inside a minimal ICO container.
  const png32 = await (await icon(48, 0.06)).toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(48, 6);
  header.writeUInt8(48, 7);
  header.writeUInt16LE(1, 10); // colour planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png32.length, 14); // image size
  header.writeUInt32LE(22, 18); // image offset
  await writeFile(path.join(ROOT, "app/favicon.ico"), Buffer.concat([header, png32]));
  console.log("icons written");

  // Open Graph / Twitter card (1200×630) from the hero photograph.
  const hero = path.join(OUT_DIR, "hero/continuum-01-hero-v4.webp");
  const W = 1200;
  const H = 630;
  const markOg = await sharp(path.join(brandDir, "mark-ivory.png")).resize(84, 84).toBuffer();
  const overlay = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.35" stop-color="#1b2a23" stop-opacity="0"/>
          <stop offset="1" stop-color="#1b2a23" stop-opacity="0.82"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#g)"/>
      <text x="152" y="${H - 86}" font-family="Georgia, 'Times New Roman', serif" font-size="30" fill="${IVORY}" letter-spacing="1">Continuum Lifestyle™</text>
      <text x="152" y="${H - 52}" font-family="Helvetica, Arial, sans-serif" font-size="17" fill="${IVORY}" fill-opacity="0.78" letter-spacing="3">A BETTER WAY TO GROW OLDER</text>
    </svg>`);
  const og = await sharp(hero)
    .resize(W, H, { fit: "cover", position: "centre" })
    .composite([
      { input: overlay },
      { input: markOg, left: 56, top: H - 128 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer();
  await writeFile(path.join(ROOT, "app/opengraph-image.jpg"), og);
  await copyFile(path.join(ROOT, "app/opengraph-image.jpg"), path.join(ROOT, "app/twitter-image.jpg"));
  console.log("social card written");
}

const cmd = process.argv[2];
if (cmd === "prepare") {
  await prepare();
  await index();
} else if (cmd === "index") {
  await index();
} else if (cmd === "brand") {
  await brand();
} else {
  console.error("usage: node scripts/images.mjs <prepare|index|brand>");
  process.exit(1);
}
