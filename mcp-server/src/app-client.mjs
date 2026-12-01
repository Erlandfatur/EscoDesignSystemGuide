import {
  App,
  applyDocumentTheme,
} from "@modelcontextprotocol/ext-apps";
import * as z from "zod/v4";

const ToggleAuxPaneResultSchema = z
  .object({ isError: z.boolean().optional() })
  .passthrough();

const CATALOG_DATA = {
  web: {
    label: "Web (React / Next.js)",
    swatches: [
      { name: "Primary", token: "--primary", hex: "#00467F" },
      { name: "Primary hover", token: "--primary-700", hex: "#003559" },
      { name: "Selected tint", token: "--primary-50", hex: "#EBF0F7" },
      { name: "Text primary", token: "--fg", hex: "#393939" },
      { name: "Text secondary", token: "--fg-3", hex: "#616161" },
      { name: "Hairline border", token: "--border", hex: "#E2E8F0" },
    ],
    components: [
      { name: "AppShell", file: "AppShell.tsx", snippet: 'import { AppNavbar, Sidebar, PageHeader } from "@/components/ui/AppShell";', note: "64px navbar, 240/72px navy sidebar, 56px topbar" },
      { name: "Breadcrumb", file: "Breadcrumb.tsx", snippet: 'import { Breadcrumb } from "@/components/ui/Breadcrumb";', note: "Quiet trail beside h1 with aria-current" },
      { name: "Button", file: "Button.tsx", snippet: 'import { Button, IconButton } from "@/components/ui/Button";', note: "1 filled primary per region; fixed-width loading" },
      { name: "Field", file: "Field.tsx", snippet: 'import { TextField, TextAreaField, SelectField } from "@/components/ui/Field";', note: "Label above, useId + aria-describedby, 40px height" },
      { name: "Checkbox", file: "Checkbox.tsx", snippet: 'import { Checkbox, CheckboxGroup } from "@/components/ui/Checkbox";', note: "Native checkbox + indeterminate effect" },
      { name: "StatusPill", file: "StatusPill.tsx", snippet: 'import { StatusPill, StateControl } from "@/components/ui/StatusPill";', note: "Maps words via familyOf() to 5 families" },
      { name: "Tag", file: "Tag.tsx", snippet: 'import { Flag, CountChip, ToolChip } from "@/components/ui/Tag";', note: "Read-only secondary attributes (never status)" },
      { name: "Tabs", file: "Tabs.tsx", snippet: 'import { Tabs, TabPanel } from "@/components/ui/Tabs";', note: "Roving tabindex Arrow/Home/End + counts" },
      { name: "RecordCard", file: "RecordCard.tsx", snippet: 'import { RecordCard, PanelCard } from "@/components/ui/RecordCard";', note: "Selectable record rail card (aria-current)" },
      { name: "RegisterTable", file: "RegisterTable.tsx", snippet: 'import { RegisterTable, SelectionBar, EmptyState } from "@/components/ui/RegisterTable";', note: "Fixed layout, sticky header, pinned column" },
      { name: "Pagination", file: "Pagination.tsx", snippet: 'import { Pagination } from "@/components/ui/Pagination";', note: "Rows/page, 7-page window, Go to, Showing X–Y" },
      { name: "Dialog", file: "Dialog.tsx", snippet: 'import { Dialog } from "@/components/ui/Dialog";', note: "Native <dialog> + showModal() + focus return" },
      { name: "Menu", file: "Menu.tsx", snippet: 'import { Menu, MenuItem, MenuSeparator } from "@/components/ui/Menu";', note: "Anchored keyboard menu + radio items" },
      { name: "Toast", file: "Toast.tsx", snippet: 'import { ToastProvider, useToast, InlineBanner } from "@/components/ui/Toast";', note: "Single persistent polite live region (2200ms)" },
      { name: "Skeleton", file: "Skeleton.tsx", snippet: 'import { Skeleton, SkeletonBlock } from "@/components/ui/Skeleton";', note: "Layout-preserving pulse placeholders" },
    ],
  },
  flutter: {
    label: "Flutter (Material 3)",
    swatches: [
      { name: "Primary light", token: "EscoColors.primary", hex: "#00467F" },
      { name: "Primary dark", token: "EscoColors.primaryDark", hex: "#8FBDEC" },
      { name: "On primary dark", token: "EscoColors.onPrimaryDark", hex: "#08121B" },
      { name: "Surface dark", token: "EscoColors.surfaceDark", hex: "#182028" },
      { name: "Mobile approved", token: "EscoStatus.light.approved", hex: "#146C34" },
      { name: "Error light", token: "EscoColors.error", hex: "#C2362F" },
    ],
    components: [
      { name: "EscoColors / Space / Radius", file: "lib/design/esco_tokens.dart", snippet: "import 'package:app/design/esco_tokens.dart';", note: "Light + Dark tokens, 48dp touch, 52dp field" },
      { name: "EscoStatus", file: "lib/design/esco_status.dart", snippet: "Theme.of(context).extension<EscoStatus>()!.of(familyOf(label))", note: "ThemeExtension for 5 light/dark status families" },
      { name: "escoTheme", file: "lib/design/esco_theme.dart", snippet: "theme: escoTheme(Brightness.light), darkTheme: escoTheme(Brightness.dark)", note: "Explicit ColorScheme (never fromSeed) + NotoSans" },
      { name: "EscoStatusPill", file: "lib/widgets/esco_status_pill.dart", snippet: "EscoStatusPill(label: 'Approved')", note: "Semantic pill with dot + text from EscoStatus" },
      { name: "EscoField", file: "lib/widgets/esco_field.dart", snippet: "EscoField(label: 'Serial number', required: true)", note: "MergeSemantics, label 8dp above, 52dp field" },
      { name: "showEscoPickerSheet", file: "lib/widgets/esco_bottom_sheet.dart", snippet: "await showEscoPickerSheet(context: context, title: 'Choose engineer', ...)", note: "28dp top radius, pinned SheetHeader, 4 exits" },
    ],
  },
  ios: {
    label: "iOS Native (SwiftUI)",
    swatches: [
      { name: "EscoPrimary (light)", token: "Color.escoPrimary", hex: "#00467F" },
      { name: "EscoPrimary (dark)", token: "Color.escoPrimary", hex: "#8FBDEC" },
      { name: "EscoOnPrimary (dark)", token: "Color.escoOnPrimary", hex: "#08121B" },
      { name: "EscoSurface (dark)", token: "Color.escoSurface", hex: "#182028" },
      { name: "StatusApprovedFg", token: "StatusFamily.approved", hex: "#146C34" },
      { name: "EscoError (dark)", token: "Color.escoError", hex: "#FF9D95" },
    ],
    components: [
      { name: "EscoTokens", file: "Design/EscoTokens.swift", snippet: "Color.escoPrimary / EscoSpace.s16 / EscoSize.touch", note: "Asset catalog colors, 48pt touch, 52pt field" },
      { name: "EscoFont", file: "Design/EscoFont.swift", snippet: ".font(.escoBody) // Font.custom(..., relativeTo: .callout)", note: "Bundled Noto Sans with full Dynamic Type" },
      { name: "EscoStatus", file: "Design/EscoStatus.swift", snippet: "let family = familyOf(statusLabel)", note: "5 canonical families backed by Colors.xcassets" },
      { name: "EscoStatusPill", file: "Components/EscoStatusPill.swift", snippet: 'EscoStatusPill(label: "Confirmed")', note: "Capsule pill, accessibilityHidden dot" },
      { name: "EscoField", file: "Components/EscoField.swift", snippet: 'EscoField(label: "Serial number", prompt: "LA2-4A1", text: $serial)', note: "Label above hidden from VoiceOver (read once)" },
      { name: "EscoButtons", file: "Components/EscoButtons.swift", snippet: 'EscoPrimaryButton(title: "Save report") { save() }', note: "1 .borderedProminent per screen; .bordered record action" },
    ],
  },
};

