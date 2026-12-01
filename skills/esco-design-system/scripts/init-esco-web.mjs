#!/usr/bin/env node
/**
 * Esco Design System — 1-Command Web Project Bootstrapper (React / Next.js)
 * Zero dependencies. Runs on Node.js 18+ (Windows / macOS / Linux).
 *
 * Usage:
 *   node init-esco-web.mjs [target-dir] [options]
 *
 * Options:
 *   --styling=auto|tailwind-v4|tailwind-v3|css   Styling preset (default: auto-detect)
 *   --with-components                            Copy golden starter primitives (components/ui/* + esco-ui.css)
 *   --with-pr-template                           Copy .github/PULL_REQUEST_TEMPLATE.md
 *   --all                                        Enable --with-components and --with-pr-template
 *   --src / --no-src                             Force placing files under src/ or repo root (default: auto)
 *   --force                                      Overwrite existing files (default: skip existing)
 *   --dry-run                                    Print planned operations without writing files
 *   -h, --help                                   Show usage
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, "../assets");

function parseArgs(argv) {
  const opts = {
    targetDir: ".",
    styling: "auto",
    withComponents: false,
    withPrTemplate: false,
    srcMode: "auto",
    force: false,
    dryRun: false,
    help: false,
  };

  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--with-components") opts.withComponents = true;
    else if (arg === "--with-pr-template") opts.withPrTemplate = true;
    else if (arg === "--all") {
      opts.withComponents = true;
      opts.withPrTemplate = true;
    } else if (arg === "--src") opts.srcMode = "yes";
    else if (arg === "--no-src") opts.srcMode = "no";
    else if (arg === "--force") opts.force = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg.startsWith("--styling=")) {
      const val = arg.slice("--styling=".length);
      if (!["auto", "tailwind-v4", "tailwind-v3", "css"].includes(val)) {
        console.error(`Invalid --styling value "${val}". Use: auto, tailwind-v4, tailwind-v3, or css.`);
        process.exit(2);
      }
      opts.styling = val;
    } else if (arg.startsWith("-")) {
      console.error(`Unknown flag: ${arg}`);
      process.exit(2);
    } else {
      opts.targetDir = arg;
    }
  }

  return opts;
}

function detectStyling(targetDir) {
  const pkgPath = path.join(targetDir, "package.json");
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      const twVer = deps.tailwindcss || "";
      if (typeof twVer === "string" && /(?:^|[\^~>=< ])4\./.test(twVer)) return "tailwind-v4";
      if (typeof twVer === "string" && /(?:^|[\^~>=< ])3\./.test(twVer)) return "tailwind-v3";
      if (deps["@tailwindcss/postcss"]) return "tailwind-v4";
    } catch {
      // Fallback to file checks
    }
  }
  if (
    fs.existsSync(path.join(targetDir, "tailwind.config.ts")) ||
    fs.existsSync(path.join(targetDir, "tailwind.config.js")) ||
    fs.existsSync(path.join(targetDir, "tailwind.config.mjs"))
  ) {
    return "tailwind-v3";
  }
  return "css";
}

function resolveUseSrc(targetDir, srcMode) {
  if (srcMode === "yes") return true;
  if (srcMode === "no") return false;
  return fs.existsSync(path.join(targetDir, "src")) && fs.statSync(path.join(targetDir, "src")).isDirectory();
}

function buildCopyPlan(targetDir, styling, useSrc, withComponents, withPrTemplate) {
  const basePrefix = useSrc ? "src" : "";
  const dest = (...segments) => path.join(targetDir, basePrefix, ...segments);

  const plan = [
    { src: path.join(ASSETS_DIR, "tokens.css"), dst: dest("styles", "tokens.css") },
    { src: path.join(ASSETS_DIR, "tokens.ts"), dst: dest("lib", "tokens.ts") },
    { src: path.join(ASSETS_DIR, "breakpoints.ts"), dst: dest("lib", "breakpoints.ts") },
  ];

  if (styling === "tailwind-v4") {
    plan.push({
      src: path.join(ASSETS_DIR, "tailwind-v4-theme.css"),
      dst: dest("styles", "tailwind-v4-theme.css"),
    });
  } else if (styling === "tailwind-v3") {
    plan.push({
      src: path.join(ASSETS_DIR, "tailwind-v3-preset.ts"),
      dst: dest("styles", "tailwind-v3-preset.ts"),
    });
  }

  if (withComponents) {
    plan.push(
      { src: path.join(ASSETS_DIR, "components", "esco-ui.css"), dst: dest("styles", "esco-ui.css") },
      { src: path.join(ASSETS_DIR, "components", "AppShell.tsx"), dst: dest("components", "ui", "AppShell.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Breadcrumb.tsx"), dst: dest("components", "ui", "Breadcrumb.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Button.tsx"), dst: dest("components", "ui", "Button.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Field.tsx"), dst: dest("components", "ui", "Field.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Checkbox.tsx"), dst: dest("components", "ui", "Checkbox.tsx") },
      { src: path.join(ASSETS_DIR, "components", "StatusPill.tsx"), dst: dest("components", "ui", "StatusPill.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Tag.tsx"), dst: dest("components", "ui", "Tag.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Tabs.tsx"), dst: dest("components", "ui", "Tabs.tsx") },
      { src: path.join(ASSETS_DIR, "components", "RecordCard.tsx"), dst: dest("components", "ui", "RecordCard.tsx") },
      { src: path.join(ASSETS_DIR, "components", "RegisterTable.tsx"), dst: dest("components", "ui", "RegisterTable.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Pagination.tsx"), dst: dest("components", "ui", "Pagination.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Dialog.tsx"), dst: dest("components", "ui", "Dialog.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Menu.tsx"), dst: dest("components", "ui", "Menu.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Toast.tsx"), dst: dest("components", "ui", "Toast.tsx") },
      { src: path.join(ASSETS_DIR, "components", "Skeleton.tsx"), dst: dest("components", "ui", "Skeleton.tsx") }
    );
  }

  if (withPrTemplate) {
    plan.push({
      src: path.join(ASSETS_DIR, "PULL_REQUEST_TEMPLATE.md"),
      dst: path.join(targetDir, ".github", "PULL_REQUEST_TEMPLATE.md"),
    });
  }

  return plan;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      "Usage: node init-esco-web.mjs [target-dir] [--styling=auto|tailwind-v4|tailwind-v3|css] [--with-components] [--with-pr-template] [--all] [--src|--no-src] [--force] [--dry-run]"
    );
    process.exit(0);
  }

  const targetDir = path.resolve(opts.targetDir);
  if (!fs.existsSync(targetDir)) {
    if (opts.dryRun) {
      console.log(`[DRY-RUN] Target directory does not exist yet: ${targetDir}`);
    } else {
      fs.mkdirSync(targetDir, { recursive: true });
    }
  }

  const styling = opts.styling === "auto" ? detectStyling(targetDir) : opts.styling;
  const useSrc = resolveUseSrc(targetDir, opts.srcMode);
  const plan = buildCopyPlan(targetDir, styling, useSrc, opts.withComponents, opts.withPrTemplate);

  console.log(`Esco Design System Bootstrap${opts.dryRun ? " (DRY RUN)" : ""}`);
  console.log(`Target: ${targetDir}`);
  console.log(`Styling: ${styling} | Source root: ${useSrc ? "src/" : "./"} | Force: ${opts.force}`);
  console.log("");

  let created = 0;
  let overwritten = 0;
  let skipped = 0;

  for (const item of plan) {
    const relDst = path.relative(targetDir, item.dst).replace(/\\/g, "/");
    const exists = fs.existsSync(item.dst);

    if (exists && !opts.force) {
      console.log(`  SKIP  ${relDst} (already exists; pass --force to overwrite)`);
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
  const stylePrefix = useSrc ? "../styles" : "../styles";
  if (styling === "tailwind-v4") {
    console.log("  1. In app/globals.css:");
    console.log('       @import "tailwindcss";');
    console.log(`       @import "${stylePrefix}/tokens.css";`);
    console.log(`       @import "${stylePrefix}/tailwind-v4-theme.css";`);
    if (opts.withComponents) console.log(`       @import "${stylePrefix}/esco-ui.css";`);
  } else if (styling === "tailwind-v3") {
    console.log("  1. In app/globals.css:");
    console.log(`       @import "${stylePrefix}/tokens.css";`);
    if (opts.withComponents) console.log(`       @import "${stylePrefix}/esco-ui.css";`);
    console.log("     In tailwind.config.ts: add `presets: [escoPreset]` from styles/tailwind-v3-preset.");
  } else {
    console.log("  1. In app/globals.css:");
    console.log(`       @import "${stylePrefix}/tokens.css";`);
    if (opts.withComponents) console.log(`       @import "${stylePrefix}/esco-ui.css";`);
  }
  console.log('  2. In app/layout.tsx: load Noto_Sans from "next/font/google" (weights 400, 500, 600, variable: "--font-noto").');
  console.log("  3. Optional: paste skills/esco-design-system/assets/AGENTS_SNIPPET.md into your repo's AGENTS.md / CLAUDE.md.");
}

main();

