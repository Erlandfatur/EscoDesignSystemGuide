#!/usr/bin/env node
/**
 * Builds self-contained, zero-runtime-dependency MCP App artifacts:
 *   - mcp-server/bundle/server.mjs      (bundled Node ESM MCP server)
 *   - mcp-server/bundle/dashboard.html  (single CSP-compliant HTML with @modelcontextprotocol/ext-apps + Esco CSS inlined)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const BUNDLE_DIR = path.join(__dirname, "bundle");

fs.mkdirSync(BUNDLE_DIR, { recursive: true });

// 1. Bundle Node MCP server into a single ESM file (only Node built-ins remain external)
await esbuild.build({
  entryPoints: [path.join(__dirname, "src", "server.mjs")],
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node20",
  outfile: path.join(BUNDLE_DIR, "server.mjs"),
  banner: {
    js: 'import { createRequire } from "node:module"; const require = createRequire(import.meta.url);',
  },
});

// 2. Bundle browser app client (with @modelcontextprotocol/ext-apps) into memory
const appBuild = await esbuild.build({
  entryPoints: [path.join(__dirname, "src", "app-client.mjs")],
  bundle: true,
  platform: "browser",
  format: "iife",
  target: "es2022",
  minify: true,
  write: false,
});

const appJs = appBuild.outputFiles[0].text;
const tokensCss = fs.readFileSync(
  path.join(REPO_ROOT, "skills/esco-design-system/assets/tokens.css"),
  "utf8"
);
const uiCss = fs.readFileSync(
  path.join(REPO_ROOT, "skills/esco-design-system/assets/components/esco-ui.css"),
  "utf8"
);
const template = fs.readFileSync(
  path.join(__dirname, "src", "dashboard-template.html"),
  "utf8"
);

const finalHtml = template
  .replace("/*__ESCO_TOKENS_CSS__*/", () => tokensCss)
  .replace("/*__ESCO_UI_CSS__*/", () => uiCss)
  .replace("/*__ESCO_APP_BUNDLE_JS__*/", () => appJs.replace(/<\/script>/gi, "<\\/script>"));

const outHtmlPath = path.join(BUNDLE_DIR, "dashboard.html");
fs.writeFileSync(outHtmlPath, finalHtml, "utf8");

const serverSizeKb = (fs.statSync(path.join(BUNDLE_DIR, "server.mjs")).size / 1024).toFixed(1);
const htmlSizeKb = (fs.statSync(outHtmlPath).size / 1024).toFixed(1);
console.log(`Built mcp-server/bundle/server.mjs (${serverSizeKb} KB)`);
console.log(`Built mcp-server/bundle/dashboard.html (${htmlSizeKb} KB)`);
