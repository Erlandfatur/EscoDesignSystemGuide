import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";

const CATALOG_DATA = {
  web: {
    label: "Web (React / Next.js)",
    swatches: [
      { name: "Primary", token: "--primary", hex: "#00467F" },
      { name: "Primary Hover", token: "--primary-700", hex: "#003559" },
      { name: "Selected Tint", token: "--primary-50", hex: "#EBF0F7" },
      { name: "Text Primary", token: "--fg", hex: "#393939" },
      { name: "Text Secondary", token: "--fg-3", hex: "#616161" },
      { name: "Border", token: "--border", hex: "#E2E8F0" },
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
      { name: "Primary Light", token: "EscoColors.primary", hex: "#00467F" },
      { name: "Primary Dark", token: "EscoColors.primaryDark", hex: "#8FBDEC" },
      { name: "On Primary Dark", token: "EscoColors.onPrimaryDark", hex: "#08121B" },
      { name: "Surface Dark", token: "EscoColors.surfaceDark", hex: "#182028" },
      { name: "Mobile Approved", token: "EscoStatus.light.approved", hex: "#146C34" },
      { name: "Error Light", token: "EscoColors.error", hex: "#C2362F" },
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
      { name: "EscoPrimary (Light)", token: "Color.escoPrimary", hex: "#00467F" },
      { name: "EscoPrimary (Dark)", token: "Color.escoPrimary", hex: "#8FBDEC" },
      { name: "EscoOnPrimary (Dark)", token: "Color.escoOnPrimary", hex: "#08121B" },
      { name: "EscoSurface (Dark)", token: "Color.escoSurface", hex: "#182028" },
      { name: "StatusApprovedFg", token: "StatusFamily.approved", hex: "#146C34" },
      { name: "EscoError (Dark)", token: "Color.escoError", hex: "#FF9D95" },
    ],
    components: [
      { name: "EscoTokens", file: "Design/EscoTokens.swift", snippet: "Color.escoPrimary / EscoSpace.s16 / EscoSize.touch", note: "Asset catalog colors, 48pt touch, 52pt field" },
      { name: "EscoFont", file: "Design/EscoFont.swift", snippet: ".font(.escoBody) // Font.custom(..., relativeTo: .callout)", note: "Bundled Noto Sans with full Dynamic Type" },
      { name: "EscoStatus", file: "Design/EscoStatus.swift", snippet: "let family = familyOf(statusLabel)", note: "5 canonical families backed by Colors.xcassets" },
      { name: "EscoStatusPill", file: "Components/EscoStatusPill.swift", snippet: 'EscoStatusPill(label: "Confirmed")', note: "Capsule pill, accessibilityHidden dot" },
      { name: "EscoField", file: "Components/EscoField.swift", snippet: 'EscoField(label: "Serial number", prompt: "LA2-4A1", text: $serial)', note: "Label above hidden from VoiceOver (read once)" },
      { name: "EscoButtons", file: "Components/EscoButtons.swift", snippet: 'EscoPrimaryButton(title: "Submit report") { submit() }', note: "1 .borderedProminent per screen; .bordered record action" },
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
}

function applyThemeContext(ctx) {
  if (!ctx) return;
  if (ctx.theme) {
    applyDocumentTheme(ctx.theme);
    document.documentElement.dataset.theme = ctx.theme;
  }
  if (ctx.styles?.variables) {
    applyHostStyleVariables(ctx.styles.variables);
  }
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
  $("kpi-warnings").textContent = String(totals.warnings);
  $("kpi-suppressed").textContent = String(totals.suppressed);

  const badge = $("audit-status-pill");
  if (data.passed) {
    badge.className = "pill b-approved";
    badge.innerHTML = '<span class="d" aria-hidden="true"></span>Passed';
  } else {
    badge.className = "pill b-rejected";
    badge.innerHTML = '<span class="d" aria-hidden="true"></span>Violations found';
  }

  const list = $("audit-findings");
  const runErrors = (data.runs || []).filter((r) => r.errorMessage);
  if (runErrors.length > 0) {
    list.innerHTML = runErrors
      .map(
        (r) =>
          `<div class="finding-card"><div class="finding-top"><span class="pill b-rejected"><span class="d"></span>${escapeHtml(
            r.platform
          )} error</span></div><p class="finding-msg">${escapeHtml(r.errorMessage)}</p></div>`
      )
      .join("");
    return;
  }

  const findings = data.findings || [];
  if (findings.length === 0) {
    list.innerHTML =
      '<div class="sr-empty"><h4>All checks passed</h4><p>No Esco Design System violations detected in the scanned files.</p></div>';
    return;
  }

  list.innerHTML = findings
    .map((f, idx) => {
      const fam = f.severity === "ERROR" ? "rejected" : "revision";
      const fixBtn = hostCanMessage
        ? `<button type="button" class="btn btn-sm" data-fix-idx="${idx}">Ask AI to fix</button>`
        : "";
      return `
        <article class="finding-card">
          <div class="finding-top">
            <span class="pill b-${fam}"><span class="d" aria-hidden="true"></span>${escapeHtml(f.severity)}</span>
            <span class="flag">${escapeHtml(f.rule)}</span>
            <span class="finding-loc">${escapeHtml(f.file)}:${escapeHtml(f.line)}</span>
            <div class="sp"></div>
            ${fixBtn}
          </div>
          <p class="finding-msg">${escapeHtml(f.message)}</p>
          ${f.snippet ? `<pre class="finding-code">${escapeHtml(f.snippet)}</pre>` : ""}
        </article>
      `;
    })
    .join("");

  list.querySelectorAll("[data-fix-idx]").forEach((btn) => {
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
        showToast("Sent fix request to conversation");
      } catch {
        showToast("Could not send message on this surface");
      }
    });
  });
}

