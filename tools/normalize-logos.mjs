import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const logoDir = path.join(root, "public", "assets", "logos");

const CANVAS_W = 620;
const CANVAS_H = 260;
const MAX_W = 540;
const MAX_H = 190;

const aliases = {
  "cocacola": "coca-cola",
  "pepsico": "suntory-pepsico",
  "tplink": "tp-link",
  "trungnguyen": "trung-nguyen",
  "thp": "thp-group",
};

function safeBaseName(fileName) {
  return path
    .basename(fileName, path.extname(fileName))
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function normalizeSvgToPng(svgPath, outputPngPath) {
  const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

  let trimmedBuffer;

  try {
    trimmedBuffer = await sharp(svgPath, { density: 600 })
      .png()
      .trim({ threshold: 10 })
      .toBuffer();
  } catch {
    trimmedBuffer = await sharp(svgPath, { density: 600 })
      .png()
      .toBuffer();
  }

  const resizedBuffer = await sharp(trimmedBuffer)
    .resize({
      width: MAX_W,
      height: MAX_H,
      fit: "inside",
      withoutEnlargement: false,
      background: transparent,
    })
    .png()
    .toBuffer();

  const meta = await sharp(resizedBuffer).metadata();

  const currentW = meta.width || MAX_W;
  const currentH = meta.height || MAX_H;

  const left = Math.max(0, Math.floor((CANVAS_W - currentW) / 2));
  const right = Math.max(0, CANVAS_W - currentW - left);
  const top = Math.max(0, Math.floor((CANVAS_H - currentH) / 2));
  const bottom = Math.max(0, CANVAS_H - currentH - top);

  await sharp(resizedBuffer)
    .extend({
      top,
      bottom,
      left,
      right,
      background: transparent,
    })
    .png()
    .toFile(outputPngPath);
}

async function main() {
  const files = await fs.readdir(logoDir);
  const svgFiles = files.filter((file) => file.toLowerCase().endsWith(".svg"));

  console.log("");
  console.log("=== Normalize SVG logos to PNG 620x260 ===");

  for (const file of svgFiles) {
    const base = safeBaseName(file);
    const svgPath = path.join(logoDir, file);
    const outputPngPath = path.join(logoDir, `${base}.png`);

    await normalizeSvgToPng(svgPath, outputPngPath);

    console.log(`OK: ${file} -> ${base}.png`);
  }

  console.log("");
  console.log("=== Create alias PNG files ===");

  for (const [fromBase, toBase] of Object.entries(aliases)) {
    const fromPath = path.join(logoDir, `${fromBase}.png`);
    const toPath = path.join(logoDir, `${toBase}.png`);

    if (await exists(fromPath)) {
      await fs.copyFile(fromPath, toPath);
      console.log(`ALIAS: ${fromBase}.png -> ${toBase}.png`);
    }
  }

  console.log("");
  console.log("Done.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
