#!/usr/bin/env node
/**
 * Real End-to-End Stdio JSON-RPC Integration Test for Esco MCP App Server
 * Spawns `node mcp-server/bundle/server.mjs` (zero mocks, zero npm install required)
 * and verifies initialize, tools/list, resources/read (ui://esco/dashboard.html),
 * open_esco_dashboard ({}), esco_run_audit, and esco_bootstrap_project (--dry-run).
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const SERVER_BUNDLE = path.join(REPO_ROOT, "mcp-server/bundle/server.mjs");

assert.ok(fs.existsSync(SERVER_BUNDLE), "mcp-server/bundle/server.mjs must exist");

const child = spawn(process.execPath, [SERVER_BUNDLE], {
  cwd: REPO_ROOT,
  stdio: ["pipe", "pipe", "pipe"],
});

let stderrBuf = "";
child.stderr.on("data", (chunk) => {
  stderrBuf += chunk.toString("utf8");
});

const pending = new Map();
let stdoutBuf = "";

child.stdout.on("data", (chunk) => {
  stdoutBuf += chunk.toString("utf8");
  let nl;
  while ((nl = stdoutBuf.indexOf("\n")) !== -1) {
    const line = stdoutBuf.slice(0, nl).trim();
    stdoutBuf = stdoutBuf.slice(nl + 1);
    if (!line) continue;
    try {
      const msg = JSON.parse(line);
      if (msg.id !== undefined && pending.has(msg.id)) {
        const { resolve } = pending.get(msg.id);
        pending.delete(msg.id);
        resolve(msg);
      }
    } catch {
      // Ignore non-JSON lines if any
    }
  }
});

let nextId = 1;
function rpc(method, params = {}, timeoutMs = 10000) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Timeout waiting for ${method} (stderr: ${stderrBuf})`));
    }, timeoutMs);

    pending.set(id, {
      resolve: (msg) => {
        clearTimeout(timer);
        resolve(msg);
      },
    });

    child.stdin.write(
      JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n"
    );
  });
}

function notify(method, params = {}) {
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method, params }) + "\n");
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "esco-mcp-test-"));

try {
  console.log("Running Esco MCP App Server real stdio integration tests...\n");

  // 1. Initialize handshake
  const initRes = await rpc("initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "esco-test-client", version: "1.0.0" },
  });
  assert.ok(!initRes.error, JSON.stringify(initRes.error));
  assert.ok(initRes.result.capabilities.tools, "tools capability required");
  assert.ok(initRes.result.capabilities.resources, "resources capability required");
  notify("notifications/initialized");
  console.log("  PASS  MCP initialize handshake advertises tools + resources");

  // 2. tools/list check (verify SEP-1865 + Antigravity entrypoints metadata)
  const toolsRes = await rpc("tools/list");
  const tools = toolsRes.result.tools;
  const openTool = tools.find((t) => t.name === "open_esco_dashboard");
  assert.ok(openTool, "open_esco_dashboard tool missing");
  assert.equal(openTool._meta?.ui?.resourceUri, "ui://esco/dashboard.html");
  const entrypoints = openTool._meta?.["com.google.antigravity/ui"]?.entrypoints || [];
  assert.ok(entrypoints.some((e) => e.type === "aux_pane"), "aux_pane entrypoint missing");
  assert.ok(entrypoints.some((e) => e.type === "global"), "global entrypoint missing");
  assert.ok(tools.some((t) => t.name === "esco_run_audit"), "esco_run_audit missing");
  assert.ok(tools.some((t) => t.name === "esco_bootstrap_project"), "esco_bootstrap_project missing");
  assert.ok(tools.some((t) => t.name === "esco_check_upstream"), "esco_check_upstream missing");
  console.log("  PASS  tools/list exposes all 4 tools with ui:// resourceUri + aux_pane/global entrypoints");

  // 3. resources/read ui://esco/dashboard.html (CSP-safe single-file HTML check)
  const readRes = await rpc("resources/read", { uri: "ui://esco/dashboard.html" });
  const content = readRes.result.contents?.[0];
  assert.ok(content, "resource content missing");
  assert.equal(content.mimeType, "text/html;profile=mcp-app");
  assert.ok(content.text.length > 10000 && content.text.length < 10 * 1024 * 1024);
  assert.ok(content.text.includes("Esco Design System"));
  assert.equal(/<script[^>]+src=/i.test(content.text), false, "HTML must not load external scripts under strict CSP");
  assert.equal(/<link[^>]+href=["']https?:/i.test(content.text), false, "HTML must not load external stylesheets under strict CSP");
  console.log(`  PASS  resources/read ui://esco/dashboard.html returns CSP-safe MCP App HTML (${(content.text.length / 1024).toFixed(1)} KB)`);

  // 4. open_esco_dashboard called with empty {} (simulates entrypoint launch)
  const openRes = await rpc("tools/call", { name: "open_esco_dashboard", arguments: {} });
  assert.ok(!openRes.result.isError);
  assert.equal(openRes.result.structuredContent?.type, "dashboard_init");
  assert.ok(openRes.result.structuredContent?.manifest?.liveRoutesCount >= 100);
  console.log("  PASS  open_esco_dashboard({}) succeeds for entrypoint launch");

  // 5. esco_run_audit real run on golden web assets
  const auditRes = await rpc("tools/call", {
    name: "esco_run_audit",
    arguments: {
      targetDir: path.join(REPO_ROOT, "skills/esco-design-system/assets"),
      platform: "web",
      strict: true,
    },
  });
  const scAudit = auditRes.result.structuredContent;
  assert.equal(scAudit?.type, "audit_result");
  assert.equal(scAudit?.passed, true, JSON.stringify(scAudit?.findings));
  assert.ok(scAudit?.totals?.filesScanned >= 21);
  assert.equal(scAudit?.totals?.errors, 0);
  console.log(`  PASS  esco_run_audit scanned ${scAudit.totals.filesScanned} Web asset files with 0 errors`);

  // 6. esco_bootstrap_project dry-run for iOS SwiftUI
  const bootRes = await rpc("tools/call", {
    name: "esco_bootstrap_project",
    arguments: {
      targetDir: path.join(tmpDir, "ios-dry"),
      preset: "ios",
      dryRun: true,
    },
  });
  const scBoot = bootRes.result.structuredContent;
  assert.equal(scBoot?.ok, true);
  assert.ok(scBoot?.output.includes("EscoPrimary.colorset/Contents.json"));
  assert.equal(fs.existsSync(path.join(tmpDir, "ios-dry")), false, "dryRun must not write files");

  // 6b. esco_bootstrap_project rejects empty targetDir instead of defaulting to process.cwd()
  const emptyBootRes = await rpc("tools/call", {
    name: "esco_bootstrap_project",
    arguments: {
      targetDir: "   ",
      preset: "web-css",
      dryRun: false,
    },
  });
  assert.equal(emptyBootRes.result.structuredContent?.ok, false);
  console.log("  PASS  esco_bootstrap_project (iOS dry-run) previews 20 Colors.xcassets & rejects empty targetDir");

  // 7. esco_run_audit on a single file path (auto-detects platform + safe cwd + fileUri)
  const singleFileRes = await rpc("tools/call", {
    name: "esco_run_audit",
    arguments: {
      targetDir: path.join(REPO_ROOT, "skills/esco-design-system/assets/components/Field.tsx"),
      platform: "auto",
      strict: true,
    },
  });
  const scSingle = singleFileRes.result.structuredContent;
  assert.equal(scSingle?.type, "audit_result");
  assert.deepEqual(scSingle?.platforms, ["web"]);
  assert.equal(scSingle?.passed, true, JSON.stringify(scSingle?.runs));
  assert.equal(scSingle?.totals?.filesScanned, 1);

  const sloppyRes = await rpc("tools/call", {
    name: "esco_run_audit",
    arguments: {
      targetDir: path.join(REPO_ROOT, "evals/fixtures/sloppy-schedule-panel.tsx"),
      platform: "auto",
    },
  });
  const scSloppy = sloppyRes.result.structuredContent;
  assert.equal(scSloppy?.passed, false);
  assert.ok(scSloppy?.findings?.length > 0);
  assert.ok(
    scSloppy.findings[0].fileUri?.startsWith("file:///"),
    `Expected file:/// URI on finding, got: ${scSloppy.findings[0].fileUri}`
  );
  console.log("  PASS  esco_run_audit scans single files cleanly and attaches valid file:/// URIs");

  // 8. esco_check_upstream structured contract check (never leaks undefined)
  const syncRes = await rpc("tools/call", { name: "esco_check_upstream", arguments: {} }, 25000);
  const scSync = syncRes.result.structuredContent;
  const syncText = syncRes.result.content?.[0]?.text || "";
  assert.equal(scSync?.type, "upstream_result");
  assert.equal(syncText.includes("undefined"), false, `Unexpected undefined in output: ${syncText}`);
  if (scSync?.ok) {
    assert.ok(typeof scSync.sourceUrl === "string" && scSync.sourceUrl.startsWith("https://"));
    assert.ok(typeof scSync.baselineDate === "string" && scSync.baselineDate.length >= 8);
    assert.ok(scSync.liveRoutesCount >= 100);
    assert.ok(scSync.fsmTokenCount >= 100);
    console.log(
      `  PASS  esco_check_upstream returned valid metadata (${scSync.liveRoutesCount} live routes, ${scSync.fsmTokenCount} FSM tokens)`
    );
  } else {
    assert.ok(typeof scSync.errorMessage === "string" && scSync.errorMessage.length > 0);
    console.log(`  PASS  esco_check_upstream handled offline error cleanly (${scSync.errorMessage})`);
  }

  // 9. esco_run_audit changedOnly respects targetDir subdirectory scope
  const scopedRepo = path.join(tmpDir, "scoped-git");
  fs.mkdirSync(path.join(scopedRepo, "a"), { recursive: true });
  fs.mkdirSync(path.join(scopedRepo, "b"), { recursive: true });
  execFileSync("git", ["init"], { cwd: scopedRepo, stdio: "ignore" });
  fs.writeFileSync(path.join(scopedRepo, "a", "BadA.tsx"), 'export const A = () => <div className="bg-blue-600" />;', "utf8");
  fs.writeFileSync(path.join(scopedRepo, "b", "BadB.tsx"), 'export const B = () => <div className="bg-red-600" />;', "utf8");

  const scopedRes = await rpc("tools/call", {
    name: "esco_run_audit",
    arguments: {
      targetDir: path.join(scopedRepo, "a"),
      platform: "web",
      changedOnly: true,
    },
  });
  const scScoped = scopedRes.result.structuredContent;
  assert.equal(scScoped?.totals?.filesScanned, 1, JSON.stringify(scScoped));
  assert.ok(scScoped?.findings?.every((f) => f.file.includes("BadA.tsx")));
  console.log("  PASS  esco_run_audit changedOnly scopes strictly to targetDir subfolder");

  console.log("\nAll 9 real MCP App stdio integration checks passed.");
} finally {
  child.kill();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
