#!/usr/bin/env node
/**
 * Esco Design System — Deterministic Flutter (Dart) UI & Anti-Slop Auditor
 * Zero dependencies. Runs on Node.js 18+ (Windows / macOS / Linux).
 *
 * Usage:
 *   node audit-esco-flutter.mjs [paths...] [--changed] [--base <git-ref>] [--json] [--strict]
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const SKIP_DIRS = new Set([".git", ".dart_tool", "build", "ios", "android", "macos", "windows", "linux", "web", "node_modules"]);
const TOKEN_FILE_RE = /(^|[\\/])(esco_tokens|esco_status|esco_theme)\.dart$/i;

const RAW_MATERIAL_COLOR_RE =
  /\bColors\.(?:blue|lightBlue|blueGrey|indigo|purple|deepPurple|pink|red|orange|deepOrange|amber|yellow|lime|green|lightGreen|teal|cyan|grey|brown)(?:Accent)?(?:\[\d+\]|\.shade\d+)?\b/g;

const NON_ESCO_FONTS = [
  "Inter",
  "Roboto",
  "Poppins",
  "Montserrat",
  "Plus Jakarta Sans",
  "Open Sans",
  "Lato",
  "DM Sans",
  "Manrope",
  "Outfit",
];

const EMOJI_RE = /\p{Extended_Pictographic}/gu;

const COPY_SLOP = [
  { re: /['"]Submit['"]/g, msg: 'Generic button label "Submit" — start with a verb + result (e.g. "Submit report").' },
  { re: /['"]Something went wrong[^'"]*['"]/gi, msg: 'Vague error copy "Something went wrong" — state what failed and what to do next.' },
  { re: /\bJob [Dd]etails?\b/g, msg: 'Retired term "Job detail" — use "Schedule detail".' },
  { re: /\bDelete [Ss]chedule\b/g, msg: 'Retired term "Delete schedule" — use "Cancel schedule".' },
  { re: /\bClick here\b/gi, msg: 'Filler copy "Click here" — name the action and result directly.' },
  { re: /['"][^'"]*!!+[^'"]*['"]/g, msg: 'Exclamation spam ("!!") in UI text — Esco tone is calm and plain.' },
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
    if (path.extname(abs).toLowerCase() !== ".dart") continue;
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
    } else if (entry.isFile() && path.extname(entry.name).toLowerCase() === ".dart") {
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
      if (path.extname(abs).toLowerCase() === ".dart") files.push(abs);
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

function extractBalancedParens(text, openIdx, maxLen = 1200) {
  let depth = 0;
  let quote = null;
  const end = Math.min(text.length, openIdx + maxLen);
  for (let i = openIdx; i < end; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === "\\" && i + 1 < end) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      continue;
    }
    if (ch === "(") depth++;
    else if (ch === ")") {
      depth--;
      if (depth === 0) return text.slice(openIdx + 1, i);
    }
  }
  return text.slice(openIdx + 1, end);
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

  // Strip comments while preserving newlines
  const noComments = content
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/(^|\s)\/\/[^\n]*/g, (m, p1) => p1 + " ".repeat(m.length - p1.length));
  const codeLines = noComments.split(/\r?\n/);

  // Multiline IconButton(...) missing tooltip: (balanced parentheses handle nested Icon(...))
  for (const m of noComments.matchAll(/\bIconButton\s*\(/g)) {
    const openIdx = m.index + m[0].length - 1;
    const argsText = extractBalancedParens(noComments, openIdx);
    if (!/\btooltip\s*:/.test(argsText)) {
      add("ESCO-FL-A11Y-002", "WARN", indexToLine(noComments, m.index), "IconButton is missing `tooltip:` — Flutter uses tooltip as the TalkBack/VoiceOver semantic label.");
    }
  }

  // Multiple FilledButton( (excluding FilledButton.tonal) within 20 lines
  const filledLines = [];
  for (const m of noComments.matchAll(/\bFilledButton\s*\(/g)) {
    filledLines.push(indexToLine(noComments, m.index));
  }
  for (let i = 1; i < filledLines.length; i++) {
    if (filledLines[i] - filledLines[i - 1] <= 20) {
      add(
        "ESCO-FL-PRI-001",
        "WARN",
        filledLines[i],
        `Multiple FilledButton primaries detected near lines ${filledLines[i - 1]} and ${filledLines[i]} — Esco allows strictly one FilledButton per screen.`
      );
    }
  }

  codeLines.forEach((rawLine, idx) => {
    const lineNum = idx + 1;
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) return;

    // ESCO-FL-TOK-001: ColorScheme.fromSeed
    if (/\bColorScheme\.fromSeed\s*\(/.test(rawLine)) {
      add("ESCO-FL-TOK-001", "ERROR", lineNum, "ColorScheme.fromSeed is banned — use explicit Esco ColorScheme in lib/design/esco_theme.dart.");
    }

    // ESCO-FL-TOK-002: Raw Color(0x...) / Color.fromARGB / Color.fromRGBO outside token files
    if (!isTokenFile && /\bColor\s*\(\s*0x[0-9a-fA-F]{6,8}\s*\)|\bColor\.from(?:ARGB|RGBO)\s*\(/.test(rawLine)) {
      add("ESCO-FL-TOK-002", "ERROR", lineNum, "Hardcoded Color literal outside lib/design/esco_tokens.dart — read from Theme.of(context).colorScheme or EscoStatus.");
    }

    // ESCO-FL-TOK-003: Raw Material Colors.* palette outside token files
    if (!isTokenFile) {
      RAW_MATERIAL_COLOR_RE.lastIndex = 0;
      const matches = [...rawLine.matchAll(RAW_MATERIAL_COLOR_RE)].map((m) => m[0]);
      if (matches.length > 0) {
        add("ESCO-FL-TOK-003", "ERROR", lineNum, `Raw Material palette color (${matches.slice(0, 3).join(", ")}) — use Theme.of(context).colorScheme or EscoStatus.`);
      }
      if (/\bColors\.(?:white|black)\b/.test(rawLine)) {
        add("ESCO-FL-TOK-003", "WARN", lineNum, "Hardcoded Colors.white/Colors.black breaks dark mode — use colorScheme.onPrimary or colorScheme.surface.");
      }
    }

    // ESCO-FL-TOK-004: Non-Esco fonts or runtime GoogleFonts
    for (const font of NON_ESCO_FONTS) {
      const fRe = new RegExp(`fontFamily\\s*:\\s*['"]${font}['"]|GoogleFonts\\.${font.replace(/\s+/g, "").toLowerCase()}\\s*\\(`, "i");
      if (fRe.test(rawLine)) {
        add("ESCO-FL-TOK-004", "ERROR", lineNum, `Non-Esco font "${font}" detected — Esco Flutter bundles offline 'NotoSans' in pubspec.yaml.`);
        break;
      }
    }

    // ESCO-FL-A11Y-001: Clamping text scaling
    if (/\bTextScaler\.noScaling\b|\btextScaleFactor\s*:\s*1(?:\.0)?\b|textScaler\.clamp\s*\(/.test(rawLine)) {
      add("ESCO-FL-A11Y-001", "ERROR", lineNum, "Text scaling is clamped or disabled — Esco requires full MediaQuery.textScalerOf support up to 200%.");
    }

    // ESCO-FL-SLOP-001: Gradients & emoji
    if (/\b(?:Linear|Radial|Sweep)Gradient\s*\(/.test(rawLine)) {
      add("ESCO-FL-SLOP-001", "WARN", lineNum, "Decorative gradient detected — Esco surfaces are flat colorScheme.surface + outlineVariant borders.");
    }
    if (EMOJI_RE.test(rawLine)) {
      EMOJI_RE.lastIndex = 0;
      add("ESCO-FL-SLOP-001", "WARN", lineNum, "Emoji detected in Dart UI — use Material outline icons only.");
    }

    // ESCO-FL-COPY-001: Copy slop
    for (const cp of COPY_SLOP) {
      cp.re.lastIndex = 0;
      if (cp.re.test(rawLine)) {
        add("ESCO-FL-COPY-001", "WARN", lineNum, cp.msg);
      }
    }
  });

  return { findings, suppressed };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log("Usage: node audit-esco-flutter.mjs [paths...] [--changed] [--base <git-ref>] [--json] [--strict]");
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
    console.log(`Esco Flutter Audit — ${files.length} file(s) scanned`);
    console.log(`Errors: ${errors.length} | Warnings: ${warnings.length} | Documented exceptions: ${totalSuppressed}`);
    for (const f of allFindings) {
      console.log(`[${f.severity}] ${f.rule} ${f.file}:${f.line}\n  ${f.message}\n  > ${f.snippet}`);
    }
    if (allFindings.length === 0) console.log("PASS — No Esco Flutter Design System violations detected.");
  }
  process.exit(passed ? 0 : 1);
}

main();