function renderCatalog() {
  const cat = CATALOG_DATA[activeCatalogPlatform];
  const query = ($("catalog-search").value || "").trim().toLowerCase();

  $("catalog-swatches").innerHTML = cat.swatches
    .map(
      (s) => `
      <div class="swatch-mini">
        <span class="swatch-dot" style="background:${s.hex}"></span>
        <div class="swatch-info">
          <div class="swatch-title">${escapeHtml(s.name)}</div>
          <div class="swatch-sub">${escapeHtml(s.token)} · ${escapeHtml(s.hex)}</div>
        </div>
      </div>`
    )
    .join("");

  const filtered = cat.components.filter(
    (c) =>
      !query ||
      c.name.toLowerCase().includes(query) ||
      c.file.toLowerCase().includes(query) ||
      c.note.toLowerCase().includes(query)
  );

  $("catalog-list").innerHTML =
    filtered.length === 0
      ? '<div class="sr-empty"><h4>No matching components</h4><p>Clear your search query to browse all golden primitives.</p></div>'
      : filtered
          .map(
            (c, idx) => `
          <div class="comp-row">
            <div class="comp-main">
              <div class="comp-head">
                <b>${escapeHtml(c.name)}</b>
                <span class="flag">${escapeHtml(c.file)}</span>
              </div>
              <div class="comp-note">${escapeHtml(c.note)}</div>
              <code class="comp-snippet">${escapeHtml(c.snippet)}</code>
            </div>
            <button type="button" class="btn btn-sm" data-copy-idx="${idx}">Copy</button>
          </div>`
          )
          .join("");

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

async function runAuditAction() {
  const btn = $("btn-run-audit");
  btn.disabled = true;
  btn.setAttribute("aria-busy", "true");
  try {
    const res = await app.callServerTool({
      name: "esco_run_audit",
      arguments: {
        targetDir: $("audit-target").value.trim() || undefined,
        platform: $("audit-platform").value,
        changedOnly: $("audit-changed").checked,
        strict: $("audit-strict").checked,
      },
    });
    if (res?.structuredContent) {
      renderAuditResult(res.structuredContent);
      showToast(
        res.structuredContent.passed
          ? "Audit passed with 0 blocking issues"
          : `Found ${res.structuredContent.totals.errors} error(s), ${res.structuredContent.totals.warnings} warning(s)`
      );
    }
  } catch (err) {
    showToast(`Audit failed: ${err?.message || err}`);
  } finally {
    btn.disabled = false;
    btn.removeAttribute("aria-busy");
  }
}

async function runBootstrapAction(dryRun) {
  const dryBtn = $("btn-boot-dry");
  const applyBtn = $("btn-boot-apply");
  dryBtn.disabled = true;
  applyBtn.disabled = true;
  $("boot-output").textContent = dryRun ? "Running dry-run preview…" : "Bootstrapping files…";
  try {
    const res = await app.callServerTool({
      name: "esco_bootstrap_project",
      arguments: {
        targetDir: $("boot-target").value.trim(),
        preset: $("boot-preset").value,
        dryRun,
        force: $("boot-force").checked,
      },
    });
    const sc = res?.structuredContent;
    $("boot-output").textContent = sc?.output || "No output returned.";
    showToast(dryRun ? "Dry-run preview ready" : "Bootstrap complete");
  } catch (err) {
    $("boot-output").textContent = String(err?.message || err);
  } finally {
    dryBtn.disabled = false;
    applyBtn.disabled = false;
  }
}

function formatUpstreamResult(sc) {
  if (!sc?.ok) return sc?.errorMessage || "Could not reach upstream.";
  if (sc.hasDrift) {
    return JSON.stringify(
      {
        sourceUrl: sc.sourceUrl,
        baselineDate: sc.baselineDate,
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
  }
  const baseline = sc.baselineDate ? `baseline ${sc.baselineDate}: ` : "";
  return `In sync with ${sc.sourceUrl} (${baseline}${sc.liveRoutesCount} live routes, ${sc.fsmTokenCount} FSM tokens).`;
}

async function runUpstreamSync() {
  const btn = $("btn-check-upstream");
  btn.disabled = true;
  btn.setAttribute("aria-busy", "true");
  $("sync-output").textContent = "Checking https://designsystem-pearl.vercel.app …";
  try {
    const res = await app.callServerTool({
      name: "esco_check_upstream",
      arguments: {},
    });
    const sc = res?.structuredContent;
    $("sync-output").textContent = formatUpstreamResult(sc);
    if (sc?.ok) {
      showToast(sc.hasDrift ? "Upstream drift detected" : "Design system is in sync with upstream");
    }
  } catch (err) {
    $("sync-output").textContent = String(err?.message || err);
  } finally {
    btn.disabled = false;
    btn.removeAttribute("aria-busy");
  }
}

// Register handlers BEFORE connect() so no notification is missed
app.ontoolinput = ({ arguments: args }) => {
  if (args?.targetDir) {
    $("audit-target").value = args.targetDir;
    $("boot-target").value = args.targetDir;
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
    }
    if (sc.initialTab) switchTab(sc.initialTab);
    if (Array.isArray(sc.detectedPlatforms) && sc.detectedPlatforms.length > 0) {
      $("detected-badges").innerHTML = sc.detectedPlatforms
        .map((p) => `<span class="flag">${escapeHtml(p)}</span>`)
        .join("");
    }
    renderManifestSummary(sc.manifest);
  } else if (sc.type === "audit_result") {
    switchTab("audit");
    renderAuditResult(sc);
  } else if (sc.type === "upstream_result") {
    switchTab("sync");
    $("sync-output").textContent = formatUpstreamResult(sc);
  }
};

app.onhostcontextchanged = (ctx) => applyThemeContext(ctx);

// Wire DOM events
document.querySelectorAll('#dash-tabs [role="tab"]').forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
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
$("btn-run-audit").addEventListener("click", runAuditAction);
$("btn-boot-dry").addEventListener("click", () => runBootstrapAction(true));
$("btn-boot-apply").addEventListener("click", () => runBootstrapAction(false));
$("btn-check-upstream").addEventListener("click", runUpstreamSync);

renderCatalog();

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
