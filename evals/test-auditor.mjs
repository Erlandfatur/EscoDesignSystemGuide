#!/usr/bin/env node
/**
 * Automated Regression Test Suite for Esco Design System Scripts
 * Tests all 16 rules of audit-esco-ui.mjs (positive detections + zero false positives),
 * inline esco-exception handling, --strict, --changed Git diff mode, and init-esco-web.mjs.
 *
 * Usage: node evals/test-auditor.mjs
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const AUDITOR = path.join(REPO_ROOT, "skills/esco-design-system/scripts/audit-esco-ui.mjs");
const BOOTSTRAP = path.join(REPO_ROOT, "skills/esco-design-system/scripts/init-esco-web.mjs");
const FLUTTER_AUDITOR = path.join(REPO_ROOT, "skills/esco-design-system-flutter/scripts/audit-esco-flutter.mjs");
const FLUTTER_BOOTSTRAP = path.join(REPO_ROOT, "skills/esco-design-system-flutter/scripts/init-esco-flutter.mjs");
const IOS_AUDITOR = path.join(REPO_ROOT, "skills/esco-design-system-ios/scripts/audit-esco-ios.mjs");
const IOS_BOOTSTRAP = path.join(REPO_ROOT, "skills/esco-design-system-ios/scripts/init-esco-ios.mjs");

function runNode(scriptPath, args = [], cwd = REPO_ROOT) {
  try {
    const stdout = execFileSync("node", [scriptPath, ...args], {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return { code: 0, stdout, stderr: "" };
  } catch (err) {
    return {
      code: typeof err.status === "number" ? err.status : 1,
      stdout: err.stdout?.toString() ?? "",
      stderr: err.stderr?.toString() ?? "",
    };
  }
}

function auditSnippet(tmpDir, filename, content, extraFlags = []) {
  const filePath = path.join(tmpDir, filename);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
  const res = runNode(AUDITOR, [filePath, "--json", ...extraFlags]);
  return { code: res.code, report: JSON.parse(res.stdout) };
}

let passedTests = 0;
let failedTests = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  PASS  ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  FAIL  ${name}`);
    console.error(`        ${err.message}`);
    failedTests++;
  }
}

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "esco-ds-test-"));

try {
  console.log("Running Esco Design System script test suite...\n");

  test("ESCO-TOK-001 catches hardcoded hex and rgb colors outside token files", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "tok001.tsx",
      `export function Box() { return <div style={{ color: "#2563EB", backgroundColor: "rgb(0,0,0)" }} />; }\n`
    );
    assert.equal(code, 1);
    assert.ok(report.findings.some((f) => f.rule === "ESCO-TOK-001" && f.severity === "ERROR"));
  });

  test("ESCO-TOK-002 catches raw Tailwind palette and arbitrary hex utilities", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "tok002.tsx",
      `export function Card() { return <div className="bg-slate-100 text-blue-600 border-[#123456]" />; }\n`
    );
    assert.equal(code, 1);
    assert.ok(report.findings.some((f) => f.rule === "ESCO-TOK-002"));
  });

  test("ESCO-TOK-003 catches non-Esco font imports and font-family declarations", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "tok003.tsx",
      `import { Inter } from "next/font/google";\nexport const x = Inter({ subsets: ["latin"] });\n`
    );
    assert.equal(code, 1);
    assert.ok(report.findings.some((f) => f.rule === "ESCO-TOK-003"));
  });

  test("ESCO-TOK-004 catches runtime CSS-in-JS imports", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "tok004.tsx",
      `import styled from "styled-components";\nexport const Btn = styled.button\`color: inherit;\`;\n`
    );
    assert.equal(code, 1);
    assert.ok(report.findings.some((f) => f.rule === "ESCO-TOK-004"));
  });

  test("ESCO-TOK-005 warns on font sizes below 11.5px floor", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "tok005.tsx",
      `export function Tiny() { return <span className="text-[10px]">Note</span>; }\n`,
      ["--strict"]
    );
    assert.equal(code, 1);
    assert.ok(report.findings.some((f) => f.rule === "ESCO-TOK-005" && f.severity === "WARN"));
  });

  test("ESCO-A11Y-001 catches multiline clickable <div>", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "a11y001.tsx",
      `export function Row({ onOpen }: { onOpen: () => void }) {\n  return (\n    <div\n      className="row"\n      onClick={() => onOpen()}\n    >\n      Open\n    </div>\n  );\n}\n`
    );
    assert.equal(code, 1);
    assert.ok(report.findings.some((f) => f.rule === "ESCO-A11Y-001"));
  });

  test("ESCO-A11Y-002 catches outline-none without focus-visible restoration", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "a11y002.tsx",
      `export function BadBtn() { return <button type="button" className="outline-none">Save schedule</button>; }\n`
    );
    assert.equal(code, 1);
    assert.ok(report.findings.some((f) => f.rule === "ESCO-A11Y-002"));
  });

  test("ESCO-A11Y-003 warns on <button> missing explicit type", () => {
    const { report } = auditSnippet(
      tmpRoot,
      "a11y003.tsx",
      `export function NoType() { return <button onClick={() => {}}>Save schedule</button>; }\n`
    );
    assert.ok(report.findings.some((f) => f.rule === "ESCO-A11Y-003"));
  });

  test("ESCO-A11Y-004 warns on unnamed icon-only button and <IconButton>", () => {
    const { report } = auditSnippet(
      tmpRoot,
      "a11y004.tsx",
      `export function BadIcons() {\n  return (\n    <div>\n      <IconButton icon={<XIcon />} />\n      <button type="button"><svg /></button>\n    </div>\n  );\n}\n`
    );
    assert.equal(report.findings.filter((f) => f.rule === "ESCO-A11Y-004").length, 2);
  });

  test("ESCO-A11Y-005 catches <div role='dialog'> and allows native <dialog>", () => {
    const bad = auditSnippet(
      tmpRoot,
      "a11y005-bad.tsx",
      `export function FakeModal() { return <div role="dialog" aria-modal="true">Hello</div>; }\n`
    );
    assert.ok(bad.report.findings.some((f) => f.rule === "ESCO-A11Y-005"));

    const good = auditSnippet(
      tmpRoot,
      "a11y005-good.tsx",
      `export function RealModal() { return <dialog className="modal" aria-modal="true">Hello</dialog>; }\n`,
      ["--strict"]
    );
    assert.equal(good.code, 0);
    assert.equal(good.report.findings.length, 0);
  });

  test("ESCO-PRI-001 catches two filled primary buttons in one region and allows one", () => {
    const bad = auditSnippet(
      tmpRoot,
      "pri001-bad.tsx",
      `export function Footer() {\n  return (\n    <footer className="mf">\n      <Button variant="primary">Save draft</Button>\n      <Button variant="primary">Close order</Button>\n    </footer>\n  );\n}\n`
    );
    assert.ok(bad.report.findings.some((f) => f.rule === "ESCO-PRI-001"));

    const good = auditSnippet(
      tmpRoot,
      "pri001-good.tsx",
      `export function Footer() {\n  return (\n    <footer className="mf">\n      <Button variant="secondary">Save draft</Button>\n      <Button variant="primary">Close order</Button>\n    </footer>\n  );\n}\n`,
      ["--strict"]
    );
    assert.equal(good.code, 0);
    assert.equal(good.report.findings.length, 0);
  });

  test("ESCO-SLOP-001/002/003 catch hover-only, gradient, pill button, and emoji", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "slop.tsx",
      `export function Slop() {\n  return (\n    <div className="bg-gradient-to-r">\n      <h1>🚀 Ready</h1>\n      <button type="button" className="opacity-0 group-hover:opacity-100 rounded-full">Update</button>\n    </div>\n  );\n}\n`
    );
    assert.equal(code, 1);
    assert.ok(report.findings.some((f) => f.rule === "ESCO-SLOP-001"));
    assert.ok(report.findings.some((f) => f.rule === "ESCO-SLOP-002"));
    assert.ok(report.findings.some((f) => f.rule === "ESCO-SLOP-003"));
  });

  test("ESCO-COPY-001 catches retired terms/slop without false-positiving on JS !!bool", () => {
    const bad = auditSnippet(
      tmpRoot,
      "copy-bad.tsx",
      `export function BadCopy() {\n  return <button type="button">Submit</button>;\n}\n`
    );
    assert.ok(bad.report.findings.some((f) => f.rule === "ESCO-COPY-001"));

    const good = auditSnippet(
      tmpRoot,
      "copy-good.tsx",
      `export function BoolExpr({ error }: { error?: string }) {\n  return <input aria-invalid={!!error || undefined} />;\n}\n`,
      ["--strict"]
    );
    assert.equal(good.code, 0);
    assert.equal(good.report.findings.length, 0);
  });

  test("ESCO-ARCH-001 warns on top-level 'use client' in page.tsx", () => {
    const { report } = auditSnippet(
      tmpRoot,
      "app/schedules/page.tsx",
      `"use client";\nexport default function Page() { return <main>Schedule detail</main>; }\n`
    );
    assert.ok(report.findings.some((f) => f.rule === "ESCO-ARCH-001"));
  });

  test("Inline esco-exception comment suppresses finding and increments suppressed count", () => {
    const { code, report } = auditSnippet(
      tmpRoot,
      "exception.tsx",
      `export function CanvasFallback() {\n  // esco-exception: third-party chart canvas requires raw color prop\n  return <div style={{ color: "#00467F" }} />;\n}\n`,
      ["--strict"]
    );
    assert.equal(code, 0);
    assert.equal(report.findings.length, 0);
    assert.equal(report.suppressed, 1);
  });

  test("All golden starter assets and components pass audit-esco-ui.mjs --strict", () => {
    const res = runNode(AUDITOR, [
      path.join(REPO_ROOT, "skills/esco-design-system/assets"),
      "--strict",
      "--json",
    ]);
    const report = JSON.parse(res.stdout);
    assert.equal(res.code, 0, JSON.stringify(report.findings, null, 2));
    assert.equal(report.errors, 0);
    assert.equal(report.warnings, 0);
    assert.ok(report.filesScanned >= 21, `expected >=21 asset files, got ${report.filesScanned}`);
  });

  test("audit-esco-ui.mjs --changed scans only modified files in a Git repo", () => {
    const gitDir = path.join(tmpRoot, "git-repo");
    fs.mkdirSync(gitDir, { recursive: true });
    execFileSync("git", ["init", "-b", "main"], { cwd: gitDir, stdio: "ignore" });
    execFileSync("git", ["config", "user.email", "test@esco.local"], { cwd: gitDir, stdio: "ignore" });
    execFileSync("git", ["config", "user.name", "Esco Test"], { cwd: gitDir, stdio: "ignore" });

    // Commit a legacy sloppy file
    fs.writeFileSync(
      path.join(gitDir, "legacy.tsx"),
      `export function Legacy() { return <div className="bg-slate-200" />; }\n`,
      "utf8"
    );
    execFileSync("git", ["add", "."], { cwd: gitDir, stdio: "ignore" });
    execFileSync("git", ["commit", "-m", "legacy"], { cwd: gitDir, stdio: "ignore" });

    // Add a clean new file -> --changed should pass (ignores untouched legacy.tsx)
    fs.writeFileSync(
      path.join(gitDir, "new-clean.tsx"),
      `export function Clean() { return <button type="button" className="btn btn-primary">Save schedule</button>; }\n`,
      "utf8"
    );
    const cleanRun = runNode(AUDITOR, ["--changed", "--strict", "--json"], gitDir);
    const cleanReport = JSON.parse(cleanRun.stdout);
    assert.equal(cleanRun.code, 0);
    assert.equal(cleanReport.filesScanned, 1);

    // Add a dirty untracked file -> --changed should fail on that file only
    fs.writeFileSync(
      path.join(gitDir, "new-dirty.tsx"),
      `export function Dirty() { return <div className="bg-blue-600" />; }\n`,
      "utf8"
    );
    const dirtyRun = runNode(AUDITOR, ["--changed", "--json"], gitDir);
    const dirtyReport = JSON.parse(dirtyRun.stdout);
    assert.equal(dirtyRun.code, 1);
    assert.equal(dirtyReport.filesScanned, 2);
    assert.ok(dirtyReport.errors >= 1);
  });

  test("init-esco-web.mjs bootstraps Tailwind v4 + components + PR template cleanly & idempotently", () => {
    const appDir = path.join(tmpRoot, "next-app");
    fs.mkdirSync(path.join(appDir, "src"), { recursive: true });
    fs.writeFileSync(
      path.join(appDir, "package.json"),
      JSON.stringify({ name: "demo-esco", devDependencies: { tailwindcss: "^4.0.0" } }),
      "utf8"
    );

    // Dry run writes nothing
    const dry = runNode(BOOTSTRAP, [appDir, "--all", "--dry-run"]);
    assert.equal(dry.code, 0);
    assert.equal(fs.existsSync(path.join(appDir, "src/styles/tokens.css")), false);

    // Real bootstrap (auto-detects tailwind-v4 and src/)
    const run1 = runNode(BOOTSTRAP, [appDir, "--all"]);
    assert.equal(run1.code, 0, run1.stderr);
    assert.ok(fs.existsSync(path.join(appDir, "src/styles/tokens.css")));
    assert.ok(fs.existsSync(path.join(appDir, "src/styles/tailwind-v4-theme.css")));
    assert.ok(fs.existsSync(path.join(appDir, "src/styles/esco-ui.css")));
    assert.ok(fs.existsSync(path.join(appDir, "src/lib/tokens.ts")));
    assert.ok(fs.existsSync(path.join(appDir, "src/lib/breakpoints.ts")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/AppShell.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Breadcrumb.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Button.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Field.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Checkbox.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/StatusPill.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Tag.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Tabs.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/RecordCard.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/RegisterTable.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Pagination.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Dialog.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Menu.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Toast.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, "src/components/ui/Skeleton.tsx")));
    assert.ok(fs.existsSync(path.join(appDir, ".github/PULL_REQUEST_TEMPLATE.md")));

    // Second run without --force skips all existing files cleanly
    const run2 = runNode(BOOTSTRAP, [appDir, "--all"]);
    assert.equal(run2.code, 0);
    assert.ok(run2.stdout.includes("0 created, 0 overwritten"));

    // Bootstrapped project passes audit-esco-ui.mjs --strict with 0 errors and 0 warnings
    const audit = runNode(AUDITOR, [appDir, "--strict", "--json"]);
    const report = JSON.parse(audit.stdout);
    assert.equal(audit.code, 0, JSON.stringify(report.findings, null, 2));
    assert.equal(report.errors, 0);
    assert.equal(report.warnings, 0);
  });

  test("audit-esco-flutter.mjs catches Flutter violations and passes on golden Dart assets (--strict)", () => {
    const badDart = path.join(tmpRoot, "bad_screen.dart");
    fs.writeFileSync(
      badDart,
      [
        "final scheme = ColorScheme.fromSeed(seedColor: Colors.blue);",
        "final c = Color(0xFF123456);",
        "const t = Text('Submit', textScaler: TextScaler.noScaling);",
        "final b1 = FilledButton(onPressed: () {}, child: Text('One'));",
        "final b2 = FilledButton(onPressed: () {}, child: Text('Two'));",
        "final ic = IconButton(icon: Icon(Icons.close), onPressed: () {});",
      ].join("\n"),
      "utf8"
    );
    const badRes = runNode(FLUTTER_AUDITOR, [badDart, "--json"]);
    const badRep = JSON.parse(badRes.stdout);
    assert.equal(badRes.code, 1);
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-FL-TOK-001"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-FL-TOK-002"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-FL-TOK-003"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-FL-A11Y-001"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-FL-A11Y-002"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-FL-PRI-001"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-FL-COPY-001"));

    const goodRes = runNode(FLUTTER_AUDITOR, [
      path.join(REPO_ROOT, "skills/esco-design-system-flutter/assets"),
      "--strict",
      "--json",
    ]);
    const goodRep = JSON.parse(goodRes.stdout);
    assert.equal(goodRes.code, 0, JSON.stringify(goodRep.findings, null, 2));
    assert.equal(goodRep.filesScanned, 6);

    // Regression: IconButton with nested Icon(...) BEFORE tooltip: must NOT false-positive
    // and multiline /* ... */ comments without leading * must be ignored
    const cleanDart = path.join(tmpRoot, "clean_icon_btn.dart");
    fs.writeFileSync(
      cleanDart,
      [
        "/*",
        "  Legacy note: Color(0xFFFF0000) and Colors.blue were removed.",
        "*/",
        "final okBtn = IconButton(",
        "  icon: const Icon(Icons.close),",
        "  tooltip: 'Close dialog',",
        "  onPressed: () {},",
        ");",
      ].join("\n"),
      "utf8"
    );
    const cleanDartRes = runNode(FLUTTER_AUDITOR, [cleanDart, "--strict", "--json"]);
    const cleanDartRep = JSON.parse(cleanDartRes.stdout);
    assert.equal(cleanDartRes.code, 0, JSON.stringify(cleanDartRep.findings, null, 2));
    assert.equal(cleanDartRep.findings.length, 0);
  });

  test("init-esco-flutter.mjs bootstraps lib/design + lib/widgets cleanly & passes strict audit", () => {
    const flDir = path.join(tmpRoot, "flutter-app");
    const run1 = runNode(FLUTTER_BOOTSTRAP, [flDir, "--all"]);
    assert.equal(run1.code, 0, run1.stderr);
    assert.ok(fs.existsSync(path.join(flDir, "lib/design/esco_tokens.dart")));
    assert.ok(fs.existsSync(path.join(flDir, "lib/design/esco_status.dart")));
    assert.ok(fs.existsSync(path.join(flDir, "lib/design/esco_theme.dart")));
    assert.ok(fs.existsSync(path.join(flDir, "lib/widgets/esco_status_pill.dart")));
    assert.ok(fs.existsSync(path.join(flDir, "lib/widgets/esco_field.dart")));
    assert.ok(fs.existsSync(path.join(flDir, "lib/widgets/esco_bottom_sheet.dart")));

    const audit = runNode(FLUTTER_AUDITOR, [flDir, "--strict", "--json"]);
    assert.equal(audit.code, 0, audit.stdout);
  });

  test("audit-esco-ios.mjs catches SwiftUI violations and passes on golden Swift assets (--strict)", () => {
    const badSwift = path.join(tmpRoot, "BadView.swift");
    fs.writeFileSync(
      badSwift,
      [
        "let c = Color(red: 0.1, green: 0.2, blue: 0.3)",
        "Text(\"Submit\").foregroundStyle(.blue).font(.system(size: 16))",
        "Button(\"One\") {}.buttonStyle(.borderedProminent)",
        "Button(\"Two\") {}.buttonStyle(.borderedProminent)",
        "EmptyView().navigationBarBackButtonHidden(true).onTapGesture {}",
        "let x = colorScheme == .dark ? 1 : 0",
      ].join("\n"),
      "utf8"
    );
    const badRes = runNode(IOS_AUDITOR, [badSwift, "--json"]);
    const badRep = JSON.parse(badRes.stdout);
    assert.equal(badRes.code, 1);
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-IOS-TOK-001"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-IOS-TOK-002"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-IOS-TOK-003"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-IOS-HIG-001"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-IOS-A11Y-001"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-IOS-A11Y-002"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-IOS-PRI-001"));
    assert.ok(badRep.findings.some((f) => f.rule === "ESCO-IOS-COPY-001"));

    const goodRes = runNode(IOS_AUDITOR, [
      path.join(REPO_ROOT, "skills/esco-design-system-ios/assets"),
      "--strict",
      "--json",
    ]);
    const goodRep = JSON.parse(goodRes.stdout);
    assert.equal(goodRes.code, 0, JSON.stringify(goodRep.findings, null, 2));
    assert.equal(goodRep.filesScanned, 6);

    // Regression: multiline /* ... */ comments without leading * must not trigger false positives
    const cleanSwift = path.join(tmpRoot, "CleanComment.swift");
    fs.writeFileSync(
      cleanSwift,
      [
        "/*",
        "  Legacy: Color(red: 1, green: 0, blue: 0) and .foregroundStyle(.blue)",
        "*/",
        "let label = Text(\"Save report\")",
      ].join("\n"),
      "utf8"
    );
    const cleanSwiftRes = runNode(IOS_AUDITOR, [cleanSwift, "--strict", "--json"]);
    assert.equal(cleanSwiftRes.code, 0, cleanSwiftRes.stdout);
  });

  test("audit-esco-ui.mjs ignores multiline block comments and JS !!(expr) boolean coercion", () => {
    const cleanTsx = path.join(tmpRoot, "CleanCommentsAndBool.tsx");
    fs.writeFileSync(
      cleanTsx,
      [
        "/*",
        "  Legacy CSS reference: background: #ff0000; bg-blue-600;",
        "*/",
        "export function Check({ a, b }: { a?: string; b?: string }) {",
        "  const ready = !!(a && b);",
        "  return <button type=\"button\" disabled={!ready}>Save schedule</button>;",
        "}",
      ].join("\n"),
      "utf8"
    );
    const res = runNode(AUDITOR, [cleanTsx, "--strict", "--json"]);
    const rep = JSON.parse(res.stdout);
    assert.equal(res.code, 0, JSON.stringify(rep.findings, null, 2));
    assert.equal(rep.findings.length, 0);
  });

  test("init-esco-ios.mjs bootstraps Swift files + 20 Colors.xcassets sets & passes strict audit", () => {
    const iosDir = path.join(tmpRoot, "ios-app");
    const run1 = runNode(IOS_BOOTSTRAP, [iosDir, "--all"]);
    assert.equal(run1.code, 0, run1.stderr);
    assert.ok(fs.existsSync(path.join(iosDir, "Design/EscoTokens.swift")));
    assert.ok(fs.existsSync(path.join(iosDir, "Design/EscoFont.swift")));
    assert.ok(fs.existsSync(path.join(iosDir, "Design/EscoStatus.swift")));
    assert.ok(fs.existsSync(path.join(iosDir, "Components/EscoStatusPill.swift")));
    assert.ok(fs.existsSync(path.join(iosDir, "Components/EscoField.swift")));
    assert.ok(fs.existsSync(path.join(iosDir, "Components/EscoButtons.swift")));
    assert.ok(fs.existsSync(path.join(iosDir, "Design/Colors.xcassets/Contents.json")));
    assert.ok(fs.existsSync(path.join(iosDir, "Design/Colors.xcassets/EscoPrimary.colorset/Contents.json")));
    assert.ok(fs.existsSync(path.join(iosDir, "Design/Colors.xcassets/StatusApprovedFg.colorset/Contents.json")));

    const audit = runNode(IOS_AUDITOR, [iosDir, "--strict", "--json"]);
    assert.equal(audit.code, 0, audit.stdout);
  });
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}

console.log(`\nResults: ${passedTests} passed, ${failedTests} failed.`);
process.exit(failedTests === 0 ? 0 : 1);

