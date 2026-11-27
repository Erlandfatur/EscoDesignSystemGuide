# Esco Input Components (Web)

Source: [Esco Design System — Components](https://designsystem-pearl.vercel.app/components). All tokens map to `assets/tokens.css` (and `assets/tailwind-v4-theme.css` / `assets/tailwind-v3-preset.ts` when using Tailwind).

## Contents

- [Text field](#text-field) — Takes a short typed value, with the label above and helper or error text below.
- [Select](#select) — Picks one value from a known list. Entity scope uses a searchable menu instead of the native list.
- [Checkbox](#checkbox) — Turns an independent option on or off, or picks several rows. Hidden at rest when selection exists only to export.
- [Radio button](#radio-button) — Takes exactly one answer from a short, visible set. One question per group, one tab stop, arrows to choose.
- [Switch](#switch) — Turns one setting on or off, and applies it at once. A mobile component; web uses a labelled checkbox.
- [Search](#search) — Finds records in a register, with up to six recommendations attached under the field.
- [Date picker](#date-picker) — Moves through dates as one composed range control, with a shared month picker for exact start and end dates.

---

## Text field

> Takes a short typed value, with the label above and helper or error text below.

### Usage & Rules

#### Overview

A text field takes a short typed value: a name, a reference, a date. The label sits above the field. Helper text or an error sits below it. Every module uses the same field at the same height, border, and focus ring.
Labeled field Label above, optional helper below.

```
<div class="field">
  <label for="src-account">Address service report to <span class="freq">*</span></label>
  <input id="src-account" class="finp" type="text" required aria-describedby="src-account-help">
  <p id="src-account-help" class="fhelp">For dealer work orders, enter the dealer’s name.</p>
</div>
```

#### When to use

- Do. Use a text field for free text, references, and numbers the user types.
- Do. Use a textarea for remarks, actions taken, and other text longer than one line.
- Do. Keep a visible label above every field. Use the placeholder only for an example or an instruction.
- Don’t. Use the placeholder as the label. It disappears as soon as the user types.
- Don’t. Use a text field to choose from a known list. Use a select, or the entity picker for entities.

#### Anatomy

Anatomy Label with required marker, field, helper text.

| Part | Rule |
| --- | --- |
| Label | Real `<label for>` above the field. 12px semibold, 8px clear of the field |
| Required marker | `.freq` asterisk after the label text, in the error color |
| Field | `.finp` for input and select, `.ftext` for textarea |
| Helper text | `.fhelp`, 6px below the field. Explains, never carries the only copy of a value |
| Error message | `.ferr`, 6px below the field. Replaces the helper while the error stands |

#### Variants

Single line The default field, 40px.

```
<div class="field">
  <label for="src-account">Address service report to <span class="freq">*</span></label>
  <input id="src-account" class="finp" type="text" required aria-describedby="src-account-help">
  <p id="src-account-help" class="fhelp">For dealer work orders, enter the dealer’s name.</p>
</div>
```

Textarea Multi-line text. Resizes vertically.

```
<div class="field">
  <label for="src-remark">Additional remarks / recommendations</label>
  <textarea id="src-remark" class="ftext"></textarea>
</div>
```

Date A native date input with the same field styling.

```
<div class="field">
  <label for="wo-date">Scheduled date</label>
  <input id="wo-date" class="finp" type="date">
</div>
```

With helper text Short guidance under the field.

```
<div class="field">
  <label for="src-account">Address service report to <span class="freq">*</span></label>
  <input id="src-account" class="finp" type="text" required aria-describedby="src-account-help">
  <p id="src-account-help" class="fhelp">For dealer work orders, enter the dealer’s name.</p>
</div>
```

#### Behavior and states

States Rest, error, and disabled. Hover and focus are live: try them.

Show error HTML

```
<div class="field">
  <label for="tk-name">Component name <span class="freq">*</span></label>
  <input id="tk-name" class="finp has-error" aria-invalid="true" aria-describedby="tk-name-err">
  <p id="tk-name-err" class="ferr">Enter a component name.</p>
</div>
```

Show disabled HTML

```
<div class="field">
  <label for="sr-no">Service report no.</label>
  <input id="sr-no" class="finp" value="ZWSE-26-0415" disabled>
</div>
```

- Hover darkens the border slightly. Focus hides the border and draws a 2px primary ring in its place.
- An error turns the border and the focus ring to the error color, and shows a message that says what to fix.
- Error color alone is not enough. Always pair it with the message text.
- Disabled fields drop to 50% opacity and ignore the pointer.

#### Related
Select
Select for a choice from a list; Search for finding records; Date picker for date ranges.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px The page edge shrinks to 16 px and dialogs go full width, so fields get wider. The field stays 40 px tall.

#### Color

| Part | Rest | Hover | Focus | Error |
| --- | --- | --- | --- | --- |
| Border | `--border-input` | `--border-hover` | transparent, 2px `--primary` ring | `--error`, ring `--error` on focus |
| Background | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF |
| Value | `--fg` | `--fg` | `--fg` | `--fg` |
| Placeholder | `--fg-4` | `--fg-4` | `--fg-4` | `--fg-4` |
| Label | `--fg-2` | — | — | `--fg-2` |
| Helper or error text | `--fg-3` helper | — | — | `--error` message |
| Required marker | `--error` | — | — | `--error` |

#### Specifications

| Property | Web | Mobile |
| --- | --- | --- |
| Height | `--h-lg` 40 | min `--ds-field` 52 |
| Horizontal padding | `--sp-3` 12 | `--space-16` 16 |
| Radius | `--radius-field` 8 | `--ds-radius-control` 12 |
| Border | 1px `--border-input` | 1px `--outline-strong` |
| Value font | `--fs-body` 13.5 | 16 · 400 |
| Label | `--fs-label` 12 · 600 | 14 · 500 |
| Label to field | `--sp-2` 8 | `--space-8` 8 |
| Helper text | `--fs-help` 11.5, 6 above | 13 |
| Textarea | min 76, padding 10 / 12, line height 1.5 | min 112 |
| Focus ring | 2px `--primary`, border hidden | — |

### Web Implementation (HTML & React)

**HTML**

```
<div class="field">
  <label for="src-account">Address service report to <span class="freq">*</span></label>
  <input id="src-account" class="finp" type="text" required aria-describedby="src-account-help">
  <p id="src-account-help" class="fhelp">For dealer work orders, enter the dealer’s name.</p>
</div>

<div class="field">
  <label for="src-remark">Additional remarks / recommendations</label>
  <textarea id="src-remark" class="ftext"></textarea>
</div>

<div class="field">
  <label for="tk-name">Component name <span class="freq">*</span></label>
  <input id="tk-name" class="finp has-error" aria-invalid="true" aria-describedby="tk-name-err">
  <p id="tk-name-err" class="ferr">Enter a component name.</p>
</div>
```

**React (TSX)**

```
import { TextField } from "@/components/ui/Field";

<TextField label="Verified by" required help="The customer contact who checked the work." />
<TextField label="Component name" error={nameError} value={name} onChange={(e) => setName(e.target.value)} />
<TextField label="Scheduled date" type="date" />
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | required |
| `help` | `string` | — |
| `error` | `string` | — |
| `...input` | `InputHTMLAttributes` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab, Shift+Tab | Moves focus into and out of the field |
| Typing | Enters the value |
| Enter | In a form, submits it. In a textarea, adds a new line |

#### Screen readers

- Do. Connect the label with `for` and `id`. The label is the accessible name.
- Do. Point `aria-describedby` at the helper or error text so it is read after the name.
- Do. Set `aria-invalid="true"` with the error, and `required` on required fields.
- Do. On submit, move focus to the first invalid field.
- Don’t. Rely on the red border or the asterisk alone. Say what is wrong in words.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg` value on white | 11.6:1 | 4.5:1 text |
| `--fg-4` placeholder on white | 4.7:1 | 4.5:1 text |
| `--fg-3` helper on white | 6.2:1 | 4.5:1 text |
| `--error` message on white | 5.4:1 | 4.5:1 text |
| `--border-input` edge on white | 1.5:1 | Below 3:1. The label above names the field; the focus ring marks the active one |
| Mobile `--outline-strong` edge on white | 3.3:1 | 3:1 non-text |
| Focus ring on white | 9.6:1 | 3:1 non-text |

---

## Select

> Picks one value from a known list. Entity scope uses a searchable menu instead of the native list.

### Usage & Rules

#### Overview

A select picks one value from a known list. In forms it is a native select with the field styling. Scoping a whole module to an entity uses the entity control, which opens a searchable list.
Form select Label above, helper below.

```
<div class="field">
  <label for="engineer">Service engineer</label>
  <select id="engineer" class="finp" aria-describedby="engineer-help">…</select>
  <p id="engineer-help" class="fhelp">One engineer per day in the selected range.</p>
</div>
```

#### When to use

- Do. Use a select when the user picks exactly one value from a fixed list.
- Do. Use the entity control to scope a module. It sits beside the page title, before the primary action.
- Do. Start entity scope at `All entities`, using the Service Report legal entity set.
- Do. Use a neutral first value such as `All statuses` for a filter that can be off.
- Don’t. Build a module-specific entity dropdown. Add the `.entity-control` markup and an `onchange` handler.
- Don’t. Use a select for free text, or for a list long enough to need search without the searchable menu.

#### Anatomy

Entity control Building icon, entity select, trailing chevron. Open it to see the menu.

| Part | Rule |
| --- | --- |
| Control | `<label class="entity-control">` with a visually hidden name |
| Leading icon | Shared `building` icon, 14px |
| Select | Native `<select>`. First visible option is `All entities` |
| Trailing chevron | Shared `down` icon, 12px. Marks the disclosure |
| Menu search | `.em-search` with `Search entity…`, focused when the menu opens |
| Options | `.sf-ent` rows. The current entity is tinted and carries a check |
| Empty state | `.em-empty`: `No entity matches` |

#### Variants

Form select Native select, 40px, chevron at the right edge.

```
<div class="field">
  <label for="engineer">Service engineer</label>
  <select id="engineer" class="finp" aria-describedby="engineer-help">…</select>
  <p id="engineer-help" class="fhelp">One engineer per day in the selected range.</p>
</div>
```

Dropdown trigger A button that opens a menu. It looks like a control at rest.

```
<button type="button" class="selbox" aria-haspopup="menu" aria-expanded="false">
  <span class="lbl">All statuses</span>
  <!-- ic('down', 12) -->
</button>
<!-- while its menu is open: class="selbox open" aria-expanded="true" -->
```

Entity control The searchable entity picker. Type to narrow the list.

Show control HTML

```
<!-- entity-picker.js upgrades every .entity-control select into the searchable menu -->
<label class="entity-control">
  <span class="sr-only">Esco entity</span>
  <!-- ic('building', 14) -->
  <select aria-label="Esco entity" onchange="setEntity(this.value)">
    <option value="All Entities (Esco Lifesciences Group)">All entities</option>
    <option value="Esco Micro Pte. Ltd.">Esco Micro Pte. Ltd.</option>
    …
  </select>
  <!-- ic('down', 12) -->
</label>
```

Show menu HTML

```
<!-- rendered by entity-picker.js while open -->
<div class="menu entity-menu" role="dialog" aria-label="Esco entity">
  <div class="em-search">
    <svg class="ic" width="14" height="14">…</svg>
    <input class="finp" placeholder="Search entity…" aria-label="Search entity" autocomplete="off">
  </div>
  <div class="em-list" role="listbox" aria-label="Entities">
    <button type="button" class="sf-ent on" role="option" aria-selected="true"><span>All entities</span><svg class="ic">…</svg></button>
    <button type="button" class="sf-ent" role="option" aria-selected="false"><span>Esco Micro Pte. Ltd.</span></button>
  </div>
  <div class="em-empty" hidden>No entity matches</div>
</div>
```

#### Behavior and states

States Rest, disabled, and the open dropdown trigger.

- Hover darkens the border. Focus draws the 2px primary ring, like every field.
- A dropdown trigger keeps an open state while its menu is up: primary tint, accent border, and a flipped chevron.
- The entity control opens on click, Enter, Space, the arrow keys, F4, or Alt+Down. It never shows the native list.
- Choosing an entity sets the select’s value and fires its own change event, so the module’s handler does the work.
- The menu closes on Escape, Tab, a click outside, scroll, or window resize. Escape returns focus to the control.
- Errors follow the text field: an error border plus a message that says what to fix.
- Disabled selects drop to 50% opacity and ignore the pointer.
- On mobile, every “pick one” opens a bottom sheet with `.sheet-option` rows, never a pushed page.

#### Related
Text field
Text field for typed values; Search for finding records; Menu for actions rather than values.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px The entity control grows to 44 px tall. It stays at most 230 px wide, or the screen width minus 32 px if that is less.

#### Color

| Part | Rest | Hover | Focus or open |
| --- | --- | --- | --- |
| Form select border | `--border-input` | `--border-hover` | 2px `--primary` ring |
| Form select text | `--fg` | `--fg` | `--fg` |
| Entity control | White, border `--border`, text `--fg-2` | `--muted`, border `--border-hover` | `--primary-50`, border `--border-hover` |
| Entity icons | `--fg-3` | `--fg-3` | `--fg-3` |
| Entity option | `--fg-2` | `--muted` | Selected: `--primary-50` fill, `--primary` text and check |
| Dropdown trigger | White, border `--border`, text `--fg-2` | `--muted`, border `--border-hover` | `--primary-50`, border `--navy-active`, text `--primary` |
| Menu surface | White, border `--border`, `--shadow-lg` | — | — |

#### Specifications

| Property | Form select | Entity control | Dropdown trigger |
| --- | --- | --- | --- |
| Height | `--h-lg` 40 | 34; 44 below 640px | `--h-md` 36 |
| Padding | 0 36 0 12 | 0 30 0 12 | 0 12 |
| Radius | `--radius-field` 8 | `--radius-field` 8 | `--radius-field` 8 |
| Font | `--fs-body` 13.5 | `--fs-sub` 12.5 · 500 | 12.5 · 500 |
| Icons | 16 chevron, 12 from the right | 14 building, 12 chevron | Trailing chevron |
| Max width | Fills its column | 230 | — |
| Menu | Native list | Min width 300, max height min(70vh, 440), padding 8 | `.menu`, radius `--radius-card` 10 |
| Menu search | — | 36 high, 12.5, icon 14 | — |
| Mobile | Field min 52, radius 12, bottom sheet list | — | — |

### Web Implementation (HTML & React)

**HTML**

```
<div class="field">
  <label for="engineer">Service engineer</label>
  <select id="engineer" class="finp" aria-describedby="engineer-help">…</select>
  <p id="engineer-help" class="fhelp">One engineer per day in the selected range.</p>
</div>

<!-- entity-picker.js upgrades every .entity-control select into the searchable menu -->
<label class="entity-control">
  <span class="sr-only">Esco entity</span>
  <!-- ic('building', 14) -->
  <select aria-label="Esco entity" onchange="setEntity(this.value)">
    <option value="All Entities (Esco Lifesciences Group)">All entities</option>
    <option value="Esco Micro Pte. Ltd.">Esco Micro Pte. Ltd.</option>
    …
  </select>
  <!-- ic('down', 12) -->
</label>
```

**React (TSX)**

```
<div className="field">
  <label htmlFor={id}>Service engineer</label>
  <select id={id} className="finp" value={engineer} onChange={(e) => setEngineer(e.target.value)}>
    {engineers.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
  </select>
</div>

{/* entity-picker.js turns this into the searchable menu */}
<label className="entity-control">
  <span className="sr-only">Esco entity</span>
  <Ic n="building" s={14} />
  <select aria-label="Esco entity" value={entity} onChange={(e) => setEntity(e.target.value)}>
    <option value={ALL_ENTITIES}>All entities</option>
    {ENTITY_OPTIONS.map((e) => <option key={e.n} value={e.n}>{e.n}</option>)}
  </select>
  <Ic n="down" s={12} />
</label>
```

| Attribute | Element | Purpose |
| --- | --- | --- |
| `className="finp"` | `select` | Form select styling, 40px |
| `className="entity-control"` | `label` | Entity scope wrapper. Its select is upgraded to the searchable menu |
| `aria-label` | `select` | Name when no visible label is present (entity control) |
| `onChange` | `select` | Fires for native and menu choices alike |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves focus to the select |
| Enter, Space, Up, Down, F4, Alt+Down | Opens the entity menu with focus in its search field |
| Typing | Narrows the entity list |
| Down | Moves to the next entity. Wraps to the first |
| Up | Moves to the previous entity. From the first, returns to the search field |
| Enter in search | Chooses the entity when one is left; otherwise moves to the first match |
| Enter on an entity | Chooses it and closes the menu |
| Escape | Closes the menu and returns focus to the control |
| Tab in the menu | Closes the menu |

#### Screen readers

- Do. Give the form select a real `<label for>`. Give the entity select `aria-label="Esco entity"`.
- Do. Mark the open menu as a dialog with a `listbox` of `option` rows and `aria-selected` on the current one.
- Do. Set `aria-expanded` on the select while its menu is open.
- Do. Show the selected entity with a tint and a check, not color alone.
- Don’t. Remove the native select. It keeps the value, the change event, and the name for assistive technology.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg` on white | 11.6:1 | 4.5:1 text |
| `--fg-2` entity label on white | 8.4:1 | 4.5:1 text |
| `--fg-2` on `--primary-50` (focused control) | 7.4:1 | 4.5:1 text |
| `--primary` selected option on `--primary-50` | 8.4:1 | 4.5:1 text |
| `--border-input` edge on white | 1.5:1 | Below 3:1. The label and chevron identify the control |
| Focus ring on white | 9.6:1 | 3:1 non-text |

---

## Checkbox

> Turns an independent option on or off, or picks several rows. Hidden at rest when selection exists only to export.

### Usage & Rules

#### Overview

A checkbox turns one independent option on or off, or picks several items from a list. Each box has its own visible label. Checking a box changes a choice; it does not run an action by itself.
Document setting One option, labelled, with the box before the text.

```
<label class="chk">
  <input type="checkbox" checked>
  With Service Time
</label>
```

#### When to use

- Do. Use a checkbox for options that do not affect each other, and for picking several rows or fields.
- Do. Use a radio group when exactly one of a few visible options must be chosen.
- Do. Use a switch on mobile for an on or off setting that applies straight away. The web product has no switch; a labelled checkbox does that job there.
- Do. Keep checkboxes hidden at rest when selection exists only to export.
- Don’t. Use one checkbox to mean two opposite things, or pair it with a separate Yes and No.
- Don’t. Show a permanent checkbox column only so people can export. Export enters selection mode instead.

#### Anatomy

Anatomy Native box, then the label, inside one label element.

| Part | Rule |
| --- | --- |
| Box | Native `<input type="checkbox">`, 16px, filled with `--primary` when checked |
| Label | Sentence case, 13px, after the box. Clicking the label toggles the box |
| Wrapper | `<label class="chk">` holds both, so the whole line is the target |
| Group legend | Several related boxes sit in a `fieldset` with a `legend` |

#### Variants

Single option A setting with its own label.

```
<label class="chk">
  <input type="checkbox" checked>
  With Service Time
</label>
```

Group Related options under one legend.

```
<fieldset>
  <legend class="field-label">Columns to export</legend>
  <label class="chk"><input type="checkbox" checked> Work order</label>
  <label class="chk"><input type="checkbox" checked> Customer</label>
  <label class="chk"><input type="checkbox"> Engineer</label>
</fieldset>
```

Select all, mixed The parent shows mixed when some children are checked. Try it.

```
<label class="chk">
  <input type="checkbox" id="select-all-sections">
  Select all sections
</label>
<script>
  // set from the children: some, not all
  document.getElementById("select-all-sections").indeterminate = true;
</script>
```

Table selection A box with no visible label gets an aria-label that names the row.

```
<th class="wo-th-sel">
  <label class="chk"><input type="checkbox" aria-label="Select all rows on this page"></label>
</th>
…
<td class="wo-td-sel">
  <label class="chk"><input type="checkbox" aria-label="Select WO-2418"></label>
</td>
```

Disabled and checked A required item that is always included.

```
<label class="chk">
  <input type="checkbox" checked disabled>
  Service details <small>Always included.</small>
</label>
```

#### Selection for export

When rows are selected only to export them, the table has no checkbox column at rest. Export enters selection mode. The count lives inside the action label, never in a separate counter.
Selection for export Select Export, pick rows, then export or cancel. Both return the table to rest.

```
<!-- rest: no checkbox column, one Export action in the toolbar -->
<button type="button" class="btn btn-sm export-btn">
  <!-- ic('download', 14) --> Export
</button>

<!-- selection mode: checkbox column + selection bar under the table -->
<div class="wo-actionbar wo-export-selection" role="region" aria-label="Select work orders to export">
  <span class="wo-export-instruction">
    <!-- ic('info', 15) -->
    <span>
      <b>Select work orders to export</b>
      <small>Use the checkboxes in the first column, then export the selected rows.</small>
    </span>
  </span>
  <div class="spacer"></div>
  <button type="button" class="btn btn-ghost btn-sm">Cancel</button>
  <button type="button" class="btn btn-primary btn-sm export-btn" disabled>
    <!-- ic('download', 14) --> Export selected (0)
  </button>
</div>
```

- Export enters selection mode, reveals the checkbox column, clears any earlier selection, and shows a short instruction.
- The action reads `Export selected (0)` and stays disabled until at least one row is checked.
- The selection bar sits under the table and above the pager, never between the toolbar and the table.
- Cancel or a finished export clears the selection and returns the table to rest.
- Registers where selection drives routine work beyond export (Service Report, Test Report) keep persistent checkboxes. Their bar shows only while rows are selected.

#### Behavior and states

States Unchecked, checked, and disabled. Focus is live: tab to a box.

- Checked fills the box with the primary color through `accent-color`. The browser draws the tick.
- Mixed is set with the `indeterminate` property, not an attribute. It shows when some, not all, children are checked.
- Keyboard focus shows the 2px primary ring with a 2px offset. A pointer click draws no ring.
- Disabled drops the box to 50% opacity and removes the pointer cursor.

#### Related
Export pattern
Radio button for one of a few options; Switch for mobile on or off settings; Table for registers; Export for the full export flow.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px Below 900 px a register scrolls sideways. The checkbox column keeps its size.
- Phone (web) Below 640 px The selection cell target grows from 40 px to 44 px square. The box itself stays 16 px.

#### Color

| Element | Token |
| --- | --- |
| Checked fill | `--primary` |
| Label | `--fg-2` |
| Focus ring | `--primary` |
| Selected row (export selection) | `--row-sel` |
| Selection bar background | `--primary-50` |
| Selection bar instruction | `--primary-700`, sub-line `--fg-3` |

#### Specifications

| Property | Value |
| --- | --- |
| Box size | 16 × 16 |
| Box to label gap | `--sp-2` 8 |
| Label | 13px, regular |
| Vertical margin | 10px above and below each line |
| Table cell target | `--h-lg` 40 square; `--h-xl` 44 at 640px and below |
| Focus ring | 2px `--primary`, 2px offset |
| Disabled | 50% opacity |
| Selection bar actions | `.btn-sm` 32 tall |

### Web Implementation (HTML & React)

**HTML**

```
<label class="chk">
  <input type="checkbox" checked>
  With Service Time
</label>

<fieldset>
  <legend class="field-label">Columns to export</legend>
  <label class="chk"><input type="checkbox" checked> Work order</label>
  <label class="chk"><input type="checkbox" checked> Customer</label>
  <label class="chk"><input type="checkbox"> Engineer</label>
</fieldset>

<th class="wo-th-sel">
  <label class="chk"><input type="checkbox" aria-label="Select all rows on this page"></label>
</th>
…
<td class="wo-td-sel">
  <label class="chk"><input type="checkbox" aria-label="Select WO-2418"></label>
</td>
```

**React (TSX)**

```
import { Checkbox } from "@/components/ui/Checkbox";

<Checkbox checked={withTime} onChange={setWithTime}>With Service Time</Checkbox>

// table selection: no visible label, so name the row
<Checkbox checked={sel.has(id)} onChange={(v) => toggle(id, v)} aria-label={`Select ${id}`} />

// select all: mixed when some rows are selected
<Checkbox checked={all} indeterminate={some} onChange={toggleAll} aria-label="Select all rows on this page" />
```

| Prop | Type | Default |
| --- | --- | --- |
| `checked` | `boolean` | `false` |
| `indeterminate` | `boolean` | `false` |
| `onChange` | `(checked: boolean) => void` | — |
| `children` | `ReactNode` | — (label) |
| `aria-label` | `string` | — (only when there is no visible label) |
| `disabled` | `boolean` | `false` |

- Render a real input inside a label. Set `indeterminate` in an effect, since it has no HTML attribute.

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves focus to the next checkbox. Each box is its own tab stop |
| Space | Checks or unchecks the focused box |

#### Screen readers

- Do. Use a native checkbox. It announces checked, unchecked, and mixed for free.
- Do. Wrap the box and its text in one label, so the text is the accessible name and the click target.
- Do. Give label-less table boxes a unique name: Select WO-2418, Select all rows on this page.
- Do. Group related boxes in a fieldset whose legend says what the group is.
- Do. When Export enters selection mode, move focus to the first row checkbox.
- Don’t. Draw a checkbox from a div or icon, or name every row box just Select.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--primary` checked fill on white | 9.6:1 | 3:1 non-text |
| `--fg-2` label on white | 8.4:1 | 4.5:1 text |
| Unchecked box edge | Drawn by the browser | Check it in each supported browser |
| Focus ring on white | 9.6:1 | 3:1 non-text |

---

## Radio button

> Takes exactly one answer from a short, visible set. One question per group, one tab stop, arrows to choose.

### Usage & Rules

#### Overview

A radio group asks one question and takes exactly one answer from a short, visible set. The question is the legend; each answer is a label. A sensible default is checked from the start.
Form question A Test Report limit with two answers. Try the arrow keys.

```
<fieldset class="trf-radio">
  <legend>Noise level must not exceed</legend>
  <div class="trf-radio-row">
    <label class="trf-rad on"><input type="radio" name="noiseLimit" checked> 65 dBA</label>
    <label class="trf-rad"><input type="radio" name="noiseLimit"> 70 dBA</label>
  </div>
</fieldset>
```

#### When to use

- Do. Use a radio group when exactly one of a few options must be chosen, and all should be seen at once.
- Do. Use checkboxes when several options can be on together.
- Do. Use a switch on mobile for a single on or off setting. Use a select for long lists.
- Do. Use a segmented control for a view mode, not a radio group.
- Don’t. Use a single radio on its own. It cannot be unchecked; use a checkbox.
- Don’t. Run an action or navigate when a radio is picked. A radio records a choice.

#### Anatomy

Anatomy Legend, then option rows, each with a native radio and its label.

| Part | Rule |
| --- | --- |
| Group | A `fieldset`, so the question is announced with its options |
| Legend | The question, in sentence case, above the options |
| Radio | Native `<input type="radio">`, 16px, one shared `name` per group |
| Option label | Short answer after the radio. The whole row is the target |
| Help line | Optional. A count or a hint under the answer, in option cards |

#### Variants

Option row Short answers side by side, in a form.

```
<fieldset class="trf-radio">
  <legend>Noise level must not exceed</legend>
  <div class="trf-radio-row">
    <label class="trf-rad on"><input type="radio" name="noiseLimit" checked> 65 dBA</label>
    <label class="trf-rad"><input type="radio" name="noiseLimit"> 70 dBA</label>
  </div>
</fieldset>
```

Disabled group The whole fieldset is disabled; options drop to 50% opacity.

Option cards Answers that need a second line, like the export scope with its record count.

```
<fieldset class="wo-export-scopes">
  <legend class="field-label">Records to export</legend>
  <label class="card wo-export-scope">
    <input type="radio" name="exportScope" value="page">
    <span><b>Current page</b><small>20 records on this page</small></span>
  </label>
  <label class="card wo-export-scope">
    <input type="radio" name="exportScope" value="selected">
    <span><b>Selected rows</b><small>3 selected records</small></span>
  </label>
  <label class="card wo-export-scope">
    <input type="radio" name="exportScope" value="full" checked>
    <span><b>Full result</b><small>1,284 records matching filters</small></span>
  </label>
</fieldset>
```

#### Behavior and states

- The checked option takes a pastel fill and primary text, so selection reads without the dot alone.
- Hover adds a quiet gray fill. Option cards keep the primary border while checked.
- Keyboard focus uses the global 2px primary outline with a 2px offset. Radios never take the inset field ring.
- Disabled drops the radio to 50% opacity and removes pointer interaction.
- Picking an option changes the draft only. The dialog or form action applies it.
- Option cards stack to one column at 600px and below.

#### Related
Segmented control
Checkbox for several answers; Segmented control for view modes; Select for long lists; Menu for a choice inside a popover.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px Option cards stack into one column at 600 px and below. Option rows wrap onto a new line when they run out of room.

#### Color

| Element | Rest | Hover | Checked |
| --- | --- | --- | --- |
| Option row background | #FFFFFF | `--muted` | `--primary-50` |
| Option row border | `--border` | `--border` | `--primary-100` |
| Option row text | `--fg-2` | `--fg-2` | `--primary`, 600 |
| Radio dot | — | — | `--primary` via `accent-color` |
| Option card background | #FFFFFF | `--muted` | `--primary-50` |
| Option card border | `--border` | `--border` | `--primary` |
| Legend | `--fg-2` | — | — |

#### Specifications

| Property | Option row | Option card |
| --- | --- | --- |
| Height | `--h-lg` 40 | Content |
| Padding | 0 14 0 10 | `--sp-3` 12 |
| Radio to label gap | 8 | `--sp-2` 8 |
| Gap between options | 8 | `--sp-3` 12, three columns |
| Radius | `--radius-field` 8 | `--radius-card` 10 |
| Label | 13px; 600 when checked | Title; help line `--fs-help` 11.5 |
| Radio | 16 × 16 | Native size |
| Legend | `--fs-label` 12 · 500, 8 below | `--fs-card` 14 · 600, 8 below |
| Transition | 120ms | — |

### Web Implementation (HTML & React)

**HTML**

```
<fieldset class="trf-radio">
  <legend>Noise level must not exceed</legend>
  <div class="trf-radio-row">
    <label class="trf-rad on"><input type="radio" name="noiseLimit" checked> 65 dBA</label>
    <label class="trf-rad"><input type="radio" name="noiseLimit"> 70 dBA</label>
  </div>
</fieldset>

<fieldset class="wo-export-scopes">
  <legend class="field-label">Records to export</legend>
  <label class="card wo-export-scope">
    <input type="radio" name="exportScope" value="page">
    <span><b>Current page</b><small>20 records on this page</small></span>
  </label>
  <label class="card wo-export-scope">
    <input type="radio" name="exportScope" value="selected">
    <span><b>Selected rows</b><small>3 selected records</small></span>
  </label>
  <label class="card wo-export-scope">
    <input type="radio" name="exportScope" value="full" checked>
    <span><b>Full result</b><small>1,284 records matching filters</small></span>
  </label>
</fieldset>
```

**React (TSX)**

```
import { RadioGroup } from "@/components/ui/RadioGroup";

<RadioGroup
  legend="Noise level must not exceed"
  value={noiseLimit}
  onChange={setNoiseLimit}
  options={[
    { value: "65", label: "65 dBA" },
    { value: "70", label: "70 dBA" },
  ]}
/>

<RadioGroup
  variant="card"
  legend="Records to export"
  value={scope}
  onChange={setScope}
  options={[
    { value: "page", label: "Current page", help: `${page.length} records on this page` },
    { value: "selected", label: "Selected rows", help: `${selected.length} selected records` },
    { value: "full", label: "Full result", help: `${full.length} records matching filters` },
  ]}
/>
```

| Prop | Type | Default |
| --- | --- | --- |
| `legend` | `string` | — (required) |
| `value` | `string` | — (one option is always checked) |
| `onChange` | `(value: string) => void` | — |
| `options` | `{ value; label; help? }[]` | — |
| `variant` | `"row" | "card"` | `"row"` |
| `disabled` | `boolean` | `false` |

- Render native inputs that share one `name` inside a `fieldset`. The browser handles arrow keys and the single tab stop.

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves focus into the group, onto the checked radio. The group is one tab stop |
| Arrow keys | Move to the next or previous option and check it |
| Space | Checks the focused radio when none is checked yet |

#### Screen readers

- Do. Put the group in a fieldset whose legend is the question. It is read before the first option.
- Do. Use native radios that share a name. Position, count, and checked state are announced for free.
- Do. Keep each label short and unique within its group.
- Don’t. Draw a radio from a span inside a plain button. If a custom control is unavoidable, it needs `role="radio"`, `aria-checked`, a `radiogroup` parent, and arrow-key handling.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--primary` checked text on `--primary-50` | 8.4:1 | 4.5:1 text |
| `--fg-2` option text on white | 8.4:1 | 4.5:1 text |
| `--primary` card border on white | 9.6:1 | 3:1 non-text |
| `--border` option edge on white | Below 3:1 | Options are identified by the radio and label, not the edge |
| Focus ring on white | 9.6:1 | 3:1 non-text |

---

## Switch

> Turns one setting on or off, and applies it at once. A mobile component; web uses a labelled checkbox.

### Usage & Rules

#### Overview

A switch turns one setting on or off, and the change applies straight away. It is a mobile component: the Esco mobile app uses switches for every on or off choice. The web product has no switch; there, a labelled checkbox does the same job.
Setting row Mobile, Create service report. The whole row is the target. Try it.

```
<label class="src-switch-row">
  <span>
    <strong>Asset safe to use</strong>
    <small>Yes — the customer may use it</small>
  </span>
  <span class="switch">
    <input type="checkbox" role="switch" checked>
    <span class="switch-track"><span class="switch-knob"></span></span>
  </span>
</label>
```

Demos on this page render the mobile rules from `FSM-Mobile/css/components.css` and `create-sr.css`, with mobile light-theme colors.

#### When to use

- Do. Use a switch on mobile for a single on or off setting: include a unit in the report, mark an asset safe to use.
- Do. Use a checkbox on web for the same need, and for picking several items on any platform.
- Do. Use a radio group or segmented control when the choice has more than two named answers.
- Don’t. Use a two-option segmented control, or a checkbox, for on or off on mobile.

#### Anatomy

Anatomy Track, knob, and a hidden native input that keeps the semantics.

| Part | Rule |
| --- | --- |
| Input | Native `<input type="checkbox" role="switch">`, transparent, covering the whole control |
| Track | 52 × 32 capsule with a 2px edge. Fills with primary when on |
| Knob | 16px when off, grows to 24px and slides right when on |
| Label | The setting name, before the switch. Optional state line below it |
| Row | Optional `.src-switch-row` wrapper, so the full 48dp row takes the tap |

#### Variants

Setting row Label, state line, switch. The row carries the tap.

```
<label class="src-switch-row">
  <span>
    <strong>Asset safe to use</strong>
    <small>Yes — the customer may use it</small>
  </span>
  <span class="switch">
    <input type="checkbox" role="switch" checked>
    <span class="switch-track"><span class="switch-knob"></span></span>
  </span>
</label>
```

Framed setting Inside a unit card. Off turns the frame to the danger tint.

```
<!-- inside #page-createsr; add .bad while the switch is off -->
<label class="src-switch-row bad">
  <span>
    <strong>Asset safe to use</strong>
    <small>No — the customer is told in the report</small>
  </span>
  <span class="switch">
    <input type="checkbox" role="switch">
    <span class="switch-track"><span class="switch-knob"></span></span>
  </span>
</label>
```

Beside a heading No visible label of its own, so it is named with aria-label.

```
<label class="switch" title="Include in this report">
  <input type="checkbox" role="switch" checked aria-label="Include SN 2019-118842 in this report">
  <span class="switch-track"><span class="switch-knob"></span></span>
</label>
```

Disabled 45% opacity on the track. Not operable.

#### Behavior and states

- The change applies at once. Turning a unit off collapses it to “Not included in this report”.
- A state line under the label can restate the result in words, so the meaning never rests on the knob position alone.
- The knob slides and grows over 160ms. Reduced motion removes the transition.
- Keyboard focus draws a 2px primary outline 3px outside the track.
- Disabled lowers the track to 45% opacity.

#### Related
Checkbox
Checkbox for on or off on web and for picking several items; Radio button and Segmented control for named answers.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider The web product has no switch. Use a labelled checkbox.
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px No change

#### Color

| Part | Off | On |
| --- | --- | --- |
| Track fill | `--surface-2` | `--esco-blue` |
| Track edge | `--outline-strong` | `--esco-blue` |
| Knob | `--outline-strong` | `--surface` |
| Focus ring | `--esco-blue` | `--esco-blue` |
| Row divider | `--outline` | `--outline` |
| State line | `--on-surface-var` | `--on-surface-var` |
| Framed row, off | `--danger` edge on the danger tint | — |

#### Specifications

| Property | Value |
| --- | --- |
| Track | 52 × 32, fully rounded, 2px edge, 3px inner padding |
| Knob | 16 off, 24 on; moves 21 to the right |
| Row height | At least `--touch` 48 |
| Row padding | `--space-12` 12 top and bottom; framed: 12 × 16, radius 12 |
| Label to switch gap | `--space-12` 12 |
| Label | 15 · 500 |
| State line | 13 · 400, line height 1.5 |
| Focus ring | 2px, 3px offset |
| Disabled | 45% opacity |
| Motion | 160ms |

### Web Implementation (HTML & React)

These classes live in the mobile web prototype (`FSM-Mobile/css/components.css`), not in the web product stylesheet. On web, use a labelled checkbox.
HTML (mobile) html

```
<label class="src-switch-row">
  <span>
    <strong>Asset safe to use</strong>
    <small>Yes — the customer may use it</small>
  </span>
  <span class="switch">
    <input type="checkbox" role="switch" checked>
    <span class="switch-track"><span class="switch-knob"></span></span>
  </span>
</label>

<label class="switch" title="Include in this report">
  <input type="checkbox" role="switch" checked aria-label="Include SN 2019-118842 in this report">
  <span class="switch-track"><span class="switch-knob"></span></span>
</label>
```

**React (TSX)**

```
import { Switch } from "@/components/ui/Switch";

<Switch checked={safe} onChange={setSafe} description={safe ? "Yes — the customer may use it" : "No — the customer is told in the report"}>
  Asset safe to use
</Switch>

<Switch checked={unit.on} onChange={toggleUnit} aria-label={`Include ${unit.sn} in this report`} />
```

| Prop | Type | Default |
| --- | --- | --- |
| `checked` | `boolean` | `false` |
| `onChange` | `(checked: boolean) => void` | — |
| `children` | `ReactNode` | — (label) |
| `description` | `ReactNode` | — |
| `aria-label` | `string` | — (only without a visible label) |
| `disabled` | `boolean` | `false` |

- Keep the native checkbox and add `role="switch"`. The mobile prototype omits the role today, so it is announced as a checkbox.

### Accessibility

#### Keyboard interaction

| Key or gesture | Action |
| --- | --- |
| Tab | Moves focus to the switch |
| Space | Turns it on or off |
| Double-tap (TalkBack, VoiceOver) | Turns it on or off |

#### Screen readers

- Do. Announce it as a switch: `role="switch"` on web, `Switch` in Flutter, `Toggle` in SwiftUI.
- Do. Name the setting, not the state. “Asset safe to use”, read with on or off.
- Do. Wrap the row in the label so the 48dp row is the target and the label is the name.
- Don’t. Change the label text to say the state, such as Active and Inactive. The state is already announced.

#### Contrast and focus

| Pair (mobile, light) | Ratio | Requirement |
| --- | --- | --- |
| `--outline-strong` track edge and knob on white | 3.3:1 | 3:1 non-text |
| `--esco-blue` track on white | 9.6:1 | 3:1 non-text |
| White knob on `--esco-blue` | 9.6:1 | 3:1 non-text |
| `--on-surface-var` state line on white | 5.5:1 | 4.5:1 text |
| Focus ring on white | 9.6:1 | 3:1 non-text |

---

## Search

> Finds records in a register, with up to six recommendations attached under the field.

### Usage & Rules

#### Overview

Search finds records in a register. It opens from one trigger in the module toolbar. As soon as it opens, a panel attached under the field recommends up to six records. Typing turns those recommendations into matches.
Search with recommendations Type a report number or company. Use Up and Down, then Enter. Escape or Done closes it.

```
<div class="fsm-search searching">
  <div class="fsm-search-composer" role="search" aria-label="Search service reports">
    <span class="fsm-search-input">
      <svg class="fsm-search-lucide" width="16" height="16">…</svg>
      <input id="srQ" placeholder="Search service reports…" autocomplete="off"
        role="combobox" aria-label="Search service reports"
        aria-autocomplete="list" aria-expanded="true" aria-controls="srSearchSuggestions">
      <button type="button" class="fsm-search-clear" aria-label="Clear search">…</button>
    </span>
    <button type="button" class="fsm-search-done" aria-label="Finish searching">… <span>Done</span></button>

    <div class="search-recommendations fsm-search-results">
      <div class="fsm-search-meta"><b>On-key service report search</b><span><strong>128</strong>reports in this view</span></div>
      <div class="search-rec-head" id="srSearchHead">Recommended service reports</div>
      <div role="listbox" id="srSearchSuggestions" aria-labelledby="srSearchHead">
        <button type="button" class="search-rec-row" role="option" aria-selected="false">
          <span class="search-rec-icon">…</span>
          <span class="search-rec-copy"><b>ZWSE-26-0415 · Biological Safety Cabinet</b><small>Aurora Dynamics · 4 Aug 2026 · 09:00–11:30</small></span>
          <span class="search-rec-state">Open</span>
          <svg class="fsm-search-lucide" width="14" height="14">…</svg>
        </button>
        <!-- at most six rows -->
      </div>
      <!-- when nothing matches, instead of rows: -->
      <div class="search-rec-empty">No matching service reports. Try a report number, company, model, or serial number.</div>
    </div>
  </div>
</div>
```

#### When to use

- Do. Use the shared recommendation pattern for every dataset search.
- Do. Show each result’s identity, useful context, and state, so the right record is clear before opening it.
- Do. Keep one search entry point per module, in the toolbar.
- Do. Add a field scope before the input when a register needs field-scoped search. Default it to `All fields`.
- Don’t. Add a second search field below the content, or a module-prefixed copy of the recommendation panel.
- Don’t. Show more than six recommendations. Let the register below show the full result set.

#### Anatomy

| Part | Class | Rule |
| --- | --- | --- |
| Trigger | `.fsm-search-trigger` | Collapsed state. Search icon and the placeholder as its label |
| Composer | `.fsm-search-composer` | Open state, `role="search"` with a name |
| Leading icon | `.fsm-search-lucide` | Search icon, 16px |
| Input | `.fsm-search-input input` | Takes focus on open |
| Clear | `.fsm-search-clear` | Inside the right edge, only when there is a query |
| Filter (optional) | `.fsm-search-filter` | Opens result filters. Shows a count when filters are on |
| Done | `.fsm-search-done` | Closes search and clears the query |
| Recommendations | `.search-recommendations` | Attached directly under the field |
| Context row | `.fsm-search-meta` | Optional. Search scope and the number of records in view |
| Heading | `.search-rec-head` | Names what the rows are |
| Row | `.search-rec-row` | Icon, identity, context line, state, chevron |
| Empty state | `.search-rec-empty` | Says nothing matched and what to try |

#### Variants

Collapsed trigger How search rests in the toolbar.

```
<div class="fsm-search">
  <button type="button" class="fsm-search-trigger" aria-expanded="false">
    <svg class="fsm-search-lucide" width="16" height="16">…</svg>
    <span>Search service reports…</span>
  </button>
</div>
```

Field scope and search One compound control. The picked fields narrow both the results and the recommendations.

```
<div class="fsm-search searching">
  <div class="fsm-search-composer list-search-composer" role="search" aria-label="Search schedule list">
    <button type="button" class="tbs-list-fields" aria-haspopup="menu" aria-expanded="false"
      aria-label="Search fields: All fields">
      <span>All fields</span> …
    </button>
    <span class="tbs-input fsm-search-input">
      <svg class="fsm-search-lucide" width="16" height="16">…</svg>
      <input placeholder="Search schedules…" role="combobox" aria-label="Search schedules" …>
    </span>
    <button type="button" class="fsm-search-done" aria-label="Finish searching">… <span>Done</span></button>
  </div>
</div>
```

#### Behavior and states

Empty state An explicit message, never a blank panel.

- Opening search focuses the input and shows recommendations straight away. No typing is needed first.
- Each keystroke filters the register and the recommendations together. At most six rows show.
- Down moves into the results; Up from the first row returns to the input. Enter opens the highlighted record.
- Escape and Done close search, clear the query, and return the toolbar to its resting state.
- The field scope keeps the query when fields change. At least one field stays selected.
- Below 640px the panel pins under the header, 16px from each edge, at most 55% of the viewport tall.
- On mobile, search expands inside the header, and suggestions push content down rather than float over it. Six suggestions at most; Enter opens the first match; Escape or Cancel closes and restores focus.
- Open and close animate in 160ms. Reduced motion removes the transition.

#### Related
Select
Text field for typed values; Select and the entity picker for choosing a scope; Date picker for the range a register shows.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px Search takes the whole toolbar row. The trigger fills the width, and the trigger and field grow to 44 px tall. The panel is the screen width minus 32 px, up to 680 px.
- Tablet 640 – 899 px As on a small laptop: full row, 44 px tall.
- Phone (web) Below 640 px Done shows only its icon and is 44 px wide. The panel pins below the header, 16 px from each side, at most 55% of the screen tall.

#### Color

| Part | Rest | Hover | Focus or selected |
| --- | --- | --- | --- |
| Trigger | White, border `--border-input`, text `--fg-3` | `--muted`, border `--border-hover` | Border `--primary`, 1px `--primary-100` ring |
| Composer | White, border `--border-input` | — | Border `--primary`, 1px `--primary-100` ring |
| Query text | `--fg` | — | — |
| Placeholder | `--fg-4` | — | — |
| Clear and filter | `--fg-3` | `--muted`, icon `--primary` | Filter on: `--primary-50`, `--primary` |
| Done | Text `--primary`, divider `--border` | `--primary-50` | — |
| Panel | White, border `--border`, `--shadow-lg` | — | — |
| Context row | `--surface-2`, text `--fg-3`, kicker `--primary` | — | — |
| Row | Title `--fg`, context and state `--fg-3` | `--row-hover` | Highlighted: `--row-hover` |
| Row icon | `--primary` on `--primary-50` | — | — |
| Empty state | `--fg-3` | — | — |

#### Specifications

| Property | Value |
| --- | --- |
| Trigger | 240 wide, `--h-md` 36 high, `--fs-sub` 12.5 |
| Composer | `--h-lg` 40 high, up to 640 wide, radius `--radius-field` 8 |
| Query | `--fs-body` 13.5 |
| Icons | Search 16, clear and Done 14, row chevron 14, row icon 15; stroke 1.75 |
| Clear | `--h-sm` 32 square, radius `--radius-control` 6 |
| Filter | `--h-md` 36 square |
| Done | Min width 76, `--fs-sub` 12.5 · 600 |
| Field scope | Min width 112, label 12 · 500, divider on the right |
| Panel | `--sp-2` 8 below the field, full field width, radius `--radius-card` 10 |
| Context row and heading | `--h-lg` 40 high, padding 0 16 |
| Row | Min 54 high; columns 30 icon · text · state · 16 chevron; gap 9 |
| Row text | Title `--fs-sub` 12.5 · 600, context and state `--fs-help` 11.5, one line each |
| Empty state | Min 92 high, `--fs-sub` 12.5, centered |
| Motion | 160ms ease-out |
| Mobile suggestion row | Min 52 high |

### Web Implementation (HTML & React)

**HTML**

```
<div class="fsm-search searching">
  <div class="fsm-search-composer" role="search" aria-label="Search service reports">
    <span class="fsm-search-input">
      <svg class="fsm-search-lucide" width="16" height="16">…</svg>
      <input id="srQ" placeholder="Search service reports…" autocomplete="off"
        role="combobox" aria-label="Search service reports"
        aria-autocomplete="list" aria-expanded="true" aria-controls="srSearchSuggestions">
      <button type="button" class="fsm-search-clear" aria-label="Clear search">…</button>
    </span>
    <button type="button" class="fsm-search-done" aria-label="Finish searching">… <span>Done</span></button>

    <div class="search-recommendations fsm-search-results">
      <div class="fsm-search-meta"><b>On-key service report search</b><span><strong>128</strong>reports in this view</span></div>
      <div class="search-rec-head" id="srSearchHead">Recommended service reports</div>
      <div role="listbox" id="srSearchSuggestions" aria-labelledby="srSearchHead">
        <button type="button" class="search-rec-row" role="option" aria-selected="false">
          <span class="search-rec-icon">…</span>
          <span class="search-rec-copy"><b>ZWSE-26-0415 · Biological Safety Cabinet</b><small>Aurora Dynamics · 4 Aug 2026 · 09:00–11:30</small></span>
          <span class="search-rec-state">Open</span>
          <svg class="fsm-search-lucide" width="14" height="14">…</svg>
        </button>
        <!-- at most six rows -->
      </div>
      <!-- when nothing matches, instead of rows: -->
      <div class="search-rec-empty">No matching service reports. Try a report number, company, model, or serial number.</div>
    </div>
  </div>
</div>
```

JavaScript (search-ui.js) js

```
// One tray renderer for every module: at most six rows, head, empty state.
fsmSearchTray({
  id: 'srSearchSuggestions',
  kicker: 'On-key service report search',
  count: srList().length,
  countLabel: 'reports in this view',
  heading: 'Recommended service reports',
  empty: 'No matching service reports. Try a report number, company, model, or serial number.',
  items: suggestions.map((r) => ({ title, meta, state, action })),
});

// Keyboard: input → fsmSearchInputKey, rows → fsmSearchOptionKey
```

**React (TSX)**

```
import { Search } from "@/components/ui/Search";

<Search
  label="Search service reports"
  query={q}
  onQueryChange={setQ}
  heading="Recommended service reports"
  empty="No matching service reports. Try a report number, company, model, or serial number."
  results={reports.slice(0, 6).map((r) => ({ id: r.id, title: `${r.no} · ${r.cat}`, meta: r.when, state: r.status }))}
  onPick={(r) => router.push(`/reports/${r.id}`)}
  onDone={() => setSearching(false)}
/>
```

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Accessible name and placeholder |
| `query` | `string` | Controlled query |
| `results` | `{ id, title, meta, state }[]` | Sliced to six |
| `heading` | `string` | Panel heading |
| `empty` | `string` | Empty state text: what to try |
| `scope` | `string[]` | Optional field scope. Empty means all fields |
| `onPick` | `(result) => void` | Opens the record |
| `onDone` | `() => void` | Escape or Done |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Enter, Space on the trigger | Opens search with focus in the input |
| Typing | Filters the register and the recommendations |
| Down | Highlights the next result. Wraps to the first |
| Up | Highlights the previous result. From the first, returns to the input |
| Enter | Opens the highlighted record |
| Escape | Closes search, like Done |
| Tab | Moves to clear, filter or field scope, then Done |

#### Screen readers

- Do. Wrap the composer in `role="search"` with a name such as `Search service reports`.
- Do. Give the input `role="combobox"`, `aria-expanded`, and `aria-controls` pointing at the `listbox`.
- Do. Mark rows as `option`. Track the highlighted one with `aria-selected` and `aria-activedescendant`.
- Do. Name icon-only buttons: `Clear search`, `Finish searching`, `Filters, 2 active`.
- Do. Announce the result count, and the empty state, through a polite live region.
- Don’t. Rely on the tinted row alone to show the highlight. The state comes from `aria-selected`.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg` title on `--row-hover` | 10.4:1 | 4.5:1 text |
| `--fg-3` context on `--row-hover` | 5.6:1 | 4.5:1 text |
| `--fg-3` trigger text on white | 6.2:1 | 4.5:1 text |
| `--fg-4` placeholder on white | 4.7:1 | 4.5:1 text |
| `--primary` Done on white | 9.6:1 | 4.5:1 text |
| `--border-input` edge on white | 1.5:1 | Below 3:1. The icon and placeholder identify the field |
| Focus: 1px primary border on white | 9.6:1 | 3:1 non-text |

---

## Date picker

> Moves through dates as one composed range control, with a shared month picker for exact start and end dates.

### Usage & Rules

#### Overview

The date range control answers “which slice of time am I looking at”. It is one composed control: previous, range length, the range with ISO week numbers, next. Selecting the range opens the shared month picker, where the user picks a start and an end, then applies them together.
Date range with month picker Step with the arrows, change the length, or open the range to pick dates. Schedule counts are sample data.

```
<div class="dpill flexible-range" role="group" aria-label="List date range">
  <button type="button" class="dp-nav" aria-label="Previous range"><!-- ic('cleft', 15) --></button>
  <button type="button" class="dp-gran" aria-haspopup="menu">Week <!-- ic('down', 11) --></button>
  <button type="button" class="dp-range" aria-haspopup="dialog" aria-expanded="false">5 Oct – 18 Oct 2026 · Wk 41–42</button>
  <button type="button" class="dp-nav" aria-label="Next range"><!-- ic('cright', 15) --></button>
</div>
```

#### When to use

- Do. Use the range control in List and Reports, where the range can be any start and end, longer or shorter than two weeks.
- Do. Use the same pill in Calendar, where the range is a fixed two-week cycle.
- Do. Reuse the one month picker everywhere: same width, header, status selector, week numbers, workload bars, and summary.
- Do. Default the range to the current cycle.
- Don’t. Split previous, length, range, and next into separate toolbar groups.
- Don’t. Open a popover from inside the picker. The month and year panel replaces the grid in place.
- Don’t. Recreate the footer buttons. Use the shared `.btn` variants.

#### Anatomy

| Part | Class | Rule |
| --- | --- | --- |
| Pill | `.dpill` | One bordered control, `role="group"` with a name |
| Previous, next | `.dp-nav` | Step back or forward by the current range length |
| Range length | `.dp-gran` | Week (two weeks), 1 week, 4 weeks, or Custom. Opens a menu |
| Range | `.dp-range` | Formatted range plus ISO weeks, for example `5 Oct – 18 Oct 2026 · Wk 41–42`. Opens the month picker |
| Picker header | `.mcal-head` | Previous month, month and year (opens the month panel), next month |
| Presets | `.mcal-preset` | `Current cycle`, `This month`, `Last 30 days`. They fill the draft, not apply it |
| Status selector | `.mc-ddbtn` | `All statuses` plus a schedule count. Dims days without the chosen status |
| Month grid | `.mcal` | Week number column, Monday first, one row per week |
| Day | `.mcd` | Date, then a workload bar sized to the busiest day and split by status |
| Summary | `.mcal-foot` | The chosen range, its length in days, and the schedules in range |
| Actions | `.report-range-actions` | `Reset` (tertiary) and `Apply range` (primary) |

Month picker · HTML html

```
<div class="menu rangepick mcal-pop" role="dialog" aria-label="Choose list date range">
  <div class="mcal-head">
    <button type="button" class="sp-icn" aria-label="Previous month">…</button>
    <button type="button" class="mcal-title" aria-expanded="false"
      aria-label="Choose month and year, currently October 2026"><b>October</b><span>2026</span>…</button>
    <button type="button" class="sp-icn" aria-label="Next month">…</button>
  </div>
  <div class="mcal-presets" role="group" aria-label="Range presets">
    <button type="button" class="mcal-preset on" aria-pressed="true">Current cycle</button>
    <button type="button" class="mcal-preset" aria-pressed="false">This month</button>
    <button type="button" class="mcal-preset" aria-pressed="false">Last 30 days</button>
  </div>
  <div class="mc-dd">
    <button type="button" class="selbox mc-ddbtn" aria-haspopup="menu" aria-expanded="false">
      <i class="mc-status-swatch all"></i><span class="lbl">All statuses</span><b class="mc-ddn">84 schedules</b>…
    </button>
  </div>
  <div class="mcal" role="grid" aria-label="October 2026">
    <div class="mcal-row mcal-headrow" role="row">
      <span class="mcal-wk" role="columnheader" title="ISO week number">Wk</span>
      <span class="mcal-dow" role="columnheader" title="Monday">Mon</span> …
    </div>
    <div class="mcal-row" role="row">
      <span class="mcal-wk" role="rowheader">41</span>
      <button type="button" class="mcd on" role="gridcell" tabindex="0"
        aria-label="Monday, October 5 2026, selected, 3 schedules, Confirmed: 2, Tentative: 1">
        <span class="mcd-n">5</span>
        <span class="mcd-load" aria-hidden="true"><span class="mcd-fill" style="width:64%">
          <i class="mcd-seg open" style="flex:2"></i><i class="mcd-seg tentative" style="flex:1"></i>
        </span></span>
      </button> …
    </div>
  </div>
  <div class="mcal-foot">
    <span class="mcal-foot-main"><b>5 Oct – 18 Oct 2026</b><span>14 days</span></span>
    <span class="mcal-foot-n">42 in range</span>
  </div>
  <div class="report-range-actions">
    <button type="button" class="btn btn-sm btn-ghost">Reset</button>
    <button type="button" class="btn btn-sm btn-primary">Apply range</button>
  </div>
</div>
```

#### Variants

Range with length List and Reports. Prev, length, range, next.

```
<div class="dpill flexible-range" role="group" aria-label="List date range">
  <button type="button" class="dp-nav" aria-label="Previous range"><!-- ic('cleft', 15) --></button>
  <button type="button" class="dp-gran" aria-haspopup="menu">Week <!-- ic('down', 11) --></button>
  <button type="button" class="dp-range" aria-haspopup="dialog" aria-expanded="false">5 Oct – 18 Oct 2026 · Wk 41–42</button>
  <button type="button" class="dp-nav" aria-label="Next range"><!-- ic('cright', 15) --></button>
</div>
```

Period only List search mode. Prev, range, next.

```
<!-- List search mode drops the range-length menu: prev · range · next -->
<div class="dpill flexible-range" role="group" aria-label="List date range">
  <button type="button" class="dp-nav" aria-label="Previous range">…</button>
  <button type="button" class="dp-range" aria-haspopup="dialog">5 Oct – 18 Oct 2026 · Wk 41–42</button>
  <button type="button" class="dp-nav" aria-label="Next range">…</button>
</div>
```

#### Behavior and states

- Previous and next move the whole range by its own length. Calendar keeps a fixed two-week viewing cycle.
- The trigger keeps an open state while its panel is up: the range tints, the length button fills.
- The first click in the grid sets the start, and the footer asks for the end. The second click sets the end; an earlier date swaps them.
- Nothing changes on the page until `Apply range`. It stays disabled until both dates are set. `Reset` returns the draft to the current cycle and keeps the picker open.
- The month title opens a 12-month panel with a year stepper in place of the grid.
- A selected day has a navy edge on a tint, never a navy fill, so it doesn’t read as a status. Days in between take the light tint.
- Today is a neutral hairline ring with a bold number. It is position, not selection.
- The status selector dims days without that status but keeps the month’s shape. The selected day never dims.
- Click outside or Escape closes the picker; focus returns to the range.
- On mobile, the month sheet is a bottom sheet with four exits: back chevron, drag down, backdrop tap, and Escape.
- In the mobile strip, the number carries the selection, not the cell. The strip re-anchors only when the day leaves it.

#### Related
Text field
Text field for a single date in a form; Search, whose filter panel opens the same picker; Bottom sheet for the mobile month sheet.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px The range button is held between 170 and 190 px wide. Longer text ends with an ellipsis.
- Tablet 640 – 899 px Below 700 px the range button is 140 to 150 px wide, and the month picker becomes the screen width minus 24 px.
- Phone (web) Below 640 px The month picker is the screen width minus 24 px. Presets wrap, two per row.

#### Color

| Part | Rest | Hover | Open or selected |
| --- | --- | --- | --- |
| Pill | White, border `--border` | Border `--border-hover` | — |
| Previous, next | `--fg-2` | `--muted`, icon `--primary` | — |
| Range length | `--primary` on `--primary-50` | `--primary-75` | White on `--navy-active` |
| Range | `--fg` | `--muted`, text `--primary` | `--primary` on `--primary-50` |
| Day | `--fg-2` | `--muted-2` | `--row-sel`, 1.5px `--primary` edge, `--primary` text |
| Day in range | `--primary-50` | `--row-sel-hover` | — |
| Today | 1px `--border-hover` ring, bold `--fg` | — | — |
| Week numbers, weekdays | `--fg-4` | — | — |
| Workload segments | `--issued-fg` Confirmed, `--tentative-border` Tentative, `--approved-fg` Closed, `--rejected-fg` Cancelled, `--pending-fg` Rescheduled | — | — |
| Mobile day bar | Border `--outline`, arrows `--esco-blue`, label `--on-surface` | `--esco-tint` | Today tag `--esco-blue` on `--esco-tint` |
| Mobile day | `--on-surface` | `--esco-tint` | White on `--esco-blue`; today ring `--esco-blue` |

#### Specifications

| Property | Value |
| --- | --- |
| Pill | `--h-md` 36 high, padding 0 3, gap 2, radius `--radius-field` 8 |
| Previous, next | 28 × `--h-xs` 28, radius `--radius-control` 6, icon 15 |
| Range length | `--h-xs` 28 high, 12.5 · 600, chevron 11 |
| Range | `--h-xs` 28 high, min width 150, 12.5 · 600 |
| Picker | 400 wide, padding 14, radius `--radius-card` 10, `--shadow-lg` |
| Picker header | Month and arrow buttons `--h-sm` 32; month `--fs-section` 16 · 600, year 12.5 |
| Presets, status selector | `--h-sm` 32 high |
| Grid | 24 week column, 7 equal day columns, gap 2 |
| Day | Min 44 high, number `--fs-body` 13.5 · 500, workload bar 4 high |
| Month panel | 3 columns, buttons `--h-lg` 40 |
| Footer | Range 13.5 · 600, length 12.5; actions `.btn-sm` 32 |
| Mobile day bar | 52 high, steps 48 wide, radius 12, label 15 · 600, icon 17 |
| Mobile strip day | 46 wide, number circle 34, dot 4 |
| Mobile month sheet | Square day cells, label 15 · 500, dot 4, weekday 13 |

### Web Implementation (HTML & React)

**HTML**

```
<div class="dpill flexible-range" role="group" aria-label="List date range">
  <button type="button" class="dp-nav" aria-label="Previous range"><!-- ic('cleft', 15) --></button>
  <button type="button" class="dp-gran" aria-haspopup="menu">Week <!-- ic('down', 11) --></button>
  <button type="button" class="dp-range" aria-haspopup="dialog" aria-expanded="false">5 Oct – 18 Oct 2026 · Wk 41–42</button>
  <button type="button" class="dp-nav" aria-label="Next range"><!-- ic('cright', 15) --></button>
</div>
```

**React (TSX)**

```
import { DateRange } from "@/components/ui/DateRange";

<DateRange
  label="List date range"
  value={{ from: "2026-10-05", to: "2026-10-18" }}
  onChange={setRange}              // fires on Apply range, not on each click
  lengths={[14, 7, 28]}            // Week · 2 weeks, 1 week, 4 weeks
  defaultRange={currentCycle}      // Reset target
  workload={statusCountsByDay}     // drives the bars and the status selector
/>
```

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Group name, for example List date range |
| `value` | `{ from: string; to: string }` | ISO dates |
| `onChange` | `(range) => void` | Called on Apply range and on previous or next |
| `lengths` | `number[]` | Range length menu. Omit for the period-only variant |
| `defaultRange` | `{ from; to }` | The current cycle; Reset returns here |
| `workload` | `Record<string, Record<Status, number>>` | Per-day schedule counts by status |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves through previous, length, range, next. The month grid is a single tab stop |
| Enter, Space on the range | Opens the month picker |
| Left, Right | Previous or next day |
| Up, Down | Same day in the previous or next week |
| Home, End | First or last day of the week row |
| Page Up, Page Down | Previous or next month |
| Arrow past the edge | Moves into the neighbouring month |
| Enter, Space on a day | Sets the start, then the end |
| Escape | Closes the picker and returns focus to the range |

#### Screen readers

- Do. Name the pill with `role="group"` and a label such as `List date range`. Name the arrows `Previous range` and `Next range`.
- Do. Give each day a full label: weekday, date, today, selected, and its schedule count by status.
- Do. Mark today with `aria-current="date"`, and the week numbers as row headers.
- Do. Name the workload in words. The colored bar is `aria-hidden`.
- Do. On mobile, the day button announces that it opens a dialog with `aria-haspopup="dialog"`.
- Don’t. Show selection or status by color alone. The edge, the label text, and the footer summary carry it too.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg` range on white | 11.6:1 | 4.5:1 text |
| `--primary` length on `--primary-50` | 8.4:1 | 4.5:1 text |
| `--primary` selected day on `--row-sel` | 8.4:1 | 4.5:1 text |
| `--fg-4` week numbers on white | 4.7:1 | 4.5:1 text |
| Dimmed day (34% opacity) | 1.8:1 | Below 4.5:1. The full count stays in the day’s label |
| `--border-hover` today ring on white | 1.5:1 | Below 3:1. Today also has a bold number and aria-current |
| Focus ring on white | 9.6:1 | 3:1 non-text |
| Mobile: white on `--esco-blue` | 9.6:1 | 4.5:1 text |
