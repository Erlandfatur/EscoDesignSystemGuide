#!/usr/bin/env node
/**
 * Esco Design System — Deterministic Web UI & Anti-Slop Auditor
 * Zero dependencies. Runs on Node.js 18+ (Windows / macOS / Linux).
 *
 * Usage:
 *   node audit-esco-ui.mjs [paths...] [--changed] [--base <git-ref>] [--json] [--strict]
 *
 * Flags:
 *   --changed          Scan only modified, staged, and untracked UI files in Git
 *   --base <git-ref>   With --changed, also include commits since <git-ref> (e.g. origin/main)
 *   --strict           Fail (exit 1) on WARN findings as well as ERROR findings
 *   --json             Emit machine-readable JSON output
 *
 * Exit codes:
 *   0  No ERROR findings (and no WARN findings when --strict is set)
 *   1  One or more blocking findings detected
 *   2  Invalid CLI usage, path not found, or Git error
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const DEFAULT_SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  "dist",
  "build",
  "out",
  "coverage",
  ".turbo",
  ".vercel",
]);

const SUPPORTED_EXTS = new Set([".tsx", ".ts", ".jsx", ".js", ".css", ".scss"]);

const TOKEN_FILE_PATTERN =
  /(^|[\\/])(tokens\.(css|ts|js)|tailwind-v4-theme\.css|tailwind-v3-preset\.(ts|js)|tailwind\.config\.(ts|js|mjs|cjs))$/i;

const NON_ESCO_FONTS = [
  "Inter",
  "Roboto",
  "Poppins",
  "Montserrat",
  "Plus Jakarta Sans",
  "Plus_Jakarta_Sans",
  "Geist",
  "DM Sans",
  "DM_Sans",
  "Open Sans",
  "Open_Sans",
  "Lato",
  "Work Sans",
  "Work_Sans",
  "Space Grotesk",
  "Space_Grotesk",
  "Manrope",
  "Outfit",
  "Playfair Display",
  "Merriweather",
];

const TW_DEFAULT_PALETTE_RE =
  /\b(?:hover:|focus:|active:|disabled:|dark:|sm:|md:|lg:|xl:|2xl:|group-hover:)*(?:bg|text|border|ring|outline|fill|stroke|from|via|to|divide|decoration|accent)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950)(?:\/\d{1,3})?\b/g;

const TW_ARBITRARY_COLOR_RE =
  /\b(?:hover:|focus:|active:|group-hover:)*(?:bg|text|border|ring|fill|stroke|from|via|to)-\[(?:#[0-9a-fA-F]{3,8}|(?:rgb|rgba|hsl|hsla|oklch)\([^\]]+\))\]/g;

const RAW_COLOR_IN_STYLE_RE =
  /(?:color|background|background-color|backgroundColor|border-color|borderColor|border|outline-color|fill|stroke|box-shadow|boxShadow)\s*:\s*["'`]?[^;,\n}]*(?:#[0-9a-fA-F]{3,8}\b|(?:rgb|rgba|hsl|hsla|oklch)\s*\([^)]+\))/gi;

const JSX_RAW_COLOR_PROP_RE =
  /\b(?:fill|stroke|color|bg|background)\s*=\s*["'](?:#[0-9a-fA-F]{3,8}|(?:rgb|rgba|hsl|hsla)\([^"']+\))["']/gi;

const EMOJI_RE = /\p{Extended_Pictographic}/gu;

const HOVER_ONLY_PATTERNS = [
  /opacity-0[^"'`\n]*group-hover:opacity-100/,
  /group-hover:opacity-100[^"'`\n]*opacity-0/,
  /invisible[^"'`\n]*group-hover:visible/,
  /group-hover:visible[^"'`\n]*invisible/,
  /\bhidden\b[^"'`\n]*group-hover:(?:flex|inline-flex|block|inline-block|grid)/,
  /group-hover:(?:flex|inline-flex|block|inline-block|grid)[^"'`\n]*\bhidden\b/,
];

const COPY_SLOP_PATTERNS = [
  { re: />\s*Submit\s*</g, msg: 'Generic button label "Submit" — start with a verb + result (e.g. "Save schedule").' },
  { re: /\bJob [Dd]etails?\b/g, msg: 'Retired term "Job detail" — use "Schedule detail".' },
  { re: /\bDelete [Ss]chedule\b/g, msg: 'Retired term "Delete schedule" — use "Cancel schedule".' },
  { re: /\bZoom to fit\b/g, msg: 'Retired term "Zoom to fit" — use "Whole page" or "Fit width".' },
  { re: /Invalid input detected/gi, msg: 'Robotic validation copy "Invalid input detected" — state specifically what to fix.' },
  { re: /Something went wrong/gi, msg: 'Vague error copy "Something went wrong" — state what failed and what to do next.' },
  { re: /\bClick here\b/gi, msg: 'Filler copy "Click here" — name the action and result directly.' },
  { re: /!!+/g, msg: 'Exclamation spam ("!!") in UI text — Esco tone is calm and plain.' },
  { re: /\b(?:Seamlessly|Unlock your|Game-changing|Revolutionary)\b/gi, msg: "Promotional AI slop wording in UI copy — use plain operational language." },
];

// Matches JSX opening tag attributes safely even across multiline tags containing `=>` inside `{...}`
const JSX_ATTRS = `(?:[^>"'{]|"[^"]*"|'[^']*'|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*`;

function parseArgs(argv) {
  const opts = { targets: [], changed: false, base: null, json: false, strict: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--json") opts.json = true;
    else if (a === "--strict") opts.strict = true;
    else if (a === "--changed") opts.changed = true;
    else if (a === "--base") {
      const val = argv[i + 1];
      if (!val || val.startsWith("-")) {
        console.error("--base requires a Git ref (e.g. --base origin/main)");
        process.exit(2);
      }
      opts.base = val;
      opts.changed = true;
      i++;
    } else if (a === "--help" || a === "-h") opts.help = true;
    else if (a.startsWith("-")) {
      console.error(`Unknown flag: ${a}`);
      process.exit(2);
    } else {
      opts.targets.push(a);
    }
  }
  if (!opts.changed && opts.targets.length === 0) opts.targets.push(".");
  return opts;
}

function isInSkippedDir(relPath) {
  const parts = relPath.split(/[\\/]/);
  return parts.some((p) => DEFAULT_SKIP_DIRS.has(p));
}

function collectChangedGitFiles(baseRef, scopeTargets) {
  let repoRoot;
  try {
    repoRoot = execFileSync("git", ["rev-parse", "--show-toplevel"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  } catch {
    console.error("--changed must be run inside a Git repository.");
    process.exit(2);
  }

  const candidateRelPaths = new Set();

  // 1. Working tree + staged + untracked files
  try {
    const statusOut = execFileSync("git", ["status", "--porcelain", "-uall"], {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    for (const line of statusOut.split(/\r?\n/)) {
      if (!line || line.length < 4) continue;
      const xy = line.slice(0, 2);
      if (xy.includes("D")) continue; // skip deleted files
      let filePart = line.slice(3).trim();
      // Handle renames: "old/path -> new/path"
      const arrowIdx = filePart.indexOf(" -> ");
      if (arrowIdx !== -1) filePart = filePart.slice(arrowIdx + 4);
      // Strip surrounding quotes if Git quoted paths with spaces
      if (filePart.startsWith('"') && filePart.endsWith('"')) {
        filePart = filePart.slice(1, -1);
      }
      if (filePart) candidateRelPaths.add(filePart);
    }
  } catch (err) {
    console.error(`Failed to read git status: ${err.message}`);
    process.exit(2);
  }

  // 2. Optional committed branch diff against --base <ref>
  if (baseRef) {
    try {
      const diffOut = execFileSync(
        "git",
        ["diff", "--name-only", "--diff-filter=ACMR", `${baseRef}...HEAD`],
        {
          cwd: repoRoot,
          encoding: "utf8",
          stdio: ["ignore", "pipe", "pipe"],
        }
      );
      for (const line of diffOut.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (trimmed) candidateRelPaths.add(trimmed);
      }
    } catch (err) {
      console.error(`Failed to diff against --base ${baseRef}: ${err.message}`);
      process.exit(2);
    }
  }

  const canonical = (p) => {
    const r = path.resolve(p);
    try {
      return fs.realpathSync.native(r);
    } catch {
      return r;
    }
  };
  const scopeAbs = scopeTargets.map((t) => canonical(t));
  const norm = (p) => (process.platform === "win32" ? p.toLowerCase() : p);
  const files = [];

  for (const rel of candidateRelPaths) {
    if (isInSkippedDir(rel)) continue;
    const abs = canonical(path.resolve(repoRoot, rel));
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) continue;
    if (!SUPPORTED_EXTS.has(path.extname(abs).toLowerCase())) continue;

    if (scopeAbs.length > 0) {
      const na = norm(abs);
      const withinScope = scopeAbs.some((s) => {
        const ns = norm(s);
        return na === ns || na.startsWith(ns + path.sep);
      });
      if (!withinScope) continue;
    }
    files.push(abs);
  }

  return files.sort();
}

function collectFiles(targets) {
  const files = [];
  for (const t of targets) {
    const abs = path.resolve(t);
    if (!fs.existsSync(abs)) {
      console.error(`Path not found: ${t}`);
      process.exit(2);
    }
    const stat = fs.statSync(abs);
    if (stat.isFile()) {
      if (SUPPORTED_EXTS.has(path.extname(abs).toLowerCase())) files.push(abs);
    } else if (stat.isDirectory()) {
      walkDir(abs, files);
    }
  }
  return files.sort();
}

function walkDir(dir, acc) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!DEFAULT_SKIP_DIRS.has(entry.name)) {
        walkDir(path.join(dir, entry.name), acc);
      }
    } else if (entry.isFile()) {
      if (SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase())) {
        acc.push(path.join(dir, entry.name));
      }
    }
  }
}

function isCommentLine(trimmed) {
  return (
    trimmed.startsWith("//") ||
    trimmed.startsWith("/*") ||
    trimmed.startsWith("*") ||
    trimmed.startsWith("{/*")
  );
}

function hasException(lines, lineIdx) {
  const cur = lines[lineIdx] || "";
  const prev = lineIdx > 0 ? lines[lineIdx - 1] : "";
  return /esco-exception\s*:/i.test(cur) || /esco-exception\s*:/i.test(prev);
}

function indexToLine(text, idx) {
  let line = 1;
  for (let i = 0; i < idx; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function auditFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);
  const ext = path.extname(filePath).toLowerCase();
  const base = path.basename(filePath).toLowerCase();
  const isCss = ext === ".css" || ext === ".scss";
  const isJsx = ext === ".tsx" || ext === ".jsx";
  const isTokenFile = TOKEN_FILE_PATTERN.test(filePath);
  const findings = [];
  let suppressed = 0;

  function add(rule, severity, line, message, snippet) {
    if (hasException(lines, line - 1)) {
      suppressed++;
      return;
    }
    findings.push({
      file: path.relative(process.cwd(), filePath).replace(/\\/g, "/"),
      line,
      rule,
      severity,
      message,
      snippet: (snippet || lines[line - 1] || "").trim().slice(0, 140),
    });
  }

  // Whole-file checks
  // ESCO-ARCH-001: "use client" at top of Next.js page.tsx or layout.tsx
  if (base === "page.tsx" || base === "layout.tsx" || base === "page.jsx" || base === "layout.jsx") {
    const firstCodeLineIdx = lines.findIndex((l) => {
      const t = l.trim();
      return t !== "" && !isCommentLine(t);
    });
    if (firstCodeLineIdx !== -1 && /^["']use client["']/.test(lines[firstCodeLineIdx].trim())) {
      add(
        "ESCO-ARCH-001",
        "WARN",
        firstCodeLineIdx + 1,
        `${base} declares "use client" at top level — keep pages/layouts as Server Components and move "use client" to interactive leaves.`
      );
    }
  }

  // Strip block and line comments while preserving newlines so line numbers stay exact
  const contentNoComments = content
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/(^|\s)\/\/[^\n]*/g, (m, p1) => p1 + " ".repeat(m.length - p1.length));
  const codeLines = contentNoComments.split(/\r?\n/);

  // ESCO-A11Y-001, ESCO-A11Y-003, ESCO-A11Y-004, ESCO-SLOP-002, ESCO-COPY-001 (multiline-safe JSX scan)
  if (isJsx) {

    // Multiline clickable <div> / <span>
    const clickableNonInteractiveRe = new RegExp(`<(?:div|span)\\b(${JSX_ATTRS})>`, "gs");
    for (const m of contentNoComments.matchAll(clickableNonInteractiveRe)) {
      const attrs = m[1] || "";
      if (/\bonClick\s*=/.test(attrs)) {
        add(
          "ESCO-A11Y-001",
          "ERROR",
          indexToLine(contentNoComments, m.index),
          'Clickable <div> or <span> detected — use a semantic <button type="button"> or <a href>.'
        );
      }
    }

    // Multiline <button ...>
    const buttonOpenRe = new RegExp(`<button\\b(${JSX_ATTRS})>`, "gs");
    for (const m of contentNoComments.matchAll(buttonOpenRe)) {
      const attrs = m[1] || "";
      const lineNum = indexToLine(contentNoComments, m.index);
      if (!/\btype\s*=/.test(attrs) && !/\.\.\./.test(attrs)) {
        add(
          "ESCO-A11Y-003",
          "WARN",
          lineNum,
          '<button> is missing explicit type="button" or type="submit".'
        );
      }
      if (/\brounded-full\b/.test(attrs)) {
        add(
          "ESCO-SLOP-002",
          "WARN",
          lineNum,
          "Pill radius (rounded-full) applied to <button> — use --radius-field (8px) or --radius-control (6px); pill radius is for status pills/chips only."
        );
      }
    }

    // Check <Button ... rounded-full>
    const btnCompRe = new RegExp(`<Button\\b(${JSX_ATTRS})>`, "gs");
    for (const m of contentNoComments.matchAll(btnCompRe)) {
      const attrs = m[1] || "";
      if (/\brounded-full\b/.test(attrs)) {
        add(
          "ESCO-SLOP-002",
          "WARN",
          indexToLine(contentNoComments, m.index),
          "Pill radius (rounded-full) applied to <Button> — reserve pill radius for status pills and chips."
        );
      }
    }

    // Check <IconButton ...> missing label prop
    const iconBtnRe = new RegExp(`<IconButton\\b(${JSX_ATTRS})\\/?>`, "gs");
    for (const m of contentNoComments.matchAll(iconBtnRe)) {
      const attrs = m[1] || "";
      if (!/\blabel\s*=/.test(attrs) && !/\baria-label\s*=/.test(attrs)) {
        add(
          "ESCO-A11Y-004",
          "WARN",
          indexToLine(contentNoComments, m.index),
          "<IconButton> is missing mandatory accessible name (`label` or `aria-label`)."
        );
      }
    }

    // Check raw icon-only <button ...><Icon ... /></button> without aria-label
    const iconOnlyRawBtnRe = new RegExp(
      `<button\\b(${JSX_ATTRS})>\\s*<(?:svg|[A-Z][A-Za-z0-9]*(?:Icon)?|Ic)\\b[^>]*\\/?>` +
        `(?:\\s*<\\/(?:svg|[A-Za-z0-9]+)>)?\\s*<\\/button>`,
      "gs"
    );
    for (const m of contentNoComments.matchAll(iconOnlyRawBtnRe)) {
      const attrs = m[1] || "";
      if (!/\baria-label\s*=/.test(attrs) && !/\baria-labelledby\s*=/.test(attrs)) {
        add(
          "ESCO-A11Y-004",
          "WARN",
          indexToLine(contentNoComments, m.index),
          "Icon-only <button> has no accessible name — add aria-label and title."
        );
      }
    }

    // ESCO-A11Y-005: Custom non-native modal container (role="dialog") instead of native <dialog>
    const nonNativeDialogRe = new RegExp(`<(?!dialog\\b)(?:div|section|aside)\\b(${JSX_ATTRS})>`, "gs");
    for (const m of contentNoComments.matchAll(nonNativeDialogRe)) {
      const attrs = m[1] || "";
      if (/\brole\s*=\s*["'](?:dialog|alertdialog)["']/.test(attrs)) {
        add(
          "ESCO-A11Y-005",
          "WARN",
          indexToLine(contentNoComments, m.index),
          'Non-native modal container (role="dialog") — use the native <dialog> element with showModal() for built-in inert backdrop and Escape handling.'
        );
      }
    }

    // ESCO-PRI-001: Multiple filled primary buttons in the same action region (Principle 7)
    const primaryBtnMatches = [];
    const primaryBtnRe = new RegExp(`<(?:button|Button)\\b(${JSX_ATTRS})>`, "gs");
    for (const m of contentNoComments.matchAll(primaryBtnRe)) {
      const attrs = m[1] || "";
      const isFilledPrimary =
        /\bbtn-primary\b/.test(attrs) || /\bvariant\s*=\s*["']primary["']/.test(attrs);
      if (isFilledPrimary) {
        primaryBtnMatches.push({
          index: m.index,
          line: indexToLine(contentNoComments, m.index),
        });
      }
    }
    const flaggedPrimaryLines = new Set();
    // Pairwise proximity check (<= 15 lines in same JSX action group)
    for (let i = 1; i < primaryBtnMatches.length; i++) {
      const prev = primaryBtnMatches[i - 1];
      const curr = primaryBtnMatches[i];
      if (curr.line - prev.line <= 15 && !flaggedPrimaryLines.has(curr.line)) {
        flaggedPrimaryLines.add(curr.line);
        add(
          "ESCO-PRI-001",
          "WARN",
          curr.line,
          `Multiple filled primary buttons detected in the same action region (lines ${prev.line} and ${curr.line}) — Principle 7 allows strictly one filled primary per page header, dialog footer, or form step.`
        );
      }
    }
    // Container check: >1 filled primary inside any single <header> or <footer> block
    const regionBlockRe = /<(header|footer)\b[^>]*>([\s\S]*?)<\/\1>/gi;
    for (const rm of contentNoComments.matchAll(regionBlockRe)) {
      const regionStart = rm.index;
      const regionBody = rm[0];
      const hitsInRegion = [];
      primaryBtnRe.lastIndex = 0;
      for (const bm of regionBody.matchAll(primaryBtnRe)) {
        const attrs = bm[1] || "";
        if (/\bbtn-primary\b/.test(attrs) || /\bvariant\s*=\s*["']primary["']/.test(attrs)) {
          hitsInRegion.push(indexToLine(contentNoComments, regionStart + bm.index));
        }
      }
      if (hitsInRegion.length > 1) {
        const secondLine = hitsInRegion[1];
        if (!flaggedPrimaryLines.has(secondLine)) {
          flaggedPrimaryLines.add(secondLine);
          add(
            "ESCO-PRI-001",
            "WARN",
            secondLine,
            `Multiple filled primary buttons inside one <${rm[1].toLowerCase()}> region (lines ${hitsInRegion.join(", ")}) — keep strictly one filled primary per region.`
          );
        }
      }
    }

    // Multiline copy slop scan (avoids boolean `!!expr` false positives by requiring `!!` inside string/JSX text, not JS `!!var`)
    for (const cp of COPY_SLOP_PATTERNS) {
      cp.re.lastIndex = 0;
      for (const m of contentNoComments.matchAll(cp.re)) {
        if (cp.re.source === "!!+") {
          // Ignore JS boolean coercion like `!!error`, `!!(a && b)`, or `!![0]`
          const after = contentNoComments.slice(m.index + m[0].length, m.index + m[0].length + 2);
          if (/^[a-zA-Z_$([]/.test(after)) continue;
        }
        add("ESCO-COPY-001", "WARN", indexToLine(contentNoComments, m.index), cp.msg);
      }
    }
  }

  const fileHasFocusVisible = /:focus-visible\b/.test(content);

  // Line-by-line checks (runs on comment-stripped lines so multiline /* ... */ blocks never false-positive)
  codeLines.forEach((rawLine, idx) => {
    const lineNum = idx + 1;
    const trimmed = rawLine.trim();
    if (!trimmed || isCommentLine(trimmed)) return;

    // ESCO-TOK-004: Runtime CSS-in-JS
    if (/\bfrom\s+["'](?:styled-components|@emotion\/[^"']+|styled-jsx(?:\/[^"']+)?)["']/.test(rawLine)) {
      add(
        "ESCO-TOK-004",
        "ERROR",
        lineNum,
        "Runtime CSS-in-JS is banned in Esco Web — use styles/tokens.css or Esco-mapped Tailwind utilities."
      );
    }

    // ESCO-TOK-003: Non-Esco font families
    if (!isTokenFile) {
      for (const font of NON_ESCO_FONTS) {
        const fontRe = new RegExp(`(?:["'\`]${font}["'\`]|\\bimport\\s*\\{[^}]*\\b${font}\\b[^}]*\\}\\s*from\\s*["']next/font|font-\\[['"]?${font})`, "i");
        if (fontRe.test(rawLine)) {
          add(
            "ESCO-TOK-003",
            "ERROR",
            lineNum,
            `Non-Esco font "${font}" detected — Esco Web uses Noto Sans (--font) exclusively.`
          );
          break;
        }
      }
    }

    // ESCO-TOK-001: Hardcoded colors outside token files
    if (!isTokenFile) {
      RAW_COLOR_IN_STYLE_RE.lastIndex = 0;
      JSX_RAW_COLOR_PROP_RE.lastIndex = 0;
      if (RAW_COLOR_IN_STYLE_RE.test(rawLine) || JSX_RAW_COLOR_PROP_RE.test(rawLine)) {
        // Ignore pure transparent/currentColor/var() lines without actual hex/rgb
        if (/#[0-9a-fA-F]{3,8}\b|(?:rgb|rgba|hsl|hsla|oklch)\s*\(/i.test(rawLine)) {
          // Ignore CSS custom property declarations in globals.css if aliasing? No, raw hex belongs only in tokens.css
          add(
            "ESCO-TOK-001",
            "ERROR",
            lineNum,
            "Hardcoded color value detected outside token file — reference var(--*) or an Esco-mapped Tailwind token."
          );
        }
      }
    }

    // ESCO-TOK-002: Raw Tailwind default palette / arbitrary hex utilities
    if (!isTokenFile) {
      TW_DEFAULT_PALETTE_RE.lastIndex = 0;
      const twMatches = [...rawLine.matchAll(TW_DEFAULT_PALETTE_RE)].map((m) => m[0]);
      TW_ARBITRARY_COLOR_RE.lastIndex = 0;
      const arbMatches = [...rawLine.matchAll(TW_ARBITRARY_COLOR_RE)].map((m) => m[0]);
      const allBadTw = [...twMatches, ...arbMatches];
      if (allBadTw.length > 0) {
        add(
          "ESCO-TOK-002",
          "ERROR",
          lineNum,
          `Raw Tailwind color utility (${allBadTw.slice(0, 3).join(", ")}) — use Esco semantic tokens (bg-primary, text-fg-2, border-border, etc.).`
        );
      }
    }

    // ESCO-TOK-005: Font size below 11.5px floor
    if (!isTokenFile) {
      const cssFsMatch = rawLine.match(/font-size\s*:\s*(\d+(?:\.\d+)?)px/i);
      if (cssFsMatch && Number(cssFsMatch[1]) < 11.5) {
        add(
          "ESCO-TOK-005",
          "WARN",
          lineNum,
          `Font size ${cssFsMatch[1]}px is below Esco's 11.5px minimum for meaningful web text (--fs-help).`
        );
      }
      const twFsMatch = rawLine.match(/\btext-\[(\d+(?:\.\d+)?)px\]/);
      if (twFsMatch && Number(twFsMatch[1]) < 11.5) {
        add(
          "ESCO-TOK-005",
          "WARN",
          lineNum,
          `Tailwind arbitrary font size ${twFsMatch[1]}px is below Esco's 11.5px floor — use text-help (11.5px) or larger.`
        );
      }
    }

    // ESCO-A11Y-002: Focus outline suppression without focus-visible restoration
    if (isJsx && /\boutline-none\b/.test(rawLine) && !/\bfocus-visible:(?:outline|ring)/.test(rawLine) && !/\bfocus:shadow/.test(rawLine)) {
      add(
        "ESCO-A11Y-002",
        "ERROR",
        lineNum,
        "outline-none removes keyboard focus indicator — keep global :focus-visible ring or pair with focus-visible:outline."
      );
    }
    if (isCss && !isTokenFile && /outline\s*:\s*(?:none|0)\b/i.test(rawLine) && !fileHasFocusVisible) {
      add(
        "ESCO-A11Y-002",
        "ERROR",
        lineNum,
        "CSS removes focus outline without a matching :focus-visible ring in this stylesheet."
      );
    }

    // ESCO-SLOP-001: Hover-only hidden actions
    for (const hre of HOVER_ONLY_PATTERNS) {
      if (hre.test(rawLine)) {
        add(
          "ESCO-SLOP-001",
          "ERROR",
          lineNum,
          "Hover-only hidden control detected — breaks Principle 6 (Visible before hover). Keep actions discoverable at rest."
        );
        break;
      }
    }

    // ESCO-SLOP-002: Decorative gradients
    if (!isTokenFile && /\b(?:bg-gradient-to-[a-z]+|bg-linear-to-[a-z]+)\b|(?:linear|radial)-gradient\s*\(/i.test(rawLine)) {
      add(
        "ESCO-SLOP-002",
        "WARN",
        lineNum,
        "Decorative gradient detected — breaks Principle 1 (Calm beats clever). Use solid Esco surfaces (--bg, --muted)."
      );
    }

    // ESCO-SLOP-003: Emoji in UI code
    if (isJsx && EMOJI_RE.test(rawLine)) {
      EMOJI_RE.lastIndex = 0;
      add(
        "ESCO-SLOP-003",
        "WARN",
        lineNum,
        "Emoji detected in JSX — Esco allows only the single Lucide outline icon family (stroke-width 1.9)."
      );
    }
  });

  return { findings, suppressed };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log("Usage: node audit-esco-ui.mjs [paths...] [--changed] [--base <git-ref>] [--json] [--strict]");
    process.exit(0);
  }

  const files = opts.changed
    ? collectChangedGitFiles(opts.base, opts.targets)
    : collectFiles(opts.targets);
  const allFindings = [];
  let totalSuppressed = 0;

  for (const f of files) {
    const res = auditFile(f);
    allFindings.push(...res.findings);
    totalSuppressed += res.suppressed;
  }

  const errors = allFindings.filter((f) => f.severity === "ERROR");
  const warnings = allFindings.filter((f) => f.severity === "WARN");
  const passed = errors.length === 0 && (!opts.strict || warnings.length === 0);

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          passed,
          filesScanned: files.length,
          errors: errors.length,
          warnings: warnings.length,
          suppressed: totalSuppressed,
          findings: allFindings,
        },
        null,
        2
      )
    );
  } else {
    console.log(`Esco Design System Audit — ${files.length} file(s) scanned`);
    console.log(`Errors: ${errors.length} | Warnings: ${warnings.length} | Documented exceptions: ${totalSuppressed}`);
    if (allFindings.length > 0) {
      console.log("");
      for (const f of allFindings) {
        console.log(`[${f.severity}] ${f.rule} ${f.file}:${f.line}`);
        console.log(`  ${f.message}`);
        console.log(`  > ${f.snippet}`);
      }
    } else {
      console.log("PASS — No Esco Design System violations detected.");
    }
  }

  process.exit(passed ? 0 : 1);
}

main();