const app = new App({ name: "Esco Design System", version: "1.7.0" }, {});

let hostCanMessage = false;
let activeTab = "audit";
let activeCatalogPlatform = "web";
let lastAuditData = null;

function $(id) {
  return document.getElementById(id);
}

function showToast(msg) {
  const host = $("toast-region");
  host.innerHTML = "";
  const div = document.createElement("div");
  div.className = "esco-toast";
  div.textContent = msg;
  host.appendChild(div);
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    host.innerHTML = "";
  }, 2200);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function setButtonLoading(btn, isLoading) {
  if (!btn) return;
  btn.disabled = isLoading;
  if (isLoading) {
    btn.setAttribute("aria-busy", "true");
  } else {
    btn.removeAttribute("aria-busy");
  }
  const content = btn.querySelector(".btn-content");
  const label = btn.querySelector(".btn-label");
  if (!content || !label) return;
  label.classList.toggle("btn-label-hidden", isLoading);
  const existing = content.querySelector(".btn-spinner");
  if (isLoading && !existing) {
    const sp = document.createElement("span");
    sp.className = "btn-spinner";
    sp.setAttribute("aria-hidden", "true");
    content.appendChild(sp);
  } else if (!isLoading && existing) {
    existing.remove();
  }
}

function updateWorkspaceLabel(dirPath) {
  const el = $("workspace-label");
  if (!dirPath) {
    el.textContent = "Current workspace";
    el.title = "";
    return;
  }
  const parts = String(dirPath).replace(/[\\/]+$/, "").split(/[\\/]/);
  const shortName = parts.slice(-2).join("/") || dirPath;
  el.textContent = shortName;
  el.title = dirPath;
}

function switchTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll('#dash-tabs [role="tab"]').forEach((btn) => {
    const on = btn.dataset.tab === tabName;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-selected", String(on));
    btn.tabIndex = on ? 0 : -1;
  });
  document.querySelectorAll("[data-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tabName;
  });
  document.querySelectorAll("[data-cta]").forEach((btn) => {
    btn.hidden = btn.dataset.cta !== tabName;
  });
}

function applyThemeContext(ctx) {
  if (!ctx?.theme) return;
  // Sync light/dark mode to official Esco tokens without mixing host IDE colors
  applyDocumentTheme(ctx.theme);
  document.documentElement.dataset.theme = ctx.theme;
}

function renderManifestSummary(manifest) {
  if (!manifest) return;
  $("sync-snapshot-date").textContent = manifest.snapshotDate || "—";
  $("sync-live-count").textContent = String(manifest.liveRoutesCount ?? 0);
  $("sync-token-count").textContent = String(manifest.fsmTokenCount ?? 0);
  $("sync-soon-count").textContent = String(manifest.comingSoonCount ?? 0);
}

function renderAuditResult(data) {
  lastAuditData = data;
  if (!data) return;

  const totals = data.totals || { filesScanned: 0, errors: 0, warnings: 0, suppressed: 0 };
  $("kpi-files").textContent = String(totals.filesScanned);
  $("kpi-errors").textContent = String(totals.errors);
  $("kpi-errors").className = totals.errors > 0 ? "val-error" : "";
  $("kpi-warnings").textContent = String(totals.warnings);
  $("kpi-warnings").className = totals.warnings > 0 ? "val-warn" : "";
  $("kpi-suppressed").textContent = String(totals.suppressed);

  if (Array.isArray(data.platforms) && data.platforms.length > 0) {
    $("detected-badges").innerHTML = data.platforms
      .map((p) => `<span class="flag">${escapeHtml(p)}</span>`)
      .join("");
  }

  const host = $("audit-findings");
  const badge = $("audit-status-pill");
  const tabCount = $("tab-audit-count");
  const runErrors = (data.runs || []).filter((r) => r.errorMessage);

  if (runErrors.length > 0) {
    tabCount.hidden = true;
    badge.className = "pill b-rejected";
    badge.innerHTML = '<span class="d" aria-hidden="true"></span>Audit failed';
    host.innerHTML = runErrors
      .map(
        (r) => `
        <div class="banner banner-error" role="alert">
          <svg class="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 8v4"></path>
            <path d="M12 16h.01"></path>
          </svg>
          <div><strong>${escapeHtml(r.platform)} auditor failed:</strong> ${escapeHtml(r.errorMessage)}</div>
        </div>`
      )
      .join("");
    return;
  }

  const issueCount = totals.errors + totals.warnings;
  tabCount.textContent = String(issueCount);
  tabCount.hidden = false;

  if (totals.filesScanned === 0) {
    badge.className = "pill b-pending";
    badge.innerHTML = '<span class="d" aria-hidden="true"></span>No files scanned';
    const scopeHint = data.changedOnly
      ? "No modified or untracked files matched this platform in Git."
      : `No matching ${(data.platforms || ["target"]).join("/")} files were found at this path.`;
    host.innerHTML = `
      <div class="banner">
        <svg class="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 16v-4"></path>
          <path d="M12 8h.01"></path>
        </svg>
        <span>${escapeHtml(scopeHint)} Check the target path, platform auditor, or Git changed-files filter.</span>
      </div>`;
    return;
  }

  if (data.passed && issueCount === 0) {
    badge.className = "pill b-approved";
    badge.innerHTML = '<span class="d" aria-hidden="true"></span>Passed';
  } else if (data.passed) {
    badge.className = "pill b-revision";
    badge.innerHTML = '<span class="d" aria-hidden="true"></span>Passed with warnings';
  } else {
    badge.className = "pill b-rejected";
    badge.innerHTML = '<span class="d" aria-hidden="true"></span>Violations found';
  }

  const findings = data.findings || [];
  if (findings.length === 0) {
    host.innerHTML = `
      <div class="banner banner-success">
        <svg class="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <span>All checks passed across ${escapeHtml(totals.filesScanned)} file(s) with 0 errors and 0 warnings.</span>
      </div>`;
    return;
  }

  const truncationBanner = data.truncated
    ? `<div class="banner banner-warn" style="margin-bottom: var(--sp-3)">
        <svg class="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
          <path d="M12 9v4"></path>
          <path d="M12 17h.01"></path>
        </svg>
        <span>Showing first ${escapeHtml(findings.length)} of ${escapeHtml(data.totalFindings || findings.length)} findings. Narrow the target path or enable Git changed files only to inspect the rest.</span>
      </div>`
    : "";

  const actionHeader = hostCanMessage ? '<th class="col-action">Action</th>' : "";
  const rows = findings
    .map((f, idx) => {
      const fam = f.severity === "ERROR" ? "rejected" : "revision";
      const label = f.severity === "ERROR" ? "Error" : "Warning";
      const actionCell = hostCanMessage
        ? `<td class="col-action"><button type="button" class="btn btn-sm" data-fix-idx="${idx}">Ask AI</button></td>`
        : "";
      const locText = `${escapeHtml(f.file)}:${escapeHtml(f.line)}`;
      const locHtml = f.fileUri
        ? `<button type="button" class="cell-loc-link" data-open-idx="${idx}" title="Open ${escapeHtml(f.file)} in editor">${locText}</button>`
        : `<span class="cell-loc">${locText}</span>`;
      return `
        <tr>
          <td class="col-status">
            <span class="pill b-${fam}"><span class="d" aria-hidden="true"></span>${label}</span>
          </td>
          <td class="col-rule">
            <span class="flag">${escapeHtml(f.rule)}</span>
          </td>
          <td>
            <div class="cell-msg">${escapeHtml(f.message)}</div>
            ${locHtml}
            ${f.snippet ? `<code class="cell-snippet">${escapeHtml(f.snippet)}</code>` : ""}
          </td>
          ${actionCell}
        </tr>`;
    })
    .join("");

  host.innerHTML = `
    ${truncationBanner}
    <div class="sr-table-scroll">
      <table class="sr-table">
        <thead>
          <tr>
            <th class="col-status">Severity</th>
            <th class="col-rule">Rule</th>
            <th>Finding</th>
            ${actionHeader}
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;

  host.querySelectorAll("[data-open-idx]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const f = findings[Number(btn.dataset.openIdx)];
      if (!f?.fileUri) return;
      try {
        const res = await app.request(
          {
            method: "com.google.antigravity/toggle-aux-pane",
            params: { tabType: "fileView", uri: f.fileUri },
          },
          ToggleAuxPaneResultSchema
        );
        if (!res?.isError) {
          showToast(`Opened ${f.file}`);
          return;
        }
      } catch {
        // Host does not support toggle-aux-pane (e.g. global view or non-Antigravity client)
      }
      try {
        await navigator.clipboard.writeText(`${f.file}:${f.line}`);
        showToast("Copied file location");
      } catch {
        showToast(`${f.file}:${f.line}`);
      }
    });
  });

  host.querySelectorAll("[data-fix-idx]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const f = findings[Number(btn.dataset.fixIdx)];
      if (!f || !hostCanMessage) return;
      try {
        await app.sendMessage({
          role: "user",
          content: [
            {
              type: "text",
              text: `Fix Esco Design System ${f.severity} ${f.rule} in ${f.file}:${f.line} — ${f.message}\nSnippet: ${f.snippet}`,
            },
          ],
        });
        showToast("Fix request sent");
      } catch {
        showToast("Could not send message from this view");
      }
    });
  });
}

function renderCatalog() {
  const cat = CATALOG_DATA[activeCatalogPlatform];
  const query = ($("catalog-search").value || "").trim().toLowerCase();

  $("catalog-swatches").innerHTML = cat.swatches
    .map(
      (s, idx) => `
      <button type="button" class="swatch-btn" data-swatch-idx="${idx}" title="Copy ${escapeHtml(s.token)}">
        <span class="swatch-dot" style="background:${s.hex}" aria-hidden="true"></span>
        <span class="swatch-info">
          <div class="swatch-title">${escapeHtml(s.name)}</div>
          <div class="swatch-sub">${escapeHtml(s.token)} · ${escapeHtml(s.hex)}</div>
        </span>
      </button>`
    )
    .join("");

  $("catalog-swatches")
    .querySelectorAll("[data-swatch-idx]")
    .forEach((btn) => {
      btn.addEventListener("click", async () => {
        const s = cat.swatches[Number(btn.dataset.swatchIdx)];
        try {
          await navigator.clipboard.writeText(s.token);
          showToast(`Copied ${s.token}`);
        } catch {
          showToast(`${s.token}: ${s.hex}`);
        }
      });
    });

  const filtered = cat.components.filter(
    (c) =>
      !query ||
      c.name.toLowerCase().includes(query) ||
      c.file.toLowerCase().includes(query) ||
      c.note.toLowerCase().includes(query)
  );

  $("catalog-count-label").textContent = `${filtered.length} of ${cat.components.length} primitives (${cat.label})`;

  if (filtered.length === 0) {
    $("catalog-list").innerHTML =
      '<div class="sr-empty"><h4>No matching primitives</h4><p>Clear your search query to browse all golden primitives for this platform.</p></div>';
    return;
  }

  const rows = filtered
    .map(
      (c, idx) => `
      <tr>
        <td style="width: 210px">
          <div class="cell-primary">${escapeHtml(c.name)}</div>
          <span class="cell-loc">${escapeHtml(c.file)}</span>
        </td>
        <td>
          <div class="cell-msg">${escapeHtml(c.note)}</div>
          <code class="cell-snippet">${escapeHtml(c.snippet)}</code>
        </td>
        <td class="col-action">
          <button type="button" class="btn btn-sm" data-copy-idx="${idx}">Copy import</button>
        </td>
      </tr>`
    )
    .join("");

  $("catalog-list").innerHTML = `
    <div class="sr-table-scroll">
      <table class="sr-table">
        <thead>
          <tr>
            <th>Primitive</th>
            <th>Usage and import</th>
            <th class="col-action">Action</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;

  $("catalog-list")
    .querySelectorAll("[data-copy-idx]")
    .forEach((btn) => {
      btn.addEventListener("click", async () => {
        const item = filtered[Number(btn.dataset.copyIdx)];
        try {
          await navigator.clipboard.writeText(item.snippet);
          showToast(`Copied ${item.name} import`);
        } catch {
          showToast(item.snippet);
        }
      });
    });
}

