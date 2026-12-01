# UI/UX ↔ Dev Functional Question Playbook

High-signal questions grouped by UI pattern. Pick **only the 3–7 questions relevant to the current feature** — never dump the entire playbook onto a developer. Always attach a **recommended default** to each question.

## Contents

1. [Tables, Lists & Registers](#1-tables-lists--registers)
2. [Forms, Create & Edit Flows](#2-forms-create--edit-flows)
3. [Detail Views & Status Workflows](#3-detail-views--status-workflows)
4. [Search, Filters & Sorting](#4-search-filters--sorting)
5. [Bulk Actions & Export](#5-bulk-actions--export)
6. [Permissions, Concurrency & Audit](#6-permissions-concurrency--audit)
7. [Effort vs. Impact Trade-Off Phrasing](#7-effort-vs-impact-trade-off-phrasing)

---

## 1. Tables, Lists & Registers

- **Scale & pagination**: *"How many rows can this register realistically reach (dozens, hundreds, or 10k+)? Default assumption: server-side pagination (20 rows/page) with `Showing X–Y of Z`."*
- **Null & long values**: *"Which columns can be `null` or exceed 40+ characters (like customer/site names)? Default: render `Not set` / `—` for nulls and single-line ellipsis with full text in tooltip or detail view."*
- **Default sort & tie-breaker**: *"What is the default sort order on initial load, and does the API support sorting on all visible columns? Default: newest record number descending."*
- **Selection persistence**: *"If a user selects rows on page 1 and moves to page 2 (or changes sort), should selection persist across pages? Default: persist selected IDs in memory across sort/page."*
- **Row destination**: *"Does every row open one primary detail view, or do rows need multiple inline actions? Default: make the record number/row the route and keep actions on the detail screen."*

## 2. Forms, Create & Edit Flows

- **Required vs optional & server validation**: *"Beyond required markers, are there cross-field or backend-only validations (e.g., duplicate serial number, date-range overlap)? Default: validate on blur/submit and map backend errors inline under the affected field."*
- **Save model & unsaved changes**: *"Should edits save explicitly via one primary Save button, or auto-save per field? Default: explicit Save with an unsaved-changes prompt on exit."*
- **Editability by status**: *"Which fields lock after a record moves to Approved/Closed/Issued? Default: disable locked fields and show a brief inline note explaining why."*
- **Dropdown/picker size**: *"How many options can each select contain? Default: native `<select>` for <=15 options; searchable picker for >15 options or entities."*
- **Partial failure / retry**: *"If the form submits both metadata and file attachments, can one succeed while the other fails? Default: keep user input intact and allow retrying only the failed part."*

## 3. Detail Views & Status Workflows

- **Valid transitions**: *"From each status, which exact next statuses are allowed, and are any transitions irreversible? Default: show only legal transitions in the status menu; irreversible actions open a confirmation dialog."*
- **Mandatory reason / audit**: *"Do actions like Reject, Cancel, or Reopen require a written reason, and what is the max character limit? Default: required textarea (max 500 chars) inside the confirmation dialog."*
- **Side effects**: *"When this status changes (e.g., cancelling a schedule), what linked records are affected? Default: state the exact side effect in the confirmation body (e.g., '3 work orders return to Pending')."*
- **Data freshness**: *"Can another user or mobile app update this record while it is open? Default: check optimistic version / conflict on save and show a calm reload prompt instead of silently overwriting."*

## 4. Search, Filters & Sorting

- **Search scope & trigger**: *"Which exact fields does search match (ID, customer, serial, PO#), and should it query on Enter/Apply or debounced typing? Default: 300ms debounced server query matching ID + customer + serial."*
- **Filter combinations & URL state**: *"Should active filters, tab, sort, and page live in URL query params so reload/back-button/shareable links preserve state? Default: yes, sync filters and page to URL."*
- **Empty vs no-match distinction**: *"Can we distinguish 'no records exist yet' from 'no records match current filters'? Default: show 'Reset filters' for zero-match and primary create CTA for truly empty."*
- **Tab counts**: *"Are status counts on tabs cheap to fetch from the API, or expensive on large tables? Default: show counts if available in one aggregate query; omit counts if it requires N extra queries."*

## 5. Bulk Actions & Export

- **Sync vs async export**: *"For exporting selected rows or 'Export all', does the backend return a file immediately (<3s) or queue a background job? Default: inline loading button for <3s; toast + notification panel if async."*
- **Max selection limit**: *"Is there a hard cap on bulk actions (e.g., max 50 or 500 records per request)? Default: enforce cap clearly in the selection bar before triggering the request."*
- **Mixed-status selection**: *"What happens if a user selects 5 rows where only 3 are eligible for the bulk action? Default: either disable ineligible rows with reason or report '3 updated, 2 skipped (already closed)'."*

## 6. Permissions, Concurrency & Audit

- **Visibility rule**: *"For actions a role cannot perform, should the button be hidden or shown disabled with an explanation? Default: hide actions the role can never perform; disable with tooltip/note only when temporarily blocked by record state."*
- **Entity / tenant scoping**: *"Does every query respect the active entity/workspace scope, and what happens when the user switches entity while viewing a detail page? Default: redirect cleanly to the register list for the new entity."*

## 7. Effort vs. Impact Trade-Off Phrasing

Good phrasing turns alignment into collaboration instead of negotiation friction:

| Instead of saying… | Ask this… |
| --- | --- |
| *"Can you build live search + fuzzy matching + column resizing?"* | *"Between instant debounced search vs Enter-to-search, is there a big backend difference? We can start with Enter-to-search if that keeps queries simple."* |
| *"How should the flow work?"* | *"I drafted Option A (inline edit) and Option B (edit dialog). Option A feels faster for operators — any data/validation headache on your side?"* |
| *"Is this possible?"* | *"To avoid over-engineering v1: is returning total counts per status tab cheap in the current query, or should we skip tab counts for now?"* |

