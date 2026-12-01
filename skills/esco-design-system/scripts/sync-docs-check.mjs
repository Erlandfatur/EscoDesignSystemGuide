#!/usr/bin/env node
/**
 * Esco Design System — Upstream Documentation Sync Checker
 * Compares live https://designsystem-pearl.vercel.app/ routes and /product/fsm.css
 * tokens against references/.sync-manifest.json so the team knows when upstream
 * adds new tokens, components, or publishes the upcoming /patterns/* pages.
 *
 * Usage:
 *   node sync-docs-check.mjs                  # Compare live site vs manifest
 *   node sync-docs-check.mjs --write-manifest # Save current live snapshot as manifest
 *   node sync-docs-check.mjs --json           # JSON output
 *
 * Exit codes:
 *   0  In sync with manifest (or manifest written)
 *   2  Upstream drift detected (new live pages, added/removed routes, or changed tokens)
 *   1  Network or runtime error
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MANIFEST_PATH = path.resolve(__dirname, "../references/.sync-manifest.json");
const BASE_URL = "https://designsystem-pearl.vercel.app";
const SEED_ROUTES = ["/", "/get-started", "/foundations", "/components", "/patterns", "/resources"];

function parseFsmTokens(cssText) {
  const hostMatch = cssText.match(/:host\s*\{([\s\S]*?)\}/);
  const block = hostMatch ? hostMatch[1] : "";
  const cleaned = block.replace(/\/\*[\s\S]*?\*\//g, "");
  const tokens = {};
  for (const m of cleaned.matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+)/g)) {
    tokens[m[1]] = m[2].trim().replace(/\s+/g, " ");
  }
  return tokens;
}

async function fetchSnapshot() {
  const visited = new Set();
  const queue = [...SEED_ROUTES];
  const liveRoutes = [];
  const comingSoonRoutes = [];

  while (queue.length > 0) {
    const batch = queue.splice(0, 8);
    await Promise.all(
      batch.map(async (route) => {
        if (visited.has(route)) return;
        visited.add(route);
        const res = await fetch(BASE_URL + route);
        if (!res.ok) return;
        const html = await res.text();
        if (html.includes("Content coming soon")) {
          comingSoonRoutes.push(route);
        } else {
          liveRoutes.push(route);
        }
        for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
          const href = m[1];
          if (
            !href.startsWith("/_next") &&
            !href.startsWith("/Logo") &&
            !/\.(png|jpg|ico|svg|css|js|json|zip|pdf|woff2)$/i.test(href) &&
            !visited.has(href) &&
            !queue.includes(href)
          ) {
            queue.push(href);
          }
        }
      })
    );
  }

  liveRoutes.sort();
  comingSoonRoutes.sort();

  const fsmRes = await fetch(`${BASE_URL}/product/fsm.css`);
  if (!fsmRes.ok) {
    throw new Error(`Failed to fetch /product/fsm.css (${fsmRes.status})`);
  }
  const fsmCss = await fsmRes.text();
  const tokens = parseFsmTokens(fsmCss);
  const sortedTokenEntries = Object.keys(tokens)
    .sort()
    .map((k) => [k, tokens[k]]);
  const tokenHash = crypto
    .createHash("sha256")
    .update(JSON.stringify(sortedTokenEntries))
    .digest("hex")
    .slice(0, 16);

  return {
    sourceUrl: BASE_URL,
    snapshotDate: new Date().toISOString().slice(0, 10),
    totalRoutes: liveRoutes.length + comingSoonRoutes.length,
    liveRoutes,
    comingSoonRoutes,
    fsmTokenCount: sortedTokenEntries.length,
    fsmTokenHash: tokenHash,
    fsmTokens: Object.fromEntries(sortedTokenEntries),
  };
}

function diffSnapshots(prev, curr) {
  const prevLive = new Set(prev.liveRoutes || []);
  const currLive = new Set(curr.liveRoutes || []);
  const prevSoon = new Set(prev.comingSoonRoutes || []);
  const currSoon = new Set(curr.comingSoonRoutes || []);

  const newlyLive = [...currLive].filter((r) => !prevLive.has(r));
  const graduatedFromComingSoon = newlyLive.filter((r) => prevSoon.has(r));
  const removedLive = [...prevLive].filter((r) => !currLive.has(r));
  const newComingSoon = [...currSoon].filter((r) => !prevSoon.has(r) && !prevLive.has(r));

  const prevTok = prev.fsmTokens || {};
  const currTok = curr.fsmTokens || {};
  const addedTokens = Object.keys(currTok).filter((k) => !(k in prevTok));
  const removedTokens = Object.keys(prevTok).filter((k) => !(k in currTok));
  const changedTokens = Object.keys(currTok)
    .filter((k) => k in prevTok && prevTok[k] !== currTok[k])
    .map((k) => ({ token: k, from: prevTok[k], to: currTok[k] }));

  const hasDrift =
    newlyLive.length > 0 ||
    removedLive.length > 0 ||
    newComingSoon.length > 0 ||
    addedTokens.length > 0 ||
    removedTokens.length > 0 ||
    changedTokens.length > 0;

  return {
    hasDrift,
    graduatedFromComingSoon,
    newlyLive,
    removedLive,
    newComingSoon,
    addedTokens,
    removedTokens,
    changedTokens,
  };
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const writeManifest = args.has("--write-manifest");
  const jsonOut = args.has("--json");

  try {
    const live = await fetchSnapshot();

    if (writeManifest) {
      fs.writeFileSync(MANIFEST_PATH, JSON.stringify(live, null, 2) + "\n", "utf8");
      if (jsonOut) {
        console.log(JSON.stringify({ action: "written", manifest: MANIFEST_PATH, totalRoutes: live.totalRoutes, liveRoutes: live.liveRoutes.length, fsmTokenCount: live.fsmTokenCount, fsmTokenHash: live.fsmTokenHash }, null, 2));
      } else {
        console.log(`Manifest updated: ${MANIFEST_PATH}`);
        console.log(`Routes: ${live.totalRoutes} (${live.liveRoutes.length} live, ${live.comingSoonRoutes.length} coming soon)`);
        console.log(`FSM Tokens: ${live.fsmTokenCount} (hash ${live.fsmTokenHash})`);
      }
      process.exit(0);
    }

    if (!fs.existsSync(MANIFEST_PATH)) {
      console.error(`Manifest not found at ${MANIFEST_PATH}. Run with --write-manifest first.`);
      process.exit(1);
    }

    const prev = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
    const diff = diffSnapshots(prev, live);

    if (jsonOut) {
      console.log(
        JSON.stringify(
          {
            inSync: !diff.hasDrift,
            sourceUrl: live.sourceUrl,
            baselineDate: prev.snapshotDate,
            snapshotDate: live.snapshotDate,
            totalRoutes: live.totalRoutes,
            liveRoutesCount: live.liveRoutes.length,
            comingSoonCount: live.comingSoonRoutes.length,
            fsmTokenCount: live.fsmTokenCount,
            fsmTokenHash: live.fsmTokenHash,
            ...diff,
          },
          null,
          2
        )
      );
    } else if (!diff.hasDrift) {
      console.log(`IN SYNC with Esco Design System (baseline ${prev.snapshotDate}: ${live.liveRoutes.length} live routes, ${live.fsmTokenCount} tokens).`);
    } else {
      console.log(`UPSTREAM DRIFT DETECTED (baseline ${prev.snapshotDate}):`);
      if (diff.graduatedFromComingSoon.length) console.log("  Graduated from Coming Soon:", diff.graduatedFromComingSoon.join(", "));
      if (diff.newlyLive.length) console.log("  Newly live routes:", diff.newlyLive.join(", "));
      if (diff.removedLive.length) console.log("  Removed routes:", diff.removedLive.join(", "));
      if (diff.addedTokens.length) console.log("  Added tokens:", diff.addedTokens.join(", "));
      if (diff.removedTokens.length) console.log("  Removed tokens:", diff.removedTokens.join(", "));
      if (diff.changedTokens.length) console.log("  Changed tokens:", JSON.stringify(diff.changedTokens));
    }

    process.exit(diff.hasDrift ? 2 : 0);
  } catch (err) {
    console.error(`Sync check failed: ${err.message}`);
    process.exit(1);
  }
}

main();