function renderUpstreamResult(sc) {
  const banner = $("sync-banner");
  const textEl = $("sync-status-text");
  const driftOut = $("sync-drift-out");

  if (!sc?.ok) {
    banner.className = "banner banner-error";
    textEl.textContent = sc?.errorMessage || "Could not reach designsystem-pearl.vercel.app.";
    driftOut.hidden = true;
    return;
  }

  if (sc.liveRoutesCount !== undefined) {
    $("sync-live-count").textContent = String(sc.liveRoutesCount);
  }
  if (sc.fsmTokenCount !== undefined) {
    $("sync-token-count").textContent = String(sc.fsmTokenCount);
  }
  if (sc.comingSoonCount !== undefined) {
    $("sync-soon-count").textContent = String(sc.comingSoonCount);
  }
  if (sc.baselineDate) {
    $("sync-snapshot-date").textContent = sc.baselineDate;
  }

  if (sc.hasDrift) {
    banner.className = "banner banner-warn";
    textEl.textContent = `Upstream drift detected against ${sc.sourceUrl} (baseline ${sc.baselineDate}). Review changed routes and tokens below.`;
    driftOut.textContent = JSON.stringify(
      {
        graduatedFromComingSoon: sc.graduatedFromComingSoon || [],
        newlyLive: sc.newlyLive || [],
        removedLive: sc.removedLive || [],
        newComingSoon: sc.newComingSoon || [],
        addedTokens: sc.addedTokens || [],
        removedTokens: sc.removedTokens || [],
        changedTokens: sc.changedTokens || [],
      },
      null,
      2
    );
    driftOut.hidden = false;
  } else {
    banner.className = "banner banner-success";
    const baseline = sc.baselineDate ? `baseline ${sc.baselineDate}: ` : "";
    textEl.textContent = `In sync with ${sc.sourceUrl} (${baseline}${sc.liveRoutesCount} live routes, ${sc.fsmTokenCount} FSM tokens).`;
    driftOut.hidden = true;
  }
}

