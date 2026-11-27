# Esco Data Display Components (Web)

Source: [Esco Design System — Components](https://designsystem-pearl.vercel.app/components). All tokens map to `assets/tokens.css` (and `assets/tailwind-v4-theme.css` / `assets/tailwind-v3-preset.ts` when using Tailwind).

## Contents

- [Table](#table) — A register of records you scan, sort, select, and export. Service Report is the reference for every table.
- [Card](#card) — Holds one record that people select, drag, or repeat in a list. The whole card is the route when there is one destination.
- [Status pill](#status-pill) — Shows where a record stands in one of five families. Three shapes: pill, flag, and state control.
- [Tag](#tag) — Labels a record with a secondary fact, like Warranty or a service count. Quiet, read-only, and never the status.

---

## Table

> A register of records you scan, sort, select, and export. Service Report is the reference for every table.

### Usage & Rules

#### Overview

A table is a register: many records of one kind, read down a column and compared across a row. Service Report is the reference. Every new operational table copies its anatomy, its toolbar, its selection bar, and its pager.
Service report register Sort any column, pick rows, and the selection bar appears under the table. Scroll sideways: Schedule Status stays pinned.

```
<div class="sr-table-scroll" role="region" aria-label="Service reports" tabindex="0">
  <table class="sr-table" aria-label="Service reports" style="min-width:/* column widths + 64 */">
    <colgroup><col style="width:64px"><col style="width:168px"> … <col style="width:168px"></colgroup>
    <thead><tr>
      <th scope="col" class="sr-tick"><label class="sr-ck">
        <input type="checkbox" aria-label="Select every report on this page"></label></th>
      <th scope="col" class="sortable on" aria-sort="descending" title="Sort by Service Report No">
        <span class="th-in"><span class="th-t">Service Report No</span>
        <span class="sar"><!-- ic('down', 12) --></span></span></th>
      …
      <th scope="col" class="sortable ctr pin" aria-sort="none">…Schedule Status…</th>
    </tr></thead>
    <tbody>
      <tr class="picked">
        <td class="sr-tick"><label class="sr-ck">
          <input type="checkbox" checked aria-label="Select ZWSE-26-0415"></label></td>
        <td><span class="sr-no">ZWSE-26-0415</span></td>
        <td><span class="sr-1line" title="HOBERT TESTING QUICK ADD ACCOUNT">HOBERT TESTING QUICK ADD ACCOUNT</span></td>
        <td class="ctr"><span class="sr-frac">1/1</span></td>
        <td class="ctr"><span class="sr-tick yes" role="img" aria-label="Yes">…</span></td>
        …
        <td class="ctr pin">
          <button type="button" class="statectl b-open"><span class="d"></span>Open<!-- ic('down', 14) --></button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

#### When to use

- Do. Use a table when people scan many records of the same kind and compare values in columns.
- Do. Put one principal value in each cell. A register is read down a column.
- Do. Make the row, or its record number, the route to the record. Put record actions on the detail screen.
- Do. Let the table scroll sideways when columns don’t fit.
- Don’t. Stack unrelated subtext under a value, or shrink the font to fit more columns.
- Don’t. Put a kebab menu or an eye button on every row when the row has one destination.
- Don’t. Use a table for a handful of records that each need several actions. Use cards.

#### Anatomy

| Part | Rule |
| --- | --- |
| Toolbar | Search, then dataset actions, table settings, refresh, overflow. The Register/Split switch closes the row |
| Header row | Sticky, sentence-case labels, 48px as shipped. Every sortable column shows a sort icon |
| Selection column | 64px track outside the data columns, a 40px hit box around an 18px checkbox |
| Cells | One line, 52px rows as shipped, ellipsis when bounded |
| Pinned column | The one column the register exists to report, sticky on the right edge (`.pin`) |
| Selection bar | Under the table, above the pager. Only while rows are selected |
| Pager | Rows per page, page numbers, previous and next, Go to, then `Showing X–Y of Z` |

#### Variants

Toolbar Dataset actions, table settings, refresh, then overflow. Overflow holds only row height and the column filter row.

```
<div class="sr-tools">
  <div class="fsm-search">
    <button class="fsm-search-trigger" aria-expanded="false">
      <!-- ic('search') --> <span>Search service reports…</span>
    </button>
  </div>
  <!-- dataset action -->
  <button type="button" class="btn btn-sm export-btn"><!-- ic('download', 14) -->Export all</button>
  <!-- table settings, refresh, overflow -->
  <button class="icon-btn" aria-label="Table settings" title="Table settings — columns, sort and page size"><!-- ic('gear', 16) --></button>
  <button class="icon-btn" aria-label="Refresh table data" title="Refresh table data"><!-- ic('refresh', 16) --></button>
  <button class="icon-btn" aria-label="More table options" title="More table options"><!-- ic('more', 16) --></button>
  <!-- shape -->
  <div class="viewsw" role="group" aria-label="View">
    <button class="on" aria-pressed="true" aria-label="Register view" title="Register — every column"><!-- ic('table', 16) --></button>
    <button aria-pressed="false" aria-label="Split view" title="Split — list beside the report"><!-- ic('panel', 16) --></button>
  </div>
</div>
```

With selection Two rows picked. The count is inside each action label.

```
<!-- under the table, above the pager; only while rows are picked -->
<div class="sr-bulk" role="region" aria-label="Selected reports">
  <span class="sr-bulk-n"><!-- ic('checkmini', 14) --><b>2</b> reports selected</span>
  <div class="sp"></div>
  <button class="btn btn-sm"><!-- ic('mail', 14) -->Email</button>
  <button class="btn btn-sm export-btn"><!-- ic('download', 14) -->Export selected (2)</button>
  <button class="btn btn-sm btn-primary"><!-- ic('download', 14) -->Download 2 reports</button>
  <button class="sr-bulk-x" aria-label="Clear the selection"><!-- ic('x', 14) --></button>
</div>
```

Empty Say what happened and what to do next.

```
<tr><td colspan="9">
  <div class="sr-empty">
    <div class="ico"><!-- ic('report', 26) --></div>
    <h4>No service report matches this filter</h4>
    <p>Clear the search or pick a different saved view. …</p>
  </div>
</td></tr>
```

| Cell | Markup | Use |
| --- | --- | --- |
| Record number | `.sr-no` | Monospace, never wraps |
| Bounded text | `.sr-1line` | Ellipsis, full value in `title` and on the detail screen |
| Ratio | `.sr-frac`, `.short` | 1/1 stays neutral; a short count turns amber |
| Yes or no | `span.sr-tick.yes` | A tick or a cross with an accessible name. Never a disabled checkbox |
| No value | `.sr-null`, `.sr-na` | Null means nothing entered; N/A means the question does not apply |
| Status you can change | `.statectl` | The one interactive cell. Pinned right |

#### Behavior and states

- Sorting: select a header to sort by it; select it again to reverse. Report number and dates start descending.
- Hover fills the row with `--row-hover`. A picked row uses `--primary-50`.
- The header checkbox acts on the current page only. It shows a dash when some rows on the page are picked.
- Selection survives sorting, filtering, and paging. Clearing it hides the selection bar.
- Export has two entry points with fixed meanings. Toolbar `Export all` and bar `Export selected (n)` open the same export dialog, preset to the full result or the selected rows. The dialog sets records, applied filters, columns and their order, and the file format (CSV or Excel).
- Registers whose checkboxes exist only for export reach them from the dialog. Cancel or export clears selection.
- Empty: the table keeps its header and explains what to change.
- Loading: keep the table’s dimensions and its accessible name.
- Below 900px the table scrolls sideways; type never shrinks. Below 780px the toolbar may move optional controls into overflow. Below 600px the pager hides Go to first and scrolls.

#### Related
Card
Card for records that need several actions each; Status pill for the status cell; Button for the toolbar and selection bar actions.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider Full register. If the columns are wider than the screen, the table scrolls sideways and Schedule Status stays pinned on the right.
- Small laptop 900 – 1179 px Same as desktop. More columns sit off-screen, so sideways scrolling is more common. Type never shrinks.
- Tablet 640 – 899 px The table scrolls sideways. Below 780 px the toolbar may move optional controls into the overflow menu.
- Phone (web) Below 640 px The table still scrolls sideways at full type size. Below 600 px the pager hides Go to and scrolls. Controls are 44 px.

#### Color

| Element | Token |
| --- | --- |
| Header background | `--muted` |
| Header label | `--fg-2` as shipped (contract: `--fg`) |
| Header rule | `--border` |
| Cell text | `--fg-2` |
| Row separator | `--border-2` |
| Row hover | `--row-hover` |
| Picked row | `--primary-50` |
| Sort icon, rest | `--icon-quiet` |
| Sort icon and label, hover or sorted | `--primary` |
| Record number | `--navy-active` |
| Null, N/A | `--fg-4`, italic |
| Checkbox border, rest | `--border-input` |
| Checkbox, checked | `--primary` |
| Selection bar | `--primary-50`, top border `--primary-100` |
| Selection count | `--primary-700`, number `--primary` |

#### Specifications

| Property | Value |
| --- | --- |
| Layout | `table-layout: fixed`, widths from the column registry |
| Header height | 48 as shipped (contract: 56). Sticky |
| Header label | 12 · 600 as shipped (contract: 12.5). Sentence case |
| Cell text | 13 as shipped (contract: 13.5) |
| Cell padding | 12 vertical, 16 horizontal as shipped (contract: 13 vertical). First column 24 left |
| Row height | 52 minimum as shipped. 64 in a register with the 40 px checkbox box |
| Sort icon | 12 |
| Selection column | 64 track, 40 hit box, 18 checkbox, 4 radius |
| Toolbar row | 54 minimum, controls `--h-md` 36, gap 8 |
| Selection bar | 52 minimum, 32 buttons |
| Pager controls | 40 minimum height, page numbers 40 minimum width |
| Pinned column | Sticky right, 1px left border, soft left shadow |

Two sets of numbers exist. The design system and the shared register rule in the product stylesheet say 56px header, 12.5px labels, 13.5px cells with 13px padding; Test Report, Breakdown Log and Survey draw those. Service Report’s own stylesheet loads after and draws 48px, 12px and 13px with 12px padding. The measured values above are what Service Report ships.

### Web Implementation (HTML & React)

**HTML**

```
<div class="sr-tools">
  <div class="fsm-search">
    <button class="fsm-search-trigger" aria-expanded="false">
      <!-- ic('search') --> <span>Search service reports…</span>
    </button>
  </div>
  <!-- dataset action -->
  <button type="button" class="btn btn-sm export-btn"><!-- ic('download', 14) -->Export all</button>
  <!-- table settings, refresh, overflow -->
  <button class="icon-btn" aria-label="Table settings" title="Table settings — columns, sort and page size"><!-- ic('gear', 16) --></button>
  <button class="icon-btn" aria-label="Refresh table data" title="Refresh table data"><!-- ic('refresh', 16) --></button>
  <button class="icon-btn" aria-label="More table options" title="More table options"><!-- ic('more', 16) --></button>
  <!-- shape -->
  <div class="viewsw" role="group" aria-label="View">
    <button class="on" aria-pressed="true" aria-label="Register view" title="Register — every column"><!-- ic('table', 16) --></button>
    <button aria-pressed="false" aria-label="Split view" title="Split — list beside the report"><!-- ic('panel', 16) --></button>
  </div>
</div>

<div class="sr-table-scroll" role="region" aria-label="Service reports" tabindex="0">
  <table class="sr-table" aria-label="Service reports" style="min-width:/* column widths + 64 */">
    <colgroup><col style="width:64px"><col style="width:168px"> … <col style="width:168px"></colgroup>
    <thead><tr>
      <th scope="col" class="sr-tick"><label class="sr-ck">
        <input type="checkbox" aria-label="Select every report on this page"></label></th>
      <th scope="col" class="sortable on" aria-sort="descending" title="Sort by Service Report No">
        <span class="th-in"><span class="th-t">Service Report No</span>
        <span class="sar"><!-- ic('down', 12) --></span></span></th>
      …
      <th scope="col" class="sortable ctr pin" aria-sort="none">…Schedule Status…</th>
    </tr></thead>
    <tbody>
      <tr class="picked">
        <td class="sr-tick"><label class="sr-ck">
          <input type="checkbox" checked aria-label="Select ZWSE-26-0415"></label></td>
        <td><span class="sr-no">ZWSE-26-0415</span></td>
        <td><span class="sr-1line" title="HOBERT TESTING QUICK ADD ACCOUNT">HOBERT TESTING QUICK ADD ACCOUNT</span></td>
        <td class="ctr"><span class="sr-frac">1/1</span></td>
        <td class="ctr"><span class="sr-tick yes" role="img" aria-label="Yes">…</span></td>
        …
        <td class="ctr pin">
          <button type="button" class="statectl b-open"><span class="d"></span>Open<!-- ic('down', 14) --></button>
        </td>
      </tr>
    </tbody>
  </table>
</div>

<!-- under the table, above the pager; only while rows are picked -->
<div class="sr-bulk" role="region" aria-label="Selected reports">
  <span class="sr-bulk-n"><!-- ic('checkmini', 14) --><b>2</b> reports selected</span>
  <div class="sp"></div>
  <button class="btn btn-sm"><!-- ic('mail', 14) -->Email</button>
  <button class="btn btn-sm export-btn"><!-- ic('download', 14) -->Export selected (2)</button>
  <button class="btn btn-sm btn-primary"><!-- ic('download', 14) -->Download 2 reports</button>
  <button class="sr-bulk-x" aria-label="Clear the selection"><!-- ic('x', 14) --></button>
</div>
```

**React (TSX)**

```
import { RegisterTable } from "@/components/ui/RegisterTable";

<RegisterTable
  label="Service reports"
  columns={columns}            // { key, label, width, align?, pinned?, cell(row) }
  rows={pageRows}
  rowKey={(r) => r.id}
  sort={sort}                  // { key: "no", dir: "desc" }
  onSortChange={setSort}
  selected={picked}            // Set of ids; survives sort, filter, paging
  onSelectedChange={setPicked}
  rowHref={(r) => `/reports/${r.id}`}
  empty={<EmptyState title="No service report matches this filter" />}
/>
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | — |
| `columns` | `Column<T>[]` | — |
| `rows` | `T[]` | — |
| `sort` | `{ key: string; dir: "asc" | "desc" }` | — |
| `selected` | `Set<string>` | — |
| `rowHref` | `(row: T) => string` | — |
| `empty` | `ReactNode` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves through the toolbar, the scroll region, the header checkbox, each sort header, then each row’s checkbox and status control |
| Enter, Space | On a sort header, sorts by that column or reverses it |
| Space | On a checkbox, picks or clears the row |
| Arrow keys | With the scroll region focused, scroll the table sideways and down |
| Enter | On the record link, opens the record |

#### Screen readers

- Do. Name the table, and the scroll region around it, so the region can take focus and announce what it holds.
- Do. Use `th scope="col"` and set `aria-sort` on the sorted header only.
- Do. Put the sort control in a button inside the header cell so it is reachable and announced as a button.
- Do. Name every checkbox with its record: `Select ZWSE-26-0415`. Name the header box `Select every report on this page`.
- Do. Give yes or no glyphs `role="img"` and a name. Give the selection bar `role="region"` and a name.
- Do. Render the record number as a link to the record. A row click is a pointer shortcut, not the only route.
- Don’t. Rely on hover or color alone to show a picked row. The checkbox state carries it.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg` header on `--muted` | 11.1:1 | 4.5:1 text |
| `--fg-2` cell on white | 8.4:1 | 4.5:1 text |
| `--fg-2` on `--row-hover` | 7.6:1 | 4.5:1 text |
| `--fg-2` on picked `--primary-50` | 7.4:1 | 4.5:1 text |
| `--navy-active` record number on white | 6.6:1 | 4.5:1 text |
| `--fg-4` Null on white | 4.7:1 | 4.5:1 text |
| `--primary-700` count on `--primary-50` | 11.1:1 | 4.5:1 text |
| `--icon-quiet` sort icon on `--muted` | 2.9:1 | Below 3:1. The label and aria-sort carry the meaning |
| `--border-input` checkbox edge on white | 1.5:1 | Below 3:1 non-text. Known gap |
| Focus ring on white | 9.6:1 | 3:1 non-text |

---

## Card

> Holds one record that people select, drag, or repeat in a list. The whole card is the route when there is one destination.

### Usage & Rules

#### Overview

A card holds one record that people pick, drag, or repeat in a list. Identity comes first, then time or customer, then location and service metadata. Status sits on the right when the layout allows.
Service report list The list beside an open report. The first card is selected.

```
<article class="jd-card report-rail-card on">
  <button type="button" class="jd-card-main" aria-current="true">
    <span class="jd-card-top">
      <span class="jd-card-n">1</span>
      <span class="jd-card-time">09:00 to 11:30</span>
      <span class="pill b-open"><span class="d"></span>Open</span>
    </span>
    <span class="jd-card-cust"><!-- ic('user', 12) --><span>HOBERT TESTING QUICK ADD ACCOUNT</span></span>
    <span class="jd-card-site" title="Sample Street Sample Sample 1111"><!-- ic('pin', 12) --><span>Sample Street Sample Sample 1111</span></span>
    <span class="jd-card-meta">PO#: Not set · SVSO#: Not set</span>
    <span class="jd-card-meta">1 work order · RCERT-01</span>
    <span class="jd-card-meta report-rail-identity">ZWSE-26-0415 · 04 Aug 2026</span>
  </button>
</article>
```

#### When to use

- Do. Use a card for a record that is selected, dragged, or repeated in a list.
- Do. Make the whole card the route when the record has one destination.
- Do. Keep nested controls reachable by keyboard, and stop their clicks from also opening the card.
- Don’t. Wrap every page section in a rounded card. Use spacing and a divider inside one shared frame.
- Don’t. Add an eye or preview button to a card whose whole surface already opens the record.
- Don’t. Give ordinary cards a permanent blue outline to make them look clickable.

#### Anatomy

Repeated record text

```
[icon/number]  Primary identity                         [status]
               Time or customer
               Location / PO / SVSO / service metadata
```

| Part | Rule |
| --- | --- |
| Container | White, 1px border, card radius. A record card in a list uses the field radius |
| Leading number or icon | Position in the list, or the record type |
| Primary identity | The record, customer, or product it is about |
| Status | A read-only `.pill`, on the right when there is room |
| Metadata | Time, location, PO, SVSO. Long values truncate with the full value in a title or the detail view |
| Card action (mobile) | One outlined, full-width action at the foot of the record |

#### Variants

Panel A titled surface on a detail page. Not clickable.

```
<div class="card">
  <div class="ch"><!-- ic('wo', 18) --><span class="t">Work order detail</span></div>
  …
</div>
```

Record card The whole card is one button. Hover is a quiet gray fill; selected is a tint with a navy edge.

```
<article class="jd-card report-rail-card on">
  <button type="button" class="jd-card-main" aria-current="true">
    <span class="jd-card-top">
      <span class="jd-card-n">1</span>
      <span class="jd-card-time">09:00 to 11:30</span>
      <span class="pill b-open"><span class="d"></span>Open</span>
    </span>
    <span class="jd-card-cust"><!-- ic('user', 12) --><span>HOBERT TESTING QUICK ADD ACCOUNT</span></span>
    <span class="jd-card-site" title="Sample Street Sample Sample 1111"><!-- ic('pin', 12) --><span>Sample Street Sample Sample 1111</span></span>
    <span class="jd-card-meta">PO#: Not set · SVSO#: Not set</span>
    <span class="jd-card-meta">1 work order · RCERT-01</span>
    <span class="jd-card-meta report-rail-identity">ZWSE-26-0415 · 04 Aug 2026</span>
  </button>
</article>
```

Work Order card Service Schedule queue. Drag it onto the calendar; the readiness flag opens a menu.

```
<div class="wcard" draggable="true">
  <div class="wcard-top">
    <span class="drag" title="Drag to calendar"><!-- ic('grip', 14) --></span>
    <span class="wi"><!-- ic('wo', 13) --></span>
    <div class="wc-main">
      <div class="wcard-id"><span class="wn">2026-003101</span><span aria-hidden="true">·</span><span class="wmodel">LA2-4A1-E-M</span></div>
      <div class="wcategory">Biological Safety cabinet</div>
      <div class="wcard-meta"><span>SV: 4401</span><span>PO: 88120</span><span>Last: 12 May</span></div>
    </div>
    <button type="button" class="icon-btn wq-preview-trigger" aria-label="Preview WO-3101" aria-haspopup="dialog" aria-expanded="false"><!-- ic('eye', 14) --></button>
    <div class="wcard-flags">
      <button type="button" class="wq-flag waiting-for-customer" aria-label="Scheduling readiness: Waiting for customer. Change" aria-haspopup="menu">
        <span>Waiting for customer</span><!-- ic('down', 10) -->
      </button>
    </div>
  </div>
</div>
```

**Mobile record card (HTML)**

```
<!-- FSM-Mobile: record card with its card action -->
<article class="report">
  <div class="rHead">
    <span class="rCode">ZWSE-26-0415</span>
    <span class="pill-tag" data-status-tone="approved">Submitted</span>
  </div>
  <div class="kv"><i data-icon="file-text"></i> HOBERT TESTING QUICK ADD ACCOUNT</div>
  <div class="rGrid">
    <div class="g">SVSO No.<b>SVSO-4401</b></div>
    <div class="g">PO No.<b>PO-88120</b></div>
  </div>
  <!-- full width, outlined, 12 below the content -->
  <button type="button" class="btn-block"><i data-icon="file-text"></i> Open report</button>
</article>
```

- The card action is outlined, never filled. A record action is one of many on a list screen.
- It sits 12 below the content, so it reads as part of the record. Filled blue stays for the screen’s one primary action.
- Once the report is sent, the action turns into a quiet success state.

#### Behavior and states

- Hover uses `--muted` or `--row-hover`, never a blue fill.
- Selected uses `--row-sel` or `--primary-50` with a restrained accent edge, and `aria-current="true"` on the card button.
- Focus shows the 2px primary ring, drawn inside the card so the list never clips it.
- A nested control (a preview button, a readiness flag) stops propagation and keeps its own keyboard access.
- A Work Order card drags onto the calendar. While dragging it fades and its border turns dashed.
- Empty: the list says what is missing and how to change the search or filters.
- Long values truncate to one line only when the full value is in a title or on the detail screen.

#### Related
Table
Table for many records compared in columns; Status pill for the status on the right; Button for the mobile card action.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider Cards sit in a rail beside the open record, for example the report list beside the report.
- Small laptop 900 – 1179 px Below 1100 px the report split view stacks: the card list goes above the report.
- Tablet 640 – 899 px Stacked, as on a small laptop. Long values still truncate to one line, with the full value in a title or the detail view.
- Phone (web) Below 640 px Gutters drop to 16 px and touch controls grow to 44 px. Card content keeps its order.

#### Color

| Element | Rest | Hover | Selected |
| --- | --- | --- | --- |
| `.card` | White, border `--border`, `--shadow-sm` | — | — |
| Record card | White, border `--border` | `--muted`, border `--border-hover` | `--primary-50`, border `--primary` |
| Record number tile | `--primary`, white text | — | — |
| Customer, time | `--fg` | — | — |
| Site | `--fg-2` | — | — |
| Metadata | `--fg-3` | — | — |
| Work Order icon tile | `--primary-50`, icon `--primary` | — | — |
| Work Order with breakdown | `--rejected-bg`, icon `--error` | — | — |
| Mobile card action | Border `--outline-strong`, text `--esco-blue` | `--esco-tint`, border `--esco-blue` | — |

#### Specifications

| Property | Card | Record card | Work Order card |
| --- | --- | --- | --- |
| Radius | `--radius-card` 10 | `--radius-field` 8 | `--radius-card` 10; square inside a queue group |
| Border | 1 | 1 | 1 on its own. Inside a queue group: no left edge, and a 1 top divider between cards (none on the first) |
| Padding | By content | `--sp-3` 12 | 12 top, 8 sides, 8 bottom in the queue |
| Gap between cards | — | `--sp-2` 8 | Dividers inside a group |
| Leading tile | — | 18 number, 4 radius | 24 icon, 6 radius |
| Identity | 14.5 · 500 header title | `--fs-sub` 12.5 · 500 customer | 12 · 600 model |
| Metadata | — | `--fs-help` 11.5 | 11.5 |

Record card padding sits on its inner button, not on the card. Work Order card padding sits on its top row. The mobile card action is 44 minimum height, 10 radius, a 15px label at weight 500, and 12 above.

### Web Implementation (HTML & React)

**HTML**

```
<article class="jd-card report-rail-card on">
  <button type="button" class="jd-card-main" aria-current="true">
    <span class="jd-card-top">
      <span class="jd-card-n">1</span>
      <span class="jd-card-time">09:00 to 11:30</span>
      <span class="pill b-open"><span class="d"></span>Open</span>
    </span>
    <span class="jd-card-cust"><!-- ic('user', 12) --><span>HOBERT TESTING QUICK ADD ACCOUNT</span></span>
    <span class="jd-card-site" title="Sample Street Sample Sample 1111"><!-- ic('pin', 12) --><span>Sample Street Sample Sample 1111</span></span>
    <span class="jd-card-meta">PO#: Not set · SVSO#: Not set</span>
    <span class="jd-card-meta">1 work order · RCERT-01</span>
    <span class="jd-card-meta report-rail-identity">ZWSE-26-0415 · 04 Aug 2026</span>
  </button>
</article>
```

**React (TSX)**

```
import { RecordCard } from "@/components/ui/RecordCard";

<RecordCard
  index={1}
  title="HOBERT TESTING QUICK ADD ACCOUNT"
  time="09:00 to 11:30"
  status={<StatusPill label="Open" />}
  meta={["Sample Street Sample Sample 1111", "PO#: Not set · SVSO#: Not set"]}
  identity="ZWSE-26-0415 · 04 Aug 2026"
  selected={selectedId === report.id}
  onSelect={() => setSelectedId(report.id)}
/>
```

| Prop | Type | Default |
| --- | --- | --- |
| `title` | `string` | — |
| `status` | `ReactNode` | — |
| `meta` | `string[]` | `[]` |
| `selected` | `boolean` | `false` |
| `onSelect` | `() => void` | — |
| `href` | `string` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves to the card, then to each nested control inside it |
| Enter, Space | Opens or selects the record |
| Enter, Space on a nested control | Runs that control only. The card does not also open |

#### Screen readers

- Do. Make a clickable card a real button or link. Let its visible text be its name, so status and time are read too.
- Do. Mark the selected card with `aria-current="true"`, not color alone.
- Do. Name icon-only nested controls with the record: `Preview WO-3101`.
- Do. Give a menu trigger inside a card `aria-haspopup` and a name that states its current value.
- Don’t. Put a button inside a card button. Lay nested controls out beside the card’s main button.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg` on white | 11.6:1 | 4.5:1 text |
| `--fg` on selected `--primary-50` | 10.1:1 | 4.5:1 text |
| `--fg-3` metadata on white | 6.2:1 | 4.5:1 text |
| `--fg-3` on `--primary-50` | 5.4:1 | 4.5:1 text |
| `--fg-3` on hover `--muted` | 5.9:1 | 4.5:1 text |
| White on `--primary` number tile | 9.6:1 | 4.5:1 text |
| `--border` card edge on white | 1.2:1 | Cards are identified by content and layout, not the edge |
| Selected edge `--primary` on `--primary-50` | 8.4:1 | 3:1 non-text |
| Mobile `--esco-blue` action text on white | 9.6:1 | 4.5:1 text |

---

## Status pill

> Shows where a record stands in one of five families. Three shapes: pill, flag, and state control.

### Usage & Rules

#### Overview

A status tells people where a record stands. There are exactly three shapes. A pill is read-only. A flag is a secondary attribute. A state control is a status you can click to change, so it looks like a control.
Three geometries Pill, flag, and state control.

```
<!-- read-only record status -->
<span class="pill b-issued"><span class="d"></span>Confirmed</span>

<!-- secondary attribute -->
<span class="flag"><!-- ic('flag', 11) -->Warranty</span>

<!-- status you can change -->
<button type="button" class="statectl b-revision" aria-haspopup="menu">
  <span class="d"></span>Tentative<!-- ic('down', 14) -->
</button>
```

#### When to use

- Do. Use a pill for the record’s own state. One per record.
- Do. Use a flag for a secondary yes-or-no attribute, such as Late or Warranty.
- Do. Use a state control only where the status can be changed right there.
- Do. Map every business word to one of the five families. Always show the word.
- Don’t. Make a read-only status look like a dropdown, or a changeable one look like a pill.
- Don’t. Create a new color for a new status, or use saturated blue chips for product names.
- Don’t. Show status by color or dot alone.

#### Anatomy

| Part | Pill | Flag | State control |
| --- | --- | --- | --- |
| Container | Pastel fill, full pill radius | Quiet gray fill, full pill radius | Pastel fill, control radius |
| Dot | 6px, current text color | — | 6px, current text color |
| Icon | — | Optional, 11px, before the label | Chevron after the label, 60% opacity |
| Label | Sentence case, spelled out | Short attribute | The current status |
| Element | `span` | `span` | `button` |

#### Variants

Pill: five families Every status maps to one of these five.

```
<span class="pill b-issued"><span class="d"></span>Confirmed</span>
<span class="pill b-approved"><span class="d"></span>Completed</span>
<span class="pill b-revision"><span class="d"></span>Tentative</span>
<span class="pill b-rejected"><span class="d"></span>Cancelled</span>
<span class="pill b-pending"><span class="d"></span>Rescheduled</span>
```

Flag A secondary attribute. Neutral, or tinted when it needs attention.

```
<span class="flag"><!-- ic('flag', 11) -->Warranty</span>
<span class="flag wo-fu-flag needs"><!-- ic('flag', 11) -->Needs follow-up</span>
<span class="flag wo-fu-flag planned"><!-- ic('schedule', 11) -->Follow-up · 18 Aug</span>
```

State control Service Report’s Schedule Status cell. It opens the schedule card, where the schedule can be closed.

```
<!-- Service Report register: the one interactive cell, pinned right -->
<button type="button" class="statectl b-open" title="Schedule 4F2A9C — click for the schedule card">
  <span class="d"></span>Open<!-- ic('down', 14) -->
</button>
```

Mobile FSM-Mobile’s pill: same palette and shape, caption-size label.

```
<!-- FSM-Mobile: tone from statusBadgeTone(label) in js/status-badges.js -->
<span class="pill-tag" data-status-tone="approved">Submitted</span>
<span class="pill-tag" data-status-tone="revision">Pending signature</span>
<span class="pill-tag" data-status-tone="issued">Ready</span>
<span class="pill-tag" data-status-tone="rejected">Failed</span>
<span class="pill-tag" data-status-tone="pending">Draft</span>
```

#### Mapping vocabulary

Map new business words to the nearest family. Each module keeps its own map in one place, and components never pick a color for a status themselves.

| Family | Meaning | Design system examples | Mobile words |
| --- | --- | --- | --- |
| `issued` | Informational | Issued, confirmed | Ready, issued |
| `approved` | Success | Accepted, closed | Open, completed, pass, passed, signed, sent, email sent, synced, submitted |
| `revision` | Attention | Tentative, revision | In progress, awaiting parts, needs signature, pending signature, follow-up |
| `rejected` | Error | Cancelled, rejected | Rejected, failed |
| `pending` | Neutral | Pending, rescheduled | Anything not listed |

| Module word | Family | Where |
| --- | --- | --- |
| Open | `open` (the approved colors) | Service Report schedule status |
| Follow-up ongoing | `issued` | Service Report schedule status |
| Closed | `pending` | Service Report schedule status |
| Ready to schedule | `approved` | Work Order readiness flag |
| Waiting for parts | `revision` | Work Order readiness flag |
| Waiting for customer | `pending` | Work Order readiness flag |

#### Behavior and states

- A pill and a flag are not interactive. They take no focus and show no hover.
- A state control darkens slightly on hover, shows the 2px primary focus ring, and opens a menu or card.
- Inside a clickable row, a state control stops its click from also opening the row.
- Labels are sentence case and spelled out: Follow-up ongoing, not FUP.
- Pills never wrap. Numbers inside them use tabular figures.
- On mobile, the tone comes from the label through one function, so every screen reads a status the same.

#### Related
Table
Table for the status column; Card for status on a record; Menu for the options a state control opens.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px No change

#### Color

| Family | Web fill / text | Mobile fill / text |
| --- | --- | --- |
| Issued | `--issued-bg` / `--issued-fg` | `--status-issued-bg` / `--status-issued-fg` |
| Approved | `--approved-bg` / `--approved-fg` | `--status-approved-bg` / `--status-approved-fg` (darker green than web) |
| Revision | `--revision-bg` / `--revision-fg` | `--status-revision-bg` / `--status-revision-fg` |
| Rejected | `--rejected-bg` / `--rejected-fg` | `--status-rejected-bg` / `--status-rejected-fg` |
| Pending | `--pending-bg` / `--pending-fg` | `--status-pending-bg` / `--status-pending-fg` |
| Open (Service Report) | `--open-bg` / `--open-fg`, same values as approved | — |
| Flag, neutral | `--muted-2` / `--fg-2` | — |

#### Specifications

| Property | Pill | Flag | State control | Mobile pill |
| --- | --- | --- | --- | --- |
| Height | `--pill-h` 22 | `--flag-h` 20 | `--statectl-h` 28 | 22 minimum |
| Padding | 0 9 | 0 `--sp-2` 8 | 0 6 0 10 | 2 9 |
| Radius | `--radius-pill` 20, draws fully round ends | `--radius-pill` 20, fully round | `--radius-control` 6, small corners | 999, fully round |
| Label | `--pill-fs` 11.5 · 600 | `--flag-fs` 11 · 600 | `--statectl-fs` 11.5 · 600 | 13 · 600 |
| Gap | 5 | 5 | `--sp-1` 4 | 5 |
| Dot | 6 | — | 6 | 6 |
| Hover | — | — | brightness 96%, 120ms | — |

### Web Implementation (HTML & React)

**HTML**

```
<!-- read-only record status -->
<span class="pill b-issued"><span class="d"></span>Confirmed</span>

<!-- secondary attribute -->
<span class="flag"><!-- ic('flag', 11) -->Warranty</span>

<!-- status you can change -->
<button type="button" class="statectl b-revision" aria-haspopup="menu">
  <span class="d"></span>Tentative<!-- ic('down', 14) -->
</button>

<span class="pill b-issued"><span class="d"></span>Confirmed</span>
<span class="pill b-approved"><span class="d"></span>Completed</span>
<span class="pill b-revision"><span class="d"></span>Tentative</span>
<span class="pill b-rejected"><span class="d"></span>Cancelled</span>
<span class="pill b-pending"><span class="d"></span>Rescheduled</span>
```

**React (TSX)**

```
import { StatusPill, StateControl, Flag } from "@/components/ui/StatusPill";

<StatusPill label="Confirmed" />                     // family from familyOf(label)
<Flag icon={<Ic n="flag" s={11} />}>Warranty</Flag>
<StateControl label="Tentative" onOpen={openStatusMenu} />
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | — |
| `family` | `"issued" | "approved" | "revision" | "rejected" | "pending"` | `familyOf(label)` |
| `onOpen` | `() => void` (state control only) | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Skips pills and flags. Moves to a state control |
| Enter, Space | Opens the state control’s menu or card |
| Arrow keys | Move between options in the menu |
| Escape | Closes the menu and returns focus to the state control |

#### Screen readers

- Do. Keep the word in every status. The dot is decoration; hide it from assistive technology.
- Do. Give a state control `aria-haspopup` and a name with the current value: `Schedule status: Open`.
- Do. When a status changes, announce the new value in a polite live region or toast.
- Don’t. Make a pill focusable or give it a button role. It does nothing when activated.
- Don’t. Use color, the dot, or the chevron as the only difference between two states.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| Issued text on fill | 7.2:1 | 4.5:1 text |
| Approved text on fill, web | 4.49:1 | Just under 4.5:1. Known gap |
| Approved text on fill, mobile | 5.8:1 | 4.5:1 text |
| Revision text on fill | 4.5:1 | 4.5:1 text |
| Rejected text on fill | 4.7:1 | 4.5:1 text |
| Pending text on fill | 6.2:1 | 4.5:1 text |
| Neutral flag, `--fg-2` on `--muted-2` | 7.4:1 | 4.5:1 text |
| Dark theme pairs (mobile) | 7.8:1 to 8.8:1 | 4.5:1 text |
| Focus ring on white | 9.6:1 | 3:1 non-text |

Web approved and open pairs measure 4.49:1 at 11.5px, a hair under AA. Mobile already uses a darker approved text that passes.

---

## Tag

> Labels a record with a secondary fact, like Warranty or a service count. Quiet, read-only, and never the status.

### Usage & Rules

#### Overview

A tag labels a record with a secondary fact: Warranty, a business unit, a brand, a service and its count. It is read, not operated, and it is never the record’s status. Status uses the status pill.
Secondary attributes Quiet flags beside a record's identity.

```
<span class="flag">Warranty</span>
<span class="flag" title="Business unit" aria-label="Business unit: Scientific">Scientific</span>
<span class="flag">End user</span>
```

#### When to use

- Do. Use a flag for a secondary yes-or-no attribute or a short category: Warranty, End user, a brand.
- Do. Use one quiet treatment for product and category chips, so they never compete with status.
- Do. On mobile, use a chip for a scope or filter above a list, such as the entity or Today.
- Don’t. Use bold, saturated blue chips for product names.
- Don’t. Show a record’s status as a flag, or make a flag clickable. Status is a pill; a status you can change is a status control.
- Don’t. Rely on color alone. Every tag carries its own text.

#### Anatomy

Anatomy Optional 11px icon, then a short label, in a rounded capsule.

| Part | Rule |
| --- | --- |
| Container | Pill radius, no border on `.flag`; a 1px border on the counted chip |
| Icon | Optional. 11px in a flag, 13px in a tool chip, 18 on mobile chips |
| Label | One to three words, sentence case or the record's own name |
| Count | Counted chips end with a bold number in `<b>` |

#### Variants

Flag Neutral, for an attribute.

```
<span class="flag">Warranty</span>
<span class="flag" title="Business unit" aria-label="Business unit: Scientific">Scientific</span>
<span class="flag">End user</span>
```

Flag with tone A follow-up note on a work order, with an icon and status color.

```
<span class="flag wo-fu-flag needs">
  <!-- ic('flag', 11) --> Needs follow-up
</span>
<span class="flag wo-fu-flag planned">
  <!-- ic('schedule', 11) --> Follow-up · 14 Mar
</span>
```

Counted chip A service and how many times it was done. Extra chips fold behind +n more.

```
<div class="report-cat-svcs">
  <span class="report-svc-chip">Preventive Maintenance<b>14</b></span>
  <span class="report-svc-chip">Certification<b>9</b></span>
  <span class="report-svc-chip">Calibration Service<b>4</b></span>
  <button type="button" class="report-svc-chip more" aria-expanded="false">+2 more</button>
</div>
```

Tool chip A list of items to bring, on a quiet fill.

```
<div class="sd-tools">
  <span class="sd-chip"><!-- ic('tool', 13) --> Multimeter</span>
  <span class="sd-chip"><!-- ic('tool', 13) --> Airflow Meter</span>
</div>
```

In a tab Marks a tab that is not available yet.

```
<button type="button" class="detail-tab" role="tab" aria-selected="false"
        aria-disabled="true" disabled title="Not available yet">
  Notes<span class="flag">Soon</span>
</button>
```

#### Behavior and states

- Flags and counted chips are static text. They take no hover, focus, or click.
- The `+n more` chip is a real button with `aria-expanded`. It reveals the rest in place and turns into `Show less`.
- Flags and tags never wrap; a row of tags wraps between tags instead.
- A mobile chip row scrolls sideways rather than wrapping, so the content below never shifts.
- A mobile chip states the current scope. It never grows into a primary control. Disabled is 50% opacity.

#### Related
Status pill
Status pill for a record’s own state; Segmented control for view modes; Search and filter for removable filter chips.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px Tags keep their size. A row of tags wraps between tags.

#### Color

| Variant | Background | Border | Text |
| --- | --- | --- | --- |
| Flag | `--muted-2` | none | `--fg-2` |
| Flag, needs follow-up | `--warning-bg` (same value as `--revision-bg`) | none | `--warning` (same value as `--revision-fg`) |
| Flag, follow-up planned | `--info-bg` | none | `--info` |
| Counted chip | #FFFFFF | `--border` | `--fg-2`, count `--fg` |
| Counted chip, more | #FFFFFF; hover `--primary-50` | hover `--primary-100` | `--primary` |
| Tool chip | `--muted` | `--border-2` | `--fg-2`, icon `--icon-quiet` |
| Mobile chip | `--surface` | `--outline` | `--on-surface`, icon `--esco-blue` |
| Mobile chip, pressed | `--esco-tint` | `--esco-blue` | `--esco-blue` |

#### Specifications

| Property | Flag | Counted chip | Tool chip | Mobile chip |
| --- | --- | --- | --- | --- |
| Height | `--flag-h` 20 | 24 | 33 (6 above and below) | 32 min; 44 in screens |
| Horizontal padding | `--sp-2` 8 | 10 | 11 | 12 |
| Radius | `--radius-pill` 20 | `--radius-pill` 20 | `--radius-field` 8 | 8 |
| Label | `--flag-fs` 11 · 600 | `--fs-help` 11.5 | 12.5 | 14 · 500 |
| Icon | 11 | — | 13 | 18 |
| Gap | 5 | 6 | 6 | 8 |

### Web Implementation (HTML & React)

**HTML**

```
<span class="flag">Warranty</span>
<span class="flag" title="Business unit" aria-label="Business unit: Scientific">Scientific</span>
<span class="flag">End user</span>

<span class="flag wo-fu-flag needs">
  <!-- ic('flag', 11) --> Needs follow-up
</span>
<span class="flag wo-fu-flag planned">
  <!-- ic('schedule', 11) --> Follow-up · 14 Mar
</span>

<div class="report-cat-svcs">
  <span class="report-svc-chip">Preventive Maintenance<b>14</b></span>
  <span class="report-svc-chip">Certification<b>9</b></span>
  <span class="report-svc-chip">Calibration Service<b>4</b></span>
  <button type="button" class="report-svc-chip more" aria-expanded="false">+2 more</button>
</div>
```

HTML (mobile) html

```
<div class="chip-row" role="group" aria-label="Schedule filters">
  <button type="button" class="chip" aria-haspopup="dialog">
    <i data-icon="filter" aria-hidden="true"></i>
    <span>All entities</span>
    <i data-icon="chev-down" aria-hidden="true"></i>
  </button>
  <button type="button" class="chip">
    <i data-icon="calendar" aria-hidden="true"></i><span>Today</span>
  </button>
</div>

<div class="chip-row" role="group" aria-label="Group templates">
  <button type="button" class="chip" aria-pressed="true">Product family</button>
  <button type="button" class="chip" aria-pressed="false">Document type</button>
</div>
```

**React (TSX)**

```
import { Flag, CountChip } from "@/components/ui/Tag";

<Flag>Warranty</Flag>
<Flag tone="needs" icon={<Ic n="flag" s={11} />}>Needs follow-up</Flag>
<Flag label="Business unit: Scientific">Scientific</Flag>

<CountChip count={14}>Preventive Maintenance</CountChip>
```

| Prop | Type | Default |
| --- | --- | --- |
| `tone` | `"neutral" | "needs" | "planned"` | `"neutral"` |
| `icon` | `ReactNode` | — |
| `label` | `string` | — (accessible name when the text needs context) |
| `count` | `number` | — (CountChip only) |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Skips flags and counted chips. Stops on `+n more` and on mobile chips |
| Enter, Space | Toggles `+n more`; activates or presses a mobile chip |

#### Screen readers

- Do. Let the visible text be the name. Add an `aria-label` when the text needs context: “Business unit: Scientific”.
- Do. Hide decorative icons with `aria-hidden`; the label carries the meaning.
- Do. Expose a filter chip’s state with `aria-pressed`, and a group of chips with a named `role="group"`.
- Don’t. Rely on a title tooltip as the only explanation. It is not reachable by touch or keyboard.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg-2` on `--muted-2` (flag) | 7.4:1 | 4.5:1 text |
| `--warning` on `--warning-bg` | 4.5:1 | 4.5:1 text, just met |
| `--info` on `--info-bg` | 5.7:1 | 4.5:1 text |
| `--fg-2` on white (counted chip) | 8.4:1 | 4.5:1 text |
| `--esco-blue` on `--esco-tint` (mobile, pressed) | 8.4:1 | 4.5:1 text |
| `--outline` chip edge on white (mobile) | Below 3:1 | Chips are identified by label and shape; pressed adds a primary edge (9.6:1) and a tint |
