#!/usr/bin/env node
/**
 * Esco Design System — Deterministic iOS SwiftUI UI & Anti-Slop Auditor
 * Zero dependencies. Runs on Node.js 18+ (Windows / macOS / Linux).
 *
 * Usage:
 *   node audit-esco-ios.mjs [paths...] [--changed] [--base <git-ref>] [--json] [--strict]
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const SKIP_DIRS = new Set([".git", ".build", "DerivedData", "Pods", "Carthage", "build", "node_modules"]);
const TOKEN_FILE_RE = /(^|[\\/])(EscoTokens|EscoFont|EscoStatus)\.swift$/i;

const RAW_SWIFTUI_COLOR_RE =
  /\b(?:Color\.(?:blue|red|green|orange|yellow|purple|pink|indigo|teal|cyan|mint|brown|gray|white|black)\b|(?:foregroundStyle|foregroundColor|background|tint|fill|stroke)\s*\(\s*\.(?:blue|red|green|orange|yellow|purple|pink|indigo|teal|cyan|mint|brown|gray)\b)/g;

const NON_ESCO_FONTS = ["Inter", "Roboto", "Poppins", "Montserrat", "Helvetica", "Arial", "Open Sans", "Lato", "DM Sans"];
const EMOJI_RE = /\p{Extended_Pictographic}/gu;

const COPY_SLOP = [
  { re: /"Submit"/g, msg: 'Generic button label "Submit" — start with a verb + result (e.g. "Submit report").' },
  { re: /"Something went wrong[^"]*"/gi, msg: 'Vague error copy "Something went wrong" — state what failed and what to do next.' },
  { re: /\bJob [Dd]etails?\b/g, msg: 'Retired term "Job detail" — use "Schedule detail".' },
  { re: /\bDelete [Ss]chedule\b/g, msg: 'Retired term "Delete schedule" — use "Cancel schedule".' },
  { re: /\bClick here\b/gi, msg: 'Filler copy "Click here" — name the action and result directly.' },
  { re: /"[^"]*!!+[^"]*"/g, msg: 'Exclamation spam ("!!") in UI text — Esco tone is calm and plain.' },
];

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
        console.error("--base requires a Git ref");
        process.exit(2);
      }
      opts.base = val;
      opts.changed = true;
      i++;
    } else if (a === "--help" || a === "-h") opts.help = true;
    else if (a.startsWith("-")) {
      console.error(`Unknown flag: ${a}`);
      process.exit(2);
    } else opts.targets.push(a);
  }
  if (!opts.changed && opts.targets.length === 0) opts.targets.push(".");
  return opts;
}

function isInSkippedDir(rel) {
  return rel.split(/[\\/]/).some((p) => SKIP_DIRS.has(p));
}

function collectChangedFiles(baseRef, scopeTargets) {
  let repoRoot;
  try {
    repoRoot = execFileSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  } catch {
    console.error("--changed must be run inside a Git repository.");
    process.exit(2);
  }
  const relSet = new Set();
  const statusOut = execFileSync("git", ["status", "--porcelain", "-uall"], { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  for (const line of statusOut.split(/\r?\n/)) {
    if (!line || line.length < 4 || line.slice(0, 2).includes("D")) continue;
    let p = line.slice(3).trim();
    const arrow = p.indexOf(" -> ");
    if (arrow !== -1) p = p.slice(arrow + 4);
    if (p.startsWith('"') && p.endsWith('"')) p = p.slice(1, -1);
    if (p) relSet.add(p);
  }
  if (baseRef) {
    const diffOut = execFileSync("git", ["diff", "--name-only", "--diff-filter=ACMR", `${baseRef}...HEAD`], { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    for (const line of diffOut.split(/\r?\n/)) {
      if (line.trim()) relSet.add(line.trim());
    }
  }
  const canonical = (p) => {
    const r = path.resolve(p);
    try { return fs.realpathSync.native(r); } catch { return r; }
  };
  const scopeAbs = scopeTargets.map((t) => canonical(t));
  const norm = (p) => (process.platform === "win32" ? p.toLowerCase() : p);
  const files = [];
  for (const rel of relSet) {
    if (isInSkippedDir(rel)) continue;
    const abs = canonical(path.resolve(repoRoot, rel));
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) continue;
    if (path.extname(abs).toLowerCase() !== ".swift") continue;
    if (scopeAbs.length > 0) {
      const na = norm(abs);
      if (!scopeAbs.some((s) => { const ns = norm(s); return na === ns || na.startsWith(ns + path.sep); })) continue;
    }
    files.push(abs);
  }
  return files.sort();
}

function walkDir(dir, acc) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walkDir(path.join(dir, entry.name), acc);
    } else if (entry.isFile() && path.extname(entry.name).toLowerCase() === ".swift") {
      acc.push(path.join(dir, entry.name));
    }
  }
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
      if (path.extname(abs).toLowerCase() === ".swift") files.push(abs);
    } else if (stat.isDirectory()) {
      walkDir(abs, files);
    }
  }
  return files.sort();
}

function hasException(lines, idx) {
  return /esco-exception\s*:/i.test(lines[idx] || "") || (idx > 0 && /esco-exception\s*:/i.test(lines[idx - 1] || ""));
}

function indexToLine(text, idx) {
  let line = 1;
  for (let i = 0; i < idx; i++) if (text.charCodeAt(i) === 10) line++;
  return line;
}

function auditFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);
  const isTokenFile = TOKEN_FILE_RE.test(filePath);
  const findings = [];
  let suppressed = 0;

  function add(rule, severity, line, message) {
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
      snippet: (lines[line - 1] || "").trim().slice(0, 140),
    });
  }

  const noComments = content
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/(^|\s)\/\/[^\n]*/g, (m, p1) => p1 + " ".repeat(m.length - p1.length));
  const codeLines = noComments.split(/\r?\n/);

  // Multiple .buttonStyle(.borderedProminent) within 20 lines
  const promLines = [];
  for (const m of noComments.matchAll(/\.buttonStyle\s*\(\s*\.borderedProminent\s*\)/g)) {
    promLines.push(indexToLine(noComments, m.index));
  }
  for (let i = 1; i < promLines.length; i++) {
    if (promLines[i] - promLines[i - 1] <= 20) {
      add(
        "ESCO-IOS-PRI-001",
        "WARN",
        promLines[i],
        `Multiple .borderedProminent primary buttons detected near lines ${promLines[i - 1]} and ${promLines[i]} — Esco allows strictly one prominent primary per screen.`
      );
    }
  }

  codeLines.forEach((rawLine, idx) => {
    const lineNum = idx + 1;
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) return;

    // ESCO-IOS-TOK-001: Hardcoded Color/UIColor literals outside token files
    if (!isTokenFile && /\b(?:Color|UIColor)\s*\(\s*(?:red|hex|hue|white)\s*:|#colorLiteral\b/.test(rawLine)) {
      add("ESCO-IOS-TOK-001", "ERROR", lineNum, "Hardcoded Color/UIColor literal in view — reference Color.esco* from Colors.xcassets.");
    }

    // ESCO-IOS-TOK-002: Raw SwiftUI system palette colors
    if (!isTokenFile) {
      RAW_SWIFTUI_COLOR_RE.lastIndex = 0;
      const matches = [...rawLine.matchAll(RAW_SWIFTUI_COLOR_RE)].map((m) => m[0]);
      if (matches.length > 0) {
        add("ESCO-IOS-TOK-002", "ERROR", lineNum, `Raw SwiftUI system color (${matches.slice(0, 3).join(", ")}) — use Color.esco* asset catalog tokens.`);
      }
    }

    // ESCO-IOS-TOK-003: Fixed non-Dynamic-Type font sizes
    if (!isTokenFile && (/Font\.custom\s*\([^)]*fixedSize\s*:/.test(rawLine) || /\.font\s*\(\s*\.system\s*\(\s*size\s*:/.test(rawLine))) {
      add("ESCO-IOS-TOK-003", "ERROR", lineNum, "Fixed font size breaks Dynamic Type — use Font.esco* (Font.custom(..., relativeTo:)) from Design/EscoFont.swift.");
    }

    // ESCO-IOS-TOK-004: Non-Esco font names
    if (!isTokenFile) {
      for (const font of NON_ESCO_FONTS) {
        const fRe = new RegExp(`Font\\.custom\\s*\\(\\s*"${font}[^"]*"`, "i");
        if (fRe.test(rawLine)) {
          add("ESCO-IOS-TOK-004", "ERROR", lineNum, `Non-Esco font "${font}" detected — Esco iOS uses NotoSans via Font.esco*.`);
          break;
        }
      }
    }

    // ESCO-IOS-HIG-001: Hiding system back button breaks edge swipe
    if (/\.navigationBarBackButtonHidden\s*\(\s*true\s*\)/.test(rawLine)) {
      add("ESCO-IOS-HIG-001", "WARN", lineNum, "Hiding the system back button breaks the iOS edge-swipe gesture — keep standard NavigationStack back navigation.");
    }

    // ESCO-IOS-A11Y-001: Branching on colorScheme == .dark for colors
    if (!isTokenFile && /colorScheme\s*==\s*\.dark/.test(rawLine)) {
      add("ESCO-IOS-A11Y-001", "WARN", lineNum, "Branching on colorScheme == .dark in view — dark mode colors belong in Colors.xcassets.");
    }

    // ESCO-IOS-A11Y-002: .onTapGesture instead of semantic Button
    if (/\.onTapGesture\b/.test(rawLine)) {
      add("ESCO-IOS-A11Y-002", "WARN", lineNum, "Prefer Button over .onTapGesture so controls get VoiceOver button traits and 48pt touch targets.");
    }

    // ESCO-IOS-SLOP-001: Gradients & emoji
    if (/\b(?:Linear|Radial|Angular)Gradient\s*\(/.test(rawLine)) {
      add("ESCO-IOS-SLOP-001", "WARN", lineNum, "Decorative gradient detected — Esco surfaces are flat Color.escoSurface + Color.escoOutline.");
    }
    if (EMOJI_RE.test(rawLine)) {
      EMOJI_RE.lastIndex = 0;
      add("ESCO-IOS-SLOP-001", "WARN", lineNum, "Emoji detected in SwiftUI — use SF Symbols only.");
    }

    // ESCO-IOS-COPY-001: Copy slop
    for (const cp of COPY_SLOP) {
      cp.re.lastIndex = 0;
      if (cp.re.test(rawLine)) {
        add("ESCO-IOS-COPY-001", "WARN", lineNum, cp.msg);
      }
    }
  });

  return { findings, suppressed };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log("Usage: node audit-esco-ios.mjs [paths...] [--changed] [--base <git-ref>] [--json] [--strict]");
    process.exit(0);
  }
  const files = opts.changed ? collectChangedFiles(opts.base, opts.targets) : collectFiles(opts.targets);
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
    console.log(JSON.stringify({ passed, filesScanned: files.length, errors: errors.length, warnings: warnings.length, suppressed: totalSuppressed, findings: allFindings }, null, 2));
  } else {
    console.log(`Esco iOS SwiftUI Audit — ${files.length} file(s) scanned`);
    console.log(`Errors: ${errors.length} | Warnings: ${warnings.length} | Documented exceptions: ${totalSuppressed}`);
    for (const f of allFindings) {
      console.log(`[${f.severity}] ${f.rule} ${f.file}:${f.line}\n  ${f.message}\n  > ${f.snippet}`);
    }
    if (allFindings.length === 0) console.log("PASS — No Esco iOS Design System violations detected.");
  }
  process.exit(passed ? 0 : 1);
}

main();