async function runAuditAction() {
  const btn = $("btn-run-audit");
  setButtonLoading(btn, true);
  try {
    const targetDir = $("audit-target").value.trim() || undefined;
    if (targetDir) updateWorkspaceLabel(targetDir);
    const res = await app.callServerTool({
      name: "esco_run_audit",
      arguments: {
        targetDir,
        platform: $("audit-platform").value,
        changedOnly: $("audit-changed").checked,
        strict: $("audit-strict").checked,
      },
    });
    if (res?.structuredContent) {
      const sc = res.structuredContent;
      renderAuditResult(sc);
      const hasRunErr = (sc.runs || []).some((r) => r.errorMessage);
      if (hasRunErr) {
        showToast("Audit failed — check target path");
      } else if ((sc.totals?.filesScanned || 0) === 0) {
        showToast("No matching files scanned");
      } else {
        showToast(
          sc.passed
            ? "Audit passed with 0 errors"
            : `Found ${sc.totals.errors} error(s), ${sc.totals.warnings} warning(s)`
        );
      }
    }
  } catch (err) {
    showToast(`Audit failed: ${err?.message || err}`);
  } finally {
    setButtonLoading(btn, false);
  }
}

function validateBootTarget() {
  const input = $("boot-target");
  const val = input.value.trim();
  if (!val) {
    input.setAttribute("aria-invalid", "true");
    input.focus();
    showToast("Enter a target project directory first");
    return null;
  }
  input.removeAttribute("aria-invalid");
  return val;
}

