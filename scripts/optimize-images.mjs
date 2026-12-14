/**
 * Generates optimized image assets, the social share image and app icons.
 * Run with `npm run images` whenever the source photos change.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const execFileAsync = promisify(execFile);

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const assets = path.join(root, "src", "Components", "Assets");
const publicDir = path.join(root, "public");
const seoDir = path.join(root, "seo");
const scriptsDir = path.join(root, "scripts");

const source = (name) => path.join(assets, name);
const asset = (name) => path.join(assets, name);
const pub = (name) => path.join(publicDir, name);

async function webp(input, output, width, height, position = "attention") {
  await sharp(input)
    .resize(width, height, { fit: "cover", position })
    .webp({ quality: 80, effort: 6 })
    .toFile(output);
}

async function pngIcon(input, output, size) {
  await sharp(input)
    .resize(size, size, { fit: "cover", position: "attention" })
    .png({ compressionLevel: 9, quality: 90 })
    .toFile(output);
}

/**
 * sharp cannot render SVG text reliably on Windows, so it generates the
 * gradient/shape background and the round portrait, then PowerShell (GDI+)
 * draws the typography in scripts/compose-og.ps1.
 */
async function buildOgParts() {
  await fs.mkdir(seoDir, { recursive: true });

  const width = 1200;
  const height = 630;
  const photoSize = 350;
  const photoLeft = 650;
  const photoTop = 140;
  const centerX = photoLeft + photoSize / 2;
  const centerY = photoTop + photoSize / 2;

  const mask = Buffer.from(
    `<svg width="${photoSize}" height="${photoSize}"><circle cx="${photoSize / 2}" cy="${photoSize / 2}" r="${photoSize / 2}" fill="#ffffff"/></svg>`,
  );

  await sharp(source("mypic.webp"))
    .resize(photoSize, photoSize, { fit: "cover", position: "attention" })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toFile(path.join(seoDir, "og-portrait.png"));

  const background = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#080d18"/>
          <stop offset="0.55" stop-color="#140f0c"/>
          <stop offset="1" stop-color="#241a14"/>
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#493328" stop-opacity="0.55"/>
          <stop offset="1" stop-color="#493328" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#bg)"/>
      <circle cx="${centerX}" cy="${centerY}" r="${photoSize * 0.68}" fill="url(#glow)"/>
      <circle cx="${centerX}" cy="${centerY}" r="${photoSize / 2 + 2}" fill="none" stroke="#c9a58b" stroke-opacity="0.65" stroke-width="4"/>
      <rect x="90" y="176" width="64" height="5" rx="2.5" fill="#c9a58b"/>
      <rect x="90" y="500" width="56" height="4" rx="2" fill="#493328"/>
    </svg>
  `);

  await sharp(background).png().toFile(path.join(seoDir, "og-base.png"));
}

async function composeOg() {
  await buildOgParts();

  if (process.platform !== "win32") {
    console.warn(
      "Skipping OG text composition: scripts/compose-og.ps1 requires Windows. The existing public/og-image.png was kept.",
    );
    return;
  }

  await execFileAsync(
    "powershell",
    [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-File",
      path.join(scriptsDir, "compose-og.ps1"),
    ],
    { cwd: root },
  );
}

async function main() {
  await webp(source("mypic.webp"), asset("profile.webp"), 512, 512);
  await webp(source("Aboutpic.webp"), asset("about-yaser.webp"), 800, 1000, "top");
  await webp(source("notfundpage.png"), asset("project-404.webp"), 800, 520);
  await webp(source("cocacola.png"), asset("project-cocacola.webp"), 800, 520);
  await webp(source("fashion.png"), asset("project-fashion.webp"), 800, 520);

  await pngIcon(source("mypic.webp"), pub("apple-touch-icon.png"), 180);
  await pngIcon(source("mypic.webp"), pub("icon-192.png"), 192);
  await pngIcon(source("mypic.webp"), pub("icon-512.png"), 512);

  await composeOg();

  const files = [
    "profile.webp",
    "about-yaser.webp",
    "project-404.webp",
    "project-cocacola.webp",
    "project-fashion.webp",
  ];
  const sizes = await Promise.all(
    files.map(async (name) => {
      const stat = await fs.stat(asset(name));
      return `${name}: ${(stat.size / 1024).toFixed(0)} KB`;
    }),
  );

  for (const name of ["og-image.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png"]) {
    const stat = await fs.stat(pub(name));
    sizes.push(`${name}: ${(stat.size / 1024).toFixed(0)} KB`);
  }

  console.log("Optimized images:\n" + sizes.map((line) => `  ${line}`).join("\n"));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
