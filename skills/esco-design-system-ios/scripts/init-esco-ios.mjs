#!/usr/bin/env node
/**
 * Esco Design System — 1-Command iOS Native (SwiftUI) Project Bootstrapper
 * Copies Design/*.swift, Components/*.swift, and generates Xcode Design/Colors.xcassets
 * with all 20 Any (Light) + Dark color sets directly from COLORS_XCASSETS_SPEC.json.
 *
 * Usage:
 *   node init-esco-ios.mjs [target-dir] [--with-components] [--all] [--force] [--dry-run]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, "../assets");

function parseArgs(argv) {
  const opts = { targetDir: ".", withComponents: false, force: false, dryRun: false, help: false };
  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--with-components" || arg === "--all") opts.withComponents = true;
    else if (arg === "--force") opts.force = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg.startsWith("-")) {
      console.error(`Unknown flag: ${arg}`);
      process.exit(2);
    } else opts.targetDir = arg;
  }
  return opts;
}

function hexToComponents(hex) {
  const clean = hex.replace(/^#/, "");
  const r = Number.parseInt(clean.slice(0, 2), 16) / 255;
  const g = Number.parseInt(clean.slice(2, 4), 16) / 255;
  const b = Number.parseInt(clean.slice(4, 6), 16) / 255;
  return {
    red: r.toFixed(3),
    green: g.toFixed(3),
    blue: b.toFixed(3),
    alpha: "1.000",
  };
}

function buildColorsetJson(lightHex, darkHex) {
  return JSON.stringify(
    {
      colors: [
        {
          color: { "color-space": "srgb", components: hexToComponents(lightHex) },
          idiom: "universal",
        },
        {
          appearances: [{ appearance: "luminosity", value: "dark" }],
          color: { "color-space": "srgb", components: hexToComponents(darkHex) },
          idiom: "universal",
        },
      ],
      info: { author: "xcode", version: 1 },
    },
    null,
    2
  ) + "\n";
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log("Usage: node init-esco-ios.mjs [target-dir] [--with-components] [--all] [--force] [--dry-run]");
    process.exit(0);
  }

  const targetDir = path.resolve(opts.targetDir);
  if (!fs.existsSync(targetDir) && !opts.dryRun) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const copyPlan = [
    { src: path.join(ASSETS_DIR, "Design", "EscoTokens.swift"), dst: path.join(targetDir, "Design", "EscoTokens.swift") },
    { src: path.join(ASSETS_DIR, "Design", "EscoFont.swift"), dst: path.join(targetDir, "Design", "EscoFont.swift") },
    { src: path.join(ASSETS_DIR, "Design", "EscoStatus.swift"), dst: path.join(targetDir, "Design", "EscoStatus.swift") },
  ];

  if (opts.withComponents) {
    copyPlan.push(
      { src: path.join(ASSETS_DIR, "Components", "EscoStatusPill.swift"), dst: path.join(targetDir, "Components", "EscoStatusPill.swift") },
      { src: path.join(ASSETS_DIR, "Components", "EscoField.swift"), dst: path.join(targetDir, "Components", "EscoField.swift") },
      { src: path.join(ASSETS_DIR, "Components", "EscoButtons.swift"), dst: path.join(targetDir, "Components", "EscoButtons.swift") }
    );
  }

  const spec = JSON.parse(fs.readFileSync(path.join(ASSETS_DIR, "Design", "COLORS_XCASSETS_SPEC.json"), "utf8"));
  const xcassetsDir = path.join(targetDir, "Design", "Colors.xcassets");
  const generatedPlan = [
    {
      dst: path.join(xcassetsDir, "Contents.json"),
      content: JSON.stringify({ info: { author: "xcode", version: 1 } }, null, 2) + "\n",
    },
    ...spec.colors.map((c) => ({
      dst: path.join(xcassetsDir, `${c.name}.colorset`, "Contents.json"),
      content: buildColorsetJson(c.light, c.dark),
    })),
  ];

  console.log(`Esco Design System iOS SwiftUI Bootstrap${opts.dryRun ? " (DRY RUN)" : ""}`);
  console.log(`Target: ${targetDir}`);
  console.log("");

  let created = 0;
  let overwritten = 0;
  let skipped = 0;

  function writeEntry(dst, writeFn) {
    const rel = path.relative(targetDir, dst).replace(/\\/g, "/");
    const exists = fs.existsSync(dst);
    if (exists && !opts.force) {
      console.log(`  SKIP      ${rel}`);
      skipped++;
      return;
    }
    const action = exists ? "OVERWRITE" : "CREATE";
    console.log(`  ${action.padEnd(9)} ${rel}`);
    if (!opts.dryRun) {
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      writeFn();
    }
    if (exists) overwritten++;
    else created++;
  }

  for (const item of copyPlan) {
    writeEntry(item.dst, () => fs.copyFileSync(item.src, item.dst));
  }
  for (const gen of generatedPlan) {
    writeEntry(gen.dst, () => fs.writeFileSync(gen.dst, gen.content, "utf8"));
  }

  console.log("");
  console.log(`Summary: ${created} created, ${overwritten} overwritten, ${skipped} skipped.`);
  console.log("");
  console.log("Next steps:");
  console.log("  1. Add Design/, Components/, Design/Colors.xcassets, and NotoSans-Regular/Medium/SemiBold.ttf to your Xcode target.");
  console.log("  2. Register the three Noto Sans font files under UIAppFonts in Info.plist.");
  console.log("  3. Optional: paste assets/AGENTS_SNIPPET.md into your repo's AGENTS.md / CLAUDE.md.");
}

main();