async function runBootstrapAction(dryRun) {
  const targetDir = validateBootTarget();
  if (!targetDir) return;
  const dryBtn = $("btn-boot-dry");
  const applyBtn = $("btn-boot-apply");
  setButtonLoading(dryRun ? dryBtn : applyBtn, true);
  dryBtn.disabled = true;
  applyBtn.disabled = true;
  $("boot-output-title").textContent = dryRun ? "Preview output" : "Bootstrap result";
  $("boot-output-meta").textContent = dryRun
    ? "Dry run does not modify files."
    : "Files written to target directory.";
  $("boot-output").textContent = dryRun ? "Generating dry-run preview…" : "Writing starter files…";
  try {
    const res = await app.callServerTool({
      name: "esco_bootstrap_project",
      arguments: {
        targetDir,
        preset: $("boot-preset").value,
        dryRun,
        force: $("boot-force").checked,
      },
    });
    const sc = res?.structuredContent;
    $("boot-output").textContent = sc?.output || "No output returned.";
    showToast(sc?.ok === false ? "Bootstrap blocked" : dryRun ? "Preview ready" : "Starter files written");
  } catch (err) {
    $("boot-output").textContent = String(err?.message || err);
  } finally {
    setButtonLoading(dryBtn, false);
    setButtonLoading(applyBtn, false);
  }
}

function openBootstrapConfirmDialog() {
  const targetDir = validateBootTarget();
  if (!targetDir) return;
  const dialog = $("boot-confirm-dialog");
  const presetSelect = $("boot-preset");
  const presetLabel = presetSelect.options[presetSelect.selectedIndex]?.text || presetSelect.value;
  const force = $("boot-force").checked;

  $("boot-confirm-preset").textContent = presetLabel;
  $("boot-confirm-dir").textContent = targetDir;
  $("boot-confirm-force-warn").hidden = !force;
  $("boot-dialog-header").classList.toggle("state-danger", force);

  const confirmBtn = $("boot-dialog-confirm");
  confirmBtn.className = force ? "btn btn-solid-danger btn-md" : "btn btn-primary btn-md";
  confirmBtn.textContent = force ? "Overwrite and write files" : "Write files";

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    runBootstrapAction(false);
  }
}

