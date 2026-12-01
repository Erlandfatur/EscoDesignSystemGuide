#!/usr/bin/env node
/**
 * Esco Design System — 1-Command Flutter Project Bootstrapper
 * Zero dependencies. Runs on Node.js 18+ (Windows / macOS / Linux).
 *
 * Usage:
 *   node init-esco-flutter.mjs [target-dir] [--with-widgets] [--all] [--force] [--dry-run]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, "../assets");

function parseArgs(argv) {
  const opts = {
    targetDir: ".",
    withWidgets: false,
    force: false,
    dryRun: false,
    help: false,
  };
  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--with-widgets" || arg === "--all") opts.withWidgets = true;
    else if (arg === "--force") opts.force = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg.startsWith("-")) {
      console.error(`Unknown flag: ${arg}`);
      process.exit(2);
    } else {
      opts.targetDir = arg;
    }
  }
  return opts;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log("Usage: node init-esco-flutter.mjs [target-dir] [--with-widgets] [--all] [--force] [--dry-run]");
    process.exit(0);
  }

  const targetDir = path.resolve(opts.targetDir);
  if (!fs.existsSync(targetDir) && !opts.dryRun) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const plan = [
    { src: path.join(ASSETS_DIR, "design", "esco_tokens.dart"), dst: path.join(targetDir, "lib", "design", "esco_tokens.dart") },
    { src: path.join(ASSETS_DIR, "design", "esco_status.dart"), dst: path.join(targetDir, "lib", "design", "esco_status.dart") },
    { src: path.join(ASSETS_DIR, "design", "esco_theme.dart"), dst: path.join(targetDir, "lib", "design", "esco_theme.dart") },
  ];

  if (opts.withWidgets) {
    plan.push(
      { src: path.join(ASSETS_DIR, "widgets", "esco_status_pill.dart"), dst: path.join(targetDir, "lib", "widgets", "esco_status_pill.dart") },
      { src: path.join(ASSETS_DIR, "widgets", "esco_field.dart"), dst: path.join(targetDir, "lib", "widgets", "esco_field.dart") },
      { src: path.join(ASSETS_DIR, "widgets", "esco_bottom_sheet.dart"), dst: path.join(targetDir, "lib", "widgets", "esco_bottom_sheet.dart") }
    );
  }

  console.log(`Esco Design System Flutter Bootstrap${opts.dryRun ? " (DRY RUN)" : ""}`);
  console.log(`Target: ${targetDir}`);
  console.log("");

  let created = 0;
  let overwritten = 0;
  let skipped = 0;

  for (const item of plan) {
    const relDst = path.relative(targetDir, item.dst).replace(/\\/g, "/");
    const exists = fs.existsSync(item.dst);
    if (exists && !opts.force) {
      console.log(`  SKIP      ${relDst} (already exists; pass --force to overwrite)`);
      skipped++;
      continue;
    }
    const action = exists ? "OVERWRITE" : "CREATE";
    console.log(`  ${action.padEnd(9)} ${relDst}`);
    if (!opts.dryRun) {
      fs.mkdirSync(path.dirname(item.dst), { recursive: true });
      fs.copyFileSync(item.src, item.dst);
    }
    if (exists) overwritten++;
    else created++;
  }

  console.log("");
  console.log(`Summary: ${created} created, ${overwritten} overwritten, ${skipped} skipped.`);
  console.log("");
  console.log("Next steps:");
  console.log("  1. Bundle NotoSans-Regular/Medium/SemiBold.ttf in assets/fonts/ and register family 'NotoSans' in pubspec.yaml.");
  console.log("  2. In MaterialApp: pass theme: escoTheme(Brightness.light), darkTheme: escoTheme(Brightness.dark), themeMode: ThemeMode.system.");
  console.log("  3. Optional: paste assets/AGENTS_SNIPPET.md into your repo's AGENTS.md / CLAUDE.md.");
}

main();
