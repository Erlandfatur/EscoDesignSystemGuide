#!/usr/bin/env node
/**
 * Esco Design System — MCP App Interactive Dashboard Server
 * Serves `ui://esco/dashboard.html` (SEP-1865 / Antigravity MCP Apps) alongside
 * live audit, multi-platform bootstrap, and upstream sync tools.
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  registerAppTool,
  registerAppResource,
  RESOURCE_MIME_TYPE,
} from "@modelcontextprotocol/ext-apps/server";
import * as z from "zod/v4";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Works from both mcp-server/bundle/server.mjs and mcp-server/src/server.mjs
const PLUGIN_ROOT = path.resolve(__dirname, "../..");
const DASHBOARD_URI = "ui://esco/dashboard.html";
const DEFAULT_HTML_PATH = path.resolve(__dirname, "../bundle/dashboard.html");

const SCRIPTS = {
  webAudit: path.join(PLUGIN_ROOT, "skills/esco-design-system/scripts/audit-esco-ui.mjs"),
  webInit: path.join(PLUGIN_ROOT, "skills/esco-design-system/scripts/init-esco-web.mjs"),
  upstreamSync: path.join(PLUGIN_ROOT, "skills/esco-design-system/scripts/sync-docs-check.mjs"),
  flutterAudit: path.join(PLUGIN_ROOT, "skills/esco-design-system-flutter/scripts/audit-esco-flutter.mjs"),
  flutterInit: path.join(PLUGIN_ROOT, "skills/esco-design-system-flutter/scripts/init-esco-flutter.mjs"),
  iosAudit: path.join(PLUGIN_ROOT, "skills/esco-design-system-ios/scripts/audit-esco-ios.mjs"),
  iosInit: path.join(PLUGIN_ROOT, "skills/esco-design-system-ios/scripts/init-esco-ios.mjs"),
};

const MANIFEST_PATH = path.join(
  PLUGIN_ROOT,
  "skills/esco-design-system/references/.sync-manifest.json"
);

function runNodeScript(scriptPath, args, cwd) {
  try {
    const stdout = execFileSync(process.execPath, [scriptPath, ...args], {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 8 * 1024 * 1024,
    });
    return { code: 0, stdout, stderr: "" };
  } catch (err) {
    return {
      code: typeof err.status === "number" ? err.status : 1,
      stdout: err.stdout?.toString() ?? "",
      stderr: err.stderr?.toString() ?? err.message ?? "",
    };
  }
}

function detectPlatforms(targetPath) {
  const detected = [];
  if (!fs.existsSync(targetPath)) {
    return detected;
  }
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    const ext = path.extname(targetPath).toLowerCase();
    if (ext === ".dart") return ["flutter"];
    if (ext === ".swift") return ["ios"];
    return ["web"];
  }
  if (!stat.isDirectory()) {
    return detected;
  }
  if (fs.existsSync(path.join(targetPath, "package.json"))) {
    detected.push("web");
  }
  if (fs.existsSync(path.join(targetPath, "pubspec.yaml"))) {
    detected.push("flutter");
  }
  const entries = fs.readdirSync(targetPath);
  if (
    entries.includes("Package.swift") ||
    entries.some((e) => e.endsWith(".xcodeproj") || e.endsWith(".xcworkspace"))
  ) {
    detected.push("ios");
  }
  return detected;
}

function readManifestSummary() {
  try {
    const raw = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
    return {
      sourceUrl: raw.sourceUrl,
      snapshotDate: raw.snapshotDate,
      liveRoutesCount: Array.isArray(raw.liveRoutes) ? raw.liveRoutes.length : 0,
      comingSoonCount: Array.isArray(raw.comingSoonRoutes) ? raw.comingSoonRoutes.length : 0,
      comingSoonRoutes: Array.isArray(raw.comingSoonRoutes) ? raw.comingSoonRoutes : [],
      fsmTokenCount: raw.fsmTokenCount ?? 0,
    };
  } catch {
    return {
      sourceUrl: "https://designsystem-pearl.vercel.app",
      snapshotDate: "unknown",
      liveRoutesCount: 0,
      comingSoonCount: 0,
      comingSoonRoutes: [],
      fsmTokenCount: 0,
    };
  }
}

function resolveFindingFileUri(filePath, baseDir) {
  if (typeof filePath !== "string" || !filePath.trim()) return null;
  if (path.isAbsolute(filePath)) {
    return pathToFileURL(filePath).href;
  }
  const direct = path.resolve(baseDir, filePath);
  if (fs.existsSync(direct)) {
    return pathToFileURL(direct).href;
  }
  // Handle --changed paths relative to git repository root when baseDir is a subfolder
  let cur = baseDir;
  while (true) {
    if (fs.existsSync(path.join(cur, ".git"))) {
      const fromGitRoot = path.resolve(cur, filePath);
      if (fs.existsSync(fromGitRoot)) {
        return pathToFileURL(fromGitRoot).href;
      }
      break;
    }
    const parent = path.dirname(cur);
    if (parent === cur) break;
    cur = parent;
  }
  return pathToFileURL(direct).href;
}

function runAuditForPlatform(platform, targetDir, changedOnly, strict) {
  const script =
    platform === "flutter"
      ? SCRIPTS.flutterAudit
      : platform === "ios"
      ? SCRIPTS.iosAudit
      : SCRIPTS.webAudit;

  const args = [targetDir];
  if (changedOnly) {
    args.push("--changed");
  }
  if (strict) args.push("--strict");
  args.push("--json");

  const cwd =
    fs.existsSync(targetDir) && fs.statSync(targetDir).isDirectory()
      ? targetDir
      : fs.existsSync(path.dirname(targetDir))
      ? path.dirname(targetDir)
      : process.cwd();

  const res = runNodeScript(script, args, cwd);
  try {
    const parsed = JSON.parse(res.stdout);
    const findings = Array.isArray(parsed.findings)
      ? parsed.findings.map((f) => ({
          ...f,
          fileUri: resolveFindingFileUri(f.file, cwd),
        }))
      : [];
    return {
      platform,
      exitCode: res.code,
      errorMessage: null,
      ...parsed,
      findings,
    };
  } catch {
    return {
      platform,
      exitCode: res.code,
      passed: false,
      filesScanned: 0,
      errors: 0,
      warnings: 0,
      suppressed: 0,
      findings: [],
      errorMessage: (res.stderr || res.stdout || "Auditor returned non-JSON output").trim(),
    };
  }
}

const server = new McpServer(
  {
    name: "esco-design-system-dashboard",
    version: "1.7.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// 1. Register single self-contained HTML UI resource (CSP-compliant)
registerAppResource(
  server,
  "Esco Design System Dashboard",
  DASHBOARD_URI,
  {
    description:
      "Interactive Esco Design System dashboard: live compliance audit, multi-platform tokens & golden components explorer, 1-click bootstrapper, and upstream sync monitor.",
    mimeType: RESOURCE_MIME_TYPE,
    _meta: {
      ui: {
        prefersBorder: false,
      },
    },
  },
  async () => {
    const htmlPath = process.env.ESCO_APP_HTML || DEFAULT_HTML_PATH;
    const html = fs.readFileSync(htmlPath, "utf8");
    return {
      contents: [
        {
          uri: DASHBOARD_URI,
          mimeType: RESOURCE_MIME_TYPE,
          text: html,
        },
      ],
    };
  }
);

// 2. Entrypoint tool: opens the dashboard inline, in aux_pane ("+"), or global sidebar
registerAppTool(
  server,
  "open_esco_dashboard",
  {
    title: "Esco Design System",
    description:
      "Open the interactive Esco Design System Dashboard (Live Compliance Audit, Web/Flutter/iOS Tokens & Golden Components Explorer, 1-Click Bootstrapper, and Upstream Sync Monitor).",
    inputSchema: z.object({
      targetDir: z
        .string()
        .optional()
        .describe("Workspace or directory to inspect (defaults to current working directory)."),
      initialTab: z
        .enum(["audit", "catalog", "bootstrap", "sync"])
        .optional()
        .describe("Tab to open initially (defaults to audit)."),
    }),
    _meta: {
      ui: {
        resourceUri: DASHBOARD_URI,
      },
      "com.google.antigravity/ui": {
        entrypoints: [
          { type: "aux_pane", title: "Esco Design System" },
          { type: "global", title: "Esco Design System" },
        ],
      },
    },
  },
  async (args) => {
    const resolvedDir = path.resolve(args?.targetDir || process.cwd());
    const detectedPlatforms = detectPlatforms(resolvedDir);
    const manifest = readManifestSummary();

    const payload = {
      type: "dashboard_init",
      targetDir: resolvedDir,
      initialTab: args?.initialTab || "audit",
      detectedPlatforms,
      manifest,
      pluginVersion: "1.7.0",
    };

    return {
      content: [
        {
          type: "text",
          text: `Opened Esco Design System Dashboard for ${resolvedDir} (detected platforms: ${
            detectedPlatforms.length > 0 ? detectedPlatforms.join(", ") : "none — select manually"
          }).`,
        },
      ],
      structuredContent: payload,
    };
  }
);

// 3. Audit tool (callable by both AI model and Dashboard UI)
registerAppTool(
  server,
  "esco_run_audit",
  {
    title: "Run Esco Compliance Audit",
    description:
      "Run the deterministic Esco Design System static auditor (Web React/Next.js, Flutter Dart, or iOS SwiftUI) on a directory or Git-changed files.",
    inputSchema: z.object({
      targetDir: z.string().optional().describe("Target directory or file path (defaults to cwd)."),
      platform: z
        .enum(["auto", "web", "flutter", "ios"])
        .optional()
        .describe("Platform auditor to run (defaults to auto-detect, falling back to web)."),
      changedOnly: z.boolean().optional().describe("Scan only Git-changed files (--changed)."),
      strict: z.boolean().optional().describe("Fail on WARN findings as well as ERROR (--strict)."),
    }),
    _meta: {
      ui: {
        resourceUri: DASHBOARD_URI,
        visibility: ["model", "app"],
      },
    },
  },
  async (args) => {
    const resolvedDir = path.resolve(args?.targetDir || process.cwd());
    const changedOnly = Boolean(args?.changedOnly);
    const strict = Boolean(args?.strict);
    const requestedPlatform = args?.platform || "auto";

    let platforms = [];
    if (requestedPlatform === "auto") {
      platforms = detectPlatforms(resolvedDir);
      if (platforms.length === 0) platforms = ["web"];
    } else {
      platforms = [requestedPlatform];
    }

    const runs = platforms.map((p) => runAuditForPlatform(p, resolvedDir, changedOnly, strict));
    const totals = runs.reduce(
      (acc, r) => {
        acc.filesScanned += r.filesScanned || 0;
        acc.errors += r.errors || 0;
        acc.warnings += r.warnings || 0;
        acc.suppressed += r.suppressed || 0;
        return acc;
      },
      { filesScanned: 0, errors: 0, warnings: 0, suppressed: 0 }
    );
    const allFindings = runs.flatMap((r) =>
      (r.findings || []).map((f) => ({ ...f, platform: r.platform }))
    );
    const passed = runs.every((r) => r.passed && !r.errorMessage);

    const structured = {
      type: "audit_result",
      targetDir: resolvedDir,
      platforms,
      changedOnly,
      strict,
      passed,
      totals,
      runs: runs.map((r) => ({
        platform: r.platform,
        passed: r.passed,
        filesScanned: r.filesScanned,
        errors: r.errors,
        warnings: r.warnings,
        suppressed: r.suppressed,
        errorMessage: r.errorMessage,
      })),
      findings: allFindings.slice(0, 200),
      totalFindings: allFindings.length,
      truncated: allFindings.length > 200,
    };

    return {
      content: [
        {
          type: "text",
          text: `Esco Audit (${platforms.join(", ")}) — ${totals.filesScanned} file(s) scanned | Errors: ${totals.errors} | Warnings: ${totals.warnings} | Passed: ${passed}`,
        },
      ],
      structuredContent: structured,
    };
  }
);

// 4. App-only Bootstrapper tool (triggered explicitly by user clicks in Dashboard UI)
registerAppTool(
  server,
  "esco_bootstrap_project",
  {
    title: "Bootstrap Esco Design System",
    description:
      "Preview (--dry-run) or apply 1-command Esco Design System bootstrapping for Web, Flutter, or iOS SwiftUI.",
    inputSchema: z.object({
      targetDir: z.string().describe("Target project directory to bootstrap."),
      preset: z.enum(["web-tailwind-v4", "web-tailwind-v3", "web-css", "flutter", "ios"]),
      dryRun: z.boolean().optional().describe("Preview planned files without writing (default true)."),
      force: z.boolean().optional().describe("Overwrite existing files (default false)."),
    }),
    _meta: {
      ui: {
        visibility: ["app"],
      },
    },
  },
  async (args) => {
    const rawTarget = (args.targetDir || "").trim();
    const dryRun = args.dryRun !== false;
    const force = Boolean(args.force);

    if (!rawTarget) {
      const msg = "Target project directory is required. Enter an explicit project path before bootstrapping.";
      return {
        content: [{ type: "text", text: msg }],
        structuredContent: {
          type: "bootstrap_result",
          targetDir: "",
          preset: args.preset,
          dryRun,
          ok: false,
          output: msg,
        },
      };
    }

    const resolvedDir = path.resolve(rawTarget);
    const samePath =
      process.platform === "win32"
        ? resolvedDir.toLowerCase() === PLUGIN_ROOT.toLowerCase()
        : resolvedDir === PLUGIN_ROOT;
    if (samePath && !dryRun) {
      const msg = `Refusing to write starter files into the Esco plugin installation directory (${PLUGIN_ROOT}). Choose your target application repository instead.`;
      return {
        content: [{ type: "text", text: msg }],
        structuredContent: {
          type: "bootstrap_result",
          targetDir: resolvedDir,
          preset: args.preset,
          dryRun,
          ok: false,
          output: msg,
        },
      };
    }

    let script = SCRIPTS.webInit;
    const cliArgs = [resolvedDir, "--all"];

    if (args.preset === "web-tailwind-v4") {
      cliArgs.push("--styling=tailwind-v4");
    } else if (args.preset === "web-tailwind-v3") {
      cliArgs.push("--styling=tailwind-v3");
    } else if (args.preset === "web-css") {
      cliArgs.push("--styling=css");
    } else if (args.preset === "flutter") {
      script = SCRIPTS.flutterInit;
    } else if (args.preset === "ios") {
      script = SCRIPTS.iosInit;
    }

    if (dryRun) cliArgs.push("--dry-run");
    if (force) cliArgs.push("--force");

    const res = runNodeScript(script, cliArgs, PLUGIN_ROOT);

    return {
      content: [
        {
          type: "text",
          text: res.stdout || res.stderr || "Bootstrap finished.",
        },
      ],
      structuredContent: {
        type: "bootstrap_result",
        targetDir: resolvedDir,
        preset: args.preset,
        dryRun,
        ok: res.code === 0,
        output: (res.stdout || res.stderr || "").trim(),
      },
    };
  }
);

// 5. Upstream Sync Checker tool
registerAppTool(
  server,
  "esco_check_upstream",
  {
    title: "Check Esco Upstream Sync",
    description:
      "Compare local Esco Design System manifest against live https://designsystem-pearl.vercel.app routes and tokens.",
    inputSchema: z.object({}),
    _meta: {
      ui: {
        visibility: ["model", "app"],
      },
    },
  },
  async () => {
    const res = runNodeScript(SCRIPTS.upstreamSync, ["--json"], PLUGIN_ROOT);
    const manifest = readManifestSummary();
    try {
      const parsed = JSON.parse(res.stdout);
      const sourceUrl = parsed.sourceUrl || manifest.sourceUrl;
      const baselineDate = parsed.baselineDate || manifest.snapshotDate;
      const liveRoutesCount = parsed.liveRoutesCount ?? manifest.liveRoutesCount;
      const fsmTokenCount = parsed.fsmTokenCount ?? manifest.fsmTokenCount;
      const normalized = {
        ...parsed,
        sourceUrl,
        baselineDate,
        liveRoutesCount,
        fsmTokenCount,
      };
      return {
        content: [
          {
            type: "text",
            text: normalized.hasDrift
              ? `Upstream drift detected against ${sourceUrl} (baseline ${baselineDate}).`
              : `In sync with ${sourceUrl} (baseline ${baselineDate}: ${liveRoutesCount} live routes, ${fsmTokenCount} FSM tokens).`,
          },
        ],
        structuredContent: {
          type: "upstream_result",
          ok: true,
          ...normalized,
        },
      };
    } catch {
      return {
        content: [
          {
            type: "text",
            text: `Upstream sync check could not reach designsystem-pearl.vercel.app: ${(res.stderr || res.stdout).trim()}`,
          },
        ],
        structuredContent: {
          type: "upstream_result",
          ok: false,
          errorMessage: (res.stderr || res.stdout || "Network unavailable").trim(),
        },
      };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