async function runUpstreamSync() {
  const btn = $("btn-check-upstream");
  setButtonLoading(btn, true);
  $("sync-banner").className = "banner";
  $("sync-status-text").textContent = "Checking designsystem-pearl.vercel.app…";
  $("sync-drift-out").hidden = true;
  try {
    const res = await app.callServerTool({
      name: "esco_check_upstream",
      arguments: {},
    });
    const sc = res?.structuredContent;
    renderUpstreamResult(sc);
    if (sc?.ok) {
      showToast(sc.hasDrift ? "Upstream drift detected" : "Design system is in sync");
    }
  } catch (err) {
    renderUpstreamResult({ ok: false, errorMessage: String(err?.message || err) });
  } finally {
    setButtonLoading(btn, false);
  }
}

// Register handlers BEFORE connect() so no notification is missed
app.ontoolinput = ({ arguments: args }) => {
  if (args?.targetDir) {
    $("audit-target").value = args.targetDir;
    $("boot-target").value = args.targetDir;
    updateWorkspaceLabel(args.targetDir);
  }
  if (args?.initialTab) {
    switchTab(args.initialTab);
  }
};

app.ontoolresult = (result) => {
  const sc = result?.structuredContent;
  if (!sc) return;
  if (sc.type === "dashboard_init") {
    if (sc.targetDir) {
      $("audit-target").value = sc.targetDir;
      $("boot-target").value = sc.targetDir;
      updateWorkspaceLabel(sc.targetDir);
    }
    if (sc.initialTab) switchTab(sc.initialTab);
    if (Array.isArray(sc.detectedPlatforms) && sc.detectedPlatforms.length > 0) {
      $("detected-badges").innerHTML = sc.detectedPlatforms
        .map((p) => `<span class="flag">${escapeHtml(p)}</span>`)
        .join("");
    } else {
      $("detected-badges").innerHTML = "";
    }
    renderManifestSummary(sc.manifest);
  } else if (sc.type === "audit_result") {
    switchTab("audit");
    renderAuditResult(sc);
  } else if (sc.type === "upstream_result") {
    switchTab("sync");
    renderUpstreamResult(sc);
  }
};

app.onhostcontextchanged = (ctx) => applyThemeContext(ctx);

// Wire tab bar clicks + roving keyboard navigation (ArrowLeft, ArrowRight, Home, End)
const tabButtons = Array.from(document.querySelectorAll('#dash-tabs [role="tab"]'));
tabButtons.forEach((btn, idx) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  btn.addEventListener("keydown", (e) => {
    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabButtons.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabButtons.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const target = tabButtons[nextIdx];
      switchTab(target.dataset.tab);
      target.focus();
    }
  });
});

document.querySelectorAll("#cat-platform-switch button").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCatalogPlatform = btn.dataset.cat;
    document.querySelectorAll("#cat-platform-switch button").forEach((other) => {
      const on = other === btn;
      other.classList.toggle("on", on);
      other.setAttribute("aria-pressed", String(on));
    });
    renderCatalog();
  });
});

$("catalog-search").addEventListener("input", renderCatalog);
$("boot-target").addEventListener("input", () => $("boot-target").removeAttribute("aria-invalid"));
$("btn-run-audit").addEventListener("click", runAuditAction);
$("btn-boot-dry").addEventListener("click", () => runBootstrapAction(true));
$("btn-boot-apply").addEventListener("click", openBootstrapConfirmDialog);
$("btn-check-upstream").addEventListener("click", runUpstreamSync);

// Native <dialog> wiring with focus return
const confirmDialog = $("boot-confirm-dialog");
$("boot-dialog-close").addEventListener("click", () => confirmDialog.close());
$("boot-dialog-cancel").addEventListener("click", () => confirmDialog.close());
$("boot-dialog-confirm").addEventListener("click", () => {
  confirmDialog.close();
  runBootstrapAction(false);
});
confirmDialog.addEventListener("close", () => {
  $("btn-boot-apply")?.focus();
});

renderCatalog();
switchTab(activeTab);

// Connect handshake
(async function init() {
  await app.connect();
  const ctx = app.getHostContext();
  const caps = app.getHostCapabilities();
  hostCanMessage = Boolean(caps?.message);
  applyThemeContext(ctx);

  if (lastAuditData) {
    renderAuditResult(lastAuditData);
  }
})();
